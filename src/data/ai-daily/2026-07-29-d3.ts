import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-07-29-d3",
  issue: 238,
  date: "2026-07-29",
  category: "product",
  isHot: false,
  title: "Gemini API Managed Agents 升级 3.6 Flash，新增环境钩子与免费套餐",
  excerpt:
    "Google DeepMind 将 Managed Agents 默认模型升级为 Gemini 3.6 Flash，新增沙箱环境钩子（可在工具调用前后执行自定义脚本）、预算控制和 cron 定时触发功能，并推出免费套餐。",
  tags: ["Google", "Agent", "API", "Gemini"],
  sources: [
    { name: "Google AI Blog", url: "https://developers.googleblog.com" },
  ],
  body: `## 新功能

- **环境钩子**：在沙箱内工具调用前后执行自定义脚本，用于安全审查、代码格式化等
- **预算控制**：设置 token 或调用次数上限，防止意外超支
- **Cron 定时触发**：按 cron 表达式定期执行 Agent 任务
- **免费套餐**：降低试用门槛

## 模型升级

默认模型从 Gemini 3.5 Flash 升级为 3.6 Flash，推理速度和准确率均有提升。用户也可显式选择 3.5 Flash 或 3.5 Flash-Lite。

> 对重度依赖 Agent 做代码审计和自动化任务的团队是个实用升级。Offdeal 已经在生产环境中使用。`,
};

export default entry;
