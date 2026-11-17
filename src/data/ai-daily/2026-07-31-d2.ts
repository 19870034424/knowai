import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-07-31-d2",
  issue: 240,
  date: "2026-07-31",
  category: "model",
  isHot: false,
  title: "Thinking Machines 发布 Inkling-Small：四分之一体量反超前代，ARC-AGI-2 开源第一",
  excerpt:
    "Thinking Machines 发布第二款模型 Inkling-Small，2760 亿总参数、120 亿激活的 MoE 结构，原生多模态、百万上下文，体量仅前代四分之一却在多项基准反超，ARC-AGI-2 取得开源 SOTA。",
  tags: ["Thinking Machines", "Inkling-Small", "MoE", "开源"],
  sources: [
    { name: "36氪", url: "https://36kr.com/p/3919027865316744" },
  ],
  body: `## 模型要点

- Inkling-Small：2760 亿总参数、120 亿激活参数的 MoE 模型
- 原生多模态能力，百万 Token 上下文
- 体量仅为前代 Inkling（9750 亿）的四分之一

## 性能表现

- 多项基准反超前代大模型 Inkling
- ARC-AGI-2 取得开源模型 SOTA

> 用四分之一体量反超自己上一代——「做小」正在成为比「做大」更见功力的能力。`,
};

export default entry;
