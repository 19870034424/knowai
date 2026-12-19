import { useListPosition, useListState } from "../hooks/useListHistory";
import React, { useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { DailyViews } from "../components/daily/DailyShared";
import { DailyHotBoard } from "../components/daily/DailyHotBoard";
import { useDailyIndex } from "../hooks/useDailyData";
import { useSearch } from "../hooks/useSearch";
import { useTagFilter } from "../hooks/useTagFilter";
import { DailyList } from "../components/daily/DailyList";
import { SearchBar } from "../components/daily/SearchBar";
import { TagFilter } from "../components/daily/TagFilter";
import { SortSelector, DailySortOption } from "../components/daily/SortSelector";
import {
  GroupSelector,
  DailyGroupBy,
} from "../components/daily/GroupSelector";
import { DailyReport } from "../types/daily";

export default function AIDaily() {
  const [params] = useSearchParams();
  const tag = params.get("tag") || "";
  const showArchive = params.get("view") === "archive" || Boolean(tag);
  const topic = params.get("topic");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [showArchive, topic]);

  if (showArchive) return <DailyArchive key={tag} initialTag={tag} />;
  return <DailyHotBoard topic={topic} />;
}

function DailyArchive({ initialTag }: { initialTag: string }) {
  useListPosition();
  const dailyList = useDailyIndex();
  const issueNumbers = useMemo(() => new Map(dailyList.map((item, i) => [item.date, dailyList.length - i])), [dailyList]);
  const {
    selectedTags,
    allTags,
    filteredByTags,
    hasTagFilter,
    toggleTag,
    clearTags,
  } = useTagFilter(dailyList, initialTag);
  const { searchTerm, setSearchTerm, filteredList, hasSearch } = useSearch(filteredByTags);
  const [sortOption, setSortOption] = useListState<DailySortOption>("sort", "date-desc");
  const [groupBy, setGroupBy] = useListState<DailyGroupBy>("group", "month");

  const sortedList = useMemo(() => sortOption === "date-desc" ? filteredList : [...filteredList].reverse(), [filteredList, sortOption]);
  const grouped = useMemo(() => {
    if (groupBy === "none") return undefined;
    const map = new Map<string, DailyReport[]>();
    for (const item of sortedList) {
      const [year, month] = item.date.split("-");
      const key = groupBy === "year" ? `${year} 年` : `${year} 年 ${Number(month)} 月`;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(item);
    }
    return map;
  }, [sortedList, groupBy]);

  const hasActiveFilters = hasSearch || hasTagFilter;
  const clearAll = () => {
    setSearchTerm("");
    clearTags();
  };

  return (
    <div className="daily-front page-enter mx-auto w-full max-w-[1440px] px-4 pb-16 sm:px-8 lg:px-10">
      <header className="daily-masthead">
        <div className="flex items-baseline gap-3">
          <h1 className="text-[26px] font-semibold leading-tight tracking-tight sm:text-[32px]">往期日报</h1>
          <span className="text-sm tabular-nums text-ink-secondary" aria-live="polite">
            {hasActiveFilters ? `${sortedList.length} / ` : ""}{dailyList.length} 期
          </span>
        </div>
        <DailyViews archive />
      </header>
      <div className="mb-8">
        <div className="daily-filters flex flex-wrap items-center gap-2.5 lg:gap-3">
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
          <TagFilter
            allTags={allTags}
            selectedTags={selectedTags}
            onTagToggle={toggleTag}
            onClearTags={clearTags}
          />
          <SortSelector value={sortOption} onChange={setSortOption} />
          <GroupSelector value={groupBy} onChange={setGroupBy} />
        </div>

        {hasActiveFilters && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {hasSearch && (
              <ActiveChip
                label={`搜索 ${searchTerm}`}
                onClose={() => setSearchTerm("")}
              />
            )}
            {selectedTags.map((tag) => (
              <ActiveChip
                key={tag}
                label={tag}
                onClose={() => toggleTag(tag)}
              />
            ))}
            <button
              onClick={clearAll}
              className="font-sans text-[12px] font-semibold text-ink-tertiary hover:text-coral underline underline-offset-2 ml-1"
            >
              清除全部
            </button>
          </div>
        )}
      </div>

      <DailyList
        dailyList={sortedList}
        groups={grouped}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={clearAll}
        issueNumberMap={issueNumbers}
      />
    </div>
  );
}

const ActiveChip: React.FC<{ label: string; onClose: () => void }> = ({
  label,
  onClose,
}) => (
  <span className="inline-flex items-center gap-1.5 pl-3 pr-1.5 py-0.5 bg-cream border border-ink/15 rounded-full font-sans font-semibold text-[12px] text-ink">
    <span className="max-w-[180px] truncate">{label}</span>
    <button
      onClick={onClose}
      aria-label={`移除 ${label}`}
      className="inline-flex items-center justify-center w-4 h-4 rounded-full text-ink/55 hover:bg-ink/10 hover:text-ink transition-colors"
    >
      <span className="text-[14px] leading-none -mt-px">×</span>
    </button>
  </span>
);
