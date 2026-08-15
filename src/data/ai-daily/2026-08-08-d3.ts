import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-08-d3",
  issue: 248,
  date: "2026-08-08",
  category: "tools",
  isHot: false,
  title: "腾讯开源浏览器自动化工具 BrowserSkill：给 AI 智能体装上手",
  excerpt:
    "腾讯开源专为 AI Agent 设计的浏览器自动化工具 BrowserSkill，可复用浏览器真实登录状态、不中断当前工作，提供 bsk CLI，兼容 Claude Code、Codex、腾讯 Workbuddy 等客户端。",
  tags: ["腾讯", "浏览器自动化", "开源", "Agent"],
  sources: [
    { name: "站长之家", url: "https://www.chinaz.com/ainews/30233.shtml" },
  ],
  body: `## 核心特性

- 专为 AI Agent 设计的浏览器自动化工具，让智能体拥有「独立干活的双手」
- 复用浏览器真实登录状态，避免重复登录
- 不中断用户当前工作，与现有浏览器会话共存

## 使用方式

- 提供 \`bsk\` CLI 工具
- 兼容 Claude Code、Codex、腾讯 Workbuddy 等客户端
- 项目地址：github.com/Tencent/BrowserSkill

## 定位

在 Agent 生态中，浏览器自动化是最刚需的能力之一。BrowserSkill 把「真实登录态」作为切入点，补上了通用 Agent 工具链的一块关键拼图。

> 让 Agent 直接操控真实浏览器，是「能看网页」到「能干网页」的跨越。`,
};

export default entry;
