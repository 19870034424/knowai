import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../components/Card";
import PillFilter from "../components/PillFilter";
import Button from "../components/Button";
import { projects } from "../data/content";

const categories = ["全部", "Web 应用", "AI 工具", "开源", "设计"];

export default function Works() {
  const [activeCategory, setActiveCategory] = useState("全部");
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    if (activeCategory === "全部") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const featured = useMemo(() => projects.find((p) => p.featured), []);

  return (
    <div>
      <section className="text-center pt-[80px] pb-12 px-6">
        <h1 className="text-[48px] font-semibold text-charcoal leading-tight tracking-[-0.025em] m-0 mb-3">作品</h1>
        <p className="text-lg text-muted m-0">精选项目与创作</p>
      </section>

      <section className="max-w-[880px] mx-auto px-6 pb-20">
        <div className="mb-8">
          <PillFilter options={categories} active={activeCategory} onChange={setActiveCategory} />
        </div>

        {/* Featured project */}
        {featured && (
          <>
            <p className="text-sm text-muted uppercase tracking-wider mb-3">精选</p>
            <Card className="mb-10">
              <div className="h-[280px] bg-border-light flex items-center justify-center">
                <span className="text-muted text-sm">主作品大图</span>
              </div>
              <div className="p-7 md:p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-charcoal m-0 mb-2">{featured.title}</h3>
                    <p className="text-base text-muted leading-relaxed m-0 max-w-[560px]">{featured.description}</p>
                  </div>
                  <div className="flex gap-2">
                    {featured.tags.map((tag) => (
                      <span key={tag} className="whitespace-nowrap text-[13px] text-muted px-3 py-1 border border-border-light rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3 mt-5">
                  <Button variant="primary" onClick={() => navigate(`/works/${featured.id}`)}>查看详情</Button>
                  <Button variant="ghost">源代码</Button>
                </div>
              </div>
            </Card>
          </>
        )}

        {/* All projects grid */}
        <p className="text-sm text-muted uppercase tracking-wider mb-3">全部作品</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((project) => (
            <Card key={project.id} onClick={() => navigate(`/works/${project.id}`)}>
              <div className="h-[140px] bg-border-light flex items-center justify-center">
                <span className="text-muted text-sm">截图</span>
              </div>
              <div className="p-4">
                <h4 className="text-base font-semibold text-charcoal m-0 mb-1">{project.title}</h4>
                <p className="text-[13px] text-muted m-0">{project.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
