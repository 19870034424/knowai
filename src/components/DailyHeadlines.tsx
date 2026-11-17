import { useEffect, useState } from "react";

interface Item {
  title: string;
  url: string;
  source: string;
  publishedAt: string;
}

interface Snapshot {
  generatedAt: string;
  items: Item[];
}

const date = new Intl.DateTimeFormat("zh-CN", {
  timeZone: "Asia/Shanghai",
  month: "long",
  day: "numeric",
});

export default function DailyHeadlines() {
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/ai-daily-latest.json", { signal: controller.signal, cache: "no-cache" })
      .then(async (response) => {
        if (!response.ok) return;
        const latest = (await response.json()) as Snapshot;
        if (!controller.signal.aborted && latest.items.length) setSnapshot(latest);
      })
      .catch(() => {
        // The original issue link stays available if the snapshot cannot load.
      });
    return () => controller.abort();
  }, []);

  return (
    <section className="mt-6 mb-10" aria-labelledby="daily-headlines">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <div className="flex items-baseline gap-3">
          <h2 id="daily-headlines" className="text-xl font-semibold">最新资讯</h2>
          {snapshot && (
            <time className="text-xs text-muted" dateTime={snapshot.generatedAt}>
              {date.format(new Date(snapshot.generatedAt))}更新
            </time>
          )}
        </div>
        <a href="https://aihot.news/daily" target="_blank" rel="noopener noreferrer"
          className="text-sm text-muted no-underline transition-opacity hover:opacity-70">
          查看 AIHOT 日报原刊 ↗
        </a>
      </div>
      {snapshot && (
        <ul className="list-none divide-y divide-border-light rounded-card border border-charcoal/40 px-5">
          {snapshot.items.map((item) => (
            <li key={item.url}>
              <a href={item.url} target="_blank" rel="noopener noreferrer"
                className="block py-3.5 no-underline transition-opacity hover:opacity-70">
                <span className="block break-words font-semibold leading-snug">{item.title}</span>
                <span className="mt-1 block text-sm text-muted">
                  {item.source} · <time dateTime={item.publishedAt}>{date.format(new Date(item.publishedAt))}</time>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
