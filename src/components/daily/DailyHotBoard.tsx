import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Info, RefreshCw } from "lucide-react";
import { useHotBoard } from "../../hooks/useDailyData";
import { ageLabel, currentHot, HOUR, shanghaiStamp, type HotStory } from "../../utils/dailyHot";
import { newsHeadline } from "../../utils/dailyStories";
import { DailyViews, SourceMark } from "./DailyShared";
import { DailyRecap } from "./DailyFrontPage";
import { StoryCover } from "./StoryCover";
import "./DailyFrontPage.css";
import "./DailyHotBoard.css";

const number = (n: number) => String(n).padStart(2, "0");


function HotSources({ story }: { story: HotStory }) {
  return (
    <span className="hot-sources" title={story.reports.map(report => report.source).join("、")}>
      <span className="flex -space-x-1.5">
        {story.reports.slice(0, 5).map(report => <SourceMark key={report.source} name={report.source} />)}
      </span>
      <span>{story.reports.length} 家来源</span>
    </span>
  );
}

type RankedProps = { story: HotStory; position: number; now: number };

function HotCard({ story, position, now }: RankedProps) {
  const lead = position === 1;
  const main = story.lead;
  return (
    <Link to={"/ai-daily?topic=" + story.id} className={"daily-panel daily-feature hot-card" + (lead ? " daily-lead" : "")}>
      <div className="flex items-center justify-between gap-2">
        <span className="daily-rank font-mono">NO.{number(position)}</span>
        <span className="daily-section">{story.section}</span>
      </div>
      <div className="daily-feature-main">
        <div className="min-w-0 flex-1">
          <h2 className="daily-headline">{newsHeadline(main.title, lead)}</h2>
          {main.summary && <p className="daily-summary">{main.summary}</p>}
        </div>
        <StoryCover title={main.title} section={story.section} pictures={story.pictures}
          className={lead ? "daily-cover" : "daily-thumb"} eager />
      </div>
      <div className="hot-meta">
        <HotSources story={story} />
        <time dateTime={new Date(story.latest).toISOString()} title={shanghaiStamp(story.latest)}>
          {ageLabel(story.latest, now)}跟进
        </time>
        <span className="daily-action ml-auto">{lead && <span className="hidden sm:inline">查看报道</span>}<ArrowRight size={16} /></span>
      </div>
    </Link>
  );
}

function HotRow({ story, position, now }: RankedProps) {
  return (
    <Link to={"/ai-daily?topic=" + story.id} className="daily-row hot-row">
      <span className="daily-position font-mono">{number(position)}</span>
      <div className="flex min-w-0 items-center gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="daily-headline">{story.lead.title}</h3>
          {story.lead.summary && <p className="daily-summary">{story.lead.summary}</p>}
        </div>
        <StoryCover title={story.lead.title} section={story.section} pictures={story.pictures} className="daily-thumb" />
      </div>
      <span className="daily-column">{story.section}</span>
      <div className="hot-meta">
        <HotSources story={story} />
        <time dateTime={new Date(story.latest).toISOString()} title={shanghaiStamp(story.latest)}>
          {ageLabel(story.latest, now)}
        </time>
      </div>
      <ArrowUpRight className="daily-arrow" size={17} />
    </Link>
  );
}

function HotDetail({ story, now }: { story: HotStory; now: number }) {
  return (
    <div className="daily-front page-enter flex-1">
      <article className="hot-detail">
        <header>
          <Link to="/ai-daily" className="daily-action"><ArrowLeft size={16} /> 返回日报</Link>
          {story.archive && (
            <Link state={{ fromList: true, origin: "hot" }} to={"/ai-daily/" + story.archive.date + "?story=" + story.archive.number} className="daily-action">
              已收录于 {story.archive.date.slice(5).replace("-", "/")} 日报 <ArrowRight size={16} />
            </Link>
          )}
        </header>
        <div className="hot-detail-body">
          <div>
            <span className="daily-eyebrow">{story.section}</span>
            <h1>{story.lead.title}</h1>
            <div className="hot-meta">
              <HotSources story={story} />
              <span>最近跟进于 {ageLabel(story.latest, now)}</span>
            </div>
            {story.lead.summary && <p className="hot-abstract">{story.lead.summary} <small>摘自{story.lead.source}</small></p>}
            <figure>
              <StoryCover title={story.lead.title} section={story.section} pictures={story.pictures}
                className="hot-detail-cover" eager caption />
            </figure>
          </div>
          <section className="daily-panel hot-timeline" aria-label="报道时间线">
            <h2>报道时间线</h2>
            <p>按北京时间倒序排列，每家保留一篇原文。</p>
            <ol>
              {story.reports.map(report => (
                <li key={report.url}>
                  <a href={report.url} target="_blank" rel="noopener noreferrer">
                    <div className="hot-reporter">
                      <SourceMark name={report.source} /> {report.source}
                      {report.official && <span className="daily-official">官方</span>}
                      <time dateTime={new Date(report.time).toISOString()}>{shanghaiStamp(report.time)}</time>
                    </div>
                    <div className="hot-source-title">{report.title}<ArrowUpRight size={16} /></div>
                  </a>
                </li>
              ))}
            </ol>
            <p className="hot-expiry">若无新来源跟进，预计 {shanghaiStamp(story.expiresAt)} 下榜。</p>
          </section>
        </div>
      </article>
    </div>
  );
}

