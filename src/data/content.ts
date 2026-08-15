import type { Project } from "./types";

export type { DailyEntry, Project } from "./types";
export { CATEGORIES, siteConfig } from "./types";

// 作品集（静态数据）
export const projects: Project[] = [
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
export const bookChapters = [
  {
    num: "01",
    title: "第 1 章 AI Agent 入门",
    page: 15,
    summary:
      "Agent 的三大组件（LLM、上下文、工具）、ReAct 循环与轨迹机制，再到 Harness 工程与护栏——认知地基。",
  },
  {
    num: "02",
    title: "第 2 章 上下文工程",
    page: 36,
    summary:
      "API 上下文结构、KV Cache 友好设计、提示工程、Agent Skills 与分层压缩——上下文决定 Agent 能力上限。",
  },
  {
    num: "03",
    title: "第 3 章 用户记忆和知识库",
    page: 80,
    summary:
      "记忆层次结构与四种存储格式，从分块、嵌入到混合检索的完整 RAG 管道，以及超越扁平文本的知识组织。",
  },
  {
    num: "04",
    title: "第 4 章 工具",
    page: 111,
    summary:
      "工具分类与设计原则、MCP 生态、感知/执行/协作三类工具，事件驱动异步 Agent 与主动工具发现。",
  },
  {
    num: "05",
    title: "第 5 章 Coding Agent 与代码生成",
    page: 139,
    summary:
      "Coding Agent 的整体流程、安全与错误恢复；代码作为通用 Agent 的元能力——从思考工具到自举。",
  },
  {
    num: "06",
    title: "第 6 章 Agent 的评估",
    page: 170,
    summary:
      "评估环境、任务数据集、LLM-as-a-Judge、统计显著性与可观测性——评估驱动的持续迭代方法论。",
  },
  {
    num: "07",
    title: "第 7 章 模型后训练",
    page: 198,
    summary:
      "预训练 / SFT / RL 三阶段全景，SFT 与 RL 的取舍，多轮奖励设计、RL 学工具调用与前沿蒸馏探索。",
  },
  {
    num: "08",
    title: "第 8 章 Agent 的持续进化",
    page: 239,
    summary:
      "经验沉淀为知识、指令、程序、参数的四条路径，构建可长期运行、可验证、有安全边界的进化闭环。",
  },
  {
    num: "09",
    title: "第 9 章 多模态与实时交互",
    page: 254,
    summary:
      "语音三范式（级联 / 端到端 / 全双工）、快慢思考架构取舍、Computer Use 与机器人操作。",
  },
  {
    num: "10",
    title: "第 10 章 多 Agent 协作",
    page: 280,
    summary:
      "上下文共享与协作拓扑的分类框架，多 Agent 优于单 Agent 的边界、失败模式与 Agent 社会。",
  },
];

// AI 日报：通过 import.meta.glob 自动加载 src/data/ai-daily/ 目录下的所有 .ts 文件
// 新增日报只需在该目录下创建一个 .ts 文件，构建时自动收录
const dailyModules = import.meta.glob<{ default: import("./types").DailyEntry }>(
  "./ai-daily/*.ts",
  { eager: true }
);

export const dailyEntries = Object.values(dailyModules)
  .map((m) => m.default)
  .sort((a, b) => {
    // 先按日期倒序，同日期按 hotScore 倒序（热点在前）
    const dateCmp = b.date.localeCompare(a.date);
    if (dateCmp !== 0) return dateCmp;
    return (b.hotScore ?? 0) - (a.hotScore ?? 0);
  });
