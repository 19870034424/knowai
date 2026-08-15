import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-13-d1",
  issue: 253,
  date: "2026-08-13",
  category: "model",
  isHot: true,
  hotScore: 92,
  title: "阿里开放 Qwen3.8-2.4T-A95B 模型权重，头部厂商密集更新开源模型",
  excerpt:
    "阿里开放 Qwen3.8 系列最大尺寸模型 Qwen3.8-2.4T-A95B 权重，首次将 Max 级别旗舰权重开源。同一天 DeepSeek 更新 V4-Pro、Meta 开放 Muse Spark 1.2，国产与海外头部厂商密集更新开源模型。",
  tags: ["Qwen", "阿里", "开源", "Qwen3.8"],
  sources: [
    { name: "证券时报", url: "https://stcn.com/article/detail/4073162.html" },
    { name: "太平洋电脑网", url: "https://news.pconline.com.cn/2179/21797485.html" },
    { name: "杭州网", url: "https://news.hangzhou.com.cn/zjnews/content/2026-08/04/content_9271690.htm" },
  ],
  editorComment:
    "Max 级别旗舰权重首次开源，是这轮开源竞赛的一个标志性节点。Qwen3.8 的 2.4 万亿参数 + 百万上下文 + 原生视觉，配上 8 月 3 日发布时演示的「16 天自主编程」能力，意味着企业现在能拿到与闭源旗舰同级的「原料」。开源的边界，已经从「小模型」推到「旗舰」。",
  body: `## 开源内容

- 阿里开放 Qwen3.8 系列最大尺寸模型 Qwen3.8-2.4T-A95B 权重
- 首次将 Max 级别旗舰模型权重对外开源
- Qwen3.8 于 8 月 3 日发布，总参数量 2.4 万亿，稀疏 MoE 架构、单次激活 95B

## 能力回顾

- 百万 Token 上下文窗口，原生多模态视觉能力
- Arena 榜单仅次于 Claude 系列，CodeArena 全球第四、Vision Arena 全球第二
- OSWorld-Verified 以 86.1 分位居主流模型首位
- 演示中自主编程约 16 天，做出自进化智能体框架「oh-my-cli」，全程无需人工干预

## 行业背景

头部厂商同日密集更新：DeepSeek 更新 V4-Pro、Meta 开放 Muse Spark 1.2 权重。开源模型正对闭源旗舰形成「围剿」，重塑定价逻辑。

> 旗舰权重开源，意味着开源阵营第一次站到了与闭源同级的位置。`,
};

export default entry;