// 热点的日期、顺序和存续都跟随报道，不受日报期号和手工选题影响。
export function DailyHotBoard({ topic }: { topic: string | null }) {
  const { board, failed, now, retry } = useHotBoard();
  const [rules, showRules] = useState(false);
  const stories = board ? currentHot(board, now) : [];
  const selected = topic && stories.find(story => story.id === topic);
  if (selected) return <HotDetail story={selected} now={now} />;

  const delayed = board && (failed || now - board.generatedAt > 2 * HOUR);
  return (
    <div className="daily-front page-enter flex-1">
      <div className="mx-auto w-full max-w-[1440px] px-4 pb-16 sm:px-8 lg:px-10">
        <header className="daily-masthead">
          <div>
            <div className="daily-eyebrow">{delayed || failed ? "更新延迟" : "持续追踪"}</div>
            <h1 className="mt-1 text-[26px] font-semibold leading-tight tracking-tight sm:text-[32px]">KnowAI 日报</h1>
            <div className="daily-date hot-date">
              <span className="hot-window">近 48 小时热点</span>
              {!!stories.length && <span>{stories.length} 个热点</span>}
              {board && <span>{shanghaiStamp(board.generatedAt)} 更新</span>}
              <button type="button" className="hot-rules-toggle" aria-expanded={rules} aria-controls="hot-rules"
                onClick={() => showRules(value => !value)}><Info size={14} /> 上榜规则</button>
            </div>
          </div>
          <DailyViews />
        </header>
        <section hidden={!rules} id="hot-rules" className="daily-panel hot-rules">
          <h2>至少两家来源，滚动追踪 48 小时</h2>
          <p>计划每小时检查新报道。同一机构的不同频道和可识别的重复转载只计一次。按来源数和新鲜度排序，每家报道的权重每 24 小时减半。</p>
          <p>跨天不清榜。近 48 小时内不足两家报道就下榜。单一来源的官方首发可单独入刊。已进入热点的报道在下方日报中自动去重。</p>
        </section>
        {delayed && !!stories.length && <div role="status" className="hot-notice">
          上次更新于 {shanghaiStamp(board.generatedAt)}，已自动移除过期报道。
          <button onClick={retry} className="daily-action"><RefreshCw size={14} /> 刷新</button>
        </div>}
        {topic && board && <div className="hot-notice" role="status">
          这条热点已不在榜上。<Link className="daily-action" to="/ai-daily?view=archive">查看往期日报 <ArrowRight size={14} /></Link>
        </div>}
        {stories.length > 0 ? (
          <>
            <section aria-label="热门事件" className="daily-features">
              {stories.slice(0, 3).map((story, index) => <HotCard key={story.id} story={story} position={index + 1} now={now} />)}
            </section>
            {stories.length > 3 && <section aria-label="更多热点">
              <div className="daily-section-heading">
                <h2>更多热点 <span className="daily-muted ml-1 text-sm font-normal">
                  {stories.length === 4 ? "No.04" : "No.04–" + number(stories.length)}
                </span></h2>
                <span className="daily-muted hidden text-xs font-normal sm:inline">报道来源 · 最近跟进</span>
              </div>
              <div className="daily-panel">
                {stories.slice(3).map((story, index) => <HotRow key={story.id} story={story} position={index + 4} now={now} />)}
              </div>
            </section>}
          </>
        ) : !board && !failed ? (
          <div className="hot-notice" role="status" aria-busy="true">正在汇总热点…</div>
        ) : (
          <>
            <div className="hot-notice hot-empty" role="status">
              <span>{!board ? "热点暂时无法加载，以下为最新一期日报" : delayed ? "热点更新延迟，以下为最新一期日报" : "近 48 小时暂无多来源热点，以下为最新一期日报"}</span>
              <button type="button" onClick={retry} className="daily-action"><RefreshCw size={14} /> 刷新</button>
            </div>

          </>
        )}
        <DailyRecap hot={stories} />
      </div>
    </div>
  );
}
