import type { CSSProperties } from "react";
import { Link } from "react-router-dom";

interface SectionItem {
  num: string;
  title: string;
  desc: string;
  to: string | null;
}

const sections: SectionItem[] = [
  { num: "01", title: "文档", desc: "《深入理解 AI Agent》十章全文阅读", to: "/docs" },
  { num: "02", title: "AI 日报", desc: "每日 AI 行业新闻追踪与点评", to: "/ai-daily" },
  { num: "03", title: "作品", desc: "真实项目案例与创作", to: "/works" },
  { num: "04", title: "关于我", desc: "关于 KnowAI 与作者", to: null },
];

// 暖色卡片：浅暖橙底 + 暖米色边框，融入暖色 cream 主题（不用 offwhite 近白）
const cardStyle: CSSProperties = {
  background: "#fdf2e7",
  borderColor: "#f0dfc6",
};

const ArrowIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

export default function SectionCards() {
  return (
    <section id="sections" className="max-w-[1200px] mx-auto px-6 py-24 border-t border-border-light">
      <div className="mb-10 md:mb-14">
        <h2 className="text-[28px] sm:text-[32px] md:text-[40px] font-semibold text-charcoal leading-tight tracking-[-0.02em] m-0 mb-2">
          从这里开始
        </h2>
        <p className="text-base text-muted m-0">文档、AI 日报、作品 —— 一步步了解 AI</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {sections.map(({ num, title, desc, to }) => {
          const head = (
            <div className="flex items-center justify-between mb-10">
              <span className="text-[12px] text-muted tracking-[0.14em]">{num}</span>
              {to ? (
                <span className="text-charcoal/30 group-hover:text-charcoal group-hover:translate-x-1 transition-all duration-300">
                  <ArrowIcon />
                </span>
              ) : null}
            </div>
          );
          const body = (
            <>
              <h3 className="text-[26px] md:text-[30px] font-semibold text-charcoal m-0 mb-2 leading-tight">
                {title}
              </h3>
              <p className="text-[15px] text-muted leading-relaxed m-0">{desc}</p>
            </>
          );

          const cls =
            "group block rounded-[20px] p-8 md:p-10 border transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]";

          if (to) {
            return (
              <Link key={num} to={to} className={`${cls} no-underline`} style={cardStyle}>
                {head}
                {body}
              </Link>
            );
          }

          return (
            <div key={num} className={`${cls} relative cursor-default`} style={cardStyle}>
              {head}
              {body}
              <span className="absolute top-8 right-8 text-[11px] text-muted px-2.5 py-1 rounded-full bg-cream border border-border-light">
                敬请期待
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
