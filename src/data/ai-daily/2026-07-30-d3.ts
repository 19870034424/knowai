import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-07-30-d3",
  issue: 239,
  date: "2026-07-30",
  category: "industry",
  isHot: true,
  hotScore: 82,
  title: "1100+ AI 员工联名呼吁控制 AI 发展速度，OpenAI CEO 表态支持",
  excerpt:
    "来自 OpenAI、Anthropic、Google DeepMind、Meta 等公司的 1100 多名 AI 员工签署'Pacing the Frontier'公开信，呼吁美国政府主导国际合作以把控 AI 前沿发展进程。OpenAI 和 Anthropic 作为公司公开支持。",
  tags: ["政策", "安全", "OpenAI", "Anthropic"],
  sources: [
    { name: "The Hill", url: "https://thehill.com/policy/technology/5996344-ai-development-anthropic-claude-openai-deepmind/" },
    { name: "Indian Express", url: "https://indianexpress.com/article/technology/artificial-intelligence/openai-anthropic-meta-employees-letter-slow-ai-development-10808642/" },
    { name: "澎湃新闻", url: "https://www.thepaper.cn/newsDetail_forward_33680510" },
  ],
  editorComment:
    "从 OpenAI 到 Anthropic，从 CEO 到一线研究员，头部公司集体发声要求'安装刹车'，这在 AI 行业史无前例。这不是呼吁立即停止，而是要求在危机到来前建立可控的减速机制。签名者包括 Dario Amodei、Jakub Pachocki、John Schulman 等核心人物。",
  body: `## 公开信核心诉求

名为'Pacing the Frontier'的倡议重点关注 AI 的'递归式自我改进'能力——AI 自主进行 AI 研究，可能导致能力以超乎人类理解的速度爆炸式增长。公开信呼吁建立技术和治理工具，让世界能够有意识地控制 AI 研发节奏。

## 为何现在是关键时刻

公开信指出，领先的 AI 公司可能已接近自动化 AI 研究本身的拐点。由于激烈的竞争压力，没有任何单一公司或国家能够单方面减速，这需要协调一致的国际行动。

## 签名阵容

- **Dario Amodei**（Anthropic CEO）及多位联合创始人
- **Jakub Pachocki**（OpenAI 首席科学家）、**Mark Chen**（OpenAI 首席研究官）
- **John Schulman**（Thinking Machines 首席科学家，OpenAI 联合创始人）
- **Shengjia Zhao**（Meta 首席科学家）
- Google DeepMind 的安全与对齐团队负责人

> 当最了解 AI 能力的人集体呼吁安装刹车，我们应该认真倾听。`,
};

export default entry;
