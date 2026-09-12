// 生成 public/sitemap.xml：核心页面 + 十个章节 + 作品详情页。
// 路由或作品变更后重跑 `npx tsx scripts/gen-sitemap.ts` 刷新。
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { projects } from "../src/data/content";

const BASE = "https://knowai.site";
const root = dirname(import.meta.dirname);

const chapters = Array.from({ length: 10 }, (_, i) => ({
  path: `/docs/${String(i + 1).padStart(2, "0")}`,
  priority: "0.7",
}));

const urls: { path: string; priority: string }[] = [
  { path: "/", priority: "1.0" },
  { path: "/docs", priority: "0.9" },
  { path: "/works", priority: "0.8" },
  ...chapters,
  ...projects.map((p) => ({ path: `/works/${p.id}`, priority: "0.6" })),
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
