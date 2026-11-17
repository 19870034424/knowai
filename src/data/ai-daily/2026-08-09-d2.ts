import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-09-d2",
  issue: 249,
  date: "2026-08-09",
  category: "tools",
  isHot: false,
  title: "MCP 最大规模升级：无状态核心落地 Claude，月下载破 4 亿",
  excerpt:
    "MCP 2026-07-28 规格从「有状态」转向「无状态」核心，可在无服务器/边缘架构水平扩展，MCP Apps 与 Tasks 成为正式扩展；MCP 月 SDK 下载量突破 4 亿次，Claude 连接器目录已有 950+ 服务器。",
  tags: ["MCP", "Claude", "Anthropic", "协议"],
  sources: [
    { name: "Claude Blog", url: "https://claude.com/blog/bringing-mcp-2026-07-28-to-claude" },
    { name: "36氪", url: "https://eu.36kr.com/zh/p/3916379879861638" },
    { name: "Gigazine", url: "https://gigazine.net/gsc_news/en/20260729-model-context-protocol-2026-07-28" },
  ],
  body: `## 无状态核心

- 放弃 \`Mcp-Session-Id\` 头部和初始化握手，改为纯请求/响应模式
- 每个请求「自描述」，可部署在 AWS Lambda、Vercel、Cloudflare Workers 等无服务器/边缘架构
- 实现水平扩展

## 标准化扩展

- **MCP Apps**：可在 Claude 对话中直接渲染交互式 UI
- **Tasks**：支持长期运行任务
- **认证**：对齐生产级 OAuth 2.0 与 OIDC，可接入 Entra、Okta 等企业身份系统

## 数据里程碑

- MCP 月 SDK 下载量突破 4 亿次（年内增长 4 倍）
- TypeScript 和 Python SDK 累计下载量均破 10 亿次
- Claude 连接器目录已有 950+ 个 MCP 服务器

> 无状态化让 MCP 从「桌面协议」真正跨入生产级基础设施。`,
};

export default entry;
