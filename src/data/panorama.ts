/** 大模型技术全景图：技术层级与关键概念（静态策展内容，与站点系列主题对应） */
export const LAYERS: {
  num: string;
  title: string;
  en: string;
  desc: string;
  items: { name: string; desc: string }[];
}[] = [
  {
    num: "01",
    title: "基础与预训练",
    en: "PRETRAINING",
    desc: "一切从这里开始：把海量文本压缩成一个会「接话」的神经网络",
    items: [
      { name: "Transformer", desc: "注意力驱动的现代大模型基石架构" },
      { name: "Scaling Laws", desc: "数据、参数与算力的增长规律" },
      { name: "Tokenization", desc: "把文本切成模型可读的最小单元" },
      { name: "数据工程", desc: "清洗、去重与配比决定模型上限" },
      { name: "混合专家 MoE", desc: "稀疏激活：参数大而推理算力省" },
    ],
  },
  {
    num: "02",
    title: "对齐与后训练",
    en: "POST-TRAINING",
    desc: "让「会接话」的模型变成「会做事」的助手",
    items: [
      { name: "SFT 监督微调", desc: "用高质量示范教模型按规矩做事" },
      { name: "RLHF", desc: "人类反馈强化学习，对齐人的偏好" },
      { name: "DPO", desc: "免奖励模型的直接偏好优化" },
      { name: "奖励模型", desc: "给回答打分，驱动强化学习闭环" },
      { name: "知识蒸馏", desc: "把大模型能力压缩进小模型" },
    ],
  },
  {
    num: "03",
    title: "提示与上下文工程",
    en: "CONTEXT ENGINEERING",
    desc: "上下文是 Agent 的第一性约束：模型只能基于它看到的信息做决策",
    items: [
      { name: "系统提示词", desc: "定义 Agent 的身份、规则与流程" },
      { name: "Few-shot 示例", desc: "少量高质量示范显著提升效果" },
      { name: "KV Cache", desc: "前缀缓存：降延迟也降成本" },
      { name: "上下文压缩", desc: "历史太长时的分层取舍艺术" },
      { name: "Agent Skills", desc: "按需加载的能力包与渐进式披露" },
    ],
  },
  {
    num: "04",
    title: "记忆与知识",
    en: "MEMORY & RAG",
    desc: "让 Agent 跨会话记住你，并随时查阅它没学过的知识",
    items: [
      { name: "RAG", desc: "检索增强生成：外挂一个知识库" },
      { name: "Embedding", desc: "语义向量化，让相似度可计算" },
      { name: "混合检索", desc: "向量 + 关键词双路召回融合" },
      { name: "重排序 Rerank", desc: "精排：把最相关的知识排到最前" },
      { name: "知识图谱", desc: "超越扁平文本的结构化知识组织" },
    ],
  },
  {
    num: "05",
    title: "工具与智能体",
    en: "TOOLS & AGENT",
    desc: "工具是 Agent 的手脚，规划是它的大脑皮层",
    items: [
      { name: "Function Calling", desc: "让模型学会调用外部工具" },
      { name: "MCP 协议", desc: "工具与数据源的开放连接协议" },
      { name: "ReAct 循环", desc: "思考 → 行动 → 观察的迭代" },
      { name: "多 Agent 协作", desc: "上下文共享与协作拓扑设计" },
      { name: "Computer Use", desc: "操控图形界面完成真实任务" },
    ],
  },
  {
    num: "06",
    title: "推理与解码",
    en: "REASONING",
    desc: "从「背答案」到「一步步想」：推理能力与推理成本的两个前沿",
    items: [
      { name: "思维链 CoT", desc: "让模型分步推理再下结论" },
      { name: "流式输出", desc: "首 token 延迟与打字机体验" },
      { name: "投机解码", desc: "小模型打草稿、大模型验证" },
      { name: "量化与蒸馏", desc: "更小、更快、更便宜地部署" },
      { name: "推理服务化", desc: "vLLM 等框架的吞吐优化" },
    ],
  },
  {
    num: "07",
    title: "多模态与实时",
    en: "MULTIMODAL",
    desc: "从文本走向声音、画面与实时世界",
    items: [
      { name: "视觉理解", desc: "看懂图像、文档与软件界面" },
      { name: "语音三范式", desc: "级联、端到端与全双工的取舍" },
      { name: "实时交互", desc: "流式感知与低延迟对话" },
      { name: "机器人操作", desc: "从对话走向真实世界控制" },
    ],
  },
  {
    num: "08",
    title: "评估与工程",
    en: "EVALUATION",
    desc: "没有评估就没有迭代：可验证性是一切改进的前提",
    items: [
      { name: "LLM-as-a-Judge", desc: "用模型评模型，规模化质检" },
      { name: "基准与数据集", desc: "任务数据集决定评估上限" },
      { name: "统计显著性", desc: "别被随机波动骗了" },
      { name: "可观测性", desc: "轨迹、成本与延迟的全链路监控" },
      { name: "仿真与消融", desc: "用模拟环境做归因和 AB 实验" },
    ],
  },
];

export const itemCount = LAYERS.reduce((n, l) => n + l.items.length, 0);
