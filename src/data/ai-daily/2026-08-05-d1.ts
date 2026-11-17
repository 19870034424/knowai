import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-05-d1",
  issue: 245,
  date: "2026-08-05",
  category: "product",
  isHot: true,
  hotScore: 84,
  title: "Meta 发布 Muse Spark 1.2 与首个编码智能体 Muse Code，正面挑战 OpenAI/Anthropic",
  excerpt:
    "Meta 推出 Muse Spark 1.2 编码模型更新，并发布 Superintelligence Labs 的首个编码智能体 Muse Code，对标 Opus 5、GPT-5.6 Terra、Gemini 3.6 Flash、Grok 4.5。",
  tags: ["Meta", "Muse", "编码智能体", "Coding Agent"],
  sources: [
    { name: "Yahoo Finance", url: "https://ca.finance.yahoo.com/news/meta-debuts-muse-spark-12-and-first-coding-agent-as-it-ramps-competition-with-openai-anthropic-213338398.html" },
  ],
  editorComment:
    "Meta 一直被认为在「前沿模型」上落后，但它绕开了通用大模型，直接押注编码智能体这个最能在开发者群体里立口碑的战场。用第一个 Coding Agent 正面叫板 Opus、GPT、Gemini，是 Meta 切入 AI 竞争最聪明的一步。",
  body: `## 发布要点

- Meta 发布 Muse Spark 1.2，编码向模型更新
- 发布首个编码智能体 Muse Code，来自 Meta Superintelligence Labs
- 对标 Anthropic Opus 5、GPT-5.6 Terra、Gemini 3.6 Flash、Grok 4.5

## 战略信号

- Meta 绕开通用大模型，直接切入编码智能体赛道
- 加剧与 OpenAI、Anthropic 的竞争

> 不做「又一个通用模型」，只做「开发者最痛的那个场景」——Meta 的差异化开始清晰了。`,
};

export default entry;
