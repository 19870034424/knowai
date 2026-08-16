import { Link } from "react-router-dom";

// 卡片通用样式：与底色同色（cream）+ 黑线描边，hover 上浮
const cardCls =
  "group block rounded-[24px] bg-cream border border-charcoal/40 p-7 md:p-8 no-underline " +
  "transition-all duration-300 hover:-translate-y-1 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2";

const ArrowIcon = ({ size = 20 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-charcoal transition-transform duration-300 group-hover:translate-x-1"
  >
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

// 图标瓦片：奶油底 + 细黑线描边 + 细线图标
const IconTile = ({
  children,
  large = false,
}: {
  children: React.ReactNode;
  large?: boolean;
}) => (
  <span
    className={`flex items-center justify-center bg-cream border border-charcoal/20 text-charcoal/70 ${
      large ? "w-12 h-12 rounded-[12px]" : "w-10 h-10 rounded-[10px]"
    }`}
    aria-hidden
  >
    {children}
  </span>
);

const BookIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 6.5V20" />
    <path d="M12 6.5C10.5 4.8 8.5 4.2 5 4.5v13c3.5-.3 5.5.3 7 2" />
    <path d="M12 6.5c1.5-1.7 3.5-2.3 7-2v13c-3.5-.3-5.5.3-7 2" />
  </svg>
);

const DailyIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </svg>
);

const WorksIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="8" height="8" rx="1.5" />
    <rect x="13" y="3" width="8" height="8" rx="1.5" />
    <rect x="3" y="13" width="8" height="8" rx="1.5" />
    <rect x="13" y="13" width="8" height="8" rx="1.5" />
  </svg>
);

export default function SectionCards() {
  return (
    <section id="sections" className="bg-cream py-[100px]">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* 标题区 */}
        <div className="flex flex-col gap-3 mb-12">
          <h2 className="text-[28px] sm:text-[32px] md:text-[40px] font-bold text-charcoal leading-tight tracking-[-0.02em] m-0">
            从这里开始
          </h2>
          <p className="text-base text-ink-secondary m-0">文档、AI 日报、作品 —— 一步步了解 AI</p>
        </div>

        {/* Bento：左侧大卡（文档）+ 右侧上下两卡 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* 01 文档：主推大卡 */}
          <Link to="/docs" className={`${cardCls} flex flex-col gap-4 lg:h-[420px]`}>
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-medium text-ink-tertiary tracking-[0.14em]">01</span>
              <ArrowIcon />
            </div>
            <h3 className="text-[28px] md:text-[32px] font-bold text-charcoal m-0 leading-tight">文档</h3>
            <p className="text-base text-ink-secondary m-0 leading-relaxed">
              《深入理解 AI Agent》十章全文阅读
            </p>
            <span className="flex-1" />
            <IconTile large>
              <BookIcon />
            </IconTile>
          </Link>

          {/* 右列：02 AI 日报 / 03 作品 */}
          <div className="flex flex-col gap-5">
            <Link to="/ai-daily" className={`${cardCls} flex flex-col gap-3 lg:h-[200px] lg:p-7`}>
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-ink-tertiary tracking-[0.14em]">02</span>
                <ArrowIcon size={18} />
              </div>
              <h3 className="text-[24px] md:text-[28px] font-bold text-charcoal m-0 leading-tight">AI 日报</h3>
              <p className="text-[15px] text-ink-secondary m-0">每日 AI 行业新闻追踪与点评</p>
              <span className="flex-1" />
              <IconTile>
                <DailyIcon />
              </IconTile>
            </Link>

            <Link to="/works" className={`${cardCls} flex flex-col gap-3 lg:h-[200px] lg:p-7`}>
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-ink-tertiary tracking-[0.14em]">03</span>
                <ArrowIcon size={18} />
              </div>
              <h3 className="text-[24px] md:text-[28px] font-bold text-charcoal m-0 leading-tight">作品</h3>
              <p className="text-[15px] text-ink-secondary m-0">真实项目案例与创作</p>
              <span className="flex-1" />
              <IconTile>
                <WorksIcon />
              </IconTile>
            </Link>
          </div>
        </div>

        {/* 04 关于我：底部横条，敬请期待 */}
        <div className="mt-12 h-16 rounded-[16px] bg-cream border border-charcoal/40 px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-[13px] font-medium text-ink-tertiary tracking-[0.14em]">04</span>
            <span className="text-[18px] font-semibold text-charcoal">关于我</span>
          </div>
          <span className="text-[12px] text-ink-secondary bg-cream border border-charcoal/20 rounded-full px-3 py-1.5">
            敬请期待
          </span>
        </div>
      </div>
    </section>
  );
}
