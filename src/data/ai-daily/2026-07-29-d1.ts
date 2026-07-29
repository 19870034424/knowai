import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-07-29-d1",
  issue: 238,
  date: "2026-07-29",
  category: "research",
  isHot: true,
  hotScore: 78,
  title: "Anthropic 用 Claude 发现密码学算法缺陷，HAWK 密钥强度减半",
  excerpt:
    "Anthropic 使用 Claude Mythos 预览版在半自主多智能体框架中工作约 60 小时，发现 NIST 后量子密码候选算法 HAWK 的数学弱点，密钥恢复成本从 2⁶⁴ 降至 2³⁸ 次运算。API 成本约 10 万美元。",
  tags: ["Anthropic", "密码学", "安全", "研究"],
  sources: [
    { name: "Anthropic Blog", url: "https://www.anthropic.com/research/discovering-cryptographic-weaknesses" },
    { name: "The Hacker News", url: "https://thehackernews.com/2026/07/claude-ai-just-cracked-post-quantum.html" },
    { name: "CSOonline", url: "https://www.csoonline.com/article/4202920/mythos-takes-its-first-shot-at-post-quantum-cryptography.html" },
    { name: "TNW", url: "https://thenextweb.com/news/anthropic-claude-mythos-cryptographic-attacks-hawk-aes" },
  ],
  editorComment:
    "让 Claude 在真实密码标准中自主发现数学弱点，比论文刷分实在得多。HAWK 经过了两年专家评审都未被发现这个问题——Claude 在 60 小时内找到了。这证明 AI 在安全攻防上能成为研究者的搭档，而不仅仅是工具。密码学社区应该认真对待这个信号。",
  body: `## 研究发现

Claude Mythos 预览版在 HAWK（NIST 后量子密码候选数字签名方案）的格结构中发现了此前未知的数学对称性（'非平凡自同构'）。这一发现将 HAWK-256 的密钥恢复攻击成本从 2⁶⁴ 降至 2³⁸ 次运算——降低约 4.4 万亿倍。

## 工作方式

- 半自主多智能体框架，人类操作者仅提供项目管理指导
- 操作者不是格密码专家
- 约 60 小时运行时间
- 关键发现来自两个 AI 工作智能体的协作：一个最初否定了方案，另一个找到了完全利用的方法
- API 成本约 10 万美元

## 影响

- 无生产系统受影响（HAWK 仅为候选方案）
- HAWK 密钥大小需要翻倍才能恢复安全强度，这消除了其效率优势
- Anthropic 遵循负责任的披露流程，与 HAWK 作者和 NIST 协调

> AI + 密码学 = 更安全的数字世界。同时也提醒我们：后量子密码迁移的紧迫性比想象中更高。`,
};

export default entry;
