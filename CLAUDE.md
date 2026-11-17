# KnowAI — AI 协作规则

## 项目定位

个人品牌网站，展示《深入理解 AI Agent》系列文档和实战作品。基于 Lovable 暖色调设计系统。

## 启动

```bash
npm run dev
```

开发服务器自动打开浏览器，支持 HMR 热更新。

## 技术要点

- React 19 + TypeScript 6 + Vite 8
- Tailwind CSS 4，自定义主题 tokens 在 `src/index.css` 的 `@theme` 块中
- React Router 7，路由定义在 `src/App.tsx`；Docs / BookChapter 两个路由懒加载拆包（gsap、react-markdown 不进主包）
- gsap（React Bits CardSwap 卡堆动画）；TrueFocus 为纯 CSS 变体实现，无动画库依赖
- 字体：思源黑体可变字重（`@fontsource-variable/noto-sans-sc`），在 `main.tsx` 异步加载、由 `index.css` 的 `--font-family-sans` 应用；首屏先用系统字体，思源黑体按 unicode-range 加载对应分片
- 元数据集中在 `src/data/content.ts`（projects + bookChapters）；书稿正文在 `src/data/book/` 懒加载
- 稳定性：顶层 `ErrorBoundary` 兜住渲染异常；`src/utils/chunk.ts` 让部署后旧页面的失效 chunk 自动整页刷新一次自愈

## 目录约定

- `src/components/` — 可复用组件（Button, PillFilter, Nav, Footer, MarkdownProse, ChapterModal, ScrollToTop, CardSwap, DriftWall, TrueFocus, TermTicker, SectionCards, SkillsSection, FeedbackSection, ErrorBoundary, Icons）
- `src/hooks/` — 通用 hooks（usePageTitle）
- `src/utils/` — chunk 加载自愈工具
- `src/pages/` — 页面级组件，一对一对应路由（`BookChapter` = /docs/:id 章节阅读页）
- `src/data/types.ts` — 共享类型和常量（Project, GuidePart/GuideArticle, siteConfig）
- `src/data/content.ts` — 静态数据（作品 projects、《AI Agent 构建指南》目录 guideParts/guideArticles）
- `src/data/book/` — `build-guide-NN.md` = 指南系列正文（NN 为篇号，路由懒加载独立 chunk）；`chapter-*.ts` 为《深入理解 AI Agent》原书数据存档，站点已不引用、不进构建，保留备用
- `scripts/sync-guide.mjs` — **飞书 → 站内全量同步**：`node scripts/sync-guide.mjs` 拉取 wiki《AI Agent 构建指南》全部篇目正文到 `src/data/book/build-guide-NN.md`，配图下载到 `public/guide-img/` 并本地化引用（依赖 lark-cli 已 `--as user` 登录）
- `scripts/gen-sitemap.ts` — 重新生成 sitemap（`npx tsx scripts/gen-sitemap.ts`，路由/作品变更后跑一次）
- 新增页面时：创建 page 组件（含 404 页面 `NotFound`）→ 在 `App.tsx` 添加 Route → 在 Nav 的 links 数组添加导航项

## 设计约束

- 背景只用 `#f7f4ed`，禁止纯白 `#ffffff`
- 卡片与底色同色（`bg-cream`），用 `1px solid` 深灰线（`border-charcoal/40`）界定，不加 box-shadow
- 不引入彩色点缀：装饰、徽标只用黑/灰/奶油，黄、橙等彩色一律不用；`.marker` 马克笔高亮为中性灰。**唯一豁免**：全景图组件 `PanoramaGraph`（低饱和暖色泳道主题色 + 关系连线语义色，参考 mmh1.top 全景视图，站主 2026-09 确认）
- 暗色按钮必须使用 `.btn-inset` 的 inset shadow
- 最大字重 700：标题可用 `font-bold`（700），正文/其它用 `font-semibold`（600）及以下
- 标题 ≥36px 才使用负 letter-spacing
- 链接 hover 使用 opacity 渐变（`hover:opacity-70`），不用下划线

## 当前状态

