import { lazy, Suspense, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import SplitTextTitle from "../components/SplitTextTitle";
import Magnet from "../components/Magnet";
import CountUp from "../components/CountUp";
import Reveal from "../components/Reveal";
import SpotlightCard from "../components/SpotlightCard";
import ArticleModal from "../components/ArticleModal";
import ErrorBoundary from "../components/ErrorBoundary";
import cardFrontImg from "../assets/lanyard/card-front.png";
import { guideParts, guideArticles } from "../data/content";
import usePageTitle from "../hooks/usePageTitle";
import type { GuideArticle } from "../data/types";

// Lanyard（three.js 物理吊牌）依赖较重，独立 chunk 按需加载，不进文档页首屏关键路径
const Lanyard = lazy(() => import("../components/Lanyard"));

const publishedCount = guideArticles.filter((a) => a.published).length;

/** 单篇卡片：点击打开双栏资料弹窗（spotlight + hover 上浮；未上线篇降低存在感） */
function ArticleCard({
  article,
  partTitle,
  delay,
  onOpen,
}: {
  article: GuideArticle;
  partTitle: string;
  delay: number;
  onOpen: (article: GuideArticle, partTitle: string) => void;
}) {
  const open = () => onOpen(article, partTitle);

  const inner = (
    <>
      <div className="flex items-center justify-between mb-4">
        <span
          className={`text-[12px] tracking-[0.08em] tabular-nums ${
            article.published ? "text-charcoal/55" : "text-muted/60"
          }`}
        >
          {article.cn}
        </span>
        {article.published ? (
          <span className="text-[10px] text-cream bg-charcoal rounded-full px-2 py-0.5 leading-[16px]">
            已上线
          </span>
        ) : (
          <span className="text-[10px] text-muted border border-border-light rounded-full px-2 py-0.5 leading-[16px]">
            待上线
          </span>
        )}
      </div>
      <h3
        className={`text-[15px] font-semibold leading-[1.5] m-0 transition-colors ${
          article.published
            ? "text-charcoal group-hover:text-charcoal/70"
            : "text-muted"
        }`}
      >
        {article.title}
      </h3>
      <span
        className={`mt-auto pt-4 text-[12px] transition-all ${
          article.published
            ? "text-muted group-hover:text-charcoal"
            : "text-muted/50"
        }`}
      >
        {article.published ? "阅读全文 →" : "即将上线"}
      </span>
    </>
  );

  const base =
    "group w-full h-full flex flex-col text-left rounded-[14px] p-5 transition-all duration-300";

  return (
    <Reveal delay={delay} className="h-full">
      {article.published ? (
        <SpotlightCard
          as="button"
          onClick={open}
          className={`${base} bg-cream border border-charcoal/40 cursor-pointer hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2`}
        >
          {inner}
        </SpotlightCard>
      ) : (
        <div className={`${base} bg-cream border border-border-light opacity-65 cursor-default`}>
          {inner}
        </div>
      )}
    </Reveal>
  );
}

export default function Docs() {
  usePageTitle("AI Agent 构建指南");
  const navigate = useNavigate();
  const [selected, setSelected] = useState<{ article: GuideArticle; partTitle: string } | null>(null);
  const openModal = (article: GuideArticle, partTitle: string) => setSelected({ article, partTitle });

  return (
    <div>
      {/* Hero：左文案右封面卡，底部部分速览条 */}
      <section className="border-b border-border-light overflow-x-clip bg-cream">
        <div className="max-w-[1040px] mx-auto px-6 pt-14 md:pt-16">
          <div className="grid md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-8 md:gap-10 items-center pb-14 md:pb-16">
            {/* 左：文案 */}
            <div>
              <Reveal>
                <div className="flex items-center justify-between mb-5 text-[11px] text-muted tracking-[0.18em]">
                  <span>系列专栏 · 全链路</span>
                  <span className="hidden sm:inline">36 ARTICLES · 11 PARTS</span>
                </div>
              </Reveal>
              <SplitTextTitle
                text="AI Agent 构建指南"
                className="text-[clamp(40px,6vw,72px)] font-semibold text-charcoal leading-[1.08] tracking-[-0.025em] m-0 mb-4"
                stagger={0.035}
                duration={0.85}
              />
              <Reveal delay={120}>
                <p className="text-[15px] md:text-base text-muted leading-relaxed max-w-[520px] m-0 mb-7">
                  从一条公式出发——Agent = LLM + 上下文 + 工具，用 36 篇完整走完从构建、评估、
                  进化到实时交互与多 Agent 协作的整条旅程。
                </p>
              </Reveal>
              <Reveal delay={200}>
                <div className="flex flex-wrap gap-3 mb-7">
                  <Magnet>
                    <Button onClick={() => navigate("/docs/01")}>从篇一开始读</Button>
                  </Magnet>
                  <Magnet>
                    <Button variant="ghost" href="#part-01">
                      浏览全部篇目
                    </Button>
                  </Magnet>
                </div>
              </Reveal>
              <Reveal delay={280}>
                <div className="flex items-center gap-2.5 text-[12px] text-muted flex-wrap">
                  <span className="text-[18px] font-semibold text-charcoal tabular-nums leading-none">
                    <CountUp to={guideArticles.length} duration={1.2} />
                  </span>
                  <span>篇</span>
                  <span aria-hidden="true">&middot;</span>
                  <span className="text-[18px] font-semibold text-charcoal tabular-nums leading-none">
                    <CountUp to={guideParts.length} duration={1.4} delay={0.1} />
                  </span>
                  <span>个部分</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>
                    已上线{" "}
                    <span className="text-charcoal font-semibold tabular-nums">{publishedCount}</span> 篇
                  </span>
                  <span aria-hidden="true">&middot;</span>
                  <span>免费阅读</span>
                </div>
              </Reveal>
            </div>

            {/* 右：物理吊牌（挂绳 + 可拖拽甩动的 3D 工牌，正面系列卡面）。
                单独包一层边界：3D 加载/渲染失败只降级为静态卡面，不影响页面其他部分 */}
            <Reveal delay={150} className="hidden md:block">
              <div className="relative h-[440px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_7%,black_93%,transparent_100%)]">
                <ErrorBoundary
                  fallback={
                    <div className="w-full h-full flex items-center justify-center">
                      <img src={cardFrontImg} alt="AI Agent 构建指南" className="h-[86%] w-auto rounded-[14px]" draggable={false} />
                    </div>
                  }
                >
                  <Suspense fallback={null}>
                    <Lanyard />
                  </Suspense>
                </ErrorBoundary>
              </div>
            </Reveal>
          </div>

          {/* 部分速览条：锚点直达各部分（右端渐隐提示可横滑） */}
          <div className="flex scrollbar-none overflow-x-auto border-t border-border-light -mx-6 px-6 md:mx-0 md:px-0 [mask-image:linear-gradient(to_right,black_0%,black_94%,transparent_100%)]">
            {guideParts.map((part) => (
              <a
                key={part.num}
                href={`#part-${part.num}`}
                className="flex items-baseline gap-1.5 px-4 py-2.5 border-r border-border-light text-[12px] text-muted no-underline hover:text-charcoal hover:bg-charcoal-03 transition-colors whitespace-nowrap flex-shrink-0 first:pl-1 md:first:pl-4"
              >
                <span className="tabular-nums text-charcoal/40">{part.num}</span>
                {part.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 目录：11 个部分 × 篇目卡片网格 */}
      <section className="max-w-[1040px] mx-auto px-6 py-12 md:py-14">
        {guideParts.map((part) => (
          <div key={part.num} id={`part-${part.num}`} className="mb-12 last:mb-0 scroll-mt-20">
            <Reveal>
              <div className="flex items-center gap-3 mb-5">
                <span className="text-[11px] tracking-[0.2em] text-muted whitespace-nowrap">
                  PART {part.num} · {part.title}
                </span>
                <span className="h-px flex-1 bg-border-light" aria-hidden="true" />
                <span className="text-[11px] text-muted tabular-nums">{part.articles.length} 篇</span>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {part.articles.map((article, i) => (
                <ArticleCard
                  key={article.num}
                  article={article}
                  partTitle={part.title}
                  delay={(i % 3) * 60}
                  onOpen={openModal}
                />
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* 收尾 CTA：深色通栏 */}
      <section className="bg-charcoal">
        <div className="max-w-[1040px] mx-auto px-6 py-12 md:py-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-[10px] tracking-[0.28em] text-cream/45 m-0 mb-2.5">START READING</p>
            <h2 className="text-[24px] md:text-[30px] font-semibold text-cream tracking-[-0.01em] m-0">
              从篇一开始，一次一篇
            </h2>
            <p className="text-[13px] text-cream/55 m-0 mt-2">站内全文免费阅读，无需注册</p>
          </div>
          <Reveal delay={100}>
            <Magnet>
              <button
                onClick={() => navigate("/docs/01")}
                className="px-6 py-3 rounded-[6px] bg-cream text-charcoal text-[14px] font-semibold cursor-pointer transition-opacity hover:opacity-85 active:opacity-75"
                style={{
                  boxShadow:
                    "rgba(0,0,0,0) 0px 0px 0px 0px, rgba(0,0,0,0) 0px 0px 0px 0px, rgba(255,255,255,0.2) 0px 0.5px 0px 0px inset, rgba(0,0,0,0.2) 0px 0px 0px 0.5px inset, rgba(0,0,0,0.05) 0px 1px 2px 0px",
                }}
              >
                阅读篇一 &rarr;
              </button>
            </Magnet>
          </Reveal>
        </div>
      </section>

      {selected && (
        <ArticleModal
          article={selected.article}
          partTitle={selected.partTitle}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
