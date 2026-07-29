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
    <div className="mb-12">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[13px] font-semibold text-charcoal/70 m-0 tracking-[0.02em] uppercase">
          近期热点
        </h2>
        <span className="text-[10px] text-muted/50">{hotEntries.length} 条精选</span>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none">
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
              className="group flex-shrink-0 w-[260px] bg-cream border border-border-light rounded-[10px] p-4 cursor-pointer hover:border-charcoal/25 transition-colors"
            >
              {/* 序号 + 热度 */}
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

              {/* 标题 */}
              <h3 className="text-[14px] font-semibold text-charcoal leading-[1.4] m-0 mb-2.5 line-clamp-2 group-hover:text-charcoal/80 transition-colors">
                {entry.title}
              </h3>

              {/* 编辑点评 */}
              {entry.editorComment && (
                <p className="text-[12px] text-muted/70 leading-relaxed m-0 line-clamp-2">
                  {entry.editorComment}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
