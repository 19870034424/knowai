/**
 * 新建 AI 日报条目脚手架
 *
 * 用法：
 *   npx tsx scripts/new-daily.ts
 *
 * 会在 src/data/ai-daily/ 下生成一个模板文件，修改内容后提交即可上线。
 * 每天只需创建一个新的 .ts 文件，Vite 构建时自动收录。
 *
 * 如果需要 AI 辅助生成内容，将此文件内容粘贴到 Claude/ChatGPT 中，
 * 要求其根据当日 AI 新闻填充 fields。
 */

import * as fs from "fs";
import * as path from "path";

const TEMPLATE = `import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "ID_PLACEHOLDER",           // 格式: YYYY-MM-DD-n（如 2026-07-31-d1）
  issue: 0,                       // 期号
  date: "DATE_PLACEHOLDER",       // YYYY-MM-DD
  category: "industry",           // model | product | industry | safety | research | tools
  isHot: false,                   // 是否放入"近期热点"
  hotScore: undefined,            // 热度分（热点条目建议 60-99）
  title: "",
  excerpt: "",
  tags: [],
  sources: [
    { name: "", url: "" },
  ],
  editorComment: "",              // 编辑点评（热点条目填写）
  body: \`## 标题

正文内容，支持 **Markdown** 格式。

> 引用块
\`,
};

export default entry;
`;

const today = new Date();
const dateStr = today.toISOString().slice(0, 10);
const dir = path.resolve(import.meta.dirname, "..", "src", "data", "ai-daily");

// 确保目录存在
fs.mkdirSync(dir, { recursive: true });

// 查找当天已有文件数
const existing = fs.readdirSync(dir).filter((f) => f.startsWith(dateStr));
const seq = existing.length + 1;
const filename = `${dateStr}-d${seq}.ts`;
const filepath = path.join(dir, filename);

const content = TEMPLATE
  .replace("ID_PLACEHOLDER", `${dateStr}-d${seq}`)
  .replace("DATE_PLACEHOLDER", dateStr);

fs.writeFileSync(filepath, content, "utf-8");
console.log(`✅ 已创建: src/data/ai-daily/${filename}`);
console.log("   编辑此文件填充内容后提交即可。");
