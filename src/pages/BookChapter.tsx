import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import MarkdownProse from "../components/MarkdownProse";
import { guideArticles } from "../data/content";
import usePageTitle from "../hooks/usePageTitle";
import { reloadOnStaleChunk } from "../utils/chunk";

// 《AI Agent 构建指南》正文：build-guide-NN.md 按需懒加载（raw 字符串）
const guideModules = import.meta.glob<string>("../data/book/build-guide-*.md", {
  query: "?raw",
  import: "default",
});

export default function BookChapter() {
  const { id } = useParams();
  const meta = guideArticles.find((a) => a.num === id);
  const idx = guideArticles.findIndex((a) => a.num === id);
  const prev = idx > 0 ? guideArticles[idx - 1] : null;
  const next = idx >= 0 && idx < guideArticles.length - 1 ? guideArticles[idx + 1] : null;

  const [body, setBody] = useState<string | null>(null);
  const [guideTitle, setGuideTitle] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    setBody(null);
    setGuideTitle(null);
    setFailed(false);

    const guideLoader = id ? guideModules[`../data/book/build-guide-${id}.md`] : undefined;
    if (guideLoader) {
      reloadOnStaleChunk(guideLoader)()
        .then((raw) => {
          if (!alive) return;
          // 去掉文件开头的 BOM，否则首个 H1 无法用 ^# 匹配
          const md = raw.replace(/^\uFEFF/, "");
          setBody(md);
          setGuideTitle(/^#\s+(.+)$/m.exec(md)?.[1]?.trim() ?? null);
        })
        .catch(() => {
          if (alive) setFailed(true);
        });
    }
    return () => {
      alive = false;
    };
  }, [id]);

  const isGuide = guideTitle !== null;
  const pageTitle = isGuide ? guideTitle : meta?.title;
  usePageTitle(pageTitle ?? undefined);

  // 目录里没有这一篇
  if (!meta) {
    return (
      <div className="max-w-[720px] mx-auto px-6 pt-[120px] text-center">
        <h1 className="text-2xl font-semibold text-charcoal mb-4">篇目未找到</h1>
        <Link to="/docs" className="text-charcoal underline">
          返回构建指南
        </Link>
      </div>
    );
  }

  const backLink = (
    <Link
      to="/docs"
      className="inline-flex items-center gap-1 text-[13px] text-muted border border-border-light rounded-full px-3.5 py-1.5 no-underline hover:border-charcoal/40 hover:text-charcoal transition-colors"
    >
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M10 12L6 8l4-4" />
      </svg>
      返回目录
    </Link>
  );

  // 正文文件还没上线
  if (!body && !failed && !guideModules[`../data/book/build-guide-${id}.md`]) {
    return (
      <div className="max-w-[720px] mx-auto px-6 pt-20 pb-20">
        {backLink}
        <div className="mt-10 text-center py-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="text-[13px] text-muted">{meta.cn}</span>
            <span className="text-[11px] text-muted px-2 py-0.5 border border-border-light rounded-full">
              即将上线
            </span>
          </div>
          <h1 className="text-[28px] font-semibold text-charcoal leading-[1.35] tracking-[-0.015em] mt-0 mb-4">
            {meta.title}
          </h1>
          <p className="text-sm text-muted mb-8">这一篇正在路上，先读读其他篇目。</p>
          <Link
            to="/docs"
            className="inline-flex items-center px-4 py-2 text-base rounded-[6px] no-underline bg-charcoal text-offwhite btn-inset"
          >
            浏览全部篇目
          </Link>
        </div>
      </div>
    );
  }

  // 加载失败（网络/部署失效且刷新未解决）
  if (failed && !body) {
    return (
      <div className="max-w-[720px] mx-auto px-6 pt-[120px] text-center">
        <h1 className="text-2xl font-semibold text-charcoal mb-4">正文加载失败</h1>
        <p className="text-sm text-muted mb-6">刷新一下通常就能解决。</p>
        <Link to="/docs" className="text-charcoal underline">
          返回构建指南
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[720px] mx-auto px-6 pt-20 pb-20">
      {backLink}

      <div className="mt-8">
        {/* 元信息行 */}
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <span className="text-[13px] text-muted">
            AI Agent 构建指南 &middot; {meta.cn}
          </span>
          {(() => {
            const ppt = meta.resources?.find((r) => r.kind === "ppt");
            return ppt ? (
              <a
                href={ppt.url}
                target="_blank"
                rel="noreferrer noopener"
                className="text-[11px] text-charcoal border border-border-light rounded-full px-2.5 py-1 no-underline hover:border-charcoal/40 transition-colors"
              >
                配套讲义 &nearr;
              </a>
            ) : null;
          })()}
        </div>

        {body ? (
          <MarkdownProse body={body} />
        ) : (
          <p className="text-sm text-muted py-16 text-center" role="status">正文加载中…</p>
        )}
      </div>

      {/* 上下篇导航 */}
      <div className="mt-12 pt-6 border-t border-border-light">
        <div className="flex items-end">
          <div className="flex-1 text-left min-w-0">
            {prev && (
              <Link
                to={`/docs/${prev.num}`}
                className="text-sm text-muted no-underline hover:opacity-70 transition-opacity block truncate"
              >
                &larr; {prev.cn} · {prev.title}
              </Link>
            )}
          </div>
          <Link
            to="/docs"
            className="text-[12px] text-muted border border-border-light rounded-full px-3 py-1 no-underline hover:border-charcoal/40 hover:text-charcoal transition-colors flex-shrink-0 mx-3"
          >
            目录
          </Link>
          <div className="flex-1 text-right min-w-0">
            {next && (
              <Link
                to={`/docs/${next.num}`}
                className="text-sm text-muted no-underline hover:opacity-70 transition-opacity block truncate"
              >
                {next.cn} · {next.title} &rarr;
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
