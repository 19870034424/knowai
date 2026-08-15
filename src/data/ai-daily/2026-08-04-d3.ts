import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-04-d3",
  issue: 244,
  date: "2026-08-04",
  category: "industry",
  isHot: false,
  title: "中国五大模型八周内密集发布，分析称已形成「可复制的系统」",
  excerpt:
    "GLM-5.2、Kimi K3、DeepSeek V4 Flash、Qwen3.8-Max、Seedance 2.5 在八周内密集发布，分析认为中国已形成以极低成本产出接近前沿模型的「可复制系统」，并加剧中美科技摩擦。",
  tags: ["大模型", "中国", "竞争", "开源"],
  sources: [
    { name: "The Edge Malaysia", url: "https://dev.theedgemalaysia.com/node/813242" },
  ],
  body: `## 密集发布

- 八周内五大模型：智谱 GLM-5.2、月之暗面 Kimi K3、DeepSeek V4 Flash、阿里 Qwen3.8-Max、字节 Seedance 2.5
- 均为开源或低成本定位

## 行业判断

- 分析认为中国已形成「可复制的系统」：以极低成本产出接近前沿的模型
- DeepSeek V4 Flash 复杂任务 0.03 美元 vs Claude Fable 5 的 3.15 美元
- 趋势加剧中美科技摩擦，华盛顿据称考虑知识产权相关制裁

> 「可复制的系统」比任何单款模型都可怕——它意味着优势不再是偶发的，而是结构性的。`,
};

export default entry;
