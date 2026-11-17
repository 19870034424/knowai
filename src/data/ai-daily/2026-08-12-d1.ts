import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-12-d1",
  issue: 252,
  date: "2026-08-12",
  category: "model",
  isHot: true,
  hotScore: 93,
  title: "DeepSeek-V4-Pro 正式版上线：DeepSWE 从 12.8 跃升至 62.7",
  excerpt:
    "DeepSeek 官网更新 V4-Pro-0813 模型版本，业内视为 V4-Pro 正式版。上下文维持 1M、最大输出提升至 384K，新增 Responses API 与原生图像推理；DeepSWE 基准从预览版 12.8 跃升至 62.7，9 项智能体基准与全球顶尖模型几乎持平。",
  tags: ["DeepSeek", "V4-Pro", "开源", "智能体"],
  sources: [
    { name: "证券时报", url: "https://stcn.com/article/detail/4073162.html" },
    { name: "东方财富", url: "https://finance.eastmoney.com/a/202608133840020747.html" },
    { name: "21财经", url: "https://m.21jingji.com/article/20260813/herald/5fb177ef71b59b4566bf4d4a4ae9e51d.html" },
  ],
  editorComment:
    "DeepSWE 从 12.8 到 62.7，近 5 倍的跃升说明这代模型的真功夫在「智能体编程」。CyberGym 83.3 略超 Anthropic Fable 的 83.1，输出价格却不足 Grok 4.6 的七分之一。开源 + 极致性价比的组合拳，正在把闭源模型的定价逻辑逼到墙角。",
  body: `## 版本信息

- 8 月 12 日晚间，DeepSeek 官网 API 文档更新 V4-Pro-0813 模型版本，支持非思考与思考模式
- 业内普遍认为即 V4-Pro 正式版，调用名称仍为 \`DeepSeek-v4-pro\`
- V4 系列最早于 2026 年 4 月 24 日发布预览版并开源

## 技术规格

- 上下文维持 1M（100 万 Token），最大输出提升至 384K
- 新增 Responses API 支持
- 首次支持原生图像推理（多模态能力）

## 性能提升

- DeepSWE（AI 编程智能体基准）：12.8 → 62.7
- Terminal Bench 2.1：72.1 → 87.9
- CyberGym：52.7 → 83.3（略超 Anthropic Fable 的 83.1）
- 官方称 9 项智能体基准得分已与全球顶尖模型几乎持平

## 定价

8 月 17 日零点起采用峰谷定价，闲时价格为高峰一半；V4-Pro 高峰输出价从 6 元涨至 27 元（每百万 token）。

> 开源模型的智能体能力，正在对闭源旗舰形成实质冲击。`,
};

export default entry;
