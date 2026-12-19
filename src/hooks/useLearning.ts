import { useEffect, useState } from "react";
import { aiKnowledgeConceptData } from "../data/aiKnowledgeConceptData";

const key = "knowai.learning.v1";
const ids = new Set(aiKnowledgeConceptData.map(item => item.id));
function readIds(items: unknown) {
  return new Set<string>(Array.isArray(items) ? items.filter(id => ids.has(id)) : []);
}
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "{}");
    return { done: readIds(data.done), saved: readIds(data.saved) };
  } catch {
    return { done: new Set<string>(), saved: new Set<string>() };
  }
}

export function useLearning() {
  const [records, setRecords] = useState(load);
  const [warning, setWarning] = useState("");
  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === key || event.key === null) setRecords(load());
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  function toggle(field: "done" | "saved", id: string) {
    const changed = new Set(records[field]);
    if (changed.has(id)) changed.delete(id);
    else changed.add(id);
    const next = { ...records, [field]: changed };
    setRecords(next);
    try {
      localStorage.setItem(key, JSON.stringify({ done: [...next.done], saved: [...next.saved] }));
      setWarning("");
    } catch {
      setWarning("浏览器存储不可用，新的进度和收藏仅在当前页面有效。");
    }
  }
  return { ...records, toggle, warning };
}
