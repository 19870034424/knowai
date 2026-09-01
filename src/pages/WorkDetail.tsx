import { useParams, Link, useNavigate } from "react-router-dom";
import Button from "../components/Button";
import { projects } from "../data/content";
import usePageTitle from "../hooks/usePageTitle";

export default function WorkDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === id);
  usePageTitle(project?.title);

  const openLink = (url: string) => {
    if (url.startsWith("/")) navigate(url);
    else window.open(url, "_blank", "noopener,noreferrer");
  };

  if (!project) {
    return (
      <div className="max-w-[880px] mx-auto px-6 pt-[120px] text-center">
        <h1 className="text-2xl font-semibold text-charcoal mb-4">作品未找到</h1>
        <Link to="/works" className="text-charcoal underline">返回作品列表</Link>
      </div>
    );
  }

  return (
    <div className="max-w-[880px] mx-auto px-6 pt-20 pb-20">
      <Link to="/works" className="text-sm text-muted underline">&larr; 返回作品列表</Link>

      <div className="mt-8 border border-border-light rounded-[12px] overflow-hidden bg-cream mb-8">
        {project.image ? (
          <img src={project.image} alt={project.title} className="h-[360px] w-full object-contain" />
        ) : (
          <div className="h-[360px] bg-border-light flex items-center justify-center">
            <span className="text-muted">项目大图 / 截图轮播</span>
          </div>
        )}
      </div>

      <h1 className="text-[36px] font-semibold text-charcoal leading-[1.2] tracking-[-0.02em] m-0 mb-3">{project.title}</h1>
      <div className="flex gap-2 flex-wrap mb-6">
        {project.tags.map((tag) => (
          <span key={tag} className="text-[13px] text-muted px-3 py-1 border border-border-light rounded-full">
            {tag}
          </span>
        ))}
      </div>

      <div className="text-[15px] text-charcoal leading-relaxed space-y-4">
        {project.longDescription.split("\n\n").map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      {(project.links?.demo || project.links?.source) && (
        <div className="flex gap-3 mt-8">
          {project.links?.demo && (
            <Button variant="primary" onClick={() => openLink(project.links!.demo!)}>
              查看成品
            </Button>
          )}
          {project.links?.source && (
            <Button variant="ghost" onClick={() => openLink(project.links!.source!)}>
              查看源码
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
