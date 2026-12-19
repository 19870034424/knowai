import React from "react";
import { useNavigate } from "react-router-dom";
import { DailyReport } from "../../types/daily";
import { DailyCard } from "./DailyCard";

interface DailyListProps {
  dailyList: DailyReport[];
  groups?: Map<string, DailyReport[]>;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
  issueNumberMap: Map<string, number>;
}

export function DailyList({ dailyList, groups, hasActiveFilters, onClearFilters, issueNumberMap }: DailyListProps) {
  const navigate = useNavigate();
  if (!dailyList.length) {
    return (
      <div className="py-14 text-center">
        <h2 className="text-lg font-medium">{hasActiveFilters ? "没找到匹配的日报" : "暂无日报"}</h2>
        {hasActiveFilters && (
          <button onClick={onClearFilters} className="mt-4 text-sm underline underline-offset-4">清除筛选</button>
        )}
      </div>
    );
  }

  const renderIssue = (daily: DailyReport) => (
    <div key={daily.date} style={{ contentVisibility: "auto", containIntrinsicSize: "auto 96px" }}>
      <DailyCard
        daily={daily}
        issueNumber={issueNumberMap.get(daily.date)}
        onClick={(date) => navigate(`/ai-daily/${date}`, { state: { fromList: true, origin: "archive" } })}
      />
    </div>
  );

  if (!groups) return <div>{dailyList.map(renderIssue)}</div>;

  return (
    <div className="space-y-9">
      {Array.from(groups, ([label, items]) => (
        <section key={label}>
          <div className="flex items-baseline justify-between border-b border-lb-border pb-3">
            <h2 className="text-lg font-semibold tracking-tight sm:text-xl">{label}</h2>
            <span className="text-sm tabular-nums text-ink-secondary">{items.length} 期</span>
          </div>
          {items.map(renderIssue)}
        </section>
      ))}
    </div>
  );
}
