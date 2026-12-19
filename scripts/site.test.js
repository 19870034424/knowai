const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const read = file => fs.readFileSync(path.join(__dirname, "../src", file), "utf8");
const sections = ["/", "/ai-knowledge", "/ai-article", "/ai-prompts", "/ai-application", "/ai-daily"];
const paths = file => Array.from(read(file).matchAll(/\bpath:\s*["'](\/[^"']*)["']/g), m => m[1]);

test("主导航、命令面板和页脚的栏目入口一致", () => {
  assert.deepEqual(paths("components/Header.tsx"), sections);
  assert.deepEqual(paths("components/CommandPalette.tsx").sort(), [...sections].sort());
  assert.deepEqual(paths("components/landing/CtaFooter.tsx").sort(), sections.slice(1).sort());
});

test("栏目及详情页均有路由，预加载表不保留孤立入口", () => {
  const app = read("App.tsx");
  const routes = new Set(Array.from(app.matchAll(/<Route\s+path=["']([^"']+)["']/g), m => m[1]));
  const loaders = Array.from(read("routes/lazyPages.ts").matchAll(/["'](\/[^"']+)["']:\s*\(\)\s*=>/g), m => m[1]);
  const details = ["/ai-knowledge/:id", "/ai-article/:id", "/ai-prompts/:id", "/ai-prompts/methodology", "/ai-daily/:date"];
  for (const route of [...sections, ...details, ...loaders, "*"]) {
    assert.ok(routes.has(route), route);
  }
  for (const route of [...sections.slice(1), ...details]) assert.ok(loaders.includes(route), route);
});
