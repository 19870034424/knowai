import type { DailyReport } from "../types/daily";
import dailyData from "./dailyData.json";

// 服务器可独立更新静态索引，网络异常时回退到随包快照。
export const bundledIndex: DailyReport[] = [...dailyData].sort((a, b) => b.date.localeCompare(a.date));

export async function fetchDailyIndex(signal: AbortSignal): Promise<DailyReport[]> {
  const res = await fetch("/data/daily/index.json", { cache: "no-cache", signal });
  if (!res.ok) throw new Error("日报索引获取失败");
  const list = await res.json();
  if (!Array.isArray(list) || !list.length || !list.every(issue =>
    /^\d{4}-\d{2}-\d{2}$/.test(issue?.date) && typeof issue.title === "string" &&
    Array.isArray(issue.tags) && issue.tags.every((tag: unknown) => typeof tag === "string")
  )) throw new Error("无效的日报索引");
  return list.sort((a, b) => b.date.localeCompare(a.date));
}

async function readMarkdown(url: string, signal: AbortSignal) {
  const response = await fetch(url, { signal });
  if (!response.ok || response.headers.get("content-type")?.includes("text/html")) {
    return "";
  }
  const text = await response.text();
  return /^\s*(?:---\s*)*$/.test(text) ? "" : text;
}

export async function fetchDailyContent(date: string, signal: AbortSignal) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return "";

  const local = await readMarkdown(`/data/daily/md/${date}.md`, signal);
  if (local) return local;

  // 少数旧刊只保留了目录标题，不从其他站点加载正文。
  const entry = bundledIndex.find(issue => issue.date === date);
  return entry ? entry.title + "\n\n本期仅保留标题，暂无正文。" : "";
}
