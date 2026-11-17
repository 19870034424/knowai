import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-07-31-d1",
  issue: 240,
  date: "2026-07-31",
  category: "model",
  isHot: true,
  hotScore: 88,
  title: "DeepSeek 发布 V4-Flash 正式版：智能体能力大幅增强，成本全球最低",
  excerpt:
    "DeepSeek 7 月 31 日开放 V4-Flash 正式版 API 公测，2840 亿总参数、130 亿激活，智能体能力较上代大幅增强，基准接近或超过 V4-Pro 预览版，延续极致性价比路线。",
  tags: ["DeepSeek", "V4-Flash", "MoE", "智能体"],
  sources: [
    { name: "36氪", url: "https://eu.36kr.com/en/p/3919224296451461" },
    { name: "环球时报", url: "https://www.globaltimes.cn/page/202608/1367517.shtml" },
  ],
  editorComment:
    "V4-Flash 的厉害不在参数，而在「用最小的激活、最低的价格，把智能体能力拉到接近旗舰」。2840 亿总参、130 亿激活的 MoE 结构，配上后训练而非换底座——DeepSeek 正在把「极致成本效率」从卖点变成整个行业的定价压力。",
  body: `## 发布要点

- 7 月 31 日开放 DeepSeek-V4-Flash 正式版 API 公测
- 混合专家（MoE）架构：2840 亿总参数、130 亿激活参数
- 百万 Token 上下文窗口
- 仅做后训练更新，智能体能力大幅增强

## 性能定位

- 智能体基准得分接近甚至超过 V4-Pro 预览版
- 被评估为运行成本全球最低的模型之一
- V4-Pro 正式版官方称「尽快发布」

> 后训练不动底座、只涨能力——这条路线正在被 DeepSeek 越走越顺，也越走越便宜。`,
};

export default entry;
