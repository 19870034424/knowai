import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-07-30-d1",
  issue: 239,
  date: "2026-07-30",
  category: "model",
  isHot: true,
  hotScore: 95,
  title: "Kimi K3 开放日：模型权重、技术报告和关键 Infra 技术同步开放",
  excerpt:
    "月之暗面全面开源 Kimi K3 的模型权重（2.8 万亿参数）、47 页技术报告和三项 Infra 技术（MoonEP、FlashKDA、AgentEnv），29 家信源同时报道，成为本周最重磅的模型发布。",
  tags: ["Kimi", "开源", "MoE", "月之暗面"],
  sources: [
    { name: "月之暗面官方", url: "https://hub-assets-cache.baai.ac.cn/view/56714" },
    { name: "DoNews", url: "https://www.donews.com/news/detail/1/6648549.html" },
    { name: "品玩", url: "https://www.pingwest.com/a/315963" },
    { name: "VentureBeat", url: "https://venturebeat.com/technology/kimi-k3s-full-weights-are-here-but-theyre-open-with-a-caveat-what-enterprises-should-know" },
  ],
  editorComment:
    "Kimi K3 的全面开放不仅是技术实力的展示，更标志着国产模型从'追赶'到'引领'的心态转变。2.8T 参数、896 个路由专家、原生 100 万 Token 上下文——这些数字背后是完整的训练和推理基础设施开源。做 AI 应用的开发者应该认真研究其 Infra 方案。",
  body: `## 开放内容

月之暗面此次开放包括：模型权重（含 base 和 instruct 版本，约 1.56TB）、47 页完整技术报告（架构设计、训练细节、评估结果）、以及三项关键 Infra 技术。

- **MoonEP**：面向大规模 MoE 的高性能专家并行通信库
- **FlashKDA**：KDA 线性注意力的高性能计算算子，Prefill 速度提升 1.72-2.22 倍
- **AgentEnv**：与 KVCache.ai 合作的沙箱系统，累计创建 5120 万个沙箱

## 技术亮点

Kimi K3 采用混合专家架构（MoE），总参数 2.8 万亿，含 896 个路由专家，每 Token 激活 16 个专家 + 2 个共享专家。KDA 混合注意力机制以 3:1 比例混合线性注意力与全局注意力，75% 注意力层使用 KDA，支持原生 100 万 Token 上下文窗口。

## 行业影响

这是国内首次有头部 AI 公司如此彻底地开放旗舰模型的技术细节。许可证允许个人及普通企业免费商用，但年收入超 2000 万美元的企业需另行签署协议。

> 开放不是目的，建立生态才是。Kimi K3 的这一举动可能会倒逼更多公司走向开放。`,
};

export default entry;
