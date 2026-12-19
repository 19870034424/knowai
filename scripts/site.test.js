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
  const immediate = { "/ai-knowledge": "AIKnowledge", "/ai-application": "Works" };
  for (const route of [...sections.slice(1), ...details]) {
    const page = immediate[route];
    if (!page) assert.ok(loaders.includes(route), route);
    else {
      assert.ok(app.includes(`import ${page} from "./pages/${page}"`), route);
      assert.ok(app.includes(`path="${route}" element={<${page} />}`), route);
    }
  }
});

test("知视目录不依赖封面下载，站内 GitHub 入口指向仓库首页", () => {
  assert.doesNotMatch(read("pages/AIKnowledge.tsx"), /from ["'].*\/KnowledgeCovers["']/);
  assert.match(read("routes/lazyPages.ts"), /import\("\.\.\/components\/KnowledgeCovers"\)/);
  assert.ok(read("site.ts").includes('SITE_REPO = "https://github.com/knowai-qiqi/knowai"'));
  for (const file of ["Header.tsx", "CommandPalette.tsx", "landing/CtaFooter.tsx"]) {
    assert.match(read("components/" + file), /(?:href=\{|href: |path: )SITE_REPO/);
  }
});
