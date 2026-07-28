# 个人网站 — AI 协作规则

## 项目定位

个人品牌网站，展示技术文档、AI 行业日报和个人作品。基于 Lovable 暖色调设计系统。

## 启动

```bash
npm run dev
```

开发服务器自动打开浏览器，支持 HMR 热更新。

## 技术要点

- React 19 + TypeScript 6 + Vite 8
- Tailwind CSS 4，自定义主题 tokens 在 `src/index.css` 的 `@theme` 块中
- React Router 7，路由定义在 `src/App.tsx`
- 所有内容数据集中在 `src/data/content.ts`

## 目录约定

- `src/components/` — 可复用组件（Button, Card, PillFilter, Nav, Footer）
- `src/pages/` — 页面级组件，一对一对应路由
- `src/data/` — 静态数据和类型定义
- 新增页面时：创建 page 组件 → 在 `App.tsx` 添加 Route → 在 Nav 的 links 数组添加导航项

## 设计约束

- 背景只用 `#f7f4ed`，禁止纯白 `#ffffff`
- 卡片用 `1px solid #eceae4` border 界定，不加 box-shadow
- 暗色按钮必须使用 `.btn-inset` 的 inset shadow
- 最大字重 600，禁用 700+
- 标题 ≥36px 才使用负 letter-spacing
- 链接 hover 使用 opacity 渐变（`hover:opacity-70`），不用下划线

## 当前状态

- 四个页面完成，响应式适配完成
- 内容为 mock 数据，正式上线前替换 `src/data/content.ts`
- 设计规范和实现计划见 `docs/superpowers/`
