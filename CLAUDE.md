# KnowAI — AI 协作规则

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

- `src/components/` — 可复用组件（Button, Card, PillFilter, Nav, Footer, HotTopics, SearchBar）
- `src/pages/` — 页面级组件，一对一对应路由
- `src/data/types.ts` — 共享类型和常量（DailyEntry, CATEGORIES, siteConfig）
- `src/data/content.ts` — 静态数据（文档、作品） + AI 日报 glob 加载器
- `src/data/ai-daily/` — AI 日报条目文件，每天一个 `.ts` 文件，构建时自动收录
- `scripts/new-daily.ts` — 新建日报脚手架（`npx tsx scripts/new-daily.ts`）
- 新增页面时：创建 page 组件 → 在 `App.tsx` 添加 Route → 在 Nav 的 links 数组添加导航项

## AI 日报更新方式

日报内容以文件为单位存放在 `src/data/ai-daily/`，每个文件是一条日报。新增日报步骤：

1. 运行 `npx tsx scripts/new-daily.ts` 生成当天模板文件
2. 编辑 `src/data/ai-daily/YYYY-MM-DD-dN.ts` 填充内容（标题、摘要、分类、来源链接等）
3. `git commit` + `git push` → 部署时自动构建收录

无需修改任何其他代码。`import.meta.glob` 在构建时自动扫描目录下所有 `.ts` 文件。

## 设计约束

- 背景只用 `#f7f4ed`，禁止纯白 `#ffffff`
- 卡片用 `1px solid #eceae4` border 界定，不加 box-shadow
- 暗色按钮必须使用 `.btn-inset` 的 inset shadow
- 最大字重 600，禁用 700+
- 标题 ≥36px 才使用负 letter-spacing
- 链接 hover 使用 opacity 渐变（`hover:opacity-70`），不用下划线

## 当前状态

- AI 日报全面升级：近期热点 + 6 大分类筛选 + 搜索 + AI 编辑点评
- 日报内容以真实 AI 行业新闻为基础，含真实来源链接
- 文件化内容系统：新增日报只需添加一个 `.ts` 文件
- 响应式适配完成
- 设计规范和实现计划见 `docs/superpowers/`
