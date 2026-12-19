import { useCallback, useLayoutEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

// 每条浏览历史各自保存筛选，不把搜索词写入网址或长期存储。
type Snapshot = { fields: Record<string, unknown>; top?: number; item?: string };
const historyEntries = new Map<string, Snapshot>();
function entry(key: string) {
  let value = historyEntries.get(key);
  if (!value) {
    value = { fields: {} };
    historyEntries.set(key, value);
    if (historyEntries.size > 30) historyEntries.delete(historyEntries.keys().next().value);
  }
  return value;
}

export function useListState<T>(field: string, initial: T) {
  const { key } = useLocation();
  const [value, setValue] = useState<T>(() => (historyEntries.get(key)?.fields[field] as T) ?? initial);
  useLayoutEffect(() => {
    entry(key).fields[field] = value;
  }, [field, key, value]);
  return [value, setValue] as const;
}

export function useListPosition() {
  const { key } = useLocation();
  useLayoutEffect(() => {
    const saved = entry(key);
    const frame = requestAnimationFrame(() => {
      if (saved.top === undefined) return;
      window.scrollTo({ top: saved.top, behavior: "instant" });
      if (!saved.item) return;
      const card = document.querySelector<HTMLElement>(`[data-list-item="${CSS.escape(saved.item)}"]`);
      card?.focus({ preventScroll: true });
      card?.scrollIntoView({ block: "nearest", behavior: "instant" });
    });
    return () => {
      cancelAnimationFrame(frame);
      saved.top = window.scrollY;
      saved.item = (document.activeElement as HTMLElement | null)?.dataset?.listItem;
    };
  }, [key]);
}

export function useBackToList(fallback: string) {
  const navigate = useNavigate();
  const { state } = useLocation();
  return useCallback(() => {
    if (state?.fromList && window.history.state?.idx > 0) navigate(-1);
    else navigate(fallback);
  }, [navigate, state, fallback]);
}
