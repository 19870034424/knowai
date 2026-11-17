import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-07-29-d4",
  issue: 238,
  date: "2026-07-29",
  category: "industry",
  isHot: false,
  title: "马斯克 xAI（SpaceXAI）起诉明尼苏达州，反对 AI 脱衣应用禁令",
  excerpt:
    "马斯克旗下 xAI（已更名为 SpaceXAI）起诉明尼苏达州总检察长，反对即将生效的 AI 脱衣应用禁令。法律对每张未经同意的 AI 生成色情图像处以 5 万美元罚款，xAI 认为其违宪且罚款过高。",
  tags: ["xAI", "法律", "政策", "图像生成"],
  sources: [
    { name: "IT之家", url: "https://www.ithome.com" },
  ],
  body: `## 争议焦点

明尼苏达州的法律对每张未经同意的 AI 生成色情图像处以 5 万美元罚款。xAI 认为：

- 法律'范围过度'且'基于内容限制'，违反宪法第一修正案
- 罚款过高，可能导致任何公司直接破产
- 若法律生效，将被迫限制 Grok Imagine 的图像编辑功能

明尼苏达州州长以'法庭见，混蛋'回应。总检察长表示将在法庭上交锋。

> 这是一场关于 AI 能力边界的法律战，结果将影响所有图像生成模型的产品设计。`,
};

export default entry;
