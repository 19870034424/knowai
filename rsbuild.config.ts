import { cpSync, existsSync, readFile, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { execFile } from "node:child_process";
import { defineConfig, type RsbuildPlugin } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";

// 开发时每小时第 5 分钟采样，按北京时间 11 点分期，睡眠唤醒后也能补跑。
const daily: RsbuildPlugin = {
  name: "knowai-daily",
  setup(api) {
    let timer: ReturnType<typeof setInterval>;
    let running = false;
    let completed = -1;
    let retryAfter = 0;
    function check() {
      const now = Date.now();
      const hour = Math.floor((now - 5 * 60000) / 3600000);
      if (running || hour === completed || now < retryAfter) return;
      running = true;
      execFile(process.execPath, ["scripts/index.js", "--poll"], {
        cwd: api.context.rootPath, windowsHide: true, timeout: 80000,
      }, (error, stdout, stderr) => {
        running = false;
        if (stdout) console.log(stdout.trim());
        if (stderr) console.warn(stderr.trim());
        if (error) {
          retryAfter = Date.now() + 3600000;
          console.warn("日报更新失败，一小时后重试。", error.message);
        } else {
          completed = hour;
        }
      });
    }
    api.onAfterStartDevServer(() => {
      if (process.env.KNOWAI_DAILY_DISABLED === "1") return;
      check();
      timer = setInterval(check, 60000);
      timer.unref();
    });
    api.onCloseDevServer(() => clearInterval(timer));
  },
};

// 作品应用和旧封面保留在工作区。发布只带使用中的资源和压缩后的配图。
const publishAssets: RsbuildPlugin = {
  name: "knowai-public",
  setup(api) {
    api.onBeforeBuild(() => {
      const source = join(api.context.rootPath, "public");
      const paused = new Set(["translate", "web-design-engineer", "web-video-presentation"]);
      cpSync(source, api.context.distPath, {
        recursive: true,
        filter(file) {
          const path = relative(source, file).split(sep).join("/");
          if (paused.has(path)) return false;
          // 课件目录保留了历次构建的入口，只发布当前 HTML 指向的那一份。
          const entry = path.match(/^([^/]+)\/static\/(?:js|css)\/(index\.\w+\.(?:css|js))(?:\.LICENSE\.txt)?$/);
          if (entry) {
            const html = join(source, entry[1], "index.html");
            return !existsSync(html) || readFileSync(html, "utf8").includes(entry[2]);
          }
          if (!path.startsWith("imgs/")) return true;
          if (path.startsWith("imgs/knowledge/")) return path.endsWith(".webp");
          if (path.startsWith("imgs/site/")) return path === "imgs/site/Illustration-AIK-01.webp";
          if (path.startsWith("imgs/gallery/")) return path.endsWith(".webp");
          if (/^imgs\/(?:data-pipeline|easy-agent|easy-llm-cli|translate|gpt-image-2|web-video-presentation|web-design-skill|beautiful-article-skill|aiday|aitime|skills)\./.test(path)) return false;
          return !/\.png$/i.test(file) || !existsSync(file.replace(/\.png$/i, ".webp"));
        },
      });
    });
  },
};

export default defineConfig({
  server: { publicDir: { name: "public", copyOnBuild: false } },
  dev: {
    // 采集器独立于编译器写入快照。仅为这三类公开资源绕过开发服务器的内存副本。
    setupMiddlewares: [({ unshift }) => {
      unshift((req, res, next) => {
        const path = req.url?.split("?")[0] ?? "";
        if (!/^\/data\/daily\/(?:index\.json|hot\.json|md\/\d{4}-\d{2}-\d{2}\.md)$/.test(path) ||
            (req.method !== "GET" && req.method !== "HEAD")) return next();
        const file = path === "/data/daily/index.json" ? "src/utils/dailyData.json" : path.slice(1);
        readFile(join(process.cwd(), file), (error, data) => {
          res.setHeader("Cache-Control", "no-store");
          if (error) {
            res.statusCode = error.code === "ENOENT" ? 404 : 500;
            res.end();
            return;
          }
          res.setHeader("Content-Type", (file.endsWith(".md") ? "text/markdown" : "application/json") + "; charset=utf-8");
          res.end(req.method === "HEAD" ? undefined : data);
        });
      });
    }],
  },
  plugins: [pluginReact(), daily, publishAssets],
  source: {
    entry: {
      index: "./src/entry.tsx",
    },
  },
  output: {
    // 头版和详情按日期加载同一份日报，无须把全部正文打进 JS。
    copy: [
      { from: "src/utils/dailyData.json", to: "data/daily/index.json" },
      { from: "data/daily/hot.json", to: "data/daily/hot.json", noErrorOnMissing: true },
      { from: "data/daily/md", to: "data/daily/md" },
      { from: "data/timeline/index.json", to: "data/timeline/index.json" },
      { from: "data/nav/sites.json", to: "data/nav/sites.json" },
      { from: "public/imgs/icon.ico", to: "favicon.ico" },
    ],
  },
  html: {
    template: "./src/index.html",
    title: "KnowAI · AI 技术知识库与日报",
  },
  performance: {
    chunkSplit: {
      strategy: "split-by-experience",
    },
  },
});
