import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-07-d1",
  issue: 247,
  date: "2026-08-07",
  category: "product",
  isHot: true,
  hotScore: 92,
  title: "OpenAI 发布 GPT-5.6 系列：免费用户文字聊天不再受限",
  excerpt:
    "OpenAI 推出 GPT-5.6 系列（Sol/Luna/Terra 三档），新增「思考」按钮和计算强度滑块；免费用户可无限使用文字对话，默认模型升级为 GPT-5.6 Luna，价格再降 80%。",
  tags: ["OpenAI", "GPT-5.6", "ChatGPT", "免费"],
  sources: [
    { name: "界面新闻", url: "https://www.jiemian.com/article/14887746.html" },
    { name: "每经", url: "https://m.nbd.com.cn/articles/2026-08-07/4534927.html" },
    { name: "量子位", url: "https://www.qbitai.com/2026/08/467879.html" },
    { name: "DoNews", url: "https://www.donews.com/news/detail/8/6662032.html" },
  ],
  editorComment:
    "GPT-5.6 这一代的核心不是参数，而是把「推理量」交给用户控制——思考按钮 + 五档计算强度滑块，等于把算力预算从厂商手里下放给用户。免费用户无限文字聊天 + Luna 降价 80%，是 OpenAI 面对 Gemini、Qwen 等对手压价后的直接回应。事实错误率下降 62% 才是真进步。",
  body: `## 三档模型

- **GPT-5.6 Sol**：最强版，面向 Plus / Pro，回答更聚焦、事实准确率更高，可按问题复杂度自适应详细程度
- **GPT-5.6 Luna**：轻量快速版，成为免费用户和 Go 套餐（$8/月）默认模型，取代 GPT-5.5 Instant
- **GPT-5.6 Terra**：中端版本

## 核心更新

- 新增「思考」（Think）按钮，免费用户可处理复杂问题、投入更多推理时间
- 计算强度滑块：Plus / Pro 用户可在网页、移动、桌面端调节 5 档「思考量」
- 免费用户文字对话不再受限；文件上传、图片生成、语音仍有限制
- 事实错误显著下降：Luna 比 GPT-5.5 Instant 降低约 62%，Sol 降低约 68%（金融/医疗/法律领域评估）

## 价格调整

- GPT-5.6 Luna 降价 80%（输入 $0.20 / 输出 $1.20 每百万 token）
- GPT-5.6 Terra 降价 20%；GPT-5.6 Sol 价格不变

> 把「思考多少」交给用户，是推理时代产品形态的一次关键转身。`,
};

export default entry;
