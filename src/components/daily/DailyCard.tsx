/**
 * 日报条目 · "Archive 目录行"
 *
 * 隐喻：纸质杂志 / 数字简报的"往期目录"
 *   ─ 不是 stamp 卡，不是 SaaS 大块
 *   ─ 是一行：№编号 / 日期 / 标题 / 标签 / arrow
 *   ─ 只有底部一根 1px ink/10 横线，hover 整行 cream 微染
 *
 * 视觉关键：
 *   ─ 极低视觉重量（让用户能"流"过 117 期）
 *   ─ 标题用 display 800 weight 撑出版物感
 *   ─ 元信息用 Geist Mono，做出"印刷品"的目录排版
 *   ─ 标签链：dot 分隔的内联文字（不是 chip），更像报纸栏目标签
 */

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { DailyReport } from "../../types/daily";

interface DailyCardProps {
  daily: DailyReport;
  issueNumber?: number;
  onClick: (date: string) => void;
}

const WEEKDAYS = ["日", "一", "二", "三", "四", "五", "六"] as const;

const formatDate = (dateStr: string) => {
  try {
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) throw new Error("invalid");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    const w = `周${WEEKDAYS[d.getDay()]}`;
    return { mmdd: `${mm}—${dd}`, weekday: w };
  } catch {
    return { mmdd: "—", weekday: "—" };
  }
};

export const DailyCard: React.FC<DailyCardProps> = ({
  daily,
  issueNumber,
  onClick,
}) => {
  const { mmdd, weekday } = formatDate(daily.date);
  const tagsToShow = (daily.tags || []).slice(0, 3);
  const overflowCount = (daily.tags?.length || 0) - tagsToShow.length;

  return (
    <button
      type="button"
      data-list-item={daily.date}
      onClick={() => onClick(daily.date)}
      className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1.5 border-b border-lb-border py-4 text-left transition-colors hover:bg-lb-muted/50 sm:grid-cols-[52px_90px_minmax(0,1fr)_auto] lg:grid-cols-[52px_90px_minmax(0,1fr)_auto_auto] lg:gap-x-6 lg:py-5"
    >
      {/* № 编号 */}
      <span className="font-mono text-[11px] lg:text-[12px] font-semibold uppercase tracking-[0.06em] text-ink/40 tabular-nums">
        {issueNumber != null
          ? `№ ${String(issueNumber).padStart(3, "0")}`
          : "— —"}
      </span>

      {/* 日期 + 周几 —— 比 № 编号略亮，作为目录行的"次要主语" */}
      <span className="font-mono text-[12px] lg:text-[13px] font-semibold text-ink/85 tabular-nums whitespace-nowrap">
        {mmdd}
        <span className="font-normal text-ink/45 ml-1.5">{weekday}</span>
      </span>

      {/* 标题 */}
      <h3 className="col-span-3 line-clamp-2 min-w-0 break-normal text-[15px] font-medium leading-[1.55] text-ink sm:col-span-1 lg:text-[17px]">
        {daily.title}
      </h3>

      {/* 标签链 —— 内联文字，dot 分隔，hidden on mobile */}
      {tagsToShow.length > 0 && (
        <div className="hidden lg:flex items-center font-mono text-[11px] text-ink/45 whitespace-nowrap">
          {tagsToShow.map((tag, i) => (
            <span key={tag} className="inline-flex items-center">
              {i > 0 && <span className="mx-1.5 text-ink/25">·</span>}
              <span className="max-w-[120px] truncate">{tag}</span>
            </span>
          ))}
          {overflowCount > 0 && (
            <span className="ml-1.5 text-ink/30">+{overflowCount}</span>
          )}
        </div>
      )}

      {/* arrow */}
      <span
        className="col-start-3 row-start-1 inline-flex h-5 w-5 items-center justify-center text-ink-secondary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink sm:col-start-auto sm:row-start-auto"
        aria-hidden
      >
        <ArrowUpRight className="w-[18px] h-[18px]" strokeWidth={2} />
      </span>
    </button>
  );
};
