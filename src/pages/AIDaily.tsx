import { useState } from "react";
import { Link } from "react-router-dom";
import DailyHeadlines from "../components/DailyHeadlines";
import PillFilter from "../components/PillFilter";
import { dailyCategories, dailyEntries } from "../data/daily";
import type { DailyEntry } from "../data/types";
import usePageTitle from "../hooks/usePageTitle";

const categories = ["全部", ...Object.values(dailyCategories)];

export default function AIDaily() {
  usePageTitle("AI 日报");
  const [activeCategory, setActiveCategory] = useState("全部");
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();

  const grouped = new Map<string, DailyEntry[]>();
  for (const entry of dailyEntries) {
    if (activeCategory !== "全部" && activeCategory !== dailyCategories[entry.category]) continue;
    if (
      query &&
      ![entry.title, entry.excerpt, ...entry.tags, entry.body].some(
        (text) => text.toLowerCase().includes(query),
      )
    ) continue;
    const dateEntries = grouped.get(entry.date);
    if (dateEntries) dateEntries.push(entry);
    else grouped.set(entry.date, [entry]);
  }

  return (
    <div className="mx-auto max-w-[880px] px-6 pt-24 pb-20 md:pt-28">
      <h1 className="text-[40px] font-semibold leading-tight tracking-[-0.02em] md:text-[52px]">
        AI 日报
      </h1>
      <DailyHeadlines />
      <h2 className="text-xl font-semibold">历史归档</h2>
      <div className="mt-4 mb-8 flex flex-wrap items-center gap-4">
        <PillFilter options={categories} active={activeCategory} onChange={setActiveCategory} />
        <input
          type="search"
          aria-label="搜索日报"
          placeholder="搜索日报"
          className="w-full rounded-lg border border-charcoal/40 bg-cream px-3 py-2 text-sm sm:w-auto"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      {grouped.size === 0 && <p role="status" className="py-10 text-sm text-muted">没有找到匹配的日报。</p>}
      {[...grouped].map(([date, entries]) => (
        <section key={date} className="mb-8 last:mb-0">
          <h2 className="mb-3 text-sm font-semibold tabular-nums text-muted">
            <time dateTime={date}>{date}</time>
          </h2>
          <ul className="grid list-none gap-3">
            {entries.map((entry) => (
              <li key={entry.id}>
                <Link
                  to={`/ai-daily/${entry.id}`}
                  className="block rounded-card border border-charcoal/40 p-5 no-underline transition-opacity hover:opacity-70"
                >
                  <p className="mb-1.5 text-xs text-muted">{dailyCategories[entry.category]}</p>
                  <h3 className="text-lg font-semibold leading-snug">{entry.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{entry.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
