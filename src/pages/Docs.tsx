import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../components/Card";
import PillFilter from "../components/PillFilter";
import { docArticles } from "../data/content";

const categories = ["全部", "前端", "AI/ML", "工具", "后端"];

export default function Docs() {
  const [activeCategory, setActiveCategory] = useState("全部");
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    if (activeCategory === "全部") return docArticles;
    return docArticles.filter((a) => a.category === activeCategory);
  }, [activeCategory]);

  return (
    <div>
      <section className="text-center pt-[80px] pb-12 px-6">
        <h1 className="text-[48px] font-semibold text-charcoal leading-tight tracking-[-0.025em] m-0 mb-3">文档</h1>
        <p className="text-lg text-muted m-0">整理成体系的技术笔记与知识分享</p>
      </section>

      <section className="max-w-[880px] mx-auto px-6 pb-20">
        <div className="mb-8">
          <PillFilter options={categories} active={activeCategory} onChange={setActiveCategory} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {filtered.map((article) => (
            <Card key={article.id} as="article" onClick={() => navigate(`/docs/${article.id}`)}>
              <div className="p-5 md:p-6">
                <span className="text-xs text-muted">{article.date} &middot; {article.category}</span>
                <h3 className="text-lg font-semibold text-charcoal mt-2 mb-1.5">{article.title}</h3>
                <p className="text-sm text-muted m-0">{article.excerpt}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