- 文档页 = 《AI Agent 构建指南》系列目录（11 部分 × 36 篇，与飞书系列文档同步）：hero 左文案右 **Lanyard 物理吊牌**（three.js + rapier，挂绳垂下的 3D 工牌可拖拽甩动；卡面由 `scripts/gen-card-faces.mjs` 生成，文案改动后重跑该脚本；独立 lazy chunk 不进首屏）+ 部分速览锚点条；篇目卡片点击弹**双栏资料弹窗**（左：所属部分+导读；右：学习资料——文章阅读恒定注入，PPT / 视频 / 代码等往该篇 `resources` 数组加一条即可，kind: article/ppt/video/code/doc，external: true 新窗口打开）；正文页 /docs/:num 读 `build-guide-NN.md`（含本地化配图 /guide-img/）。**飞书内容更新后跑一次 `node scripts/sync-guide.mjs` 即全站同步**；篇一的配套 PPT 讲义在 `public/build-guide/01/`
- 全景图 = `PanoramaGraph` 图谱视图（/panorama 独立页与文档页原地切换共用）：8 条主题色泳道 + 胶囊概念节点 + 跨线关联；数据在 `src/data/panorama.ts`（`color` 泳道主题色、`core` 核心概念、`row` 蛇形第二行、`LINKS[].type` 六种关系语义、`RELATION_META` 关系色）。悬停/点按概念浮出释义并按关系类型点亮关联曲线；跨线关联默认隐藏、悬停才画出（同参考站）
- 3D 依赖（three/@react-three/fiber/drei/rapier/meshline）只在文档页桌面宽度且允许动态效果时加载。吊牌加载期间和减少动态模式下使用静态卡面；react 需锁 `~19.2.0`（fiber 9 的 peer 上限），勿升 19.3+
- 作品页 = 陈列式布局：奶油 hero + 双列封面卡网格（封面在 `public/covers/`，无封面作品用点阵排版占位）；作品配置 `introUrl` 后「查看详情」新标签页打开 `public/intro/` 下的静态介绍页（如 weibo-monitor，含 screenshots/ 资源）
- 作品三 =「樱花山谷 Sakura River Valley」（id `sakura-valley`）：Three.js 实时 3D 场景静态子站，整包放在 `public/boat/`（线上 `/boat/`），`introUrl: "/boat/"` 直接新标签打开场景本身。注意：`boat/assets/*.gz` 是应用层 gzip、由场景 JS 自行解压，**服务端不能对这些文件设 `Content-Encoding: gzip`**（现 Nginx 无 gzip_static、gzip_types 不含 octet-stream，天然安全，改 Nginx 时勿破坏）；`public/` 已加入 oxlint 忽略（`--ignore-pattern public/`），子站文件勿被格式化/改写
- 首页 Hero：主标题「KnowAI」+ 副标题「驾驭大模型，构建智能体」TrueFocus 逐词聚焦动画（纯 CSS）
- 首页 Hero 之下：AI 名词滚条（TermTicker）→ 文档/作品双入口大卡（SectionCards）→ 专注方向 6 卡（SkillsSection）→ 提意见深色 CTA（FeedbackSection）→ 两列链接页脚（Footer）
- 响应式适配完成
- ICP 备案已通过（蒙ICP备2026008389号-1，2026-08-15），备案号已挂 Footer 并链接 beian.miit.gov.cn
- 已上线：`https://knowai.site`（阿里云 ECS Nginx，webroot `/var/www/knowai`）。**部署已自动化**：push master 即触发 GitHub Actions（`.github/workflows/deploy.yml`）自动 lint + build + rsync 到服务器（保留 `_stats/`）；SSH 密钥/主机在仓库 Secrets（DEPLOY_SSH_KEY / DEPLOY_HOST / DEPLOY_USER），服务器登录凭据只保存在本地私人位置，不写入本仓库
- 本机到 GitHub 连接不稳定：push 失败时走「服务器中转」——本地 `git bundle create /tmp/x.bundle master` → scp 到服务器 → 服务器上 `git clone --bare /tmp/x.bundle /tmp/r.git && cd /tmp/r.git && git remote set-url origin "ssh://git@ssh.github.com:443/19870034424/knowai.git"` → `GIT_SSH_COMMAND="ssh -i /root/.ssh/knowai_github_ed25519 -o IdentitiesOnly=yes" git push origin master`（服务器已持有仓库可写部署密钥 `knowai_github_ed25519`，走 ssh.github.com:443；密钥注册/管理走 api.github.com，服务器可直连）
- 访问统计（第一方、无 cookie）：前端路由变化时向 `/_/pv<路径>.gif` 发空请求（`App.tsx` 的 PageViewBeacon），Nginx 记入独立 `pv.log`，服务器每小时用 GoAccess 生成报表，地址存于本地 `D:\桌面\服务器\knowai-stats-url.txt`
- Nginx 配置在服务器 `/etc/nginx/conf.d/default.conf`（本地副本 `D:\桌面\服务器\nginx-default.conf.*`）：index.html 已设 no-cache、`/assets/` 长期缓存、gzip 静态压缩 + HTTP/2 已开启，发布后访客无需强刷即可拿到新版
- 公安备案已提交（beian.mps.gov.cn），待审核确认
- 提示词（`/prompts`）提供可复制的提示词模板。AI 日报（`/ai-daily`）收录 `src/data/ai-daily/` 中的历史条目，提供分类、搜索与详情页。
