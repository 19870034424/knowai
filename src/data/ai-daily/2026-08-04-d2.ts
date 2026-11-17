import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-04-d2",
  issue: 244,
  date: "2026-08-04",
  category: "model",
  isHot: false,
  title: "DeepSeek V4 Flash 转正式版，被誉为「自行车价格的法拉利」",
  excerpt:
    "DeepSeek V4 Flash 全面铺开，Artificial Analysis 智能指数 50 分、输出价格约 0.28 美元/百万 token，OpenRouter 一周处理 7.1 万亿 token 登顶，被外媒称为「自行车价格的法拉利」。",
  tags: ["DeepSeek", "V4-Flash", "性价比", "跑分"],
  sources: [
    { name: "环球时报", url: "https://www.globaltimes.cn/page/202608/1367517.shtml" },
    { name: "澎湃新闻", url: "https://www.thepaper.cn/newsDetail_forward_33712966" },
  ],
  body: `## 跑分表现

- Artificial Analysis 智能指数 50 分，仅次于 GPT-5.6 Luna 的 51
- 性能接近 Opus 4.8、超过 GLM-5.2
- 输出价格约 0.28 美元/百万 token

## 市场反响

- OpenRouter 一周处理 7.1 万亿 token，排名第一
- 外媒称「Ferrari performance at bicycle prices」
- 复杂任务成本约 0.03 美元，对比 Claude Fable 5 的 3.15 美元

> 「自行车价格的法拉利」——极致性价比正在把价格战变成 DeepSeek 的护城河。`,
};

export default entry;
