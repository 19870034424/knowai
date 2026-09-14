import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import SplitTextTitle from "../components/SplitTextTitle";
import Reveal from "../components/Reveal";
import PanoramaLayers from "../components/PanoramaLayers";
import { LAYERS, itemCount } from "../data/panorama";
import usePageTitle from "../hooks/usePageTitle";

export default function Panorama() {
  usePageTitle("大模型技术全景图");
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-border-light bg-cream">
        <div className="max-w-[1040px] mx-auto px-6 pt-14 md:pt-16 pb-12 md:pb-14">
          <Reveal>
            <div className="flex items-center justify-between mb-5 text-[11px] text-muted tracking-[0.18em]">
              <span>KNOWAI · 全景图</span>
              <span className="hidden sm:inline">{LAYERS.length} LAYERS · {itemCount} CONCEPTS</span>
            </div>
          </Reveal>
          <SplitTextTitle
            text="大模型技术全景图"
            className="text-[clamp(38px,5.6vw,68px)] font-semibold text-charcoal leading-[1.08] tracking-[-0.025em] m-0 mb-4"
            stagger={0.035}
            duration={0.85}
          />
          <Reveal delay={120}>
            <p className="text-[15px] md:text-base text-muted leading-relaxed max-w-[560px] m-0">
              一张图看懂大模型技术的整片大陆：从预训练到 Agent 的八个层级、
              {" "}{itemCount} 个关键概念，以及它们之间的关系。
            </p>
          </Reveal>
        </div>
      </section>

      {/* 内容 */}
      <section className="max-w-[1040px] mx-auto px-6 py-12 md:py-14">
        <PanoramaLayers />
        <Reveal>
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[13px] text-muted m-0 leading-relaxed">
              每个概念在《AI Agent 构建指南》里都有对应篇章展开。
            </p>
            <Button onClick={() => navigate("/docs/01")}>从篇一开始读</Button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
