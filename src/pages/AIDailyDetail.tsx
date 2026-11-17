import { Link, useParams } from "react-router-dom";
import MarkdownProse from "../components/MarkdownProse";
import { dailyCategories, dailyEntries } from "../data/daily";
import usePageTitle from "../hooks/usePageTitle";

export default function AIDailyDetail() {
  const { id } = useParams();
  const entry = dailyEntries.find((article) => article.id === id);
  usePageTitle(entry?.title ?? "日报未找到");

  return (
    <div className="mx-auto max-w-[720px] px-6 pt-24 pb-20">
      <Link
        to="/ai-daily"
        className="mb-8 inline-block rounded-full border border-charcoal/40 px-3.5 py-1.5 text-sm text-muted no-underline transition-opacity hover:opacity-70"
      >
        ← 返回 AI 日报
      </Link>
      {entry ? (
        <article>
          <p className="mb-3 text-sm text-muted">
            <time dateTime={entry.date}>{entry.date}</time> · {dailyCategories[entry.category]}
          </p>
          <h1 className="text-[30px] font-semibold leading-tight md:text-[40px]">{entry.title}</h1>
          <p className="mt-4 mb-8 text-base leading-relaxed text-muted">{entry.excerpt}</p>
          <MarkdownProse body={entry.body} />
          {entry.editorComment && (
            <section className="mt-8 border-l-2 border-charcoal/40 py-1 pl-4">
              <h2 className="mb-1 text-sm font-semibold">编辑点评</h2>
              <p className="text-sm leading-relaxed text-muted">{entry.editorComment}</p>
            </section>
          )}
          {entry.sources && entry.sources.length > 0 && (
            <section className="mt-8 border-t border-border-light pt-5">
              <h2 className="mb-3 text-sm font-semibold">参考来源</h2>
              <ul className="flex list-none flex-wrap gap-x-4 gap-y-2">
                {entry.sources.map((source) => (
                  <li key={source.url}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted no-underline transition-opacity hover:opacity-70"
                    >
                      {source.name} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>
      ) : (
        <h1 className="text-2xl font-semibold">日报未找到</h1>
      )}
    </div>
  );
}
