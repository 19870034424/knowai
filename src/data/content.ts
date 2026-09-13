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
    id: "p8",
    title: "DocMind · AI 文档阅读助手",
    description:
      "基于 RAG 的教学辅助平台：上传教材，自动构建知识图谱、生成阅读报告、混合检索智能问答。",
    longDescription:
      "一个面向教学场景的完整 RAG 应用：上传 PDF / Word / Markdown 教材后，系统用 MinerU 解析、langchain 分块、本地 BGE 模型离线嵌入，检索端采用 BM25 + Milvus 向量 + RRF 融合的混合检索，在文档基础上进行智能问答。\n\n两个特色能力：一是知识图谱——LLM 抽取课程概念与关系，D3 力导向图可视化；二是阅读报告——按「评估 → 拆解 → 批判 → 读者指南」四步生成，附可信度评分，长文档还能勾选章节定向分析。\n\n工程上：SQLite 持久化文档、报告与对话历史，嵌入完全本地离线，LLM 层通过 OpenAI 兼容接口同时支持 DeepSeek 与通义千问。前端 React 18 + TypeScript + Vite。",
    category: "AI 工具",
    tags: ["RAG", "FastAPI", "Milvus", "知识图谱"],
    image: "/covers/docmind.svg",
  },
  {
    id: "p9",
    title: "行业信息助手 · 深度研究 Agent",
    description:
      "LangGraph 多 Agent 协作的端到端深度研究助手：规划、搜索、分析、报告、对抗式审核闭环。",
    longDescription:
      "面向行业分析场景的 AI 深度研究助手，用 LangGraph 六节点状态机构建「规划 → 搜索 → 分析 → 撰写 → 审核」的端到端闭环：ChiefArchitect 规划大纲与假设，DeepScout 并行搜索并递归追溯信源，DataAnalyst 与 CodeWizard 完成数据分析和图表生成，LeadWriter 撰写报告，CriticMaster 对抗式质检，条件边根据审核结果自动路由 Revise / Re-Research。\n\n工程要点：全网搜索与本地 Milvus 知识库双通道检索，搜索结果结构化为带可信度评分的 Fact 并做语义指纹去重；Text2SQL 采用黑名单 + SELECT-only 白名单双层安全校验，参数化执行防注入；Checkpoint 持久化到 PostgreSQL 支持中断恢复；执行过程经 SSE 实时流式推送，可按阶段展示进度与工具调用。\n\n量化成果：SQL 生成准确率 88% → 100%，端到端复杂任务完成率 38% → 91%，7 类危险操作拦截率 100%，系统可用率 99.6%。",
    category: "AI 工具",
    tags: ["LangGraph", "Multi-Agent", "Text2SQL", "FastAPI"],
    image: "/covers/industry-assistant.svg",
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

