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

  // 有封面图的走案例式大卡，其余走小卡网格
  const caseStudies = filtered.filter((p) => p.image);
  const moreWorks = filtered.filter((p) => !p.image);

  const openLink = (url: string) => {
    if (url.startsWith("/")) navigate(url);
    else window.open(url, "_blank", "noopener,noreferrer");
  };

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

        {/* 精选案例：大卡 */}
        {caseStudies.length > 0 && (
          <div className="mb-12">
            <p className="text-sm text-muted uppercase tracking-wider mb-3">精选</p>
            <div className="flex flex-col gap-10">
              {caseStudies.map((project) => (
                <Card key={project.id}>
                  <img src={project.image} alt={project.title} className="h-[280px] w-full object-contain" />
                  <div className="p-7 md:p-8">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div>
                        <h3 className="text-2xl font-semibold text-charcoal m-0 mb-2">{project.title}</h3>
                        <p className="text-base text-muted leading-relaxed m-0 max-w-[560px]">{project.description}</p>
                      </div>
                      <div className="flex gap-2 flex-wrap">
                        {project.tags.map((tag) => (
                          <span key={tag} className="whitespace-nowrap text-[13px] text-muted px-3 py-1 border border-border-light rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-3 mt-5">
                      <Button variant="primary" onClick={() => navigate(`/works/${project.id}`)}>
                        查看详情
                      </Button>
                      {project.links?.demo && (
                        <Button variant="ghost" onClick={() => openLink(project.links!.demo!)}>
                          查看成品
                        </Button>
                      )}
                      {project.links?.source && (
                        <Button variant="ghost" onClick={() => openLink(project.links!.source!)}>
                          查看源码
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* 更多作品：小卡网格 */}
        {moreWorks.length > 0 && (
          <div>
            <p className="text-sm text-muted uppercase tracking-wider mb-3">更多作品</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {moreWorks.map((project) => (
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
          </div>
        )}
      </section>
    </div>
  );
}
