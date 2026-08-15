import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-07-d3",
  issue: 247,
  date: "2026-08-07",
  category: "industry",
  isHot: false,
  title: "六巨头发布 AI 智能体插件规范 Agent Plugins 1.0.0，Anthropic 缺席",
  excerpt:
    "AWS、Anysphere（Cursor）、GitHub、微软、OpenAI、Vercel 联合发布 Agent Plugins 1.0.0，统一插件打包规范实现「一次打包、多客户端通用」，谷歌追加为核心维护者，MCP 开创者 Anthropic 未参与。",
  tags: ["Agent", "插件", "标准", "MCP"],
  sources: [
    { name: "36氪", url: "https://www.36kr.com/p/3929271496260994" },
    { name: "网易", url: "https://www.163.com/dy/article/L3O7JD5805568W0A.html" },
  ],
  body: `## 规范内容

Agent Plugins 1.0.0 统一了插件的「包装盒」：目录结构、\`plugin.json\` 清单、\`mcp.json\` 配置，实现一次打包、多客户端通用。规范目前仍标为「工作草案」。

## 参与方

- 发起：AWS、Anysphere（Cursor 母公司）、GitHub、微软、OpenAI、Vercel
- 追加：谷歌当天成为核心维护者
- 缺席：MCP（Model Context Protocol）的开创者 Anthropic

## 行业意义

这是继 MCP 之后，Agent 生态在「连接标准」上的又一次站队。Anthropic 缺席引发业界关注——MCP 生态与 Agent Plugins 生态或将形成竞争格局。

> 当插件的「一次打包」成为现实，谁的客户端多、谁的标准就赢。`,
};

export default entry;
