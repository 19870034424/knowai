import { useState } from "react";
import CardSwap, { Card } from "../components/CardSwap";
import ChapterModal from "../components/ChapterModal";
import Button from "../components/Button";
import { bookChapters } from "../data/content";
import usePageTitle from "../hooks/usePageTitle";
import type { BookChapter } from "../data/types";

export default function Docs() {
  usePageTitle("深入理解 AI Agent");
  const [selected, setSelected] = useState<BookChapter | null>(null);
  const deck = bookChapters.slice(0, 3);

  return (
    <div>
      {/* Hero：双栏，左介绍右卡堆 */}
      <section className="px-6 overflow-x-clip bg-cream">
        <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center py-16 md:py-20">
          {/* 左：介绍 */}
          <div>
            <span className="inline-block text-[11px] text-muted px-3 py-1 rounded-full border border-border-light bg-offwhite mb-6">
              系列专著 · 站内全文可读
            </span>
            <h1 className="text-[36px] sm:text-[44px] lg:text-[52px] font-semibold text-charcoal leading-[1.1] tracking-[-0.02em] m-0 mb-4">
              深入理解 AI Agent
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-[480px] m-0 mb-8">
              一套系统讲透 AI Agent 的系列长文：从基础认知到工程实践，
              一次一章，构建对 Agent 的完整理解。
            </p>
            <div className="flex gap-3 mb-6">
              <Button onClick={() => setSelected(bookChapters[0])}>从第 1 章开始读</Button>
              <Button variant="ghost" href="#chapters">
                浏览全部章节
              </Button>
            </div>
            <div className="flex items-center gap-2 text-[12px] text-muted">
              <span>共 {bookChapters.length} 章</span>
              <span aria-hidden="true">&middot;</span>
              <span>全书 316 页</span>
              <span aria-hidden="true">&middot;</span>
              <span>点击卡片，查看本章资料</span>
            </div>
          </div>

          {/* 右：章节卡堆（底部锚定，向上展开） */}
          <div className="relative h-[320px] sm:h-[400px] lg:h-[520px] flex items-end justify-center pb-2 md:items-center md:pb-0">
            <CardSwap
              width={500}
              height={330}
              cardDistance={60}
              verticalDistance={80}
              delay={5000}
              pauseOnHover
              onCardClick={(i) => setSelected(deck[i])}
            >
              {deck.map((ch) => (
                <Card key={ch.num} className="cursor-pointer">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="text-[28px] font-semibold text-charcoal/12 tabular-nums leading-none">
                      {ch.num}
                    </span>
                    <span className="text-[11px] text-muted tabular-nums">p.{ch.page}</span>
                  </div>
                  <h3 className="text-[17px] font-semibold text-charcoal leading-snug m-0 mb-2">
                    {ch.title}
                  </h3>
                  <p className="text-[13px] text-muted leading-relaxed m-0 line-clamp-3">
                    {ch.summary}
                  </p>
                  <span className="mt-auto text-[12px] text-muted">
                    查看本章资料 &rarr;
                  </span>
                </Card>
              ))}
            </CardSwap>
          </div>
        </div>
      </section>

      {/* 章节卡片 */}
      <section id="chapters" className="max-w-[960px] mx-auto px-6 py-16 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {bookChapters.map((ch) => (
            <button
              key={ch.num}
              onClick={() => setSelected(ch)}
              className="group text-left w-full bg-cream border border-border-light rounded-[16px] p-6 no-underline hover:border-charcoal/40 transition-colors flex flex-col cursor-pointer"
            >
              <div className="flex items-baseline justify-between mb-3">
                <span className="text-[28px] font-semibold text-charcoal/12 tabular-nums leading-none">
                  {ch.num}
                </span>
                <span className="text-[11px] text-muted tabular-nums">p.{ch.page}</span>
              </div>
              <h3 className="text-[17px] font-semibold text-charcoal leading-snug m-0 mb-2 group-hover:text-charcoal/70 transition-colors">
                {ch.title}
              </h3>
              <p className="text-[13px] text-muted leading-relaxed m-0 mb-4">
                {ch.summary}
              </p>
              <span className="mt-auto text-[12px] text-muted group-hover:text-charcoal transition-colors">
                查看本章资料 &rarr;
              </span>
            </button>
          ))}
        </div>
      </section>

      {selected && (
        <ChapterModal chapter={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
