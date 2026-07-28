export interface DocArticle {
  id: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  body: string;
}

export interface DailyEntry {
  id: string;
  issue: number;
  date: string;
  title: string;
  excerpt: string;
  tags: string[];
  body: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: string;
  tags: string[];
  featured: boolean;
  image: string;
}

export const docArticles: DocArticle[] = [
  {
    id: "1",
    date: "2026-07-20",
    category: "前端",
    title: "使用 React + Tailwind 搭建组件库",
    excerpt: "从设计系统到代码实现，分享组件化开发的最佳实践。",
    body: "## 为什么需要组件库\n\n在一个中大型项目中，组件库是保持一致性和提高开发效率的关键。本文将分享从设计 tokens 入手，逐步搭建一套生产级组件库的经验。\n\n## 设计 Tokens\n\n首先需要定义色彩、间距、字体等基础变量。一个好的设计系统应该先从视觉规范开始，再逐步落实到代码。\n\n## 组件设计原则\n\n每个组件应当遵循单一职责、组合优于继承、对外 API 简洁这三个原则。",
  },
  {
    id: "2",
    date: "2026-07-15",
    category: "AI/ML",
    title: "LLM Prompt Engineering 实践指南",
    excerpt: "总结日常使用大语言模型的提示词技巧和避坑经验。",
    body: "## Prompt 的基本结构\n\n一个好的 prompt 通常包含角色设定、任务描述、输出格式三个部分。通过调整这三者的权重，可以大幅改变模型的行为。\n\n## 常见误区\n\n很多人在使用 LLM 时容易过度设计 prompt，其实简洁明确的指令往往比冗长的描述更有效。",
  },
  {
    id: "3",
    date: "2026-07-10",
    category: "工具",
    title: "高效开发环境配置分享",
    excerpt: "Shell、编辑器、快捷键，一套顺手的开发工具链。",
    body: "## 终端配置\n\n使用 Warp 终端 + Starship 提示符，搭配 zsh 插件生态，可以显著提升命令行效率。\n\n## 编辑器设置\n\nVS Code 的关键配置和必装插件，以及如何在不同项目间保持一致的编辑体验。",
  },
  {
    id: "4",
    date: "2026-07-05",
    category: "后端",
    title: "API 设计中的 RESTful 最佳实践",
    excerpt: "命名规范、版本控制、错误处理的一些思考。",
    body: "## 资源命名\n\nRESTful API 的 URL 应该以名词复数形式表示资源，使用层级关系表达嵌套。避免在 URL 中使用动词。\n\n## 错误处理\n\n统一的错误响应格式和语义化的 HTTP 状态码是良好 API 体验的基础。",
  },
  {
    id: "5",
    date: "2026-06-28",
    category: "前端",
    title: "CSS Grid 实战布局模式",
    excerpt: "几种常见布局的 Grid 实现方案对比。",
    body: "## 圣杯布局\n\n使用 Grid 可以几行代码实现经典的圣杯布局，比 Flexbox 更加直观和灵活。\n\n## 响应式卡片网格\n\nauto-fit + minmax 是响应式卡片网格的最佳实践，无需媒体查询。",
  },
  {
    id: "6",
    date: "2026-06-20",
    category: "AI/ML",
    title: "RAG 技术栈选型指南",
    excerpt: "从向量数据库到检索策略，RAG 的完整技术选型。",
    body: "## 向量数据库对比\n\nPinecone、Weaviate、Chroma、Qdrant 等功能和性能对比，以及各自适用场景。\n\n## 检索策略\n\n从基础的关键词匹配到语义检索，再到混合检索，不同策略的效果差异和选择建议。",
  },
];

