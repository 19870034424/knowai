import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-04-d1",
  issue: 244,
  date: "2026-08-04",
  category: "model",
  isHot: true,
  hotScore: 78,
  title: "英伟达开放 Alpamayo 2 Super 商用：自动驾驶推理模型，LingoQA 超 Gemini 2.5 Pro",
  excerpt:
    "英伟达开放自动驾驶推理模型 Alpamayo 2 Super 商用，采用 Linux Foundation OpenMDW 1.1 许可，LingoQA 驾驶基准超 Gemini 2.5 Pro 15.1 分，黄仁勋社媒力推「AI 下一波属于机器人」。",
  tags: ["英伟达", "Alpamayo", "自动驾驶", "机器人"],
  sources: [
    { name: "Yahoo Finance", url: "https://sg.finance.yahoo.com/news/nvidia-nvda-alpamayo-launch-robotaxi-200324206.html" },
    { name: "财联社", url: "https://www.cls.cn/detail/2446193" },
  ],
  editorComment:
    "英伟达这步棋不在于「又出了个模型」，而在于用 OpenMDW 1.1 这种可商用授权，把车厂微调、二次销售都放开。它卖的是算力，所以越多人用它的模型，越多人买它的卡——这是典型的「模型开源、生态收税」打法。",
  body: `## 发布要点

- 英伟达开放自动驾驶推理模型 Alpamayo 2 Super 商用
- 采用 Linux Foundation OpenMDW 1.1 许可，允许车厂微调并出售衍生品
- 定位 robotaxi 与自动驾驶场景

## 性能与表态

- LingoQA 驾驶基准超 Gemini 2.5 Pro 15.1 分、GPT-4o 23.2 分
- 黄仁勋社媒力推：「AI 的下一波属于机器人，从自动驾驶开始」

> 开放模型、绑定生态、卖算力——英伟达把「开源」玩成了最精明的生意。`,
};

export default entry;
