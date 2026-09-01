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
- React Router 7，路由定义在 `src/App.tsx`；Docs / BookChapter / AIDailyDetail 三个路由懒加载拆包（gsap、react-markdown 不进主包）
- gsap（React Bits CardSwap 卡堆动画）、motion（React Bits TrueFocus 聚焦动画）
- 元数据集中在 `src/data/content.ts`；书稿正文在 `src/data/book/` 懒加载；日报正文按需加载（`loadDailyEntries()`，主包不含日报内容）

## 目录约定

- `src/components/` — 可复用组件（Button, Card, PillFilter, Nav, Footer, HotTopics, SearchBar, HeroCard, MarkdownProse, ChapterModal, ScrollToTop, CardSwap, DriftWall, TrueFocus, TermTicker, SectionCards, SkillsSection, FeedbackSection, Icons）
- `src/hooks/` — 通用 hooks（usePageTitle）
- `src/pages/` — 页面级组件，一对一对应路由（`BookChapter` = /docs/:id 章节阅读页）
- `src/data/types.ts` — 共享类型和常量（DailyEntry, CATEGORIES, siteConfig）
- `src/data/content.ts` — 静态数据（作品、bookChapters） + AI 日报 glob 加载器
- `src/data/ai-daily/` — AI 日报条目文件，每天一个 `.ts` 文件，构建时自动收录
- `src/data/book/` — 《深入理解 AI Agent》十章正文（Markdown，路由懒加载独立 chunk），勿手改
- `scripts/new-daily.ts` — 新建日报脚手架（`npx tsx scripts/new-daily.ts`）
- `scripts/extract-book.py` — 从 PDF 重新生成十章数据（`python scripts/extract-book.py`，依赖 pdfplumber）
- 新增页面时：创建 page 组件（含 404 页面 `NotFound`）→ 在 `App.tsx` 添加 Route → 在 Nav 的 links 数组添加导航项

## AI 日报更新方式

> 快速更新：直接说「更新日报到 X 月 X 日」，我会用 `update-daily` skill 自动搜索真实新闻并生成文件（见 `.claude/skills/update-daily/SKILL.md`）。

日报内容以文件为单位存放在 `src/data/ai-daily/`，每个文件是一条日报。新增日报步骤：

1. 运行 `npx tsx scripts/new-daily.ts` 生成当天模板文件
2. 编辑 `src/data/ai-daily/YYYY-MM-DD-dN.ts` 填充内容（标题、摘要、分类、来源链接等）
3. `git commit` + `git push` → 部署时自动构建收录

无需修改任何其他代码。`import.meta.glob` 在构建时自动扫描目录下所有 `.ts` 文件，每个日报是独立 chunk、按需加载；新增较多后可跑 `npx tsx scripts/gen-sitemap.ts` 刷新 sitemap。

## 设计约束

- 背景只用 `#f7f4ed`，禁止纯白 `#ffffff`
- 卡片与底色同色（`bg-cream`），用 `1px solid` 深灰线（`border-charcoal/40`）界定，不加 box-shadow
- 不引入彩色点缀：装饰、徽标只用黑/灰/奶油，黄、橙等彩色一律不用；`.marker` 马克笔高亮为中性灰
- 暗色按钮必须使用 `.btn-inset` 的 inset shadow
- 最大字重 700：标题可用 `font-bold`（700），正文/其它用 `font-semibold`（600）及以下
- 标题 ≥36px 才使用负 letter-spacing
- 链接 hover 使用 opacity 渐变（`hover:opacity-70`），不用下划线

## 当前状态

- AI 日报全面升级：近期热点 + 6 大分类筛选 + 搜索 + AI 编辑点评
- 日报内容以真实 AI 行业新闻为基础，含真实来源链接
- 文件化内容系统：新增日报只需添加一个 `.ts` 文件
- 文档页 = 《深入理解 AI Agent》网页版：16:9 双栏 hero（CardSwap 卡堆）+ 十章卡片 + 站内全文阅读；章节弹窗双栏（左概要/阅读指南，右动态学习资料）。站内全文条目由弹窗自动注入，新增 PPT / 视频 / 文档只需往 `content.ts` 对应章节的 `resources` 数组加一条（kind: ppt/video/article/code/doc，external: true 表示新窗口打开）
- 作品页 = 陈列式布局：奶油 hero（WORKS · 作品陈列标签、马克笔标题、带计数的筛选、作品数卡堆装饰）+ 双列封面卡网格（封面在 `public/covers/`，无封面作品用点阵排版占位）；作品配置 `introUrl` 后「查看详情」新标签页打开 `public/intro/` 下的静态介绍页（如 weibo-monitor，含 screenshots/ 资源）
- 响应式适配完成
- 首页 Hero：主标题「KnowAI」+ 副标题「驾驭大模型，构建智能体」用 TrueFocus 逐词聚焦动画（依赖 motion）
- 首页 Hero 之下：AI 名词滚条（TermTicker）→ 章节入口 Bento 卡（SectionCards）→ 专注方向 6 卡（SkillsSection）→ 提意见深色 CTA（FeedbackSection）→ 三列站点地图页脚（Footer）
- ICP 备案已通过（蒙ICP备2026008389号-1，2026-08-15），备案号已挂 Footer 并链接 beian.miit.gov.cn
- 已上线：`https://knowai.site`（阿里云 ECS Nginx，webroot `/var/www/knowai`，2026-08-16 部署；SSH：root + `D:\桌面\服务器\ljl.pem`；部署 = 本地 `npm run build` → 打包 `dist/` → scp 上传 → 替换 webroot）
- Nginx 配置在服务器 `/etc/nginx/conf.d/default.conf`（本地副本 `D:\桌面\服务器\nginx-default.conf.*`）：index.html 已设 no-cache、`/assets/` 长期缓存，发布后访客无需强刷即可拿到新版
- 公安备案已提交（beian.mps.gov.cn），待审核确认
