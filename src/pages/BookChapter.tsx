import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import MarkdownBody from "../components/MarkdownBody";
import { bookChapters } from "../data/content";

interface ChapterModule {
  title: string;
  pageNum: number;
  default: string;
}

const modules = import.meta.glob<ChapterModule>("../data/book/chapter-*.ts");

export default function BookChapter() {
  const { id } = useParams();
  const meta = bookChapters.find((c) => c.num === id);
  const idx = bookChapters.findIndex((c) => c.num === id);
  const prev = idx > 0 ? bookChapters[idx - 1] : null;
  const next = idx < bookChapters.length - 1 ? bookChapters[idx + 1] : null;

  const [chapter, setChapter] = useState<ChapterModule | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    setChapter(null);
    setFailed(false);
    const loader = modules[`../data/book/chapter-${id}.ts`];
    if (!loader) {
      setFailed(true);
      return;
    }
    loader().then((m) => {
      if (alive) setChapter(m);
    });
    return () => {
      alive = false;
    };
  }, [id]);

  if (!meta || failed) {
    return (
      <div className="max-w-[720px] mx-auto px-6 pt-[120px] text-center">
        <h1 className="text-2xl font-semibold text-charcoal mb-4">章节未找到</h1>
        <Link to="/docs" className="text-charcoal underline">
          返回文档列表
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[720px] mx-auto px-6 pt-20 pb-20">
      <Link
        to="/docs"
        className="inline-flex items-center gap-1 text-[13px] text-muted border border-border-light rounded-full px-3.5 py-1.5 no-underline hover:border-charcoal/40 hover:text-charcoal transition-colors"
      >
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M10 12L6 8l4-4" />
        </svg>
        返回文档列表
      </Link>

      <div className="mt-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-[13px] text-muted tabular-nums">
            第 {parseInt(meta.num, 10)} 章 &middot; 原书 p.{meta.page}
          </span>
        </div>
        <h1 className="text-[36px] font-semibold text-charcoal leading-[1.2] tracking-[-0.02em] mt-0 mb-4">
          {chapter?.title ?? meta.title}
        </h1>
        <p className="text-lg text-muted leading-relaxed mb-10">{meta.summary}</p>
      </div>

      {chapter ? (
        <MarkdownBody body={chapter.default} />
      ) : (
        <p className="text-sm text-muted py-16 text-center">章节加载中…</p>
      )}

      {/* 上下章导航 */}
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
    </div>
  );
}
