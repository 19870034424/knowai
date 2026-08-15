import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-12-d3",
  issue: 252,
  date: "2026-08-12",
  category: "research",
  isHot: false,
  title: "Mechanist：用 AI 作为「科学仪器」自主发现智能机制",
  excerpt:
    "Mechanist 是一个用 AI 作为科学仪器的 Agent 系统，构建约 13000 篇可解释性论文的知识图谱，整合 4300 万篇跨 26 领域论文数据库，能发现模型行为、解释并控制 AI 模型，还发现了跨模态安全风险等反直觉现象。",
  tags: ["可解释性", "Mechanist", "研究", "Agent"],
  sources: [
    { name: "arXiv", url: "https://arxiv.org/abs/2608.12036" },
  ],
  body: `## 系统定位

Mechanist 将 AI 本身作为「科学仪器」，用于自主发现 AI 智能背后的机制——即用 AI 研究 AI。

## 关键能力

- 构建约 13000 篇可解释性论文的知识图谱
- 整合 4300 万篇跨 26 个领域的论文数据库
- 能发现模型行为、解释并控制 AI 模型
- 发现了跨模态安全风险等反直觉现象

## 意义

当「理解 AI 如何思考」这项工作本身也交给 AI 加速，可解释性研究有望从手工案例走向系统化发现。

> 让 AI 研究 AI，可解释性研究的规模化拐点或许已经到来。`,
};

export default entry;
