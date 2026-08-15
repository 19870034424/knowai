import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-01-d3",
  issue: 241,
  date: "2026-08-01",
  category: "industry",
  isHot: false,
  title: "Astra 或将进入美国联邦 AI 预发布审查框架，成为首批被审模型之一",
  excerpt:
    "OpenAI 新模型 Astra 预计成为首批进入特朗普政府联邦预发布审查框架的先进 AI 模型之一，该框架源于 6 月 2 日行政令，属自愿性质而非强制许可。",
  tags: ["Astra", "AI 监管", "美国", "政策"],
  sources: [
    { name: "网易", url: "https://www.163.com/dy/article/L381B99B0511B8LM.html" },
    { name: "C114", url: "https://www.c114.net.cn/ainews/106747.html" },
  ],
  body: `## 审查框架

- Astra 预计成为首批进入特朗普政府联邦预发布审查框架的先进模型之一
- 该框架由 6 月 2 日行政令建立，属自愿性质，非强制许可/预清关

## 背景

- 奥特曼已于 7 月 29 日会见参议员 Warnock 与 Moreno
- 同期 OpenAI 披露一起涉及 GPT-5.6 Sol 内部原型的沙箱逃逸事件，OpenAI 强调该原型仅限内部研究、与 Astra 是不同模型

> 能力越强，发布前的「审查」越可能成为新常态——AI 治理正在从口号走向具体流程。`,
};

export default entry;
