# KnowAI — 驾驭大模型，构建智能体

综合型个人品牌网站，基于 Lovable 设计系统（暖色调 cream 风格）。

## 运行

```bash
npm install
npm run dev      # 开发服务器
npm run build    # 生产构建
npm run preview  # 预览生产构建
```

## 技术栈

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4（自定义 Lovable 设计 tokens）
- React Router 7
- gsap（CardSwap 卡堆动画）+ motion（TrueFocus 聚焦动画）

## 目录结构

```
src/
├── components/     # Nav, Footer, Button, Card, PillFilter, HotTopics, SearchBar, HeroCard, MarkdownBody, ScrollToTop, CardSwap, TrueFocus, SectionCards, SkillsSection, FeedbackSection, Icons
├── pages/          # Home, Docs, BookChapter, AIDaily, AIDailyDetail, Works, WorkDetail, NotFound
├── data/
│   ├── types.ts    # 共享类型与常量
│   ├── content.ts  # 静态数据（作品、bookChapters） + AI 日报 glob 加载器
│   ├── ai-daily/   # ★ 日报条目文件（每天一个 .ts，构建时自动收录）
│   └── book/       # 《深入理解 AI Agent》十章正文（懒加载，勿手改）
├── App.tsx         # 路由入口
└── index.css       # Tailwind + Lovable 设计 tokens
scripts/
├── new-daily.ts    # 新建日报脚手架
└── extract-book.py # 从 PDF 重新生成十章数据（pdfplumber）
```

## AI 日报 — 添加新内容

```bash
npx tsx scripts/new-daily.ts       # 生成当天模板
# 编辑 src/data/ai-daily/YYYY-MM-DD-dN.ts
git add . && git commit -m "add daily" && git push
```

构建时 `import.meta.glob` 自动扫描 `ai-daily/` 目录，无需修改其他文件。

## 设计规范

现役约束见 `CLAUDE.md` 的「设计约束」；`docs/superpowers/specs/2026-07-30-ai-daily-upgrade-design.md` 是 2026-07-30 日报升级的历史设计文档。

- 背景色：`#f7f4ed` (cream)
- 主文字：`#1c1c1c` (charcoal)
- 辅助文字：`#5f5f5d` (muted)
- 边框：卡片黑线 `rgba(28,28,28,0.4)`；浅色分隔 `#eceae4`
- 所有灰色通过 `#1c1c1c` 的不同 opacity 派生
- 按钮：暗色带 inset shadow / ghost 描边
- 卡片：border 界定，无 box-shadow

## 当前状态

- AI 日报页面全面升级：近期热点 + 6 大分类筛选 + 搜索 + 编辑点评
- 日报内容基于真实 AI 行业新闻，含真实来源链接
- 文件化内容系统：新增日报只需添加一个 `.ts` 文件到 `src/data/ai-daily/`
- 文档页为《深入理解 AI Agent》网页版：十章站内全文阅读（`/docs/:id`）
- 作品页：真实作品案例大卡（DocMind、行业信息助手、update-daily）+ 占位小卡
- 首页：AI 名词滚条 + 章节入口 Bento 卡 + 专注方向 6 卡 + 提意见深色 CTA + 三列页脚
- 响应式适配（768px 断点）
