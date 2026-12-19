import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useDailyContent, useDailyIndex } from "../../hooks/useDailyData";
import { frontPageStories, parseDailyStories, shortTitle, weekday, type FrontPageStory } from "../../utils/dailyStories";
import { SourceMark } from "./DailyShared";
import { StoryCover } from "./StoryCover";
import type { HotStory } from "../../utils/dailyHot";
import "./DailyFrontPage.css";

const archive = "/ai-daily?view=archive";
const rank = (n: number) => String(n).padStart(2, "0");

function Byline({ story }: { story: FrontPageStory }) {
  return (
    <div className="daily-byline">
      {story.source && (
        <span className="flex min-w-0 items-center gap-1.5" title={story.sources.join("、")}>
          <SourceMark name={story.source} />
          <span className="truncate">{story.source}</span>
          {story.official && <span className="daily-official">官方首发</span>}
          {story.sources.length > 1 && <span className="shrink-0">等 {story.sources.length} 家</span>}
        </span>
      )}
      {story.published && <span className="shrink-0 tabular-nums">{story.published}</span>}
    </div>
  );
}

function StoryImage({ story, lead }: { story: FrontPageStory; lead: boolean }) {
  return <StoryCover className={lead ? "daily-cover" : "daily-thumb"} eager={lead}
    title={story.title} section={story.section}
    pictures={story.image ? [{ src: story.image, label: story.imageLabel }] : []} />;
}

type StoryProps = { story: FrontPageStory; position: number; issueUrl: string };

function Feature({ story, position, issueUrl }: StoryProps) {
  const lead = position === 1;

  return (
    <Link state={{ fromList: true, origin: "daily" }} to={`${issueUrl}?story=${story.number}`} className={`daily-panel daily-feature${lead ? " daily-lead" : ""}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="daily-rank font-mono">精选 {rank(position)}</span>
        {story.section && <span className="daily-section">{story.section}</span>}
      </div>
      <div className="daily-feature-main">
        <div className="min-w-0 flex-1">
          <h3 className="daily-headline">{story.headline}</h3>
          {story.summary && <p className="daily-summary">{story.summary}</p>}
        </div>
        <StoryImage story={story} lead={lead} />
      </div>
      <div className="mt-auto flex items-center justify-between gap-2">
        <Byline story={story} />
        {lead ? (
          <span className="daily-action">
            <span className="hidden min-[360px]:inline">阅读头条</span><ArrowRight size={17} />
          </span>
        ) : <ArrowUpRight className="daily-arrow" size={18} />}
      </div>
    </Link>
  );
}

function StoryRow({ story, position, issueUrl }: StoryProps) {
  return (
    <Link state={{ fromList: true, origin: "daily" }} to={`${issueUrl}?story=${story.number}`} className="daily-row">
      <span className="daily-position font-mono">{rank(position)}</span>
      <div className="flex min-w-0 items-center gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="daily-headline">{story.headline}</h3>
          {story.summary && <p className="daily-summary">{story.summary}</p>}
        </div>
        <StoryImage story={story} lead={false} />
      </div>
      <span className="daily-column">{story.section}</span>
      <Byline story={story} />
      <ArrowUpRight className="daily-arrow" size={17} />
    </Link>
  );
}

function RecentIssues({ issues }: { issues: ReturnType<typeof useDailyIndex> }) {
  const recent = issues.slice(1, 4);
  if (!recent.length) return null;
  return (
    <section aria-labelledby="daily-recent">
      <div className="daily-section-heading">
        <h2 id="daily-recent">往期回顾</h2>
        <Link to={archive} className="daily-action">全部 {issues.length} 期 <ArrowRight size={16} /></Link>
      </div>
      <div className="daily-panel">
        {recent.map(issue => (
          <Link key={issue.date} to={`/ai-daily/${issue.date}`} state={{ fromList: true, origin: "daily" }} className="daily-row daily-recent">
            <time className="daily-muted font-mono text-[13px]" dateTime={issue.date}>
              {issue.date.slice(5).replace("-", ".")} <span className="hidden md:inline">{weekday(issue.date)}</span>
            </time>
            <h3 className="daily-headline">{shortTitle(issue)}</h3>
            <span className="daily-muted hidden text-[13px] md:block">{issue.tags.slice(0, 2).join(" · ")}</span>
            <ArrowUpRight className="daily-arrow" size={17} />
          </Link>
        ))}
      </div>
    </section>
  );
}

// 热点按时间滚动，日报按固定刊期归档。过滤只作用于首页，详情始终使用原刊序号。
export function DailyRecap({ hot }: { hot: HotStory[] }) {
  const issues = useDailyIndex();
  const latest = issues[0];
  const { content, loading, error } = useDailyContent(latest?.date ?? "");
  if (!latest) return <Link to={archive} className="daily-action">浏览往期日报 <ArrowRight size={16} /></Link>;

  const issueUrl = "/ai-daily/" + latest.date;
  const links = new Set(hot.flatMap(event => event.reports.map(report => report.url)));
  const inHot = new Set(hot.flatMap(event => event.archive?.date === latest.date ? [event.archive.number] : []));
  const picks = frontPageStories(latest.date, parseDailyStories(content), latest.storyOrder);
  const other = picks.filter(story => !inHot.has(story.number) &&
    !Array.from(story.body.matchAll(/\]\((https?:\/\/[^\s)]+)\)/g)).some(match => links.has(match[1])));
  const featured = hot.length ? [] : other.slice(0, 3);
  const rows = other.slice(featured.length);
  return (
    <>
      <section aria-labelledby="daily-recap" aria-busy={loading} className="hot-recap">
        <div className="daily-section-heading">
          <h2 id="daily-recap">{hot.length ? "本期补充" : "本期精选"}
            <time dateTime={latest.date}>{latest.date.replace(/-/g, ".")} · 第 {issues.length} 期</time>
          </h2>
          <Link className="daily-action" to={issueUrl} state={{ fromList: true, origin: "daily" }}>阅读整期 <ArrowRight size={16} /></Link>
        </div>
        {!other.length && <div className="daily-panel p-5 text-sm" role="status">
          {loading ? "正在加载本期日报…" : error || (picks.length ? "本期新闻均已收录在上方热点中。" : shortTitle(latest))}
        </div>}
        {!!featured.length && <div className="daily-features">
          {featured.map((story, i) => <Feature key={story.number} story={story} position={i + 1} issueUrl={issueUrl} />)}
        </div>}
        {!!rows.length && <div className={"daily-panel" + (featured.length ? " mt-4" : "")}>
          {rows.map((story, i) => <StoryRow key={story.number} story={story} position={featured.length + i + 1} issueUrl={issueUrl} />)}
        </div>}
      </section>
      <RecentIssues issues={issues} />
    </>
  );
}
