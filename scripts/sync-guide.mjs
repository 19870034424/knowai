// 《AI Agent 构建指南》同步脚本：从飞书 wiki 拉取全部篇目正文 → src/data/book/build-guide-NN.md
// 图片自动下载到 public/guide-img/ 并本地化引用。用法：node scripts/sync-guide.mjs
// 依赖 lark-cli 已登录（--as user），wiki 目录节点常量见下。
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WIKI_NODE = "KeHUw1gy7ivLUvkvLAtcMhrEnFd"; // 飞书 wiki「AI Agent 构建指南」目录节点
const SPACE_ID = "7670166894057360340"; // 该节点所在知识库 space_id
const ROOT = join(import.meta.dirname, "..");
const ENV = { ...process.env, LARKSUITE_CLI_NO_UPDATE_NOTIFIER: "1" };

// 中文篇号 → 数字（一 ~ 卅六）
const CN_NUM = {
  一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10,
  十一: 11, 十二: 12, 十三: 13, 十四: 14, 十五: 15, 十六: 16, 十七: 17, 十八: 18, 十九: 19,
  二十: 20, 廿一: 21, 廿二: 22, 廿三: 23, 廿四: 24, 廿五: 25, 廿六: 26, 廿七: 27, 廿八: 28, 廿九: 29,
  卅: 30, 卅一: 31, 卅二: 32, 卅三: 33, 卅四: 34, 卅五: 35, 卅六: 36,
};

const parseJsonLoose = (s) => JSON.parse(s.slice(s.indexOf("{"), s.lastIndexOf("}") + 1));

function run(args) {
  // Windows 上 lark-cli 是 .cmd，必须走 shell；所有参数均为无空格无引号的 flags/token
  return execFileSync("lark-cli", args, { env: ENV, encoding: "utf8", shell: true, maxBuffer: 64 * 1024 * 1024 });
}

async function main() {
  // 1. 列子节点（分页）
  let children = [];
  let pageToken = "";
  do {
    const args = ["wiki", "+node-list", "--space-id", SPACE_ID, "--parent-node-token", WIKI_NODE, "--as", "user", "--format", "json"];
    if (pageToken) args.push("--page-token", pageToken);
    const res = parseJsonLoose(run(args));
    children = children.concat(res.data.nodes || []);
    pageToken = res.data.page_token || "";
  } while (pageToken);

  // 2. 篇号映射（跳过非正文节点，如「引言与目录」）
  const articles = [];
  for (const n of children) {
    const m = /（([一二三四五六七八九十廿卅]+)）/.exec(n.title || "");
    if (n.obj_type === "docx" && m && CN_NUM[m[1]]) {
      articles.push({ num: String(CN_NUM[m[1]]).padStart(2, "0"), objToken: n.obj_token, title: n.title });
    }
  }
  console.log(`发现 ${articles.length} 篇正文`);

  mkdirSync(join(ROOT, "src/data/book"), { recursive: true });
  mkdirSync(join(ROOT, "public/guide-img"), { recursive: true });

  const failures = [];
  for (const art of articles) {
    try {
      // 3. 抓正文（markdown）
      const doc = parseJsonLoose(
        run(["docs", "+fetch", "--doc", art.objToken, "--doc-format", "markdown", "--as", "user", "--format", "json"])
      );
      let md = doc.data.document.content ?? "";

      // 4. 图片本地化：![alt](https://feishu.cn/file/<token>) → /guide-img/<NN>-<k>.<ext>
      let imgIdx = 0;
      md = md.replace(/(!\[[^\]]*\])\((https:\/\/[a-z.-]*feishu\.cn\/file\/([A-Za-z0-9]+)[^)]*)\)/g, (full, alt, url, token) => {
        imgIdx += 1;
        const stem = `${art.num}-${imgIdx}`;
        try {
          run(["docs", "+media-download", "--token", token, "--output", `public/guide-img/${stem}`, "--as", "user"]);
          const found = readdirSync(join(ROOT, "public/guide-img")).find((f) => f.startsWith(stem + "."));
          if (!found) throw new Error("downloaded file not found");
          return `${alt}(/guide-img/${found})`;
        } catch (e) {
          console.warn(`  ! ${art.num} 图片${imgIdx}下载失败，保留原链接`);
          return full;
        }
      });

      writeFileSync(join(ROOT, `src/data/book/build-guide-${art.num}.md`), md, "utf8");
      console.log(`✓ ${art.num} ${art.title.slice(0, 30)}${imgIdx ? `（${imgIdx} 图）` : ""}`);
      await new Promise((r) => setTimeout(r, 250)); // 轻微限速
    } catch (e) {
      failures.push(`${art.num} ${art.title}: ${e.message?.slice(0, 80)}`);
      console.error(`✗ ${art.num} ${e.message?.slice(0, 100)}`);
    }
  }

  if (failures.length) {
    console.log(`\n失败 ${failures.length} 篇：\n` + failures.join("\n"));
    process.exitCode = 1;
  } else {
    console.log(`\n全部 ${articles.length} 篇同步完成`);
  }
}

main();
