import type { Project, BookChapter } from "./types";

export type { DailyEntry, Project } from "./types";
export { CATEGORIES, siteConfig } from "./types";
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
    image: "/covers/weibo-monitor.png",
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
  {
    id: "p7",
    title: "update-daily · AI 日报生产线",
    description:
      "把「更新日报」封装成一个 Claude Code Skill：一句话自动搜索真实新闻、核对信源、生成条目文件。",
    longDescription:
      "KnowAI 的 AI 日报背后，是一条完整的自动化内容生产线。整套更新流程被封装成一个 Claude Code Skill：只要说一句「更新日报到 X 月 X 日」，它就会自动搜索最近的真实 AI 行业新闻，逐条核对发生日期、事实要点与来源链接，再按统一的 DailyEntry 结构生成条目文件，放入 src/data/ai-daily/ 目录——无需改动任何其他代码，构建时自动收录上线。\n\n生产线上还有两个配套部件：scripts/new-daily.ts 脚手架负责生成当天的空模板，TypeScript 类型约束保证每个字段不缺席。每天的热点条目附带编辑点评，每条新闻保留 2~4 个真实信源，没有可靠来源的素材一律不写。\n\n这套系统的价值不在技术多复杂，而在于它把「日更」从一件靠意志力的事，变成了一条可校验、可复现的流水线——这也是本站日报能长期稳定更新的原因。",
    category: "AI 工具",
    tags: ["Claude Code", "Skill", "内容工程", "自动化"],
    image: "/covers/daily-pipeline.svg",
    links: { demo: "/ai-daily" },
  },
  {
    id: "p1",
    title: "AI Code Assistant",
    description: "基于 LLM 的智能代码助手，支持多语言代码生成和重构。",
    longDescription: "这是一个基于大语言模型的代码助手工具，支持 Python、TypeScript、Go 等多种语言的代码生成、解释和重构。项目从零开始构建了完整的 prompt 工程管线、上下文管理策略和代码质量验证流程。主要技术挑战在于如何在有限的 token 预算内管理大型代码库的上下文，以及如何确保生成代码的安全性。",
    category: "AI 工具",
    tags: ["LLM", "TypeScript", "VS Code"],
    image: "",
  },
  {
    id: "p2",
    title: "Design System Kit",
    description: "一套面向 React 项目的设计系统组件库。",
    longDescription: "从设计 tokens 到完整组件库的一站式解决方案，包含色彩系统、字体排版、间距体系和 20+ 常用 UI 组件。支持主题定制和暗色模式。",
    category: "Web 应用",
    tags: ["React", "TypeScript", "CSS"],
    image: "",
  },
  {
    id: "p3",
    title: "DevTools Hub",
    description: "开发者常用工具集，含 JSON 格式化、Base64 编解码等。",
    longDescription: "一套离线的开发者工具集合，所有数据处理均在本地完成，无需服务器。包含 JSON 编辑器、正则测试器、JWT 解码器、颜色转换器等。",
    category: "Web 应用",
    tags: ["React", "PWA"],
    image: "",
  },
  {
    id: "p4",
    title: "Blog Engine",
    description: "轻量级 Markdown 博客引擎，支持静态生成。",
    longDescription: "一个极简的博客引擎，将 Markdown 文件转换为静态 HTML 页面。支持分类、标签、搜索和 RSS 订阅生成。",
    category: "开源",
    tags: ["Node.js", "Markdown"],
    image: "",
  },
  {
    id: "p5",
    title: "Dashboard UI",
    description: "数据可视化仪表盘界面设计。",
    longDescription: "一套数据仪表盘的 UI 设计稿和实现，包含图表组件、数据表格、筛选面板等模块。专注于信息层级和操作效率。",
    category: "设计",
    tags: ["Figma", "UI/UX"],
    image: "",
  },
  {
    id: "p6",
    title: "CLI Toolkit",
    description: "命令行工具集，提升日常开发效率。",
    longDescription: "一组实用的命令行工具，包括项目脚手架、Git 工作流辅助和自动化脚本。支持插件扩展。",
    category: "开源",
    tags: ["Node.js", "CLI"],
    image: "",
  },
];

