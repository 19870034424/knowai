import { useParams, Link } from "react-router-dom";
import { docArticles } from "../data/content";

function renderMarkdown(body: string) {
  return body.split("\n").map((line, i) => {
    if (line.startsWith("## ")) {
      return <h3 key={i} className="text-2xl font-semibold text-charcoal mt-8 mb-3">{line.slice(3)}</h3>;
    }
    return <p key={i} className="text-[15px] text-charcoal leading-relaxed mb-4">{line}</p>;
  });
}

export default function DocDetail() {
  const { id } = useParams();
  const article = docArticles.find((a) => a.id === id);

  if (!article) {
    return (
      <div className="max-w-[720px] mx-auto px-6 pt-[120px] text-center">
        <h1 className="text-2xl font-semibold text-charcoal mb-4">文章未找到</h1>
        <Link to="/docs" className="text-charcoal underline">返回文档列表</Link>
      </div>
    );
  }

  return (
    <div className="max-w-[720px] mx-auto px-6 pt-20 pb-20">
      <Link to="/docs" className="text-sm text-muted underline">&larr; 返回文档列表</Link>
      <div className="mt-6">
        <span className="text-[13px] text-muted">{article.date} &middot; {article.category}</span>
        <h1 className="text-[36px] font-semibold text-charcoal leading-[1.2] tracking-[-0.02em] mt-3 mb-4">
          {article.title}
        </h1>
        <p className="text-lg text-muted leading-relaxed mb-8">{article.excerpt}</p>
        <div className="prose">{renderMarkdown(article.body)}</div>
      </div>
    </div>
  );
}
