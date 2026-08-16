import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import DriftWall, { type DriftWallItem } from "../components/DriftWall";
import FeedbackSection from "../components/FeedbackSection";
import SectionCards from "../components/SectionCards";
import SkillsSection from "../components/SkillsSection";
import TermTicker from "../components/TermTicker";
import TrueFocus from "../components/TrueFocus";
import { siteConfig } from "../data/content";

// 首页 Hero 右侧漂移墙的图块：用站内真实作品封面填充（自包含，无外部图源）
const heroWallTiles: DriftWallItem[] = [
  { image: "/covers/docmind.svg", title: "DocMind · AI 文档阅读助手" },
  { image: "/covers/industry-assistant.svg", title: "行业信息助手 · 深度研究 Agent" },
  { image: "/covers/daily-pipeline.svg", title: "update-daily · AI 日报生产线" },
];
const heroWallItems = Array.from({ length: 15 }, (_, i) => heroWallTiles[i % heroWallTiles.length]);

export default function Home() {
  const navigate = useNavigate();

  const scrollToSections = () => {
    document.getElementById("sections")?.scrollIntoView({ behavior: "smooth" });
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
              <Button variant="primary" onClick={scrollToSections}>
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

      {/* 章节入口卡片 */}
      <SectionCards />

      {/* 技能标签 */}
      <SkillsSection />

      {/* 提意见 */}
      <FeedbackSection />
    </div>
  );
}
