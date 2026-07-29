import { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { DailyEntry } from "../data/content";
import { CATEGORIES } from "../data/content";

interface HotTopicsProps {
  entries: DailyEntry[];
}

export default function HotTopics({ entries }: HotTopicsProps) {
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const hotEntries = entries.filter((e) => e.isHot);

  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  useEffect(() => {
    updateScrollState();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateScrollState, { passive: true });
    return () => el.removeEventListener("scroll", updateScrollState);
  }, []);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = 260 + 12; // card width + gap
    el.scrollBy({ left: dir === "left" ? -cardWidth * 2 : cardWidth * 2, behavior: "smooth" });
  };

  if (hotEntries.length === 0) return null;

  return (
    <div className="mb-12 relative">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[13px] font-semibold text-charcoal/70 m-0 tracking-[0.02em] uppercase">
          近期热点
        </h2>
        <span className="text-[10px] text-muted/50">{hotEntries.length} 条精选</span>
      </div>

      <div className="relative">
        {/* 左箭头 */}
        {canScrollLeft && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-7 h-7 flex items-center justify-center rounded-full bg-cream border border-border-light shadow-sm cursor-pointer hover:border-charcoal/30 transition-colors"
            aria-label="向左滚动"
          >
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10 4L6 8l4 4" />
            </svg>
          </button>
        )}

        {/* 卡片滚动区 */}
        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto scrollbar-none snap-x snap-mandatory scroll-smooth"
        >
          {hotEntries.map((entry, i) => {
            const cat = CATEGORIES.find((c) => c.key === entry.category);
            return (
              <div
                key={entry.id}
                role="button"
                tabIndex={0}
                onClick={() => navigate(`/ai-daily/${entry.id}`)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    navigate(`/ai-daily/${entry.id}`);
                  }
                }}
                className="group flex-shrink-0 w-[260px] bg-cream border border-border-light rounded-[10px] p-4 cursor-pointer hover:border-charcoal/25 transition-colors snap-start"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[11px] font-semibold text-charcoal/25 tabular-nums">
                    {(i + 1).toString().padStart(2, "0")}
                  </span>
                  <span className="text-[9px] text-muted/50 px-1.5 py-0.5 rounded-[3px] bg-charcoal-03">
                    {cat?.label}
                  </span>
                  {entry.hotScore && (
                    <span className="text-[9px] text-muted/50 ml-auto">★ {entry.hotScore}</span>
                  )}
                </div>
                <h3 className="text-[14px] font-semibold text-charcoal leading-[1.4] m-0 mb-2.5 line-clamp-2 group-hover:text-charcoal/80 transition-colors">
                  {entry.title}
                </h3>
                {entry.editorComment && (
                  <p className="text-[12px] text-muted/70 leading-relaxed m-0 line-clamp-2">
                    {entry.editorComment}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* 右箭头 + 渐隐提示 */}
        {canScrollRight && (
          <>
            <div className="absolute right-7 top-0 bottom-0 w-12 bg-gradient-to-l from-cream to-transparent pointer-events-none" />
            <button
              onClick={() => scroll("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-7 h-7 flex items-center justify-center rounded-full bg-cream border border-border-light shadow-sm cursor-pointer hover:border-charcoal/30 transition-colors"
              aria-label="向右滚动"
            >
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 4l4 4-4 4" />
              </svg>
            </button>
          </>
        )}
      </div>
    </div>
  );
}
