// 生成 public/sitemap.xml：核心页面 + 章节篇目 + 作品详情页。
// 路由或作品变更后重跑 `npx tsx scripts/gen-sitemap.ts` 刷新。
// 注意：不 import src/data/content.ts（其中的 import.meta.glob 仅在 Vite 内可用），
// 改为正则提取作品 id。
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const BASE = "https://knowai.site";
const root = dirname(import.meta.dirname);

const content = readFileSync(join(root, "src", "data", "content.ts"), "utf8");
const projectsSlice = content.slice(
  content.indexOf("export const projects"),
  content.indexOf("export const guideParts")
);
const projectIds = [...projectsSlice.matchAll(/id: "([^"]+)"/g)].map((m) => m[1]);

const chapters = Array.from({ length: 36 }, (_, i) => ({
  path: `/docs/${String(i + 1).padStart(2, "0")}`,
  priority: "0.7",
}));

const urls: { path: string; priority: string }[] = [
  { path: "/", priority: "1.0" },
  { path: "/docs", priority: "0.9" },
  { path: "/panorama", priority: "0.8" },
  { path: "/prompts", priority: "0.8" },
  { path: "/ai-daily", priority: "0.8" },
  { path: "/works", priority: "0.8" },
  ...chapters,
  ...projectIds.map((id) => ({ path: `/works/${id}`, priority: "0.6" })),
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
console.log(`sitemap.xml: ${urls.length} urls（含 ${projectIds.length} 个作品）`);
