---
name: update-daily
description: 更新 KnowAI 网站的 AI 日报内容。当用户说「更新日报」「补日报」「日报旧了」「更新 AI 日报」「日报更新到 X 月 X 日」「加几天的日报」「日报内容过时」等时触发。此 skill 指导搜索最近的真实 AI 行业新闻，并按 DailyEntry 格式在 src/data/ai-daily/ 目录生成 .ts 文件。
---

# 更新 AI 日报

把 AI 日报从当前最新日期补齐到目标日期（默认到今天），内容基于**真实 AI 行业新闻**，每条含**真实来源链接**。

## 工作流程

### 1. 确认范围

- 先 `ls src/data/ai-daily/` 看现有文件，确定当前最新日期和最新 issue 号。
- 若用户已指定日期范围/天数，直接执行；否则用 AskUserQuestion 确认两件事：
  - **时间范围**：补到哪天（补最近一周 / 补最近几天 / 补齐缺失区间）
  - **条目密度**：每天精简 3~4 条 或 丰富 5~6 条

### 2. 搜索真实新闻

- 用 WebSearch 搜索最近的真实 AI 新闻（中英文都搜，多搜几轮）。
- 覆盖六大类：`model`(模型发布) / `product`(产品更新) / `industry`(行业动态) / `safety`(安全对齐) / `research`(论文研究) / `tools`(工具教程)。
- 每条新闻必须核对三样：**发生日期**、**事实要点**、**真实来源 URL**。没有真实 URL 的素材宁可不写。

### 3. 生成文件

- 文件名 `YYYY-MM-DD-dN.ts`（N 从 1 递增），放入 `src/data/ai-daily/`。
- `issue` 号 = 前一天 issue + 1，同一天所有条目共用同一 issue 号。
- **无需修改任何其他代码**，`import.meta.glob` 构建时自动收录。

### 4. 验证

- 运行 `npx tsc --noEmit`，确保无类型错误。
- 确认 dev server HMR 无报错。

## 文件格式

`import type { DailyEntry } from "../types";` 后导出 default entry。字段见 `src/data/types.ts` 的 `DailyEntry` 接口，模板：

```ts
import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "YYYY-MM-DD-dN",
  issue: 0,                         // 前一天 issue + 1
  date: "YYYY-MM-DD",
  category: "model",                // model | product | industry | safety | research | tools
  isHot: false,                     // 是否进「近期热点」
  hotScore: undefined,              // 热点条目 60-99
  title: "",
  excerpt: "",
  tags: [],                         // 3~5 个
  sources: [{ name: "", url: "" }], // 真实来源，2~4 个
  editorComment: "",                // 编辑点评，热点条目必填
  body: `## 小标题

正文，支持 **Markdown**。

> 引用块
`,
};

export default entry;
```

## 内容要求

- **每天 1~2 条热点**（`isHot: true` + `hotScore` 60-99 + 有观点的 `editorComment`），其余为非热点。
- 热点条目要有编辑点评（`editorComment`），非热点可省略。
- `title` 一句话点明事件 + 关键数字；`excerpt` 50~80 字概述；`body` 用 `## 小标题` + 列表 + 结尾引用块。
- 类别尽量均衡，不要连续几天全是一种类别。
- 中文写作，与现有条目风格一致（参考 `src/data/ai-daily/` 里已有的文件）。

## 参考

- 字段定义：`src/data/types.ts`
- 空模板脚手架：`scripts/new-daily.ts`
- 现有条目范例：`src/data/ai-daily/2026-07-30-d1.ts`（热点）、`2026-07-30-d6.ts`（非热点）
