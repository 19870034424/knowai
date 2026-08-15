import { Link, useNavigate } from "react-router-dom";
import CardSwap, { Card } from "../components/CardSwap";
import { bookChapters } from "../data/content";

export default function Docs() {
  const navigate = useNavigate();
  const deck = bookChapters.slice(0, 3);

  return (
    <div>
      {/* Hero：16:9 双栏，左介绍右卡堆 */}
      <section
        className="px-6 overflow-x-clip"
        style={{
          background:
            "linear-gradient(135deg, #f7f4ed 0%, #fdf2e7 40%, #f0eef7 70%, #f7f4ed 100%)",
        }}
      >
        <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center py-16 md:py-10 lg:py-0 lg:aspect-[16/9]">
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
              <Link
                to="/docs/01"
                className="inline-flex items-center gap-2 px-4 py-2 text-base no-underline rounded-[6px] bg-charcoal text-offwhite btn-inset hover:opacity-70 transition-opacity"
              >
                从第 1 章开始读
              </Link>
              <a
                href="#chapters"
                className="inline-flex items-center gap-2 px-4 py-2 text-base no-underline rounded-[6px] btn-ghost text-charcoal hover:opacity-70 transition-opacity"
              >
                浏览全部章节
              </a>
            </div>
            <div className="flex items-center gap-2 text-[12px] text-muted">
              <span>共 {bookChapters.length} 章</span>
              <span aria-hidden="true">&middot;</span>
              <span>全书 316 页</span>
              <span aria-hidden="true">&middot;</span>
              <span>点击卡片阅读对应章节</span>
            </div>
          </div>

          {/* 右：章节卡堆（底部锚定，向上展开） */}
          <div className="relative h-[320px] sm:h-[400px] lg:h-full flex items-end justify-center pb-2 lg:items-center lg:pb-0">
            <CardSwap
              width={500}
              height={330}
              cardDistance={60}
              verticalDistance={80}
              delay={5000}
              easing="linear"
              onCardClick={(i) => navigate(`/docs/${deck[i].num}`)}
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
                    阅读本章 &rarr;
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
            <Link
              key={ch.num}
              to={`/docs/${ch.num}`}
              className="group bg-cream border border-border-light rounded-[16px] p-6 no-underline hover:border-charcoal/40 transition-colors flex flex-col"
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
                阅读本章 &rarr;
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