export const dailyEntries: DailyEntry[] = [
  {
    id: "d1",
    issue: 239,
    date: "2026-07-28",
    title: "GPT-5 发布后的开发者生态变化",
    excerpt: "新模型能力的提升如何改变开发者的日常工作流，以及几个值得关注的工具链变化。",
    tags: ["大模型", "开发者", "工具链"],
    body: "## 核心变化\n\nGPT-5 在代码生成和推理能力上的提升，使得 AI 辅助编程从'偶尔有用'变成了'日常必需'。\n\n## 工具链演进\n\nCline、Cursor、Copilot 等工具在新模型加持下能力大幅增强。从简单的代码补全到复杂的多文件重构，AI 正在重新定义开发工作流。\n\n## 对开发者的影响\n\n基础编码需求的减少并不意味着开发者价值的降低，反而将开发者的重心推向系统设计、架构决策和产品思考等更高层次的工作。\n\n> 工具在变，但好的工程判断力永远不会过时。",
  },
  {
    id: "d2",
    issue: 238,
    date: "2026-07-27",
    title: "开源 vs 闭源：AI 模型的路线之争",
    excerpt: "近期几个关键事件折射出的产业趋势，以及对普通用户的实际影响。",
    tags: ["开源", "行业"],
    body: "## 趋势观察\n\nLlama 系列的开源策略和 OpenAI 的闭源路线代表了两种不同的产业哲学。开源的透明性和可控性 vs 闭源的极致体验和安全性。\n\n## 开发者视角\n\n对于大多数开发者，两条路线并非对立而是互补。根据场景选择最合适的工具。",
  },
  {
    id: "d3",
    issue: 237,
    date: "2026-07-26",
    title: "Agent 工作流的实践与反思",
    excerpt: "将 AI Agent 部署到生产环境中的几个关键挑战和解决方案。",
    tags: ["Agent", "实践", "工程"],
    body: "## Agent 的本质\n\nAgent 不是魔法，而是一个精心编排的工具调用 + 推理循环。理解这一点是做好 Agent 架构的前提。\n\n## 生产级挑战\n\n工具调用的可靠性、上下文窗口的管理、成本控制，是工程化的三大核心问题。\n\n> 'Keep it simple' 原则在 Agent 开发中同样适用。复杂的 Agent 链不一定比简单直接的方案更好。",
  },
  {
    id: "d4",
    issue: 236,
    date: "2026-07-25",
    title: "多模态 AI 的最新进展",
    excerpt: "从图像生成到视频理解，多模态能力的最新突破。",
    tags: ["多模态", "前沿"],
    body: "## 视觉理解\n\n最新的视觉语言模型已经能在复杂场景中实现细粒度理解，从医学影像分析到自动驾驶感知都有质的飞跃。",
  },
  {
    id: "d5",
    issue: 235,
    date: "2026-07-24",
    title: "AI 安全与对齐研究的现状",
    excerpt: "从 RLHF 到 Constitutional AI，对齐技术的演进之路。",
    tags: ["安全", "对齐", "研究"],
    body: "## 对齐的重要性\n\n随着模型能力的增强，确保 AI 行为符合人类意图变得越来越关键。当前对齐研究的主要方向和挑战。",
  },
  {
    id: "d6",
    issue: 234,
    date: "2026-07-23",
    title: "端侧 AI：从云端到设备",
    excerpt: "小型模型的崛起和端侧部署的技术突破。",
    tags: ["端侧", "推理", "趋势"],
    body: "## 小模型的逆袭\n\n量化、蒸馏、高效架构设计使得在手机上运行复杂 AI 任务成为现实。",
  },
];

export const projects: Project[] = [
  {
    id: "p1",
    title: "AI Code Assistant",
    description: "基于 LLM 的智能代码助手，支持多语言代码生成和重构。",
    longDescription: "这是一个基于大语言模型的代码助手工具，支持 Python、TypeScript、Go 等多种语言的代码生成、解释和重构。项目从零开始构建了完整的 prompt 工程管线、上下文管理策略和代码质量验证流程。主要技术挑战在于如何在有限的 token 预算内管理大型代码库的上下文，以及如何确保生成代码的安全性。",
    category: "AI 工具",
    tags: ["LLM", "TypeScript", "VS Code"],
    featured: true,
    image: "",
  },
  {
    id: "p2",
    title: "Design System Kit",
    description: "一套面向 React 项目的设计系统组件库。",
    longDescription: "从设计 tokens 到完整组件库的一站式解决方案，包含色彩系统、字体排版、间距体系和 20+ 常用 UI 组件。支持主题定制和暗色模式。",
    category: "Web 应用",
    tags: ["React", "TypeScript", "CSS"],
    featured: false,
    image: "",
  },
  {
    id: "p3",
    title: "DevTools Hub",
    description: "开发者常用工具集，含 JSON 格式化、Base64 编解码等。",
    longDescription: "一套离线的开发者工具集合，所有数据处理均在本地完成，无需服务器。包含 JSON 编辑器、正则测试器、JWT 解码器、颜色转换器等。",
    category: "Web 应用",
    tags: ["React", "PWA"],
    featured: false,
    image: "",
  },
  {
    id: "p4",
    title: "Blog Engine",
    description: "轻量级 Markdown 博客引擎，支持静态生成。",
    longDescription: "一个极简的博客引擎，将 Markdown 文件转换为静态 HTML 页面。支持分类、标签、搜索和 RSS 订阅生成。",
    category: "开源",
    tags: ["Node.js", "Markdown"],
    featured: false,
    image: "",
  },
  {
    id: "p5",
    title: "Dashboard UI",
    description: "数据可视化仪表盘界面设计。",
    longDescription: "一套数据仪表盘的 UI 设计稿和实现，包含图表组件、数据表格、筛选面板等模块。专注于信息层级和操作效率。",
    category: "设计",
    tags: ["Figma", "UI/UX"],
    featured: false,
    image: "",
  },
  {
    id: "p6",
    title: "CLI Toolkit",
    description: "命令行工具集，提升日常开发效率。",
    longDescription: "一组实用的命令行工具，包括项目脚手架、Git 工作流辅助和自动化脚本。支持插件扩展。",
    category: "开源",
    tags: ["Node.js", "CLI"],
    featured: false,
    image: "",
  },
];

export const siteConfig = {
  name: "Your Name",
  title: "你好，我是 [你的名字]",
  subtitle: "技术 · AI · 创作 — 探索与分享",
  about: "热爱技术与创作，专注于 AI 应用开发和产品设计。目前在探索大语言模型的实际应用场景，同时维护自己的技术博客和开源项目。在这里记录学习、思考和作品。",
};
