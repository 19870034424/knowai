import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-07-30-d5",
  issue: 239,
  date: "2026-07-30",
  category: "tools",
  isHot: false,
  title: "腾讯混元开源 AngelSpec 投机解码框架，Hy3 模型推理加速 2.4 倍",
  excerpt:
    "腾讯混元开源端到端投机解码框架 AngelSpec，支持 6 种草稿架构的统一训练管线。在 Hy3-A21B 上 DFly 方案实现 1.98-2.40 倍端到端加速，训练代码及草稿模型权重同步开放。",
  tags: ["腾讯", "开源", "推理", "投机解码"],
  sources: [
    { name: "GitHub", url: "https://github.com/Tencent/AngelSpec" },
    { name: "36氪", url: "https://36kr.com/newsflashes/3916684374371721" },
    { name: "arXiv", url: "https://arxiv.org/abs/2607.25852" },
  ],
  body: `## 技术亮点

AngelSpec 是一个统一、Torch 原生的投机解码训练框架，覆盖草稿模型训练、架构设计到在线部署全流程。支持的草稿架构包括 DFly、DFlash、DFlare、Eagle3、DSpark 和 MTP。

## 关键特性

- MTP 训练支持 TTT（Test-Time Training），含 on-policy 多深度 rollout
- 支持最长 128k 的长上下文训练（Ulysses 序列并行）
- 接受率对齐目标：CE、top-k KL、LK loss、D-PACE 加权
- 基于 Mooncake 的解聚式隐藏状态传输

## 开源资产

除框架本身外，团队开放了 Hy3-A21B 的 MTP 和 DFly 草稿模型权重，以及 Qwen3-8B 的对应草稿模型。

> 做推理加速的可以直接拿来用，腾讯这次开源诚意很足。`,
};

export default entry;
