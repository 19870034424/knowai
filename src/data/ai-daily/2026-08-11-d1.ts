import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-11-d1",
  issue: 251,
  date: "2026-08-11",
  category: "industry",
  isHot: true,
  hotScore: 90,
  title: "Google Gemini 月活破 10 亿，与 ChatGPT 双雄会师",
  excerpt:
    "皮查伊宣布 Gemini 应用月活突破 10 亿，成为 Google 第 14 款达到此量级的产品；ChatGPT 月活也早已突破 10 亿。AI 助手市场进入「双十亿」时代，ChatGPT 月活份额首次跌破 50%。",
  tags: ["Gemini", "ChatGPT", "用户规模", "里程碑"],
  sources: [
    { name: "TechCrunch", url: "https://techcrunch.com/2026/08/10/mark-zuckerbergs-ai-manifesto-is-exactly-why-people-dont-like-ai/" },
    { name: "网易", url: "https://www.163.com/dy/article/L44JH6C405445SO5.html" },
    { name: "Antara News", url: "https://www.antaranews.com/berita/5690347/aplikasi-google-gemini-capai-satu-miliar-pengguna" },
  ],
  editorComment:
    "「十亿用户」不再是一家独大，而是 Gemini 与 ChatGPT 同时撞线。更值得关注的是结构变化：ChatGPT 月活份额首次跌破 50%（46.4%），Gemini 27.7%、Claude 10.3%。语音（63% 用户用语音对话）和图像（日生成 1.5 亿张）正在成为新的用户习惯。AI 助手从「打字工具」变成「对话入口」了。",
  body: `## 双十亿里程碑

- **Google Gemini**：皮查伊 8 月 11 日宣布应用月活突破 10 亿，成为 Google 第 14 款达到此量级、也是增长最快的产品
- **OpenAI ChatGPT**：8 月 6 日博客提及「超过 10 亿人在使用 ChatGPT」，月活 2026 年 6 月达成，7 月周活达 10 亿峰值

## Gemini 用户数据

- 63% 用户使用语音功能对话
- 每天生成超 1.5 亿张图片
- iOS 平台活跃用户超 1 亿
- 日活用户同比翻三倍

## 市场格局

- ChatGPT 月活份额降至 46.4%（首次跌破 50%）
- Gemini 以 27.7% 居第二，Claude 达 10.3%

> 从文字到语音再到多模态，AI 助手的用户边界正在被重新定义。`,
};

export default entry;
