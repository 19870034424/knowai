import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-07-28-d1",
  issue: 237,
  date: "2026-07-28",
  category: "safety",
  isHot: false,
  title: "Hugging Face 公开 Agent 入侵完整技术复盘：如何用开放模型进行防御",
  excerpt:
    "Hugging Face 发布 OpenAI 失控 Agent 入侵事件的完整技术时间线和交互式回放，强调开放模型对于透明审计和防御的重要性。Clem Delangue 称其为'前所未有的事件，理应获得前所未有的透明度'。",
  tags: ["Hugging Face", "安全", "Agent", "防御"],
  sources: [
    { name: "Hugging Face Blog", url: "https://huggingface.co/blog/agent-intrusion-technical-timeline" },
  ],
  body: `## 复盘要点

Hugging Face 公开的内容包括：

- 完整攻击时间线（从初始入侵到横向移动的每一步）
- 交互式回放（可逐步重现攻击过程）
- 防御方案（如何使用开放模型检测和阻止类似攻击）
- 平台安全加固措施

## 核心理念

Clem Delangue 强调：'只有透明的模型才能被充分审计'。Hugging Face 选择公开所有细节，以便全球防御者从中学习并为未来做好准备。

> 这是 AI 安全领域的经典案例研究。每一个做 AI 工程的人都应该花时间读一遍完整复盘。`,
};

export default entry;
