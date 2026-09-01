import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loadDailyEntries, CATEGORIES } from "../data/content";
import HotTopics from "../components/HotTopics";
import SearchBar from "../components/SearchBar";
import type { DailyEntry } from "../data/types";
import usePageTitle from "../hooks/usePageTitle";

export default function AIDaily() {
  usePageTitle("AI 日报");
  const navigate = useNavigate();
  const [entries, setEntries] = useState<DailyEntry[] | null>(null);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  // 日报正文按需加载：主包不含任何日报内容
  useEffect(() => {
    let alive = true;
    loadDailyEntries().then((list) => {
      if (alive) setEntries(list);
    });
    return () => {
      alive = false;
    };
  }, []);

  const filtered = (entries ?? []).filter((entry) => {
    const matchCategory = activeCategory === "all" || entry.category === activeCategory;
    const q = search.toLowerCase().trim();
    const matchSearch =
      !q ||
      entry.title.toLowerCase().includes(q) ||
      entry.excerpt.toLowerCase().includes(q) ||
      entry.tags.some((t) => t.toLowerCase().includes(q)) ||
      entry.body.toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });

  const grouped = filtered.reduce<Record<string, DailyEntry[]>>((acc, entry) => {
    (acc[entry.date] ??= []).push(entry);
    return acc;
  }, {});

  const dates = Object.keys(grouped).sort((a, b) => b.localeCompare(a));

  const hasActiveFilters = search !== "" || activeCategory !== "all";

  return (
    <div>
      {/* 标题区 */}
      <section className="text-center pt-[80px] pb-10 px-6">
        <h1 className="text-[48px] font-semibold text-charcoal leading-tight tracking-[-0.025em] m-0 mb-3">
          AI 日报
        </h1>
        <p className="text-[15px] text-muted m-0">每日人工智能行业观察与思考</p>
      </section>

      <section className="max-w-[880px] mx-auto px-6 pb-20">
        {/* 筛选工具栏：分类 pill 左 | 搜索右 */}
        <div className="flex items-center gap-3 mb-10">
          <div className="flex gap-1 flex-wrap flex-1">
            {[{ key: "all", label: "全部" }, ...CATEGORIES].map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`text-[11px] px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
                  activeCategory === cat.key
                    ? "bg-charcoal text-cream btn-inset"
                    : "bg-transparent text-muted hover:text-charcoal hover:bg-charcoal-03"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <SearchBar value={search} onChange={setSearch} />
        </div>

        {/* 近期热点 */}
        {entries && <HotTopics entries={entries} />}

        {/* 激活筛选提示 */}
        {hasActiveFilters && (
          <div className="flex items-center gap-2 mb-6 text-[12px] text-muted">
            <span>筛选结果：{filtered.length} 条</span>
            <button
              onClick={() => { setSearch(""); setActiveCategory("all"); }}
              className="text-[12px] text-charcoal underline cursor-pointer bg-transparent border-0 hover:opacity-70 transition-opacity"
            >
              清除
            </button>
          </div>
        )}

        {/* 时间线 */}
        {entries === null ? (
          <p className="text-center py-20 text-sm text-muted">日报加载中…</p>
        ) : dates.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted text-sm mb-4">没有找到匹配的日报</p>
            <button
              onClick={() => { setSearch(""); setActiveCategory("all"); }}
              className="text-sm text-charcoal underline cursor-pointer bg-transparent border-0 hover:opacity-70 transition-opacity"
            >
              清除筛选条件
            </button>
          </div>
        ) : (
          dates.map((date) => (
            <div key={date} className="mb-12">
              <div className="mb-5">
                <span className="text-[11px] text-muted tracking-[0.04em]">{date}</span>
              </div>
              <div className="flex flex-col gap-0">
                {grouped[date].map((entry, i, arr) => {
                  const isLast = i === arr.length - 1;
                  return (
                  <div key={entry.id} className="flex gap-3">
                    {/* 时间线列：竖线 + 圆点 */}
                    <div className="relative flex flex-col items-center w-4 flex-shrink-0">
                      <span className="relative z-10 w-2 h-2 rounded-full bg-charcoal/25 mt-[22px]" />
                      {!isLast && (
                        <div className="flex-1 w-px bg-border-light mt-1.5 min-h-[8px]" />
                      )}
                    </div>

                    {/* 卡片 */}
                    <div
                      className="group cursor-pointer bg-cream border border-border-light rounded-[12px] flex-1 mb-4 hover:border-charcoal/40 transition-colors min-w-0"
                      role="button"
                      tabIndex={0}
                      onClick={() => navigate(`/ai-daily/${entry.id}`)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          navigate(`/ai-daily/${entry.id}`);
                        }
                      }}
                    >
                      <div className="py-5 px-5">
                        {/* 元信息行 */}
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="text-[10px] text-muted tabular-nums">#{entry.issue}</span>
                          {(() => {
                            const cat = CATEGORIES.find((c) => c.key === entry.category);
                            return (
                              <span className="text-[10px] text-muted">
                                {cat?.label}
                              </span>
                            );
                          })()}
                          {entry.hotScore && (
                            <span className="text-[10px] text-muted">★ {entry.hotScore}</span>
                          )}
                          {entry.sources && entry.sources.length > 0 && (
                            <span className="text-[10px] text-muted">
                              · {entry.sources.length} 信源
                            </span>
                          )}
                        </div>

                        {/* 标题 */}
                        <h3 className="text-[17px] font-semibold text-charcoal leading-[1.35] m-0 mb-1.5">
                          {entry.title}
                        </h3>

                        {/* 摘要 */}
                        <p className="text-[14px] text-muted leading-relaxed m-0 mb-2 line-clamp-2">
                          {entry.excerpt}
                        </p>

                        {/* 标签 */}
                        <div className="flex gap-1.5 flex-wrap mb-2">
                          {entry.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[11px] text-muted px-2 py-0.5 border border-border-light rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* 编辑点评（仅热点） */}
                        {entry.isHot && entry.editorComment && (
                          <div className="border-l-[3px] border-charcoal/40 py-2.5 px-3.5 rounded-r-[8px] mt-3 bg-charcoal-03">
                            <p className="text-[13px] text-muted leading-relaxed m-0">
                              <span className="font-semibold text-charcoal">编辑点评：</span>
                              {entry.editorComment}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
                })}
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
