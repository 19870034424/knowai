# KnowAI — 驾驭大模型，构建智能体

个人品牌网站：《深入理解 AI Agent》系列文档 + 实战作品。基于 Lovable 设计系统（暖色调 cream 风格）。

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
- gsap（CardSwap 卡堆动画）；TrueFocus / DriftWall / TermTicker 均为无依赖或纯 CSS 动画

## 目录结构

```
src/
├── components/     # Nav, Footer, Button, PillFilter, MarkdownProse, ChapterModal, ScrollToTop, CardSwap, DriftWall, TrueFocus, TermTicker, SectionCards, SkillsSection, FeedbackSection, ErrorBoundary, Icons
├── pages/          # Home, Docs, BookChapter, Works, WorkDetail, NotFound
├── data/
│   ├── types.ts    # 共享类型与常量
│   ├── content.ts  # 静态数据（作品、指南目录）
│   └── book/       # build-guide-NN.md 指南正文（懒加载）；chapter-*.ts 原书存档
├── utils/          # chunk 加载自愈（部署后旧页面自动刷新一次）
├── App.tsx         # 路由入口
└── index.css       # Tailwind + Lovable 设计 tokens
scripts/
├── extract-book.py # 从 PDF 重新生成十章数据（pdfplumber）
└── gen-sitemap.ts  # 重新生成 sitemap（路由/作品变更后跑一次）
```

## 维护

- 新增作品：在 `src/data/content.ts` 的 `projects` 数组加一条；封面放 `public/covers/`（建议 WebP）
- 新增指南正文：往 `src/data/book/` 放 `build-guide-NN.md`（NN = 篇号），目录自动标记「已上线」
- 路由/作品变更后：`npx tsx scripts/gen-sitemap.ts` 刷新 sitemap
- 发布：push master 即自动部署（GitHub Actions：lint + build + rsync 到服务器）

## 设计规范

现役约束见 `CLAUDE.md` 的「设计约束」。

- 背景色：`#f7f4ed` (cream)
- 主文字：`#1c1c1c` (charcoal)
- 辅助文字：`#5f5f5d` (muted)
- 边框：卡片黑线 `rgba(28,28,28,0.4)`；浅色分隔 `#eceae4`
- 所有灰色通过 `#1c1c1c` 的不同 opacity 派生
- 按钮：暗色带 inset shadow / ghost 描边
- 卡片：border 界定，无 box-shadow
