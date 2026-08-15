import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-01-d1",
  issue: 241,
  date: "2026-08-01",
  category: "research",
  isHot: true,
  hotScore: 95,
  title: "OpenAI 演示新模型 Astra：称在 10 个长期未解数学难题上取得突破",
  excerpt:
    "OpenAI 8 月 1 日透露内部版新模型 Astra 在 10 个长期未解数学/理论计算机难题上取得突破，覆盖高维几何、格密码、量子复杂度等，证明用 Lean 形式化，token 成本约 2000 美元。",
  tags: ["OpenAI", "Astra", "数学", "推理"],
  sources: [
    { name: "网易", url: "https://www.163.com/dy/article/L381B99B0511B8LM.html" },
    { name: "C114", url: "https://www.c114.net.cn/ainews/106747.html" },
    { name: "搜狐", url: "https://www.sohu.com/a/1057420174_122014422" },
  ],
  editorComment:
    "「解 10 道未解数学题」这类声明最容易被过度解读——OpenAI 自己都强调没解决任何千禧年难题。真正值得注意的不是「又赢了」，而是证明开始用 Lean 形式化、成本被量化到 2000 美元 token：科学推理正在从「能不能」进入「可验证、可复现、可计价」的阶段。",
  body: `## 突破内容

- 内部版 Astra 在 10 个长期未解数学/理论计算机难题上取得突破
- 覆盖高维几何、编码理论、群论、算子代数、量子复杂度、格密码、极值组合
- 证明用 Lean 证书形式化，10 个解的 token 成本约 2000 美元

## 外界评价

- 曼彻斯特大学数学家称「重大消息」
- OpenAI 研究员 Noam Brown 强调未解决千禧年难题，但称是「科学推理的重要一步」

> 当 AI 的数学能力开始用「形式化证明 + 可计价成本」来表述，科学研究的游戏规则就变了。`,
};

export default entry;
