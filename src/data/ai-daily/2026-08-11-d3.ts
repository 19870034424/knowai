import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-11-d3",
  issue: 251,
  date: "2026-08-11",
  category: "research",
  isHot: false,
  title: "智源发布 AREX 自主研究智能体：研究→验证→再研究双循环框架",
  excerpt:
    "北京智源研究院发布自主研究智能体 AREX，首创「研究→验证→再研究」双循环递归框架，让 AI 在长程任务中持续自我修正。模型权重已开源，支持资讯追踪、论文筛选、自主读论文、追热点、做综述等。",
  tags: ["智源", "AREX", "研究智能体", "开源"],
  sources: [
    { name: "央广网", url: "https://www.cnr.cn/bj/sijh/20260812/t20260812_527758639.shtml" },
    { name: "网易", url: "https://www.163.com/dy/article/L42H55PG0534A4SC.html" },
  ],
  body: `## 框架设计

AREX 首创「研究→验证→再研究」双循环递归框架，让 AI 在长程任务中持续自我修正，避免一次性输出导致的错误累积。

## 能力范围

- 资讯追踪、论文筛选、播客摘要
- 自主读论文、追热点、做综述
- 模型权重已开源，科研体验版同步开放

## 背景

这与 Anthropic 的多智能体科研实验、ARA 等共同指向一个趋势：AI 正从「辅助科研」升级为「自主科研主体」。

> 让 AI 自己验证自己的研究结论，是走向可信科研的关键一步。`,
};

export default entry;
