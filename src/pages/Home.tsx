import { Link, useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";
import DriftWall, { type DriftWallItem } from "../components/DriftWall";
import TermTicker from "../components/TermTicker";
import TrueFocus from "../components/TrueFocus";
import { dailyEntries, projects, siteConfig } from "../data/content";

// 首页 Hero 右侧漂移墙的图块：用站内真实作品封面填充（自包含，无外部图源）
const heroWallTiles: DriftWallItem[] = [
  { image: "/covers/docmind.svg", title: "DocMind · AI 文档阅读助手" },
  { image: "/covers/industry-assistant.svg", title: "行业信息助手 · 深度研究 Agent" },
  { image: "/covers/daily-pipeline.svg", title: "update-daily · AI 日报生产线" },
];
const heroWallItems = Array.from({ length: 15 }, (_, i) => heroWallTiles[i % heroWallTiles.length]);

export default function Home() {
  const navigate = useNavigate();
  const recentDaily = dailyEntries.slice(0, 2);
  const recentProjects = projects.slice(0, 2);

  const scrollToDaily = () => {
    document.getElementById("daily-preview")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      {/* Hero */}
      <section
        className="pt-[120px] pb-20 overflow-x-clip"
        style={{
          background:
            "linear-gradient(135deg, #f7f4ed 0%, #fdf2e7 40%, #f0eef7 70%, #f7f4ed 100%)",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* 左：文案 */}
          <div className="px-6 lg:pl-16 lg:pr-0 text-center lg:text-left">
            <h1 className="m-0 mb-8">
              <span className="block text-[48px] sm:text-[56px] md:text-[64px] lg:text-[72px] font-semibold text-charcoal leading-[1.1] tracking-[-0.015em]">
                {siteConfig.name}
              </span>
              <TrueFocus
                sentence={siteConfig.tagline}
                separator="，"
                manualMode={false}
                blurAmount={2.5}
                borderColor="#1c1c1c"
                glowColor="rgba(28, 28, 28, 0.4)"
                animationDuration={2}
                pauseBetweenAnimations={1.5}
                className="mt-3 justify-center lg:justify-start text-[32px] sm:text-[36px] md:text-[44px] lg:text-[52px] font-semibold leading-tight"
              />
            </h1>
            <p className="text-lg text-muted leading-relaxed max-w-[560px] mx-auto lg:mx-0 mb-12">
              {siteConfig.subtitle}
            </p>
            <div className="flex gap-3 justify-center lg:justify-start">
              <Button variant="primary" onClick={scrollToDaily}>
                了解更多
              </Button>
              <Button variant="ghost" onClick={() => navigate("/works")}>
                查看作品
              </Button>
            </div>
          </div>

          {/* 右：漂移墙 */}
          <div className="h-[440px] sm:h-[520px] lg:h-[600px] lg:pr-16">
            <DriftWall
              items={heroWallItems}
              columns={5}
              tileWidth={200}
              tileHeight={132}
              gap={18}
              tilt={16}
              turn={-14}
              perspective={1200}
              depth={120}
              speed={42}
              direction="up"
              variance={0.45}
              parallax={0.6}
              lift={64}
              fade={0.6}
              dim={0.55}
              overlayColor="#060010"
            />
          </div>
        </div>
      </section>

      {/* AI 行业名词滚条 */}
      <TermTicker />

      {/* AI Daily Preview */}
      <section id="daily-preview" className="max-w-[880px] mx-auto px-6 py-20">
        <h2 className="text-[28px] sm:text-[32px] md:text-[40px] font-semibold text-charcoal leading-tight tracking-[-0.025em] m-0 mb-2">
          AI 日报
        </h2>
        <p className="text-base text-muted mb-8">最新的人工智能行业观察与思考</p>
        <div className="flex flex-col gap-4">
          {recentDaily.map((entry) => (
            <Card key={entry.id} as="article">
              <div className="p-5 md:p-6">
                <span className="text-[13px] text-muted">{entry.date}</span>
                <h3 className="text-lg font-semibold text-charcoal mt-1.5 mb-1">
                  {entry.title}
                </h3>
                <p className="text-sm text-muted m-0">{entry.excerpt}</p>
              </div>
            </Card>
          ))}
        </div>
        <div className="text-center mt-6">
          <Link
            to="/ai-daily"
            className="text-[15px] text-charcoal no-underline hover:opacity-70 transition-opacity"
          >
            查看全部日报 &rarr;
          </Link>
        </div>
      </section>

      {/* Works Preview */}
      <section className="max-w-[880px] mx-auto px-6 py-16 pb-20">
        <h2 className="text-[28px] sm:text-[32px] md:text-[40px] font-semibold text-charcoal leading-tight tracking-[-0.025em] m-0 mb-2">
          作品
        </h2>
        <p className="text-base text-muted mb-8">精选项目与创作</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {recentProjects.map((project) => (
            <Card key={project.id}>
              {project.image ? (
                <img src={project.image} alt={project.title} className="h-40 w-full object-contain" />
              ) : (
                <div className="h-40 bg-border-light flex items-center justify-center">
                  <span className="text-muted text-sm">作品截图</span>
                </div>
              )}
              <div className="p-4">
                <h4 className="text-base font-semibold text-charcoal m-0 mb-1">
                  {project.title}
                </h4>
                <p className="text-sm text-muted m-0">{project.description}</p>
              </div>
            </Card>
          ))}
        </div>
        <div className="text-center mt-6">
          <Link
            to="/works"
            className="text-[15px] text-charcoal no-underline hover:opacity-70 transition-opacity"
          >
            查看全部作品 &rarr;
          </Link>
        </div>
      </section>

      {/* About + Docs */}
      <section className="max-w-[880px] mx-auto px-6 py-16 pb-20 flex flex-col md:flex-row gap-10">
        <div className="flex-1">
          <h3 className="text-[28px] font-semibold text-charcoal tracking-[-0.02em] m-0 mb-3">
            关于我
          </h3>
          <p className="text-base text-muted leading-relaxed m-0">{siteConfig.about}</p>
        </div>
        <div className="flex-1">
          <Card className="p-6">
            <h3 className="text-[28px] font-semibold text-charcoal tracking-[-0.02em] m-0 mb-3">
              文档
            </h3>
            <p className="text-[15px] text-muted leading-relaxed mb-4">
              技术笔记、教程、工具文档 — 整理成体系的知识库。
            </p>
            <Button variant="primary" onClick={() => navigate("/docs")}>
              浏览文档 &rarr;
            </Button>
          </Card>
        </div>
      </section>
    </div>
  );
}
