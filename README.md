# 个人网站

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

## 目录结构

```
src/
├── components/     # Nav, Footer, Button, Card, PillFilter, HotTopics, SearchBar
├── pages/          # Home, Docs, DocDetail, AIDaily, AIDailyDetail, Works, WorkDetail
├── data/content.ts # 所有页面内容数据（含 AI 日报分类/热点/信源）
├── App.tsx         # 路由入口
└── index.css       # Tailwind + Lovable 设计 tokens
```

## 设计规范

完整设计系统见 `docs/superpowers/specs/2026-07-29-personal-website-design.md`。

- 背景色：`#f7f4ed` (cream)
- 主文字：`#1c1c1c` (charcoal)
- 辅助文字：`#5f5f5d` (muted)
- 边框：`#eceae4` (light) / `rgba(28,28,28,0.4)` (interactive)
- 所有灰色通过 `#1c1c1c` 的不同 opacity 派生
- 按钮：暗色带 inset shadow / ghost 描边
- 卡片：border 界定，无 box-shadow

## 当前状态

- AI 日报页面全面升级：热点区 + 分类筛选 + 搜索 + AI 编辑点评
- 响应式适配（768px 断点）
- 内容使用 mock 数据，修改 `src/data/content.ts` 即可替换
