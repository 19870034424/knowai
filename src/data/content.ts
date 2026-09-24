import type { Project, GuidePart, GuideArticle, GuideResource } from "./types";

export type { Project } from "./types";
export { siteConfig } from "./types";
// 作品集（静态数据）
export const projects: Project[] = [
  {
    id: "weibo-monitor",
    title: "微博热搜实时监控系统",
    description:
      "全自动的微博热搜采集、分析与可视化系统：常驻服务每 15 分钟自动爬取热搜榜单，自动完成聚类、预测、情感、异常检测等全部分析，Vue 3 前端实时呈现结果，并支持基于大模型的智能问答。",
    longDescription:
      "一个全自动的微博热搜监控与分析系统：常驻服务每 15 分钟自动爬取热搜榜单并自动重跑完整分析流水线——聚类、趋势预测、情感分析、词频词云、异常检测——结果经 FastAPI 输出、Vue 3 前端实时呈现，全程零人工干预。\n\n工程上采用「爬虫 → CSV 存储 → 分析流水线 → API → 前端」的一体化闭环：API 服务内置后台线程定时触发爬取与分析，data_service.py 统一定义所有数据口径。分析端用 scikit-learn 做 K-Means 生命周期聚类（轮廓系数自动寻优 K）、XGBoost 做上榜趋势预测、SnowNLP 做话题标题情感打分，并以统计法 + 孤立森林检测热度异常与爆款话题；智能问答基于当前热搜数据接入 Qwen 大模型。\n\n七个功能页面覆盖实时热搜、情感、词频、聚类、预测、异常与问答。项目也坦诚标注了边界：情感分析的对象是话题标题而非网友评论，预测指标在数据积累初期会偏高——把局限写清楚，也是这个系统的一部分。",
    category: "AI 工具",
    tags: ["Python", "FastAPI", "Vue 3", "XGBoost", "Qwen"],
    image: "/covers/weibo-monitor.webp",
    introUrl: "/intro/weibo-monitor.html",
    links: { source: "https://github.com/19870034424/weibo-hotsearch-analysis" },
  },
  {
    id: "zhixueban",
    title: "智学伴 DocMind · RAG 智能教学辅助平台",
    description:
      "上传教材课件，自动解析建库：知识图谱、批判性阅读报告、可溯源多轮问答与 ReAct Agent 深度问答。",
    longDescription:
      "面向教学场景独立设计开发的全栈 RAG 平台，围绕教学文档「章节层级复杂、概念密度高、长文档跨章节检索难、AI 回答不可信」四大痛点做系统性工程落地。\n\n核心能力：MinerU 离线解析 PDF/DOCX/PPTX/MD（公式与表格还原率 95%+，完整保留标题路径与页码）；自研三层混合检索——bge-m3 向量 + BM25 双路召回、RRF 融合、bge-reranker CrossEncoder 精排（GPU 端到端 0.1s）；幻觉控制——输入消毒、三种不确定性处理规则、回答强制以 [片段N] 标注出处并高亮原文；「评估 → 拆解 → 批判 → 指南」四步流程的批判性阅读报告；内置 6 个工具、最多 8 轮循环的 ReAct Agent 深度问答。\n\n生产级工程化：SQLite 任务队列状态机（原子认领、并发限流、超时熔断、失败重试）、request_id 全链路可观测 + JSONL 指标打点、LLM 统一容错层（超时重试、降级回退、每日 token 预算）；检索质量用 MRR / Recall@5 / NDCG / MAP 系统评估，125 项测试全部通过。",
    category: "AI 工具",
    tags: ["RAG", "FastAPI", "Milvus", "React", "知识图谱"],
    image: "/covers/zhixueban.webp",
    introUrl: "/intro/zhixueban.html",
    links: { source: "https://github.com/19870034424/DocMind" },
  },
  {
    id: "sakura-valley",
    title: "Sakura River Valley · 樱花山谷",
    description:
      "可交互的实时 3D 河谷场景：晨雾河面、樱花与古寺，可驾船漫游、拖拽环视，昼夜天气实时变化。原公开场景的完整本地化副本，45 个模型贴图全部自托管。",
    longDescription:
      "一个可以坐进去的实时 3D 场景：封建时代东亚的 Mountain River Valley，晨雾未散的河面、两岸樱林与古寺宝塔。登上一叶乌篷船，WASD / 方向键撑船漫游，鼠标拖拽环视、滚轮推拉镜头，按住 T 加速昼夜流转，M 开关环境音——水面反射、体积雾、飘落花瓣全部实时渲染，不是截图，也不是视频背景。\n\n工程上，这是原站公开前端构建的完整本地独立副本：45 个模型与贴图资源（Poly Haven CC0 扫描与贴图）全部本地化自托管，模型数据以应用层 gzip 打包、由场景脚本在浏览器内自行解压（服务端不能对这些 .gz 设 Content-Encoding）；asset-manifest.json 记录每个文件的大小与 SHA-256 校验值；配套零依赖的本地服务、资源校验与静态构建脚本。整个场景作为一个静态子站接入本站 /boat/ 路径，无需任何服务端逻辑。\n\n场景基于 three.js（MIT）构建，贴图与扫描素材来自 Poly Haven（CC0）；原站场景代码及其他素材的权利仍归相应作者，此副本未对其重新授权，仅作个人展示与学习用途。",
    category: "3D 场景",
    tags: ["Three.js", "WebGL", "GLSL", "程序化生成"],
    image: "/covers/sakura-valley.webp",
    introUrl: "/boat/",
  },
];

