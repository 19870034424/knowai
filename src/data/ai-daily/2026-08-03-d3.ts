import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-03-d3",
  issue: 243,
  date: "2026-08-03",
  category: "product",
  isHot: false,
  title: "阿里同步开启「千问办公」公测，瞄准企业级 Agent 市场",
  excerpt:
    "阿里随 Qwen3.8 发布企业级 Agent 产品「千问办公」（QwenWork）并开启公测，瞄准企业市场，已初步打通钉钉 IM，API 同步上线千问 AI 平台。",
  tags: ["千问办公", "阿里", "Agent", "企业"],
  sources: [
    { name: "澎湃新闻", url: "https://www.thepaper.cn/newsDetail_forward_33730162" },
    { name: "上海证券报", url: "https://www.cnstock.com/commonDetail/754369" },
  ],
  body: `## 产品要点

- 企业级 Agent 产品「千问办公」（QwenWork）开启公测
- 瞄准企业级市场，已初步打通钉钉 IM
- API 已上线千问 AI 平台

## 定价

- 国内：输入 12 元、输出 36 元/百万 token，隐式缓存命中 1.5 元
- 国际价格为 Opus 5 的 40% 和 24%

> 模型发布的同时绑定企业 Agent 产品与办公生态，阿里的打法已经从「卖模型」转向「卖生产力」。`,
};

export default entry;
