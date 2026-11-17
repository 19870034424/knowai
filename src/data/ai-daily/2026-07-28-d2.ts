import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-07-28-d2",
  issue: 237,
  date: "2026-07-28",
  category: "tools",
  isHot: false,
  title: "OpenRouter 推出 LangChain 集成包，支持 400+ 模型与自动故障切换",
  excerpt:
    "OpenRouter 发布 langchain-openrouter (Python) 和 @langchain/openrouter (TypeScript) 专用集成包，LangChain 应用无需改造即可调用 400+ 模型和 70+ 提供商，自动处理负载均衡与故障切换。",
  tags: ["OpenRouter", "LangChain", "API", "开发者工具"],
  sources: [
    { name: "OpenRouter", url: "https://openrouter.ai" },
  ],
  body: `## 集成方式

ChatOpenRouter 替代了之前用 ChatOpenAI + base_url 的方案：

- 切换模型只需修改 \`provider/model\` 格式的字符串
- 自动处理负载均衡和多提供商故障切换
- 支持 400+ 模型和 70+ 提供商
- Python 和 TypeScript 双语言支持

\`\`\`python
from langchain_openrouter import ChatOpenRouter
llm = ChatOpenRouter(model="openai/gpt-5.6-sol")
\`\`\`

> 已绑定 OpenRouter 的团队可以无痛升级。但新团队需评估是否值得引入新依赖——直接用官方 SDK 在大多数场景下已经足够。`,
};

export default entry;
