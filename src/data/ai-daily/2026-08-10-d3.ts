import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-10-d3",
  issue: 250,
  date: "2026-08-10",
  category: "research",
  isHot: false,
  title: "37 名研究者提出 ARA：用 Agent 原生论文取代 PDF",
  excerpt:
    "斯坦福、密歇根、CMU、MIT 等 37 名研究者提出「Agent 原生研究制品」（ARA），把研究重组为科学逻辑、可执行代码、探索图、证据四层知识包。测试显示 AI 用 ARA 理解准确率达 93.7%（传统材料仅 72.4%）。",
  tags: ["研究", "PDF", "Agent", "知识共享"],
  sources: [
    { name: "量子位", url: "https://www.qbitai.com/2026/08/469721.html" },
  ],
  body: `## 核心论点

AI 将成为论文的第一读者，科研知识共享方式需要为 Agent 重新设计。ARA 主张用「Agent 原生研究制品」取代 PDF 论文。

## 四层知识包

- **科学逻辑层**：研究主张与论证结构
- **可执行代码层**：可直接运行的实验代码
- **探索图层**：完整的研究路径
- **证据层**：保留失败路线和完整实验过程

## 实测效果

- AI 用 ARA 理解准确率 93.7%，传统材料仅 72.4%
- 复现任务成功率 64.4%，传统材料 57.4%

> PDF 当死？当 AI 成为论文第一读者，知识载体的形态也该被重新设计。`,
};

export default entry;
