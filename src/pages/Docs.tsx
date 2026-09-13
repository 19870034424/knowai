import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ChapterModal from "../components/ChapterModal";
import Button from "../components/Button";
import SplitTextTitle from "../components/SplitTextTitle";
import Magnet from "../components/Magnet";
import CountUp from "../components/CountUp";
import Reveal from "../components/Reveal";
import Book3D from "../components/Book3D";
import { bookChapters } from "../data/content";
import usePageTitle from "../hooks/usePageTitle";
import type { BookChapter } from "../data/types";

// 十章按主题分四部分（页面内维护的目录分组）
const PARTS: { roman: string; label: string; nums: string[] }[] = [
  { roman: "PART I", label: "认知与上下文", nums: ["01", "02"] },
  { roman: "PART II", label: "记忆、工具与代码", nums: ["03", "04", "05"] },
  { roman: "PART III", label: "评估、训练与进化", nums: ["06", "07", "08"] },
  { roman: "PART IV", label: "多模态与协作前沿", nums: ["09", "10"] },
];

const shortTitle = (t: string) => t.replace(/^第 \d+ 章\s*/, "");

export default function Docs() {
  usePageTitle("深入理解 AI Agent");
  const navigate = useNavigate();
  const [selected, setSelected] = useState<BookChapter | null>(null);

  return (
    <div>
      {/* Hero：编辑排版，左文案右立体书，底部章节速览条 */}
      <section className="border-b border-border-light overflow-x-clip bg-cream">
        <div className="max-w-[1040px] mx-auto px-6 pt-14 md:pt-16">
          <div className="grid md:grid-cols-[minmax(0,1.25fr)_auto] gap-10 md:gap-14 items-center pb-10 md:pb-12">
            {/* 左：文案 */}
            <div>
              <Reveal>
                <div className="flex items-center justify-between mb-5 text-[11px] text-muted tracking-[0.18em]">
                  <span>系列专著 · 站内全文可读</span>
                  <span className="hidden sm:inline">10 CHAPTERS · 316 PAGES</span>
                </div>
              </Reveal>
              <SplitTextTitle
                text="深入理解 AI Agent"
                className="text-[clamp(42px,6.4vw,76px)] font-semibold text-charcoal leading-[1.06] tracking-[-0.025em] m-0 mb-4"
                stagger={0.04}
                duration={0.85}
              />
              <Reveal delay={120}>
                <p className="text-[15px] md:text-base text-muted leading-relaxed max-w-[500px] m-0 mb-7">
                  一套系统讲透 AI Agent 的系列长文：从基础认知到工程实践，
                  一次一章，构建对 Agent 的完整理解。
                </p>
              </Reveal>
              <Reveal delay={200}>
                <div className="flex flex-wrap gap-3 mb-7">
                  <Magnet>
                    <Button onClick={() => setSelected(bookChapters[0])}>从第 1 章开始读</Button>
                  </Magnet>
                  <Magnet>
                    <Button variant="ghost" href="#chapters">
                      浏览目录
                    </Button>
                  </Magnet>
                </div>
              </Reveal>
              <Reveal delay={280}>
                <div className="flex items-center gap-2.5 text-[12px] text-muted flex-wrap">
                  <span className="text-[18px] font-semibold text-charcoal tabular-nums leading-none">
                    <CountUp to={10} duration={1.2} />
                  </span>
                  <span>章</span>
                  <span aria-hidden="true">&middot;</span>
                  <span className="text-[18px] font-semibold text-charcoal tabular-nums leading-none">
                    <CountUp to={316} duration={1.8} delay={0.15} />
                  </span>
                  <span>页全文</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>免费阅读</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>含 PPT 讲义</span>
                </div>
              </Reveal>
            </div>

            {/* 右：CSS 3D 立体书（悬停翻开封面露出目录页） */}
            <Reveal delay={150} className="hidden md:flex justify-center items-center">
              <Book3D
                title="深入理解 AI Agent"
                subtitle="驾驭大模型，构建智能体：上下文、记忆、工具、评估与多智能体协作"
                chapters={bookChapters}
                onOpenFirstChapter={() => setSelected(bookChapters[0])}
              />
            </Reveal>
          </div>

          {/* 章节速览条：紧贴 hero 底部的密集导航（右端渐隐提示可横滑） */}
          <div className="flex scrollbar-none overflow-x-auto border-t border-border-light -mx-6 px-6 md:mx-0 md:px-0 [mask-image:linear-gradient(to_right,black_0%,black_94%,transparent_100%)]">
            {bookChapters.map((ch) => (
              <button
                key={ch.num}
                onClick={() => setSelected(ch)}
                className="flex items-baseline gap-1.5 px-4 py-2.5 border-r border-border-light text-[12px] text-muted hover:text-charcoal hover:bg-charcoal-03 transition-colors cursor-pointer bg-transparent whitespace-nowrap flex-shrink-0 first:pl-1 md:first:pl-4"
              >
                <span className="tabular-nums text-charcoal/40">{ch.num}</span>
                {shortTitle(ch.title)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 目录：分组 + 行式列表（密集编辑风） */}
      <section id="chapters" className="max-w-[1040px] mx-auto px-6 py-12 md:py-14">
        <Reveal>
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="text-[24px] md:text-[26px] font-semibold text-charcoal tracking-[-0.02em] m-0">
              目录
            </h2>
            <span className="text-[11px] text-muted tracking-[0.18em]">CONTENTS · 点击章节查看资料</span>
          </div>
        </Reveal>

        {PARTS.map((part) => (
          <div key={part.roman} className="mb-7 last:mb-0">
            <Reveal>
              <div className="flex items-center gap-3 mb-1">
                <span className="text-[11px] tracking-[0.2em] text-muted whitespace-nowrap">
                  {part.roman} · {part.label}
                </span>
                <span className="h-px flex-1 bg-border-light" aria-hidden="true" />
              </div>
            </Reveal>
            {part.nums.map((num, i) => {
              const ch = bookChapters.find((c) => c.num === num)!;
              return (
                <Reveal key={ch.num} delay={i * 45}>
                  <button
                    onClick={() => setSelected(ch)}
                    className="group grid grid-cols-[44px_minmax(0,1fr)_auto] md:grid-cols-[56px_minmax(0,1.05fr)_minmax(0,1fr)_auto] items-center gap-x-4 md:gap-x-6 w-full text-left py-3.5 px-2 -mx-2 rounded-[8px] border-b border-border-light cursor-pointer bg-transparent hover:bg-charcoal-03 transition-colors"
                  >
                    <span className="text-[20px] font-semibold text-charcoal/15 tabular-nums leading-none group-hover:text-charcoal/45 transition-colors">
                      {ch.num}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[15px] font-semibold text-charcoal leading-snug group-hover:text-charcoal/75 transition-colors">
                        {shortTitle(ch.title)}
                      </span>
                      <span className="block text-[12px] text-muted leading-relaxed truncate md:hidden">
                        {ch.summary}
                      </span>
                    </span>
                    <span className="hidden md:block text-[12.5px] text-muted leading-relaxed truncate pr-4">
                      {ch.summary}
                    </span>
                    <span className="flex items-center gap-3 text-[11px] text-muted tabular-nums whitespace-nowrap">
                      p.{ch.page}
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-muted opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-charcoal"
                        aria-hidden="true"
                      >
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>
        ))}
      </section>

      {/* 收尾 CTA：深色通栏 */}
      <section className="bg-charcoal">
        <div className="max-w-[1040px] mx-auto px-6 py-12 md:py-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-[10px] tracking-[0.28em] text-cream/45 m-0 mb-2.5">START READING</p>
            <h2 className="text-[24px] md:text-[30px] font-semibold text-cream tracking-[-0.01em] m-0">
              从第 1 章开始，一次一章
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
                阅读第 1 章 &rarr;
              </button>
            </Magnet>
          </Reveal>
        </div>
      </section>

      {selected && <ChapterModal chapter={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
