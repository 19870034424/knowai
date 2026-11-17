import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-10-d1",
  issue: 250,
  date: "2026-08-10",
  category: "research",
  isHot: true,
  hotScore: 91,
  title: "Anthropic 60 个子智能体协作，把黎曼猜想相关零点比例从 41.6% 推到 67.2%",
  excerpt:
    "研究版 Claude 在尝试证明黎曼猜想时虽未成功，但通过约 60 个子智能体自主协作（运行一天半、3100 万输出 token），将黎曼 ζ 函数临界线上零点比例下界从 41.6% 提升至 67.2%，被视为 AI4S 从口号转向真实产出。",
  tags: ["Anthropic", "黎曼猜想", "AI4S", "多智能体"],
  sources: [
    { name: "东方网", url: "https://nw.eastday.com/zq/zh/20260811/ea46effd113795825c4f58515dad2c91.html" },
  ],
  editorComment:
    "「没证明黎曼猜想」不是失败，而是 AI4S 的一次标志性产出——把人类数十年才推进到的 41.6% 提升到 67.2%，靠的是 60 个子智能体的自主协作，而非预设算法。这印证了此前 Claude 发现密码学缺陷的逻辑：AI 做科研的价值在于「跑赢人类组合搜索的耐力」，而不是一次性的天才灵感。",
  body: `## 实验内容

研究版 Claude 在尝试证明黎曼猜想时未成功，但取得了实质性进展：

- 通过约 60 个子智能体自主协作
- 运行一天半，执行 2400 条 Shell 命令，3100 万输出 token
- 将黎曼 ζ 函数位于临界线上的零点比例下界，从人类数十年推进到的 41.6% 提升至 67.2%

## 意义

这被视为 AI for Science（AI4S）从口号转向真实产出的标志之一。此前 Claude 还曾发现 NIST 后量子密码候选算法 HAWK 的数学弱点，将密钥恢复成本从 2⁶⁴ 降至 2³⁸。

> 让 AI 自主组队攻克数学难题，科研范式的边界正在被重新划定。`,
};

export default entry;
