import type { DailyEntry } from "./types";

export const dailyCategories: Record<DailyEntry["category"], string> = {
  model: "模型发布",
  product: "产品更新",
  industry: "行业动态",
  safety: "安全与对齐",
  research: "论文研究",
  tools: "工具教程",
};

// 归档数据只由日报路由引用，打开日报时一次加载。
const entries = import.meta.glob<DailyEntry>("./ai-daily/*.ts", {
  eager: true,
  import: "default",
});

export const dailyEntries = Object.values(entries).sort(
  (a, b) => b.date.localeCompare(a.date) || (b.hotScore ?? 0) - (a.hotScore ?? 0),
);
