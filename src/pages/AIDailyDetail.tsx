import { useParams, Link } from "react-router-dom";
import { dailyEntries, CATEGORIES } from "../data/content";

function renderBody(body: string) {
  return body.split("\n").map((line, i) => {
    if (line.startsWith("## ")) {
      return (
        <h3 key={i} className="text-2xl font-semibold text-charcoal mt-8 mb-3">
          {line.slice(3)}
        </h3>
      );
    }
    if (line.startsWith("> ")) {
      return (
        <blockquote
          key={i}
          className="bg-cream border-l-[3px] border-charcoal/40 py-4 px-5 my-6 rounded-r-lg"
        >
          <p className="text-sm text-muted m-0">{line.slice(2)}</p>
        </blockquote>
      );
    }
    // 跳过空行
    if (line.trim() === "") return null;
    return (
      <p key={i} className="text-[15px] text-charcoal leading-relaxed mb-4">
        {line}
      </p>
    );
  });
}

export default function AIDailyDetail() {
  const { id } = useParams();
  const entry = dailyEntries.find((e) => e.id === id);
  const idx = dailyEntries.findIndex((e) => e.id === id);
  const prev = idx > 0 ? dailyEntries[idx - 1] : null;
  const next = idx < dailyEntries.length - 1 ? dailyEntries[idx + 1] : null;

  if (!entry) {
    return (
      <div className="max-w-[720px] mx-auto px-6 pt-[120px] text-center">
        <h1 className="text-2xl font-semibold text-charcoal mb-4">日报未找到</h1>
        <Link to="/ai-daily" className="text-charcoal underline">
          返回日报列表
        </Link>
      </div>
    );
  }

  const cat = CATEGORIES.find((c) => c.key === entry.category);

  return (
    <div className="max-w-[720px] mx-auto px-6 pt-20 pb-20">
      <Link
        to="/ai-daily"
        className="inline-flex items-center gap-1 text-[13px] text-muted border border-border-light rounded-full px-3.5 py-1.5 no-underline hover:border-charcoal/40 hover:text-charcoal transition-colors mb-8"
      >
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M10 12L6 8l4-4" />
        </svg>
        返回列表
      </Link>
      <div className="mt-6">
        {/* 元信息行 */}
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <span className="text-[13px] text-muted">
            {entry.date} &middot; #{entry.issue}
          </span>
          {cat && (
            <span className="text-[11px] text-muted px-2 py-0.5 border border-border-light rounded-full">
              {cat.label}
            </span>
          )}
          {entry.hotScore && (
            <span className="text-[11px] text-muted">★ {entry.hotScore}</span>
          )}
          {entry.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs text-muted px-2.5 py-0.5 border border-border-light rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* 来源链接 */}
        {entry.sources && entry.sources.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap mb-6">
            <span className="text-xs text-muted">参考来源：</span>
            {entry.sources.map((s, i) => (
              <a
                key={i}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-charcoal border border-border-light rounded-full px-2.5 py-0.5 no-underline hover:opacity-70 transition-opacity"
              >
                {s.name}
              </a>
            ))}
          </div>
        )}

        {/* 标题 */}
        <h1 className="text-[36px] font-semibold text-charcoal leading-[1.2] tracking-[-0.02em] mt-0 mb-4">
          {entry.title}
        </h1>

        {/* 摘要 */}
        <p className="text-lg text-muted leading-relaxed mb-10">{entry.excerpt}</p>

        {/* 正文 */}
        <div>{renderBody(entry.body)}</div>

        {/* 编辑点评 */}
        {entry.editorComment && (
          <div className="bg-charcoal-03 border-l-[3px] border-charcoal/40 py-4 px-5 rounded-r-lg mt-10">
            <p className="text-sm font-semibold text-charcoal m-0 mb-1">编辑点评</p>
            <p className="text-sm text-muted m-0 leading-relaxed">{entry.editorComment}</p>
          </div>
        )}
      </div>

      {/* 上下篇导航 */}
      <div className="mt-12 pt-6 border-t border-border-light">
        <div className="flex items-end">
          <div className="flex-1 text-left">
            {prev ? (
              <Link
                to={`/ai-daily/${prev.id}`}
                className="text-sm text-muted no-underline hover:opacity-70 transition-opacity"
              >
                &larr; {prev.title}
              </Link>
            ) : null}
          </div>
          <Link
            to="/ai-daily"
            className="text-[12px] text-muted border border-border-light rounded-full px-3 py-1 no-underline hover:border-charcoal/40 hover:text-charcoal transition-colors"
          >
            返回列表
          </Link>
          <div className="flex-1 text-right">
            {next ? (
              <Link
                to={`/ai-daily/${next.id}`}
                className="text-sm text-muted no-underline hover:opacity-70 transition-opacity"
              >
                {next.title} &rarr;
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
