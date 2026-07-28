import { Link } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";
import { dailyEntries, projects, siteConfig } from "../data/content";

export default function Home() {
  const recentDaily = dailyEntries.slice(0, 2);
  const recentProjects = projects.slice(0, 2);

  return (
    <div>
      {/* Hero */}
      <section className="text-center pt-[120px] pb-20 px-6"
        style={{ background: "linear-gradient(135deg, #f7f4ed 0%, #fdf2e7 40%, #f0eef7 70%, #f7f4ed 100%)" }}>
        <div className="w-20 h-20 rounded-full bg-border-light mx-auto mb-6" />
        <h1 className="text-[32px] sm:text-[40px] md:text-[48px] lg:text-[56px] font-semibold text-charcoal leading-[1.1] tracking-[-0.015em] m-0 mb-4">
          {siteConfig.title}
        </h1>
        <p className="text-lg text-muted leading-relaxed max-w-[560px] mx-auto mb-8">
          {siteConfig.subtitle}
        </p>
        <div className="flex gap-3 justify-center">
          <Button variant="primary">了解更多</Button>
          <Button variant="ghost" onClick={() => window.location.href = "/works"}>查看作品</Button>
        </div>
      </section>

      {/* AI Daily Preview */}
      <section className="max-w-[880px] mx-auto px-6 py-20">
        <h2 className="text-[28px] sm:text-[32px] md:text-[40px] font-semibold text-charcoal leading-tight tracking-[-0.025em] m-0 mb-2">AI 日报</h2>
        <p className="text-base text-muted mb-8">最新的人工智能行业观察与思考</p>
        <div className="flex flex-col gap-4">
          {recentDaily.map((entry) => (
            <Card key={entry.id} as="article">
              <div className="p-5 md:p-6">
                <span className="text-[13px] text-muted">{entry.date}</span>
                <h3 className="text-lg font-semibold text-charcoal mt-1.5 mb-1">{entry.title}</h3>
                <p className="text-sm text-muted m-0">{entry.excerpt}</p>
              </div>
            </Card>
          ))}
        </div>
        <div className="text-center mt-6">
          <Link to="/ai-daily" className="text-[15px] text-charcoal underline">查看全部日报 &rarr;</Link>
        </div>
      </section>

      {/* Works Preview */}
      <section className="max-w-[880px] mx-auto px-6 py-16 pb-20">
        <h2 className="text-[28px] sm:text-[32px] md:text-[40px] font-semibold text-charcoal leading-tight tracking-[-0.025em] m-0 mb-2">作品</h2>
        <p className="text-base text-muted mb-8">精选项目与创作</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {recentProjects.map((project) => (
            <Card key={project.id}>
              <div className="h-40 bg-border-light flex items-center justify-center">
                <span className="text-muted text-sm">作品截图</span>
              </div>
              <div className="p-4">
                <h4 className="text-base font-semibold text-charcoal m-0 mb-1">{project.title}</h4>
                <p className="text-sm text-muted m-0">{project.description}</p>
              </div>
            </Card>
          ))}
        </div>
        <div className="text-center mt-6">
          <Link to="/works" className="text-[15px] text-charcoal underline">查看全部作品 &rarr;</Link>
        </div>
      </section>

      {/* About + Docs */}
      <section className="max-w-[880px] mx-auto px-6 py-16 pb-20 flex flex-col md:flex-row gap-10">
        <div className="flex-1">
          <h3 className="text-[28px] font-semibold text-charcoal tracking-[-0.02em] m-0 mb-3">关于我</h3>
          <p className="text-base text-muted leading-relaxed m-0">{siteConfig.about}</p>
        </div>
        <div className="flex-1">
          <Card className="p-6">
            <h3 className="text-[28px] font-semibold text-charcoal tracking-[-0.02em] m-0 mb-3">文档</h3>
            <p className="text-[15px] text-muted leading-relaxed mb-4">技术笔记、教程、工具文档 — 整理成体系的知识库。</p>
            <Button variant="primary" onClick={() => window.location.href = "/docs"}>浏览文档 &rarr;</Button>
          </Card>
        </div>
      </section>
    </div>
  );
}
