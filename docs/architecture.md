# KnowAI 主站架构与维护

安装与本地运行见[项目入口](../readme.md)。根目录构建使用 React 18、HashRouter、Rsbuild 和 Tailwind CSS。`ai-sites/` 中的课件、`ai-app/` 中的独立应用各自维护，根构建不会逐个编译它们。

## 页面与数据

`src/entry.tsx` 处理旧路径并初始化主题。`src/App.tsx` 挂载顶栏、命令面板和路由，未知地址通过通配路由返回首页。首页、知视目录和作品随入口加载。知视封面与其他栏目通过 `src/routes/lazyPages.ts` 按需加载。切换路径时重建 `RouteBoundary`，等待超过 8 秒或加载失败时可刷新当前页面。

| 改动位置 | 数据与页面 |
| --- | --- |
| 首页 | `src/pages/Home.tsx` 组合 `src/components/landing/` 下的首屏、交互演示与页脚。视频和封面在 `public/horizons/`，制作说明见[动画专项文档](../scripts/horizon/README.md)。 |
| 知视 | 概念和课件分别维护在 `src/data/aiKnowledgeConceptData.ts`、`aiKnowledgeVideoData.ts`。`useLearning` 按概念 ID 将进度与收藏保存在浏览器本地。全景图谱、互动课件分别使用 `?view=map` 和 `?view=lessons`，更新课件时核对 `htmlUrl` 和 `public/` 下的产物。 |
| 文章 | `src/data/aiArticleData.ts` 提供目录和 HTML 地址，详情由 `src/pages/AIArticleDetail.tsx` 加载 `public/article/` 的文件。 |
| 提示词 | `src/pages/AIPrompts.tsx` 管理栏目切换。`src/components/prompts/PracticalPromptWorkbench.tsx` 处理变量与自定义提示。系统提示词索引在 `src/data/aiPromptIndex.ts`，详情按选项卡请求 `public/awesome-prompt/` 下的文件。 |
| 作品 | `src/pages/Works.tsx` 链接到独立的 LeiBox。正式环境由 `deploy/leibox.nginx.conf` 映射 `/leibox/`，本地根构建不提供该站点。 |
| 日报 | `src/pages/AIDaily.tsx` 将滚动热点与最新一期合并展示，沿用 `?view=daily` 旧入口。`DailyRecap` 按刊期、原序号及原文链接去重。`?view=archive` 展示归档，详情支持 `#/ai-daily/日期?story=序号`。 |

## 更新与发布边界

- `master` 的推送由 `.github/workflows/deploy.yml` 构建并部署。发布先同步静态资源，最后切换根目录的 `index.html`，保留 `data/daily/` 与旧版带哈希资源。更换服务器时需核对 SSH 主机公钥并同步更新工作流。
- 调整栏目需核对路由和加载表、`Header`、`CommandPalette`、首页卡片及 `CtaFooter`。详情页、交互课件和分享链接有各自的入口，不能仅凭顶栏判断是否在用。
- `scripts/index.js` 调度 `scripts/daily/` 中的订阅解析、事件聚合、出刊及热点快照。热点至少两家独立机构，日报另允许核验过的官方首发。规则与命令见[日报维护说明](../scripts/daily/README.md)。
- `src/hooks/useDailyData.ts` 在可见时刷新热点和索引，间隔分别为 5 和 15 分钟。正文按日期加载。`src/utils/dailyHot.ts` 处理快照校验、动态排序与过期。索引更新和正文渲染相互独立。
- `rsbuild.config.ts` 的 `publishAssets` 按入口 HTML 和图片格式筛选静态文件。`output.copy` 复制日报索引、可选热点快照、Markdown 和其他静态数据。检查发布内容应以新构建的 `dist/` 为准。开发服务器用 `dev.setupMiddlewares` 直接读取日报索引、热点快照和按日期命名的正文，避免返回过期的编译副本。纯前端调试可按入口文档关闭采集。

## 变更验证

1. 在根目录运行 `node --test scripts/site.test.js` 和 `npm run daily:test`。主站未单独安装 TypeScript，已有 TypeScript 6 时运行 `tsc --noEmit`。构建与类型检查相互独立。
2. 运行 `npm run build` 和 `npm run preview`。分别在桌面与手机宽度核对六个栏目、页脚、Ctrl+K 检索与回车跳转、未匹配地址回首页。对比首屏时先暂停视频，再选同一场景。
3. 深链打开一篇文章、一节知视课件、一份系统提示词和一篇日报。验证切换原文与翻译、切换日报期次和单条新闻时正文同步变化。检查快照不可用时的提示，勿把自动采集命令当成离线测试。
