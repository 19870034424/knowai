// 子站独立构建会重写 index.html。在主站启动和发布前，只给概念目录接入阅读主题。
const { existsSync, readFileSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");
const postcss = require("postcss");
const load = require("jiti")(__filename);
const { aiKnowledgeConceptData } = load("../src/data/aiKnowledgeConceptData.ts");
const { fontFamily } = require("../tailwind.config.js").theme.extend;
const root = join(__dirname, "..");
const read = file => readFileSync(file, "utf8");

function update(file, next, previous) {
  if (previous !== next) writeFileSync(file, next);
}

// 独立窗口也使用主站的明暗变量。避免引入全站 Tailwind、首页动画和路由样式。
const source = postcss.parse(read(join(root, "src/entry.css")));
const rules = source.nodes.filter(node =>
  node.type === "rule" && (node.selector === ":root" || node.selectors.includes('[data-theme="dark"]'))
);
if (rules.length !== 2) throw Error("请核对主站明暗主题选择器");
const tokens = rules.map(rule => {
  const lines = rule.nodes.filter(n => n.type === "decl" && (n.prop.startsWith("--") || n.prop === "color-scheme"))
    .map(n => `  ${n.prop}: ${n.value};`);
  if (rule.selector === ":root") {
    lines.push(`  --reader-sans: ${fontFamily.sans.join(", ")};`, `  --reader-mono: ${fontFamily.mono.join(", ")};`);
  }
  return `${rule.selector} {\n${lines.join("\n")}\n}`;
});
const tokenPath = join(root, "public/concept-tokens.css");
const css = "/* 由 scripts/prepare-concepts.js 从主站主题和字体配置生成。 */\n" + tokens.join("\n") + "\n";
update(tokenPath, css, existsSync(tokenPath) ? read(tokenPath) : "");

for (const { id, htmlUrl } of aiKnowledgeConceptData) {
  if (!/^[a-z0-9-]+$/.test(id) || !/^\/[a-z0-9-]+\/index\.html$/.test(htmlUrl)) {
    throw Error(`无效的概念入口 ${id}: ${htmlUrl}`);
  }
  const file = join(root, "public", htmlUrl);
  const html = read(file);
  if (!html.includes("</head>")) throw Error(`缺少 head: ${htmlUrl}`);
  const tags = [
    '<!--knowai-reader-->',
    `<script src="/concept-reader.js" data-concept="${id}"></script>`,
    '<link rel="stylesheet" href="/fonts/local.css">',
    '<link rel="stylesheet" href="/concept-tokens.css">',
    '<link rel="stylesheet" href="/concept-reader.css">',
    '<!--/knowai-reader-->',
  ].join("");
  const clean = html.replace(/<!--knowai-reader-->[\s\S]*?<!--\/knowai-reader-->/g, "");
  update(file, clean.replace("</head>", tags + "</head>"), html);
}
