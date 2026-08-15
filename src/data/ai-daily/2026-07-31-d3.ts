import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-07-31-d3",
  issue: 240,
  date: "2026-07-31",
  category: "product",
  isHot: false,
  title: "MiniMax 发布 H3 视频生成模型：全模态处理，2K 15 秒原生立体声，权重近期开源",
  excerpt:
    "MiniMax 7 月 31 日发布视频生成模型 H3，统一处理文本、图像、视频、音频，可生成 2K 分辨率 15 秒视频并带原生立体声，计划几天内开放模型权重。",
  tags: ["MiniMax", "H3", "视频生成", "多模态"],
  sources: [
    { name: "Reuters（investing.com）", url: "https://www.investing.com/news/stock-market-news/chinas-minimax-releases-h3-video-model-4826743" },
    { name: "界面新闻", url: "https://www.jiemian.com/article/14854041.html" },
  ],
  body: `## 发布要点

- MiniMax 7 月 31 日正式发布视频生成模型 H3
- 统一处理文本、图像、视频、音频四类模态
- 可生成最高 2K 分辨率、15 秒的视频，带原生立体声

## 开源计划

- MiniMax 计划在未来几天内开放模型权重

> 国产视频生成赛道从「能生成」卷到「全模态 + 原生声音」，权重开源又成了新的竞争筹码。`,
};

export default entry;
