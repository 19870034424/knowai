import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-03-d1",
  issue: 243,
  date: "2026-08-03",
  category: "model",
  isHot: true,
  hotScore: 97,
  title: "阿里发布 Qwen3.8-Max：2.4 万亿参数旗舰，自主编程 16 天交付项目",
  excerpt:
    "阿里 8 月 3 日发布新一代旗舰 Qwen3.8-Max，总参数 2.4 万亿、稀疏 MoE 单次激活 950 亿，支持百万上下文与原生视觉，演示中自主编程 16 天交付自进化智能体框架 oh-my-cli。",
  tags: ["Qwen3.8", "阿里", "MoE", "旗舰"],
  sources: [
    { name: "澎湃新闻", url: "https://www.thepaper.cn/newsDetail_forward_33730162" },
    { name: "21财经", url: "http://www.21jingji.com/article/20260803/herald/9bacaa1f6aa44447194fea12f17f7f55.html" },
    { name: "上海证券报", url: "https://www.cnstock.com/commonDetail/754369" },
  ],
  editorComment:
    "「自主编程 16 天、265 次提交、127 个 MR」这种演示，卖点已经从「会写代码」变成「能长期独立交付」。这是旗舰模型竞争的真正分水岭：不再比单次问答，而是比能不能像一个工程师那样，从空文件夹开始干完一个真实项目。",
  body: `## 发布要点

- 8 月 3 日发布新一代基座旗舰 Qwen3.8-Max
- 总参数 2.4 万亿，稀疏 MoE 架构，单次推理激活约 950 亿参数
- 支持百万 Token 上下文、原生视觉理解，编程与办公能力大幅提升

## 自主编程

- 演示中从空文件夹出发，无人干预连续运行约 16 天
- 独立交付自进化智能体框架 oh-my-cli，累计 265 次代码提交、127 个合并请求、151 个议题

## 性能与开源

- Arena 整体仅次于 Claude 系列：Vision Arena 第二、CodeArena 第四
- PaperBench 以 93.0 分超越 Anthropic Fable 5 的 88.8 分
- Qwen3.8-Max 计划下周开源，为 Max 级旗舰首次开源

> 从「能写」到「能独立交付」，自主编程正在重新定义什么叫旗舰。`,
};

export default entry;
