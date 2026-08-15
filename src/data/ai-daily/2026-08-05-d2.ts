import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-05-d2",
  issue: 245,
  date: "2026-08-05",
  category: "model",
  isHot: false,
  title: "阿里称 Qwen3.8-Max 对标美国旗舰，将首次开源 Max 级权重",
  excerpt:
    "阿里表示 Qwen3.8-Max 可对标甚至超越 Fable 5、Opus 4.8、GPT-5.6 Sol、Gemini 3.1 Pro，主打文本、编码与长周期 agentic 任务，并计划下周首次开源 Max 级权重。",
  tags: ["Qwen3.8", "阿里", "开源", "对标"],
  sources: [
    { name: "Gulf Times", url: "https://www.gulf-times.com/article/730420/business/alibaba-unveils-its-largest-ai-model-yet-deepseeks-latest-model-is-ultra-low-cost" },
    { name: "GNN", url: "https://test.gnnhd.tv/news/56003/china-s-alibaba-takes-another-swipe-at-america-s-ai-supremacy" },
  ],
  body: `## 对标表态

- 阿里称 Qwen3.8-Max 可对标甚至超越 Fable 5、Claude Opus 4.8、GPT-5.6 Sol、Gemini 3.1 Pro
- 主打文本、编码与多步长周期 agentic 任务

## 开源信号

- 计划下周首次开源 Qwen-Max 级模型权重
- Arena 视觉榜第二、中国文本模型最高

> 把「对标美国旗舰」说出口，再补一句「下周开源」——国产模型的底气正在从参数转向公开。`,
};

export default entry;
