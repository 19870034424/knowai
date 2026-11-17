import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-07-30-d4",
  issue: 239,
  date: "2026-07-30",
  category: "tools",
  isHot: false,
  title: "OpenAI 开源 Codex Security CLI 与 SDK：AI 驱动的代码安全扫描工具",
  excerpt:
    "OpenAI 以 Apache-2.0 许可证开源 Codex Security CLI 和 TypeScript SDK（@openai/codex-security），用 GPT-5.6 进行上下文感知的漏洞发现、验证和修复，支持 CI/CD 集成。",
  tags: ["OpenAI", "安全", "开源", "开发者工具"],
  sources: [
    { name: "GitHub", url: "https://github.com/openai/codex-security" },
    { name: "npm", url: "https://www.npmjs.com/package/@openai/codex-security" },
    { name: "IT之家", url: "https://www.ithome.com/0/982/823.htm" },
  ],
  body: `## 功能介绍

Codex Security 不是传统的模式匹配扫描器，而是使用 GPT-5.6 Sol 进行上下文感知分析。核心能力：

- **仓库扫描**：全代码库、指定路径、暂存/未暂存变更
- **PR 审查**：在代码合并前捕获漏洞
- **CI/CD 集成**：通过 \`OPENAI_API_KEY\` 自动化运行
- **漏洞追踪**：跨运行追踪、去重、误报管理
- **AI 补丁**：建议上下文感知的修复方案

## 使用方式

\`\`\`bash
npm install @openai/codex-security
npx codex-security login
npx codex-security scan .
\`\`\`

> 对在意 AI 生成代码安全的开发者来说，这是个实用工具。但需要将代码上下文发送给 OpenAI，受监管行业需注意数据主权。`,
};

export default entry;
