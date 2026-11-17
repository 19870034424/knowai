import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-14-d3",
  issue: 254,
  date: "2026-08-14",
  category: "industry",
  isHot: false,
  title: "Anthropic 被曝 10 月启动 IPO，估值或达 2 万亿美元，成史上最大 IPO",
  excerpt:
    "多方消息称 Anthropic 最快 10 月上市，估值预期 2 万亿美元，若兑现将超越 SpaceX 的 1.77 万亿纪录。其年化营收已从 2025 年初的 10 亿美元增至 2026 年 5 月的 470 亿美元。",
  tags: ["Anthropic", "IPO", "融资", "估值"],
  sources: [
    { name: "新浪财经", url: "https://finance.sina.com.cn/jjxw/2026-08-13/doc-inineiys0055547.shtml" },
    { name: "财联社", url: "https://api3.cls.cn/share/article/2453351" },
    { name: "界面新闻", url: "https://www.jiemian.com/article/14919745.html" },
  ],
  body: `## 上市进展

- Anthropic 预计最快 2026 年 10 月启动 IPO，投资方预期估值 2 万亿美元甚至更高
- 若兑现将超越 SpaceX 的 1.77 万亿美元纪录，成为史上最大 IPO
- 管理层尚未正式敲定估值目标，公司已于 6 月向 SEC 秘密递交 S-1

## 营收轨迹

- 年化营收：2025 年初约 10 亿美元 → 2025 年底 90 亿 → 2026 年 5 月 470 亿美元
- 2026 年第二季度单季营收 109 亿美元，首次实现调整后营业利润 5.59 亿美元
- 投资方预测年末年化营收可达 1000 亿–1200 亿美元

## 背景

- 2026 年 5 月完成 650 亿美元 H 轮融资，投后估值 9650 亿美元，首次超越 OpenAI
- 主要风险：中国对手竞争、AI 监管、美国商务部出口管制、与政府/国防部的诉讼

> 从 10 亿到 470 亿美元只用了不到 18 个月——AI 商业化的速度，正在改写所有关于「增长」的既有认知。`,
};

export default entry;
