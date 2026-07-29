import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { dailyEntries, CATEGORIES } from "../data/content";
import HotTopics from "../components/HotTopics";
import SearchBar from "../components/SearchBar";
import type { DailyEntry } from "../data/content";

export default function AIDaily() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filtered = dailyEntries.filter((entry) => {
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

  return (
    <div>
      <section className="text-center pt-[80px] pb-10 px-6">
        <h1 className="text-[48px] font-semibold text-charcoal leading-tight tracking-[-0.025em] m-0 mb-3">
          AI 日报
        </h1>
        <p className="text-lg text-muted m-0">每日人工智能行业观察与思考</p>
      </section>

      <section className="max-w-[720px] mx-auto px-6 pb-20">
        {/* 热点区 */}
        <HotTopics entries={dailyEntries} />

        {/* 搜索 + 分类筛选 */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-10">
          <SearchBar value={search} onChange={setSearch} />
          <div className="flex gap-1.5 flex-wrap">
            <button
              onClick={() => setActiveCategory("all")}
              className={`text-xs px-3 py-1.5 rounded-full cursor-pointer transition-colors border ${
                activeCategory === "all"
                  ? "bg-charcoal text-cream border-charcoal btn-inset"
                  : "bg-transparent text-muted border-border-light hover:border-charcoal/40"
              }`}
            >
              全部
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`text-xs px-3 py-1.5 rounded-full cursor-pointer transition-colors border whitespace-nowrap ${
                  activeCategory === cat.key
                    ? "bg-charcoal text-cream border-charcoal btn-inset"
                    : "bg-transparent text-muted border-border-light hover:border-charcoal/40"
                }`}
              >
                {cat.icon} {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* 时间线列表 */}
        {dates.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted text-sm mb-3">没有找到匹配的日报</p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("all");
              }}
              className="text-sm text-charcoal underline cursor-pointer bg-transparent border-0 hover:opacity-70 transition-opacity"
            >
              清除筛选条件
            </button>
          </div>
        ) : (
          dates.map((date) => (
            <div key={date} className="mb-10">
              <div className="text-center mb-6">
                <span className="text-xs text-muted bg-cream px-3 py-1 rounded-full border border-border-light">
                  {date}
                </span>
              </div>
              {grouped[date].map((entry) => (
                <div
                  key={entry.id}
                  className="flex gap-5 pb-8 cursor-pointer"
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
                  {/* 日期/期号列 */}
                  <div className="text-right min-w-[90px] pt-1 flex-shrink-0">
                    {entry.isHot && (
                      <span className="text-[10px] font-semibold text-charcoal bg-charcoal-04 px-1.5 py-0.5 rounded-[3px] block mb-1">
                        🔥 热点
                      </span>
                    )}
                    <span className="text-[11px] text-muted block">#{entry.issue}</span>
                  </div>

                  {/* 内容列 */}
                  <div
                    className={`border-l-2 pl-5 flex-1 ${
                      entry.isHot ? "border-charcoal/60" : "border-border-light"
                    }`}
                  >
                    {/* 分类 + 热度 + 信源数 */}
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      {(() => {
                        const cat = CATEGORIES.find((c) => c.key === entry.category);
                        return (
                          <span className="text-[10px] text-muted">
                            {cat?.icon} {cat?.label}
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
                    <h3
                      className={`font-semibold text-charcoal leading-[1.3] m-0 mb-2 ${
                        entry.isHot ? "text-lg" : "text-[17px]"
                      }`}
                    >
                      {entry.title}
                    </h3>

                    {/* 摘要 */}
                    <p className="text-[14px] text-muted leading-relaxed mb-2.5">{entry.excerpt}</p>

                    {/* 标签 */}
                    <div className="flex gap-1.5 flex-wrap mb-2.5">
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
                      <div className="bg-charcoal-03 border-l-[3px] border-charcoal/40 py-2.5 px-3.5 rounded-r-[8px] mt-3">
                        <p className="text-[13px] text-muted leading-relaxed m-0">
                          💡 <span className="font-semibold text-charcoal">编辑点评：</span>
                          {entry.editorComment}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ))
        )}
      </section>
    </div>
  );
}
