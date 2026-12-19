/** 日报详情可阅读整期，也可以通过 ?story=序号 分享单条新闻。 */

import React, { useEffect } from "react";
import { useBackToList } from "../../hooks/useListHistory";
import { useLocation, useParams, useNavigate, useSearchParams, Link } from "react-router-dom";
import { ArrowLeft, Share2, ExternalLink, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import toast, { Toaster } from "react-hot-toast";
import { useDailyContent, useDailyIndex } from "../../hooks/useDailyData";
import { parseDailyStories } from "../../utils/dailyStories";
import { DailyReport } from "../../types/daily";
import { StoryCover } from "./StoryCover";

const WEEKDAYS = ["日", "一", "二", "三", "四", "五", "六"] as const;

const formatDate = (dateStr: string) => {
  try {
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) throw new Error("invalid");
    return {
      ymd: `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(
        2,
        "0",
      )}.${String(d.getDate()).padStart(2, "0")}`,
      weekday: `周${WEEKDAYS[d.getDay()]}`,
    };
  } catch {
    return { ymd: dateStr, weekday: "—" };
  }
};

export const DailyDetail: React.FC = () => {
  const dailyList = useDailyIndex();
  const { date } = useParams<{ date: string }>();
  const navigate = useNavigate();
  const { content, loading, error } = useDailyContent(date || "");
  const [params] = useSearchParams();
  const storyNumber = Number(params.get("story"));
  const { state } = useLocation();
  const backToList = useBackToList("/ai-daily");
  const backLabel = state?.origin === "archive" ? "返回往期日报"
    : state?.origin === "hot" ? "返回热点详情" : "返回日报";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [storyNumber]);

  /* 当前刊 + 前后两期（按日期降序：prev = 更老一期，next = 更新一期） */
  const idx = dailyList.findIndex((item) => item.date === date);
  const current = dailyList[idx];
  const prev = current && dailyList[idx + 1];
  const next = current && dailyList[idx - 1];
  const issueNumber = current ? dailyList.length - idx : undefined;
  const stories = storyNumber > 0 ? parseDailyStories(content) : [];
  const story = stories[storyNumber - 1];

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: story?.title || current?.title || `KnowAI 日报 · ${date}`,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        toast.success("链接已复制到剪贴板");
      }
    } catch {
      /* 用户取消分享不算错 */
    }
  };

  /* ─── Loading ─────────────────────────────────────────── */
  if (loading) {
    return (
      <div className="min-h-screen bg-cream">
        <DetailNav onBack={backToList} backLabel={backLabel} />
        <div className="max-w-[920px] mx-auto px-6 lg:px-10 pt-20 pb-20 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 mb-5 border-[3px] border-ink/15 border-t-ink rounded-full animate-spin" />
          <h2 className="font-display font-extrabold text-[22px] text-ink mb-1.5">
            正在打开本期日报
          </h2>
          <p className="font-sans text-[14px] text-ink-secondary">
            正在加载正文内容…
          </p>
        </div>
      </div>
    );
  }

  /* ─── Error ───────────────────────────────────────────── */
  if (error) {
    return (
      <div className="min-h-screen bg-cream">
        <DetailNav onBack={backToList} backLabel={backLabel} />
        <div className="max-w-[920px] mx-auto px-6 lg:px-10 pt-16 pb-20">
          <div className="bg-white border-2 border-ink rounded-3xl shadow-stamp px-10 py-12 text-center max-w-md mx-auto">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-coral mb-3">
              § Error
            </div>
            <h2 className="font-display font-extrabold text-[22px] text-ink mb-1.5">
              本期日报打不开了
            </h2>
            <p className="font-sans text-[14px] text-ink-secondary mb-6">
              {error}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-5 py-2 bg-ink text-cream font-sans font-bold text-[13px] rounded-full border-2 border-ink shadow-stamp transition-all duration-250 ease-spring hover:-translate-x-[2px] hover:-translate-y-[2px] hover:[box-shadow:6px_6px_0_0_#241C15]"
            >
              重新加载
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ─── Empty content ───────────────────────────────────── */
  if (!content) {
    return (
      <div className="min-h-screen bg-cream">
        <DetailNav onBack={backToList} backLabel={backLabel} />
        <div className="max-w-[920px] mx-auto px-6 lg:px-10 pt-20 pb-20 text-center">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink/55 mb-3">
            § Not Found
          </div>
          <h2 className="font-display font-extrabold text-[22px] text-ink mb-1.5">
            未找到这期日报
          </h2>
          <p className="font-sans text-[14px] text-ink-secondary mb-6">
            可能链接已失效，或这期还未出版。
          </p>
          <Link
            to="/ai-daily"
            className="inline-flex items-center gap-2 px-5 py-2 bg-ink text-cream font-sans font-bold text-[13px] rounded-full border-2 border-ink shadow-stamp transition-all duration-250 ease-spring hover:-translate-x-[2px] hover:-translate-y-[2px] hover:[box-shadow:6px_6px_0_0_#241C15]"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={2.5} />
            返回往期目录
          </Link>
        </div>
      </div>
    );
  }

  const dateInfo = formatDate(date || "");
  const tags = current?.tags || [];

  if (params.has("story") && !story) {
    return (
      <div className="min-h-screen bg-cream">
        <DetailNav onBack={backToList} backLabel={backLabel} />
        <div className="mx-auto max-w-xl px-6 py-20 text-center">
          <h1 className="mb-3 text-xl font-semibold">未找到这条新闻</h1>
          <p className="mb-5 text-sm text-ink-secondary">链接中的编号不在本期范围内。</p>
          <Link to={`/ai-daily/${date}`} className="underline underline-offset-4">阅读整期日报</Link>
        </div>
      </div>
    );
  }

  if (story) {
    return (
      <article className="page-enter mx-auto w-full max-w-[800px] px-5 pb-16 pt-6 sm:px-10 sm:pt-10">
        <header className="flex items-center justify-between gap-3 border-b border-lb-border pb-6">
          <button type="button" onClick={backToList} className="inline-flex h-10 shrink-0 items-center gap-1 rounded-full border border-lb-border px-3 text-[13px] hover:bg-lb-muted">
            <ArrowLeft className="h-4 w-4" /> {backLabel}
          </button>
          <div className="flex items-center gap-2 text-xs text-ink-secondary sm:text-sm">
            {dateInfo.ymd} · {dateInfo.weekday}
            <button onClick={handleShare} aria-label="分享这条新闻" className="grid h-9 w-9 place-items-center rounded-full hover:bg-lb-muted">
              <Share2 className="h-4 w-4" />
            </button>
          </div>
        </header>
        <div className="py-8 sm:py-10" aria-live="polite">
          <p className="text-sm text-ink-secondary">
            {issueNumber != null && `第 ${issueNumber} 期　/　`}{story.section} · 原刊第 {storyNumber} 条
          </p>
          <h1 className="mb-5 mt-3 break-normal text-[clamp(1.55rem,3.1vw,2.25rem)] font-semibold leading-snug tracking-tight">{story.title}</h1>
          <div className="daily-article [overflow-wrap:anywhere]">
            {!/!\[[^\]]*\]\(/.test(story.body) && (
              <span className="my-6 block">
                <StoryCover title={story.title} section={story.section} caption eager
                  className="mx-auto block w-full max-w-[560px] rounded-xl" />
              </span>
            )}
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
              ...mdComponents,
              img: ({ src, alt }: MdProps) => <ArticleImage src={src} alt={alt} title={story.title} section={story.section} />,
            }}>{story.body}</ReactMarkdown>
          </div>
        </div>
        <nav aria-label="本期新闻" className="flex items-center justify-between border-t border-lb-border pt-5 text-sm">
          <Link to={`/ai-daily/${date}`} className="inline-flex items-center gap-1.5 hover:underline">
            阅读整期 <ArrowRight className="h-4 w-4" />
          </Link>
          <div className="flex items-center gap-3">
            <button aria-label="上一条" disabled={storyNumber === 1} onClick={() => navigate(`?story=${storyNumber - 1}`)}
              className="grid h-10 w-10 place-items-center rounded-full border border-lb-border hover:bg-lb-muted disabled:opacity-30">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs tabular-nums text-ink-secondary">原刊 {storyNumber} / {stories.length}</span>
            <button aria-label="下一条" disabled={storyNumber === stories.length} onClick={() => navigate(`?story=${storyNumber + 1}`)}
              className="grid h-10 w-10 place-items-center rounded-full border border-lb-border hover:bg-lb-muted disabled:opacity-30">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </nav>
        <Toaster />
        <style>{articleStyles}</style>
      </article>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* ═════════ 顶部 sticky 导航条 ═════════ */}
      <DetailNav onBack={backToList} backLabel={backLabel} onShare={handleShare} />

      <header className="mx-auto max-w-[920px] px-6 pt-8 lg:px-10 lg:pt-10">
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
          <h1 className="text-[26px] font-semibold tracking-tight sm:text-4xl">KnowAI 日报</h1>
          <span className="text-sm text-ink-secondary">
            {dateInfo.ymd} · {dateInfo.weekday}
            {issueNumber != null && `　/　第 ${issueNumber} 期`}
          </span>
        </div>
        {tags.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {tags.map((tag) => <TagChip key={tag} label={tag} />)}
          </div>
        )}
      </header>

      {/* ═════════ Article ═════════ */}
      <article className="bg-cream">
        <div className="max-w-[920px] mx-auto px-6 lg:px-10 pt-10 lg:pt-12 pb-16 lg:pb-20">
          <div className="daily-article [overflow-wrap:anywhere]">
            <IssueBody content={content} />
          </div>
        </div>
      </article>

      {/* ═════════ Footer · 上一刊 / 下一刊 ═════════ */}
      <footer className="bg-cream border-t border-lb-border">
        <div className="max-w-[920px] mx-auto px-6 lg:px-10 py-12 lg:py-16">
          <div className="flex items-center gap-3 mb-7 font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-ink/55">
            <span>§ More Issues</span>
            <span className="flex-1 border-t border-ink/15" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5 mb-8">
            <PrevNextCard
              direction="prev"
              daily={prev}
              issueNumber={
                issueNumber != null && prev ? issueNumber - 1 : undefined
              }
              onClick={(d) => navigate(`/ai-daily/${d.date}`)}
            />
            <PrevNextCard
              direction="next"
              daily={next}
              issueNumber={
                issueNumber != null && next ? issueNumber + 1 : undefined
              }
              onClick={(d) => navigate(`/ai-daily/${d.date}`)}
            />
          </div>

          <div className="flex items-center justify-between flex-wrap gap-4">
            <Link
              to="/ai-daily?view=archive"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-ink border-2 border-ink rounded-full font-sans font-bold text-[13px] shadow-stamp transition-all duration-250 ease-spring hover:-translate-x-[2px] hover:-translate-y-[2px] hover:[box-shadow:6px_6px_0_0_#241C15]"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={2.5} />
              返回往期目录
            </Link>
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-coral text-white border-2 border-ink rounded-full font-sans font-bold text-[13px] shadow-stamp transition-all duration-250 ease-spring hover:-translate-x-[2px] hover:-translate-y-[2px] hover:[box-shadow:6px_6px_0_0_#241C15]"
            >
              <Share2 className="w-4 h-4" strokeWidth={2.5} />
              分享本期
            </button>
          </div>
        </div>
      </footer>

      <Toaster />
      <style>{articleStyles}</style>
    </div>
  );
};

const TagChip: React.FC<{ label: string }> = ({ label }) => {
  return (
    <Link
      to={`/ai-daily?tag=${encodeURIComponent(label)}`}
      className="inline-flex items-center rounded-full bg-lb-muted px-3 py-1.5 text-[13px] text-ink hover:bg-butter-deep"
    >
      {label}
    </Link>
  );
};

/* ════════════════════════════════════════════════════════════════════
 * 顶部 sticky 导航条
 * ──────────────────────────────────────────────────────────────────── */

const DetailNav: React.FC<{
  onBack: () => void;
  backLabel: string;
  onShare?: () => void;
}> = ({ onBack, backLabel, onShare }) => {
  const handleOpenNewTab = () => window.open(window.location.href, "_blank");

  return (
    <div className="sticky top-0 z-40 border-b border-lb-border bg-cream/95 backdrop-blur-md">
      <div className="max-w-[920px] mx-auto px-6 lg:px-10 h-12 lg:h-14 flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-sans font-semibold text-[13px] text-ink-secondary hover:text-ink hover:bg-cream transition-colors -ml-2.5"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={2.5} />
          {backLabel}
        </button>
        <div className="flex items-center gap-1">
          {onShare && (
            <button
              onClick={onShare}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-ink-secondary hover:text-ink hover:bg-cream transition-colors"
              aria-label="分享"
            >
              <Share2 className="w-[18px] h-[18px]" strokeWidth={2} />
            </button>
          )}
          <button
            onClick={handleOpenNewTab}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full text-ink-secondary hover:text-ink hover:bg-cream transition-colors"
            aria-label="新窗口打开"
          >
            <ExternalLink className="w-[18px] h-[18px]" strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
};

/* ════════════════════════════════════════════════════════════════════
 * 上一刊 / 下一刊 卡
 * ──────────────────────────────────────────────────────────────────── */

const PrevNextCard: React.FC<{
  direction: "prev" | "next";
  daily?: DailyReport;
  issueNumber?: number;
  onClick: (d: DailyReport) => void;
}> = ({ direction, daily, issueNumber, onClick }) => {
  const isPrev = direction === "prev";

  if (!daily) {
    return (
      <div className="border border-dashed border-ink/20 rounded-2xl p-5 lg:p-6 flex items-center justify-center min-h-[120px]">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/35">
          § {isPrev ? "No Older Issue" : "Already Latest"}
        </span>
      </div>
    );
  }

  const dateInfo = formatDate(daily.date);

  return (
    <button
      type="button"
      onClick={() => onClick(daily)}
      className="group bg-white border-2 border-ink rounded-2xl p-5 lg:p-6 shadow-stamp transition-all duration-250 ease-spring hover:-translate-x-[2px] hover:-translate-y-[2px] hover:[box-shadow:6px_6px_0_0_#241C15] text-left flex flex-col gap-3"
    >
      <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-ink/55">
        {isPrev ? (
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2.5} />
        ) : null}
        <span>{isPrev ? "Previous · 上一刊" : "Next · 下一刊"}</span>
        {!isPrev ? (
          <ArrowRight className="w-3.5 h-3.5 ml-auto" strokeWidth={2.5} />
        ) : null}
      </div>

      <div className="font-mono text-[11px] text-ink/55 tabular-nums">
        {issueNumber != null && (
          <>
            <span className="font-semibold text-ink/80">
              № {String(issueNumber).padStart(3, "0")}
            </span>
            <span className="mx-1.5 text-ink/25">·</span>
          </>
        )}
        <span>{dateInfo.ymd}</span>
        <span className="ml-1 text-ink/35">{dateInfo.weekday}</span>
      </div>

      <h4 className="max-w-full [overflow-wrap:anywhere] font-display font-extrabold text-[15px] lg:text-[16px] text-ink leading-[1.4] line-clamp-2 group-hover:text-coral transition-colors">
        {daily.title}
      </h4>
    </button>
  );
};

/* ════════════════════════════════════════════════════════════════════
 * ReactMarkdown components 覆盖
 *
 * 关键：替换 github-markdown.css 默认样式，让正文与 Mailchimp-Freddie
 * 风一致。所有元素都使用 design tokens（font-display / font-sans /
 * font-mono / text-ink / coral / cream / butter）。
 * ──────────────────────────────────────────────────────────────────── */

/* 注意：因 react-markdown 类型对子组件 props 极宽松，这里给最常用元素
 * 做自定义；未列出元素走 daily-article 全局 CSS 样式。 */
// 索引轮询可能更新刊号和上下期链接，只有正文变了才重新解析。
const IssueBody = React.memo(function IssueBody({ content }: { content: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={mdComponents}>
      {content}
    </ReactMarkdown>
  );
});

type MdProps = {
  children?: React.ReactNode;
  href?: string;
  src?: string;
  alt?: string;
  inline?: boolean;
  className?: string;
  node?: unknown;
};

function ArticleImage({ src, alt, title, section }: MdProps & { title?: string; section?: string }) {
  if (!src) return null;
  return (
    <span className="my-6 block">
      <StoryCover title={title || alt || "KnowAI"} section={section || "AI 日报"} caption
        pictures={[{ src, label: alt }]} className="mx-auto block h-auto max-h-[65vh] max-w-full rounded-xl object-contain" />
    </span>
  );
}

const mdComponents = {
  /* h1 → 极少用；预留为大字标题 */
  h1: ({ children }: MdProps) => (
    <h2 className="font-display font-extrabold text-[26px] lg:text-[30px] text-ink leading-[1.2] mt-12 mb-5 tracking-[-0.01em]">
      {children}
    </h2>
  ),
  /* h2 → 节标题，coral dot 前缀 */
  h2: ({ children }: MdProps) => (
    <h3 className="font-display font-extrabold text-[20px] lg:text-[24px] text-ink leading-[1.25] mt-12 mb-5 tracking-[-0.01em]">
      <span className="inline-block w-2 h-2 rounded-full bg-coral mr-3 align-middle -translate-y-1" />
      {children}
    </h3>
  ),
  /* h3 → 三级；预留 */
  h3: ({ children }: MdProps) => (
    <h4 className="font-display font-extrabold text-[18px] lg:text-[20px] text-ink leading-[1.35] mt-10 mb-4 tracking-[-0.005em]">
      {children}
    </h4>
  ),
  /* ★ h4 → 日报"栏目分类"（关键路标）★
     实测日报 markdown 用 #### 作为大栏目分类（"研究与方法" / "Agent 与工具链" / "模型与能力" 等）。
     必须是文章里最显眼的视觉路标，不能淹没在正文里。
     设计：上方留白 + coral § eyebrow + display 大字 + 粗 ink 下划线。 */
  h4: ({ children }: MdProps) => (
    <div className="mt-16 lg:mt-20 mb-7 first:mt-3">
      <div className="flex items-center gap-2.5 mb-3 font-mono text-[10px] lg:text-[11px] font-semibold uppercase tracking-[0.3em] text-coral">
        <span className="text-[14px] leading-none">§</span>
        <span>Section · 本期栏目</span>
        <span className="flex-1 border-t border-dotted border-ink/20" />
      </div>
      <h2 className="font-display font-extrabold text-[24px] lg:text-[28px] text-ink leading-[1.2] tracking-[-0.01em] pb-3 border-b-[3px] border-ink">
        {children}
      </h2>
    </div>
  ),
  /* ★ h5 → 日报"新闻条目标题" ★
     日报 markdown 用 ##### 作为每条新闻的标题。
     比 h4 (栏目分类) 弱一档，但比正文显眼。 */
  h5: ({ children }: MdProps) => (
    <h3 className="font-display font-extrabold text-[17px] lg:text-[19px] text-ink leading-[1.4] mt-9 mb-3 tracking-[-0.005em]">
      {children}
    </h3>
  ),
  /* h6 → 兜底 */
  h6: ({ children }: MdProps) => (
    <h4 className="font-display font-bold text-[15px] lg:text-[16px] text-ink-secondary leading-[1.45] mt-7 mb-2.5">
      {children}
    </h4>
  ),
  p: ({ children }: MdProps) => (
    <p className="font-sans text-[15.5px] lg:text-[16.5px] text-ink leading-[1.85] mb-5">
      {children}
    </p>
  ),
  a: ({ children, href }: MdProps) => (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      className="text-ink font-semibold underline decoration-coral decoration-2 underline-offset-[3px] hover:text-coral transition-colors"
    >
      {children}
    </a>
  ),
  ul: ({ children }: MdProps) => (
    <ul className="font-sans text-[15.5px] lg:text-[16.5px] text-ink leading-[1.85] mb-5 space-y-2 pl-0 list-none">
      {children}
    </ul>
  ),
  ol: ({ children }: MdProps) => (
    <ol className="font-sans text-[15.5px] lg:text-[16.5px] text-ink leading-[1.85] mb-5 space-y-2 pl-0 list-none counter-reset-[md-li]">
      {children}
    </ol>
  ),
  li: ({ children }: MdProps) => (
    <li className="relative pl-5 before:content-['—'] before:absolute before:left-0 before:top-0 before:text-coral before:font-bold">
      {children}
    </li>
  ),
  /* blockquote → 日报常用作"相关链接"附注块。
     不用 italic（中文强制斜体会糊）；用 cream 底 + coral 左条 + 略小字号区分主次。 */
  blockquote: ({ children }: MdProps) => (
    <blockquote className="my-5 border-l-2 border-lb-border pl-4 [&>p]:mb-0 [&>p]:text-sm [&>p]:leading-7 [&>p]:text-ink-secondary [&_a]:font-medium [&_a]:decoration-1">
      {children}
    </blockquote>
  ),
  code: ({ inline, children, className }: MdProps) => {
    if (inline) {
      return (
        <code className="px-1.5 py-0.5 mx-0.5 bg-cream border border-ink/10 rounded font-mono text-[0.88em] text-ink-secondary">
          {children}
        </code>
      );
    }
    return (
      <code className={`${className || ""} font-mono text-[13px] leading-[1.7]`}>
        {children}
      </code>
    );
  },
  pre: ({ children }: MdProps) => (
    <pre className="my-6 px-5 py-4 bg-cream border-2 border-ink rounded-xl shadow-stamp overflow-x-auto font-mono text-[13px] leading-[1.7] text-ink">
      {children}
    </pre>
  ),
  hr: () => (
    <div className="my-10 flex items-center gap-3" aria-hidden>
      <span className="flex-1 border-t border-ink/15" />
      <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/35">
        §
      </span>
      <span className="flex-1 border-t border-ink/15" />
    </div>
  ),
  img: ({ src, alt }: MdProps) => <ArticleImage key={src} src={src} alt={alt} />,
  strong: ({ children }: MdProps) => (
    <strong className="font-bold text-ink">{children}</strong>
  ),
  em: ({ children }: MdProps) => (
    <em className="italic text-ink-secondary">{children}</em>
  ),
  table: ({ children }: MdProps) => (
    <div className="my-6 overflow-x-auto border-2 border-ink rounded-xl shadow-stamp">
      <table className="w-full font-sans text-[14px] border-collapse">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }: MdProps) => (
    <thead className="bg-cream border-b-2 border-ink">{children}</thead>
  ),
  th: ({ children }: MdProps) => (
    <th className="px-4 py-2.5 text-left font-mono font-semibold text-[12px] uppercase tracking-[0.08em] text-ink/75">
      {children}
    </th>
  ),
  td: ({ children }: MdProps) => (
    <td className="px-4 py-2.5 border-t border-ink/10 text-ink">{children}</td>
  ),
};

/* daily-article 全局兜底（未被 components 覆盖的 case） */
const articleStyles = `
  .daily-article > :first-child { margin-top: 0 !important; }
  .daily-article > :last-child { margin-bottom: 0 !important; }
  .daily-article ul ul, .daily-article ol ol,
  .daily-article ul ol, .daily-article ol ul {
    margin-top: 0.5rem;
    margin-bottom: 0;
    padding-left: 0;
  }
`;