// 《深入理解 AI Agent》十章元数据；正文在 src/data/book/chapter-NN.ts（懒加载）
// 章节资料是动态数组：站内全文由弹窗自动注入，这里只写额外上传的 PPT / 视频 / 文档
export const bookChapters: BookChapter[] = [
  {
    num: "01",
    title: "第 1 章 AI Agent 入门",
    page: 15,
    summary:
      "Agent 的三大组件（LLM、上下文、工具）、ReAct 循环与轨迹机制，再到 Harness 工程与护栏——认知地基。",
    guide:
      "从「Agent 到底是什么」讲起：三大组件如何拼成一个最小可用 Agent，ReAct 循环怎样驱动思考与行动交替。建议先通读一遍建立整体图景，再对照 Harness 工程与护栏部分理解落地的边界。",
    resources: [
      {
        kind: "ppt",
        label: "PPT 演示稿",
        desc: "图文演示 · 新窗口打开",
        url: "/build-guide/01/index.html",
        external: true,
      },
    ],
  },
  {
    num: "02",
    title: "第 2 章 上下文工程",
    page: 36,
    summary:
      "API 上下文结构、KV Cache 友好设计、提示工程、Agent Skills 与分层压缩——上下文决定 Agent 能力上限。",
    guide:
      "上下文是 Agent 的第一性约束。本章从 API 的上下文结构出发，讲 KV Cache 友好的提示设计、Skills 组织与分层压缩。适合带着「token 花在哪」的问题精读，每一节都对应可落地的工程手法。",
  },
  {
    num: "03",
    title: "第 3 章 用户记忆和知识库",
    page: 80,
    summary:
      "记忆层次结构与四种存储格式，从分块、嵌入到混合检索的完整 RAG 管道，以及超越扁平文本的知识组织。",
    guide:
      "从记忆的层次结构到 RAG 全链路：分块、嵌入、混合检索逐一拆开。做检索相关项目的读者可重点看混合检索一节；其余读者先建立「记忆 ≠ 向量库」的框架认知即可。",
  },
  {
    num: "04",
    title: "第 4 章 工具",
    page: 111,
    summary:
      "工具分类与设计原则、MCP 生态、感知/执行/协作三类工具，事件驱动异步 Agent 与主动工具发现。",
    guide:
      "工具是 Agent 的手脚。本章给出工具分类与设计原则，并覆盖 MCP 生态与异步、主动发现等前沿形态。建议边读边对照自己的业务：哪些动作值得封装成工具、工具描述怎么写才好用。",
  },
  {
    num: "05",
    title: "第 5 章 Coding Agent 与代码生成",
    page: 139,
    summary:
      "Coding Agent 的整体流程、安全与错误恢复；代码作为通用 Agent 的元能力——从思考工具到自举。",
    guide:
      "代码是通用 Agent 的元能力。本章拆解 Coding Agent 的完整流程与安全恢复机制，并延伸到「用思考工具自举」。常写代码的读者会有强共鸣，可结合自己的 AI 编程体验对照阅读。",
  },
  {
    num: "06",
    title: "第 6 章 Agent 的评估",
    page: 170,
    summary:
      "评估环境、任务数据集、LLM-as-a-Judge、统计显著性与可观测性——评估驱动的持续迭代方法论。",
    guide:
      "没有评估就没有迭代。本章讲评估环境、任务数据集、LLM-as-a-Judge 与统计显著性，最后落到可观测性。适合在项目进入迭代期后回头精读，边读边搭自己的评估管线。",
  },
  {
    num: "07",
    title: "第 7 章 模型后训练",
    page: 198,
    summary:
      "预训练 / SFT / RL 三阶段全景，SFT 与 RL 的取舍，多轮奖励设计、RL 学工具调用与前沿蒸馏探索。",
    guide:
      "从预训练到 SFT 再到 RL 的三阶段全景，重点是 SFT 与 RL 的取舍和多轮奖励设计。偏理论的一章，第一遍可跳过细节抓结论，真正做训练时再回来细看。",
  },
  {
    num: "08",
    title: "第 8 章 Agent 的持续进化",
    page: 239,
    summary:
      "经验沉淀为知识、指令、程序、参数的四条路径，构建可长期运行、可验证、有安全边界的进化闭环。",
    guide:
      "Agent 如何越用越强：经验沉淀为知识、指令、程序、参数的四条路径。本章是全书方法论的高点，建议读完主体后重读一遍，对照自己的 Agent 找进化抓手。",
  },
  {
    num: "09",
    title: "第 9 章 多模态与实时交互",
    page: 254,
    summary:
      "语音三范式（级联 / 端到端 / 全双工）、快慢思考架构取舍、Computer Use 与机器人操作。",
    guide:
      "语音三范式、快慢思考架构与 Computer Use。以了解多模态 Agent 的架构取舍为主，关注每种范式「牺牲了什么、换来了什么」。",
  },
  {
    num: "10",
    title: "第 10 章 多 Agent 协作",
    page: 280,
    summary:
      "上下文共享与协作拓扑的分类框架，多 Agent 优于单 Agent 的边界、失败模式与 Agent 社会。",
    guide:
      "多 Agent 何时优于单 Agent？本章给出协作拓扑的分类框架、失败模式与 Agent 社会的思考。收尾之章，适合带着自己的业务问题来读：先判断要不要拆，再决定怎么拆。",
  },
];

// AI 日报：通过 import.meta.glob 自动加载 src/data/ai-daily/ 目录下的所有 .ts 文件
// 新增日报只需在该目录下创建一个 .ts 文件，构建时自动收录。
// 注意：非 eager 模式——每个日报是独立 chunk，正文只在列表/详情页按需下载，不进主包
const dailyModules = import.meta.glob<{ default: import("./types").DailyEntry }>(
  "./ai-daily/*.ts"
);

/** 加载全部日报（日期倒序，同日期按 hotScore 倒序）。列表页搜索、详情页上下篇共用 */
export async function loadDailyEntries(): Promise<import("./types").DailyEntry[]> {
  const mods = await Promise.all(Object.values(dailyModules).map((m) => m()));
  return mods
    .map((m) => m.default)
    .sort((a, b) => {
      // 先按日期倒序，同日期按 hotScore 倒序（热点在前）
      const dateCmp = b.date.localeCompare(a.date);
      if (dateCmp !== 0) return dateCmp;
      return (b.hotScore ?? 0) - (a.hotScore ?? 0);
    });
}
