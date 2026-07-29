import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-07-30-d6",
  issue: 239,
  date: "2026-07-30",
  category: "product",
  isHot: false,
  title: "Andrew Ng 创办 LearnVector，获 Coursera 1 亿美元投资，用 AI 实现一对一学习",
  excerpt:
    "Andrew Ng 宣布创办 AI 教育公司 LearnVector，利用 Agentic AI 为每位学习者定制个性化学习路径，获 Coursera 1 亿美元战略投资，估值约 3 亿美元。首批产品预计 2027 年初上线。",
  tags: ["教育", "AI", "Andrew Ng", "创业"],
  sources: [
    { name: "Coursera Investor", url: "https://investor.coursera.com/news/news-details/2026/Coursera-Makes-100-Million-Strategic-Investment-in-LearnVector-a-New-AI-Native-Learning-Company-Founded-by-Andrew-Ng/default.aspx" },
    { name: "TNW", url: "https://thenextweb.com/news/coursera-100-million-andrew-ng-learnvector-ai-learning" },
    { name: "东方财富", url: "https://finance.eastmoney.com/a/202607293824216348.html" },
  ],
  body: `## 产品理念

LearnVector 的核心理念是将学习从'一对多'转变为'一对一'。研究表明无约束的 AI 聊天机器人会损害学习效果——Ng 称之为'认知卸载'。因此 LearnVector 采用结构化引导学习路径，AI 代理规划个人学习路线、适应学习者风格、持续陪伴直到真正掌握。

## 关键信息

- Coursera 1 亿美元战略投资，获得约三分之一股权
- 估值约 3 亿美元
- 面向白领专业人士、企业、政府和高等教育机构
- 使用多个第三方 AI 模型
- 首批产品体验和课程预计 2027 年初上线

> Andrew Ng 不是发论文，是真金白银押注 AI 教育。1 亿美元 + Coursera 的 3 亿学习者生态，教育产品方向值得持续关注。`,
};

export default entry;
