import { useNavigate } from "react-router-dom";
import type { DailyEntry } from "../data/content";
import { CATEGORIES } from "../data/content";

interface HotTopicsProps {
  entries: DailyEntry[];
}

function HotCard({ entry, hidden = false }: { entry: DailyEntry; hidden?: boolean }) {
  const navigate = useNavigate();
  const cat = CATEGORIES.find((c) => c.key === entry.category);

  return (
    <div
      role={hidden ? undefined : "button"}
      tabIndex={hidden ? -1 : 0}
      aria-hidden={hidden || undefined}
      onClick={() => navigate(`/ai-daily/${entry.id}`)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          navigate(`/ai-daily/${entry.id}`);
        }
      }}
      className="group flex-shrink-0 w-[300px] bg-cream border border-border-light rounded-[12px] p-4 cursor-pointer hover:border-charcoal/40 transition-colors"
    >
      <div className="flex items-center gap-2 mb-2.5">
        <span className="text-[10px] font-semibold text-charcoal bg-charcoal-04 px-2 py-0.5 rounded-[4px]">
          {cat?.label}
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
            {entry.editorComment}
          </p>
        </div>
      )}
    </div>
  );
}

export default function HotTopics({ entries }: HotTopicsProps) {
  const hotEntries = entries.filter((e) => e.isHot);

  if (hotEntries.length === 0) return null;

  // 复制一份实现无缝循环
  const doubled = [...hotEntries, ...hotEntries];

  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-charcoal m-0">近期热点</h2>
        <span className="text-[10px] text-muted">{hotEntries.length} 条精选</span>
      </div>

      <div
        className="overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_4%,black_96%,transparent_100%)]"
        style={
          {
            "--scroll-duration": `${Math.max(hotEntries.length * 8, 20)}s`,
          } as React.CSSProperties
        }
      >
        <div className="flex gap-3 animate-marquee hover:[animation-play-state:paused]">
          {doubled.map((entry, i) => (
            <HotCard
              key={`${entry.id}-${i}`}
              entry={entry}
              hidden={i >= hotEntries.length}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
