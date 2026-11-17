import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-02-d1",
  issue: 242,
  date: "2026-08-02",
  category: "research",
  isHot: true,
  hotScore: 90,
  title: "OpenAI 发布 Astra 249 页研究论文，详解 10 道未解难题的解题过程",
  excerpt:
    "OpenAI 随 Astra 发布 249 页完整研究论文，展示对 10 个十年以上未解数学/理论计算机难题的解题过程，全部证明用 Lean 形式化，token 成本约 2000 美元。",
  tags: ["OpenAI", "Astra", "论文", "Lean"],
  sources: [
    { name: "36氪", url: "https://eu.36kr.com/en/p/3921831591341702" },
    { name: "CNBC TV18", url: "https://www.cnbctv18.com/technology/openai-claims-astra-made-a-massive-breakthrough-in-math-19959757.htm" },
  ],
  editorComment:
    "把「宣称突破」升级成「发布 249 页论文 + 全套 Lean 证明」，这是 OpenAI 在跟外部社区玩一场高标准的可验证游戏。发论文、给证明、标成本，等于主动把自家旗舰置于同行审查之下——这种自信本身就是一种信号。",
  body: `## 论文内容

- 发布 249 页完整研究论文，详解 10 道长期未解难题的解题过程
- 覆盖高维几何、编码理论、算术电路复杂度、群论、算子代数、量子复杂度、格密码、极值组合
- 全部证明用 Lean 形式化验证

## 成本与影响

- 10 个解的 token 生成成本约 2000 美元（按 GPT-5.6 Sol API 计）
- 同步推出 ChatGPT for Academic Researchers，向 10 万科学家/数学家免费开放

> 可复现、可审查、可计价——科学推理的「证据标准」正在被 AI 重新定义。`,
};

export default entry;
