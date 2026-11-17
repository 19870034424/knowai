import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-07-29-d2",
  issue: 238,
  date: "2026-07-29",
  category: "model",
  isHot: false,
  title: "Kimi Linear：一种表现力强且高效的注意力架构，KV Cache 降低 75%",
  excerpt:
    "月之暗面推出 Kimi Linear 混合线性注意力架构，首次在公平对比中证明线性注意力可全面超越全注意力机制。KV Cache 使用量降低最多 75%，1M 上下文下解码吞吐量提升 6 倍。",
  tags: ["Kimi", "注意力机制", "开源", "架构"],
  sources: [
    { name: "GitHub (KDA 内核)", url: "https://github.com/moonshotai/kda" },
    { name: "月之暗面官方", url: "https://hub-assets-cache.baai.ac.cn/view/56714" },
  ],
  body: `## 核心突破

Kimi Linear 是 Kimi K3 中使用的 KDA（Kimi Delta Attention）机制的学术论文版本。它在短上下文、长上下文和强化学习三个场景下首次公平超越全注意力机制。

- KV Cache 使用量降低最多 75%
- 1M 上下文下解码吞吐量提升 6 倍
- 完全取消位置编码，依赖 KDA 衰减机制隐式建模位置
- 已开源 KDA 内核、vLLM 实现及模型权重

> 做长上下文和 RL 训练的团队必读论文，所有核心组件已开源。`,
};

export default entry;
