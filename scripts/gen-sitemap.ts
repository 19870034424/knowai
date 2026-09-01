// 生成 public/sitemap.xml：核心页面 + 十个章节 + 全部日报条目。
// 新增日报后重跑 `npx tsx scripts/gen-sitemap.ts` 即可刷新（daily id = 文件名去 .ts）。
import { readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const BASE = "https://knowai.site";
const root = dirname(import.meta.dirname);
const dailyDir = join(root, "src", "data", "ai-daily");

const dailyIds = readdirSync(dailyDir)
  .filter((f) => f.endsWith(".ts"))
  .map((f) => f.replace(/\.ts$/, ""));
const chapters = Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(2, "0"));

const urls: { path: string; priority: string }[] = [
  { path: "/", priority: "1.0" },
  { path: "/docs", priority: "0.9" },
  { path: "/ai-daily", priority: "0.9" },
  { path: "/works", priority: "0.8" },
  ...chapters.map((num) => ({ path: `/docs/${num}`, priority: "0.7" })),
  ...dailyIds.map((id) => ({ path: `/ai-daily/${id}`, priority: "0.6" })),
];

const today = new Date().toISOString().slice(0, 10);
const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls
    .map(
      (u) =>
        `  <url><loc>${BASE}${u.path}</loc><lastmod>${today}</lastmod><priority>${u.priority}</priority></url>`
    )
    .join("\n") +
  `\n</urlset>\n`;

writeFileSync(join(root, "public", "sitemap.xml"), xml);
console.log(`sitemap.xml: ${urls.length} urls`);
