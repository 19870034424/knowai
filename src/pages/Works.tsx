import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import PillFilter from "../components/PillFilter";
import { projects } from "../data/content";
import usePageTitle from "../hooks/usePageTitle";
import type { Project } from "../data/types";

// 分类直接从作品数据派生，新增分类自动出现在筛选器里
const categories = ["全部", ...Array.from(new Set(projects.map((p) => p.category)))];

// 分类徽标：统一暖灰底（中性色，不引入彩色点缀）
const BADGE_CLS = "bg-[#e5e2d9] text-charcoal";

// 作品在全集中的序号（稳定编号，不随筛选变化）："01"、"02"…
const workNumber = (id: string) =>
  String(projects.findIndex((p) => p.id === id) + 1).padStart(2, "0");

// 无封面作品的占位封面：点阵底 + 编号 + 标题排版
function PlaceholderCover({ project }: { project: Project }) {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center gap-2 px-8 text-center"
      style={{
        backgroundImage: "radial-gradient(rgba(28,28,28,0.07) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      <span className="text-[12px] text-muted tabular-nums">{workNumber(project.id)}</span>
      <span className="text-[20px] font-semibold text-charcoal/60 leading-snug">{project.title}</span>
    </div>
  );
}

interface WorkCardProps {
  project: Project;
  onOpen: () => void;
  onLink: (url: string) => void;
}

function WorkCard({ project, onOpen, onLink }: WorkCardProps) {
  // 配置了 introUrl 的作品，「查看详情」直接新标签页打开介绍页
  const openDetail = () => {
    if (project.introUrl) window.open(project.introUrl, "_blank", "noopener,noreferrer");
    else onOpen();
  };

  return (
    <article
      onClick={openDetail}
      className="group bg-cream border border-border-light rounded-[16px] overflow-hidden cursor-pointer hover:border-charcoal/40 transition-colors flex flex-col"
    >
      {/* 封面区：内嵌圆角画框 + 分类徽标 + 序号 */}
      <div className="p-2.5 pb-0">
        <div className="relative rounded-[10px] overflow-hidden border border-border-light aspect-[40/21] bg-cream">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <PlaceholderCover project={project} />
          )}
          <span className={`absolute top-3 right-3 text-[11px] px-2.5 py-1 rounded-full ${BADGE_CLS}`}>
            {project.category}
          </span>
          <span className="absolute bottom-3 left-3 text-[11px] tabular-nums text-offwhite bg-charcoal btn-inset rounded-[8px] px-2 py-1 leading-none">
            {workNumber(project.id)}
          </span>
        </div>
      </div>

      {/* 正文：标题 / 简介 / 标签 / 操作 */}
      <div className="p-6 pt-5 flex flex-col flex-1">
        <h3 className="text-[20px] font-semibold text-charcoal m-0 mb-2 leading-snug">
          {project.title}
        </h3>
        <p className="text-[14px] text-muted leading-relaxed m-0 mb-4 line-clamp-2">
          {project.description}
        </p>
        <div className="flex gap-2 flex-wrap mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[12px] text-muted px-2.5 py-1 border border-border-light rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-2.5 mt-auto">
          <Button
            variant="primary"
            className="flex-1 justify-center"
            onClick={(e) => {
              e.stopPropagation();
              openDetail();
            }}
          >
            查看详情
          </Button>
          {project.links?.demo && (
            <Button
              variant="ghost"
              onClick={(e) => {
                e.stopPropagation();
                onLink(project.links!.demo!);
              }}
            >
              查看成品
            </Button>
          )}
          {project.links?.source && (
            <Button
              variant="ghost"
              onClick={(e) => {
                e.stopPropagation();
                onLink(project.links!.source!);
              }}
            >
              查看源码
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Works() {
  usePageTitle("作品");
  const [activeCategory, setActiveCategory] = useState("全部");
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    if (activeCategory === "全部") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { 全部: projects.length };
    for (const cat of categories.slice(1)) {
      map[cat] = projects.filter((p) => p.category === cat).length;
    }
    return map;
  }, []);

  const openLink = (url: string) => {
    if (url.startsWith("/")) navigate(url);
    else window.open(url, "_blank", "noopener,noreferrer");
  };

  const total = projects.length;

  return (
    <div>
      {/* Hero：奶油色横幅 + 底部细线，左文案右卡堆装饰 */}
      <section className="bg-cream border-b border-border-light overflow-x-clip">
        <div className="max-w-[1200px] mx-auto px-6 pt-[100px] pb-14 relative">
          {/* 右上：作品数卡堆装饰（纯装饰，桌面端显示） */}
          <div className="hidden lg:block absolute right-6 top-[110px] w-[150px] h-[112px]" aria-hidden="true">
            <div className="absolute inset-0 rotate-[9deg] translate-x-2 -translate-y-1 bg-charcoal border border-charcoal rounded-[16px]" />
            <div className="absolute inset-0 rotate-[2deg] -translate-x-1.5 translate-y-1 bg-[#e5e2d9] border border-charcoal/40 rounded-[16px]" />
            <div className="absolute inset-0 -rotate-[3deg] bg-cream border border-charcoal/40 rounded-[16px] flex flex-col items-center justify-center gap-1.5">
              <span className="text-[10px] tracking-[0.3em] text-muted">
                {total} WORKS
              </span>
              <span className="text-[30px] font-semibold tabular-nums text-charcoal leading-none">
                {String(total).padStart(2, "0")}
              </span>
            </div>
          </div>

          <div className="max-w-[640px]">
            {/* 栏目标签 */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[11px] tracking-[0.22em] text-muted">WORKS · 作品陈列</span>
              <span className="h-px w-20 bg-border-light" aria-hidden="true" />
            </div>

            <h1 className="text-[44px] sm:text-[56px] font-semibold text-charcoal leading-[1.15] tracking-[-0.02em] m-0 mb-4">
              我做过的<span className="marker">东西</span>。
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed m-0 mb-8">
              开源的 Agent、工具与设计，都在这里啦。
            </p>

            <div className="flex items-center gap-2 text-[13px] text-muted mb-6">
              <span>
                共 <span className="text-charcoal font-semibold">{total}</span> 作品
              </span>
              <span aria-hidden="true">&middot;</span>
              <span>持续在做</span>
            </div>

            <PillFilter
              options={categories}
              active={activeCategory}
              onChange={setActiveCategory}
              counts={counts}
            />
          </div>
        </div>
      </section>

      {/* 作品卡网格 */}
      <section className="max-w-[1200px] mx-auto px-6 py-14">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((project) => (
              <WorkCard
                key={project.id}
                project={project}
                onOpen={() => navigate(`/works/${project.id}`)}
                onLink={openLink}
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted text-sm py-16 m-0">这个分类下暂时还没有作品。</p>
        )}
      </section>
    </div>
  );
}