// 《AI Agent 构建指南》系列目录（11 部分 × 36 篇，与飞书系列文档一致）。
// 正文文件为 src/data/book/build-guide-NN.md：放入文件即自动「已上线」，无需改代码。
const rawParts: { num: string; title: string; articles: { num: string; cn: string; title: string; summary?: string; resources?: GuideResource[] }[] }[] = [
  {
    num: "01",
    title: "开篇 · 公式与 Harness",
    articles: [
      { num: "01", cn: "篇一", title: "拆解 Agent 的核心公式：大脑、眼睛与手脚", summary: "Agent = LLM + 上下文 + 工具：三大组件如何拼成一个最小可用的 Agent，以及让它们可靠运转起来的 Harness 工程。", resources: [{ kind: "ppt", label: "PPT 演示稿", desc: "图文演示 · 新窗口打开", url: "/build-guide/01/index.html", external: true }] },
      { num: "02", cn: "篇二", title: "Harness 工程——让 Agent 可靠地跑起来" },
    ],
  },
  {
    num: "02",
    title: "上下文工程",
    articles: [
      { num: "03", cn: "篇三", title: "上下文工程：Agent 如何调用大模型" },
      { num: "04", cn: "篇四", title: "KV Cache 友好的上下文设计" },
      { num: "05", cn: "篇五", title: "提示工程：优化系统提示词" },
      { num: "06", cn: "篇六", title: "动态提示词与 Agent Skills" },
      { num: "07", cn: "篇七", title: "Agent 状态栏：给模型一块仪表盘" },
      { num: "08", cn: "篇八", title: "上下文压缩：当历史太长时" },
    ],
  },
  {
    num: "03",
    title: "记忆与知识库",
    articles: [
      { num: "09", cn: "篇九", title: "用户记忆：让 Agent 跨会话认识你" },
      { num: "10", cn: "篇十", title: "RAG 基础：构建知识获取管道" },
      { num: "11", cn: "篇十一", title: "知识组织：从扁平文本到智能体化 RAG" },
    ],
  },
  {
    num: "04",
    title: "工具",
    articles: [
      { num: "12", cn: "篇十二", title: "工具设计原则：从粒度到描述的艺术" },
      { num: "13", cn: "篇十三", title: "感知、执行、协作：三类工具实战" },
      { num: "14", cn: "篇十四", title: "事件驱动的异步 Agent" },
      { num: "15", cn: "篇十五", title: "主动工具发现：让 Agent 按需查阅" },
    ],
  },
  {
    num: "05",
    title: "Coding Agent 与代码元能力",
    articles: [
      { num: "16", cn: "篇十六", title: "Coding Agent：核心能力与整体流程" },
      { num: "17", cn: "篇十七", title: "Coding Agent 的 Harness：错误恢复与工具设计" },
      { num: "18", cn: "篇十八", title: "代码作为元能力：从思考工具到生成式 UI" },
    ],
  },
  {
    num: "06",
    title: "评估",
    articles: [
      { num: "19", cn: "篇十九", title: "评估入门：环境、数据集与可验证性" },
      { num: "20", cn: "篇二十", title: "指标、LLM-as-a-Judge 与模型选型" },
      { num: "21", cn: "篇廿一", title: "统计显著性、可观测性与系统改进" },
      { num: "22", cn: "篇廿二", title: "生产级评估：消融、AB 测试与仿真环境" },
    ],
  },
  {
    num: "07",
    title: "后训练",
    articles: [
      { num: "23", cn: "篇廿三", title: "后训练全景：预训练、SFT 与 RL" },
      { num: "24", cn: "篇廿四", title: "SFT 实践与 SFT/RL 路线选择" },
      { num: "25", cn: "篇廿五", title: "RLHF、算法比较与数据环境" },
      { num: "26", cn: "篇廿六", title: "多轮 RL：信用分配、奖励设计与工具调用" },
    ],
  },
  {
    num: "08",
    title: "持续进化",
    articles: [
      { num: "27", cn: "篇廿七", title: "持续进化：从轨迹信号到四种更新方式" },
      { num: "28", cn: "篇廿八", title: "持续进化闭环：验证、发布与知识生命周期" },
    ],
  },
  {
    num: "09",
    title: "实时交互",
    articles: [
      { num: "29", cn: "篇廿九", title: "实时语音：从级联流水线到流式感知" },
      { num: "30", cn: "篇卅", title: "从级联到全双工：语音交互的三种范式" },
      { num: "31", cn: "篇卅一", title: "Computer Use：从对话框走向图形界面" },
      { num: "34", cn: "篇卅四", title: "机器人操作：实时控制、训练与泛化" },
    ],
  },
  {
    num: "10",
    title: "多 Agent 协作与社会",
    articles: [
      { num: "32", cn: "篇卅二", title: "多 Agent 协作：上下文 × 拓扑的分类框架" },
      { num: "33", cn: "篇卅三", title: "不共享上下文：多 Agent 协作的工程实现" },
      { num: "35", cn: "篇卅五", title: "失败模式与 Agent 社会：多 Agent 的暗面与前沿" },
    ],
  },
  {
    num: "11",
    title: "结语",
    articles: [{ num: "36", cn: "篇卅六", title: "结语：两朵乌云与模型-Harness 飞轮" }],
  },
];

// 已上线篇目：src/data/book/ 下存在 build-guide-NN.md 即算（构建时静态判定；raw 查询避免 .md 被 JS 解析）
const guideSources = import.meta.glob("./book/build-guide-*.md", {
  query: "?raw",
  import: "default",
});
const publishedNums = new Set(
  Object.keys(guideSources)
    .map((p) => /^\.\/book\/build-guide-(\d+)\.md$/.exec(p)?.[1])
    .filter(Boolean)
);

/** 目录分组（含上线状态），文档页目录渲染用 */
export const guideParts: GuidePart[] = rawParts.map((p) => ({
  num: p.num,
  title: p.title,
  articles: p.articles.map((a) => ({ ...a, published: publishedNums.has(a.num) })),
}));

/** 全部篇目按篇号排序（阅读页上下篇导航用） */
export const guideArticles: GuideArticle[] = guideParts
  .flatMap((p) => p.articles)
  .sort((a, b) => a.num.localeCompare(b.num));

