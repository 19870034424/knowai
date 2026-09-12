import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import MarkdownProse from "../components/MarkdownProse";
import { bookChapters } from "../data/content";
import usePageTitle from "../hooks/usePageTitle";
import { reloadOnStaleChunk } from "../utils/chunk";

interface ChapterModule {
  title: string;
  pageNum: number;
  default: string;
}

const modules = import.meta.glob<ChapterModule>("../data/book/chapter-*.ts");

// 《AI Agent 构建指南》系列正文：build-guide-NN.md 按需懒加载（raw 字符串）
const guideModules = import.meta.glob<string>("../data/book/build-guide-*.md", {
  query: "?raw",
  import: "default",
});

export default function BookChapter() {
  const { id } = useParams();
  const meta = bookChapters.find((c) => c.num === id);
  const idx = bookChapters.findIndex((c) => c.num === id);
  const prev = idx > 0 ? bookChapters[idx - 1] : null;
  const next = idx < bookChapters.length - 1 ? bookChapters[idx + 1] : null;

  const [body, setBody] = useState<string | null>(null);
  const [guideTitle, setGuideTitle] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    setBody(null);
    setGuideTitle(null);
    setFailed(false);

    // 构建指南篇目：加载 raw markdown，标题取正文首个 H1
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
      return () => {
        alive = false;
      };
    }

    // 原书章节
    const loader = id ? modules[`../data/book/chapter-${id}.ts`] : undefined;
    if (!loader) {
      setFailed(true);
      return;
    }
    reloadOnStaleChunk(loader)()
      .then((m) => {
        if (alive) setBody(m.default);
      })
      .catch(() => {
        if (alive) setFailed(true);
      });
    return () => {
      alive = false;
    };
  }, [id]);

  const isGuide = guideTitle !== null;
  const pageTitle = isGuide ? guideTitle : meta?.title;
  usePageTitle(pageTitle ?? undefined);

  if (!meta || failed) {
    return (
      <div className="max-w-[720px] mx-auto px-6 pt-[120px] text-center">
        <h1 className="text-2xl font-semibold text-charcoal mb-4">章节加载失败或不存在</h1>
        <Link to="/docs" className="text-charcoal underline">
          返回文档列表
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
      返回文档列表
    </Link>
  );

  const prevNext = (
    <div className="mt-12 pt-6 border-t border-border-light">
      <div className="flex items-end">
        <div className="flex-1 text-left">
          {prev ? (
            <Link
              to={`/docs/${prev.num}`}
              className="text-sm text-muted no-underline hover:opacity-70 transition-opacity"
            >
              &larr; {prev.title}
            </Link>
          ) : null}
        </div>
        <Link
          to="/docs"
          className="text-[12px] text-muted border border-border-light rounded-full px-3 py-1 no-underline hover:border-charcoal/40 hover:text-charcoal transition-colors"
        >
          返回列表
        </Link>
        <div className="flex-1 text-right">
          {next ? (
            <Link
              to={`/docs/${next.num}`}
              className="text-sm text-muted no-underline hover:opacity-70 transition-opacity"
            >
              {next.title} &rarr;
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-[720px] mx-auto px-6 pt-20 pb-20">
      {backLink}

      {isGuide ? (
        // 构建指南篇目：自带 H1 标题，只补一行系列标识，说明与原书章节的对应关系
        <div className="mt-8">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-[13px] text-muted">AI Agent 构建指南</span>
            <span className="text-[11px] text-muted px-2 py-0.5 border border-border-light rounded-full">
              第 {parseInt(meta.num, 10)} 篇
            </span>
            <span className="text-[13px] text-muted">对应原书第 {parseInt(meta.num, 10)} 章</span>
          </div>
          {body ? (
            <MarkdownProse body={body} />
          ) : (
            <p className="text-sm text-muted py-16 text-center">章节加载中…</p>
          )}
        </div>
      ) : (
        <>
          <div className="mt-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[13px] text-muted tabular-nums">
                第 {parseInt(meta.num, 10)} 章 &middot; 原书 p.{meta.page}
              </span>
            </div>
            <h1 className="text-[36px] font-semibold text-charcoal leading-[1.2] tracking-[-0.02em] mt-0 mb-4">
              {meta.title}
            </h1>
            <p className="text-lg text-muted leading-relaxed mb-10">{meta.summary}</p>
          </div>

          {body ? (
            <MarkdownProse body={body} />
          ) : (
            <p className="text-sm text-muted py-16 text-center">章节加载中…</p>
          )}
        </>
      )}

      {prevNext}
    </div>
  );
}
