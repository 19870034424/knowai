import { useNavigate } from "react-router-dom";
import type { DailyEntry } from "../data/content";
import { CATEGORIES } from "../data/content";

interface HotTopicsProps {
  entries: DailyEntry[];
}

export default function HotTopics({ entries }: HotTopicsProps) {
  const navigate = useNavigate();
  const hotEntries = entries.filter((e) => e.isHot);

  if (hotEntries.length === 0) return null;

  return (
    <div className="mb-10">
      <h2 className="text-sm font-semibold text-charcoal m-0 mb-3 flex items-center gap-1.5">
        <span>🔥</span> 今日热点
      </h2>
      <div className="flex gap-3 overflow-x-auto pb-1 -mx-1 px-1 snap-x snap-mandatory scrollbar-none">
        {hotEntries.map((entry) => {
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
              className="flex-shrink-0 w-[280px] sm:w-[320px] bg-cream border border-border-light rounded-[12px] p-5 cursor-pointer hover:border-charcoal/40 transition-colors snap-start"
            >
              <div className="flex items-center gap-2 mb-2.5">
                <span className="text-[10px] font-semibold text-charcoal bg-charcoal-04 px-2 py-0.5 rounded-[4px]">
                  {cat?.icon} {cat?.label}
                </span>
                {entry.hotScore && (
                  <span className="text-[10px] text-muted">★ {entry.hotScore}</span>
                )}
              </div>
              <h3 className="text-[15px] font-semibold text-charcoal leading-[1.35] m-0 mb-2 line-clamp-2">
                {entry.title}
              </h3>
              {entry.editorComment && (
                <div className="bg-charcoal-03 border-l-[3px] border-charcoal/40 py-2 px-3 rounded-r-[6px]">
                  <p className="text-xs text-muted leading-relaxed m-0 line-clamp-3">
                    💡 {entry.editorComment}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
