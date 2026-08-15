import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-08-d1",
  issue: 248,
  date: "2026-08-08",
  category: "product",
  isHot: true,
  hotScore: 88,
  title: "苹果接入阿里千问，千问 AI 功能上线 Mac",
  excerpt:
    "苹果官网显示 Apple 智能可配合阿里千问模型工作，为中国区 iOS、iPadOS、macOS、visionOS 用户带来文本与图像理解、内容生成等能力，无需切换应用即可在苹果设备上直接使用。",
  tags: ["苹果", "阿里", "千问", "Qwen"],
  sources: [
    { name: "21财经", url: "https://m.21jingji.com/article/20260808/herald/7b1e5d6b9752b625b5978a1efac46763.html" },
    { name: "北方网", url: "http://news.big5.enorth.com.cn/system/2026/08/08/059639824.shtml" },
  ],
  editorComment:
    "苹果国行 AI 落地选了阿里千问，是国产模型在「操作系统级」场景的一次关键卡位。这不仅是技术合作，更是合规与本地化能力的背书。对开发者而言，千问进入苹果生态意味着新的分发入口和用户心智。",
  body: `## 合作内容

苹果官网确认，Apple 智能可配合阿里巴巴千问模型工作，为中国区用户带来文本与图像理解、内容生成等 AI 能力，覆盖 iOS、iPadOS、macOS、visionOS，用户无需切换应用即可直接使用。

## 同日备案信息

网信办发布 7 款手机端侧生成式人工智能服务备案信息，包括苹果智能、华为小艺大模型、OPPO AndesGPT 大模型等。

## 背景

这是继 Kimi K3、Qwen3.8 之后，国产模型在终端生态上的又一次突破。头部厂商密集更新开源模型，正重塑中国 AI 落地的格局。

> 从云端到端侧，国产模型的战场正在向操作系统和硬件延伸。`,
};

export default entry;
