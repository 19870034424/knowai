import { lazy, Suspense, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import CountUp from "../components/CountUp";
import Reveal from "../components/Reveal";
import SpotlightCard from "../components/SpotlightCard";
import ArticleModal from "../components/ArticleModal";
import ErrorBoundary from "../components/ErrorBoundary";
import PanoramaGraph from "../components/PanoramaGraph";
import lanyardPoster from "../assets/lanyard/card-front.png";
import { LAYERS, itemCount } from "../data/panorama";
import { guideParts, guideArticles } from "../data/content";
import usePageTitle from "../hooks/usePageTitle";
import type { GuideArticle } from "../data/types";

// Lanyard（three.js 物理吊牌）依赖较重，独立 chunk 按需加载，不进文档页首屏关键路径
const Lanyard = lazy(() => import("../components/Lanyard"));

const publishedCount = guideArticles.filter((a) => a.published).length;

function GuideLanyard() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 48rem) and (prefers-reduced-motion: no-preference)");
    let timer = 0;
    const update = () => {
      clearTimeout(timer);
      if (media.matches) {
        timer = window.setTimeout(() => setMounted(true), 250);
      } else {
        setMounted(false);
      }
    };
    update();
    media.addEventListener("change", update);
    return () => {
      clearTimeout(timer);
      media.removeEventListener("change", update);
    };
  }, []);

  const poster = (
    <div className="flex h-full items-center justify-center">
      <img src={lanyardPoster} alt="" loading="lazy" decoding="async" className="h-[86%] w-auto rounded-[14px]" />
    </div>
  );

  return (
    <div className="relative h-[440px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_7%,black_93%,transparent_100%)]">
      <ErrorBoundary fallback={poster}>
        <Suspense fallback={poster}>{mounted ? <Lanyard /> : poster}</Suspense>
      </ErrorBoundary>
    </div>
  );
}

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
        {!article.published && (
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

  // 目录区原地切换：篇目列表 ↔ 技术全景图（不跳新页面）
  const [view, setView] = useState<"articles" | "panorama">("articles");
  const toggleView = () => {
    setView((v) => (v === "articles" ? "panorama" : "articles"));
    requestAnimationFrame(() =>
      document.getElementById("directory")?.scrollIntoView({ behavior: "smooth", block: "start" })
    );
  };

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
              <h1 className="text-[clamp(40px,6vw,72px)] font-semibold text-charcoal leading-[1.08] tracking-[-0.025em] m-0 mb-4">
                AI Agent 构建指南
              </h1>
              <p className="text-[15px] md:text-base text-muted leading-relaxed max-w-[520px] m-0 mb-7">
                从一条公式出发——Agent = LLM + 上下文 + 工具，用 36 篇完整走完从构建、评估、
                进化到实时交互与多 Agent 协作的整条旅程。
              </p>
              <Reveal delay={280}>
                <div className="flex items-center gap-2.5 text-[12px] text-muted flex-wrap">
                  <span className="text-[18px] font-semibold text-charcoal tabular-nums leading-none">
                    <CountUp to={guideArticles.length} duration={2.4} />
                  </span>
                  <span>篇</span>
                  <span aria-hidden="true">&middot;</span>
                  <span className="text-[18px] font-semibold text-charcoal tabular-nums leading-none">
                    <CountUp to={guideParts.length} duration={2.8} delay={0.2} />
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
            <Reveal delay={150} className="hidden md:block">
              <GuideLanyard />
            </Reveal>
          </div>

          {/* 主操作：进入阅读 / 原地切换全景图 */}
          <div className="flex flex-wrap items-center gap-3 border-t border-border-light py-5">
            <span className="mr-auto hidden md:inline text-[11px] text-muted tracking-[0.18em]">
              36 ARTICLES · 11 PARTS · FREE
            </span>
            <Button onClick={() => navigate("/docs/01")}>从篇一开始读</Button>
            <Button variant="ghost" onClick={toggleView}>
              {view === "articles" ? "大模型技术全景图" : "返回篇目目录"}
            </Button>
          </div>
        </div>
      </section>

      {/* 目录区：篇目列表 ↔ 技术全景图（原地切换） */}
      <section id="directory" className="max-w-[1040px] mx-auto px-6 py-12 md:py-14 scroll-mt-20">
        {view === "panorama" ? (
          <div>
            <Reveal>
              <div className="flex items-baseline justify-between mb-8 flex-wrap gap-2">
                <h2 className="text-[24px] md:text-[26px] font-semibold text-charcoal tracking-[-0.02em] m-0">
                  大模型技术全景图
                </h2>
                <span className="text-[11px] text-muted tracking-[0.18em]">
                  {LAYERS.length} LAYERS · {itemCount} CONCEPTS
                </span>
              </div>
            </Reveal>
            <PanoramaGraph />
          </div>
        ) : (
          <>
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
          </>
        )}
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
