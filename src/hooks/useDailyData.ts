import { useEffect, useState } from "react";
import { fetchDailyContent, fetchDailyIndex, bundledIndex } from "../utils/dailyApi";
import { readHotSnapshot, type HotSnapshot } from "../utils/dailyHot";

let lastHot: HotSnapshot | null = null;

export function useHotBoard() {
  const [board, setBoard] = useState(lastHot);
  const [now, setNow] = useState(Date.now);
  const [failed, setFailed] = useState(false);
  const [attempt, retry] = useState(0);
  useEffect(() => {
    let request: AbortController | undefined;
    async function refresh() {
      if (document.hidden) return;
      setNow(Date.now());
      request?.abort();
      const pending = new AbortController();
      request = pending;
      const timeout = window.setTimeout(() => pending.abort(), 12000);
      try {
        const response = await fetch("/data/daily/hot.json", { cache: "no-cache", signal: pending.signal });
        if (!response.ok) throw new Error("热点数据暂不可读");
        const snapshot = readHotSnapshot(await response.json());
        if (pending.signal.aborted) return;
        if (!lastHot || snapshot.generatedAt >= lastHot.generatedAt) lastHot = snapshot;
        setBoard(lastHot);
        setFailed(false);
      } catch {
        if (request === pending) setFailed(true);
      } finally {
        window.clearTimeout(timeout);
      }
    }
    void refresh();
    const timer = window.setInterval(refresh, 5 * 60000);
    const clock = window.setInterval(() => { if (!document.hidden) setNow(Date.now()); }, 30000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      request?.abort();
      request = undefined;
      window.clearInterval(timer);
      window.clearInterval(clock);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [attempt]);
  return { board, now, failed, retry: () => { setFailed(false); retry(n => n + 1); } };
}

let lastIndex = bundledIndex;

export function useDailyIndex() {
  const [list, setList] = useState(lastIndex);
  useEffect(() => {
    let request: AbortController | undefined;
    const refresh = async () => {
      if (document.hidden) return;
      request?.abort();
      const current = new AbortController();
      request = current;
      try {
        const next = await fetchDailyIndex(current.signal);
        if (!current.signal.aborted && next[0].date >= lastIndex[0].date) {
          lastIndex = next;
          setList(next);
        }
      } catch {
        // 索引暂时不可读时，保留最近一次成功加载的刊期。
      }
    };
    void refresh();
    const timer = window.setInterval(refresh, 15 * 60 * 1000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      request?.abort();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return list;
}

type DailyContent = {
  date: string;
  content: string;
  error: string | null;
};

export function useDailyContent(date: string) {
  const [result, setResult] = useState<DailyContent | null>(null);

  useEffect(() => {
    if (!date) return;
    const controller = new AbortController();
    const { signal } = controller;

    fetchDailyContent(date, signal).then(
      (content) => {
        if (!signal.aborted) setResult({ date, content, error: null });
      },
      () => {
        if (!signal.aborted) setResult({ date, content: "", error: "获取日报内容失败，请稍后重试" });
      },
    );

    return () => controller.abort();
  }, [date]);

  if (result?.date !== date) return { content: "", loading: Boolean(date), error: null };
  return { ...result, loading: false };
}
