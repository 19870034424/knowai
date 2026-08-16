import { useRef } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { CATEGORIES } from "../data/content";

interface HeroCardProps {
  entryCount: number;
}

const MAX_TILT_X = 9; // rotateX 最大幅度（度）
const MAX_TILT_Y = 13; // rotateY 最大幅度（度）

/**
 * 首页 Hero 的可交互 3D 悬浮卡片：
 * - 光标移动时卡片跟随倾斜（pointermove），带分层 translateZ 视差
 * - 空闲时缓慢上下悬浮，地面投影随之呼吸
 * - 尊重 prefers-reduced-motion：关闭倾斜与悬浮动画
 */
export default function HeroCard({ entryCount }: HeroCardProps) {
  const tiltRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el || prefersReducedMotion()) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.transition = "transform 120ms ease-out";
    el.style.transform = `rotateX(${-(py - 0.5) * 2 * MAX_TILT_X}deg) rotateY(${
      (px - 0.5) * 2 * MAX_TILT_Y
    }deg) scale3d(1.02, 1.02, 1.02)`;
    el.style.setProperty("--gx", `${px * 100}%`);
    el.style.setProperty("--gy", `${py * 100}%`);
  };

  const handlePointerLeave = () => {
    const el = tiltRef.current;
    if (!el) return;
    el.style.transition = "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)";
    el.style.transform = "rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div className="relative inline-block">
      <div style={{ perspective: "1000px" }}>
        <div className="animate-hero-float motion-reduce:animate-none">
          <div
            ref={tiltRef}
            className="group relative w-[320px] h-[210px] sm:w-[360px] sm:h-[224px] [transform-style:preserve-3d] cursor-grab active:cursor-grabbing"
            style={{ touchAction: "none" }}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            aria-hidden="true"
          >
            {/* 卡面：浅底 + 细点阵 */}
            <div
              className="absolute inset-0 rounded-[16px] bg-offwhite border border-border-light"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(28,28,28,0.05) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
            />

            {/* 内容层：各行不同 translateZ 形成立体层次 */}
            <div className="absolute inset-0 p-5 sm:p-6 flex flex-col [transform-style:preserve-3d]">
              {/* 头部：logo + LIVE 指示 */}
              <div className="flex items-center gap-2.5" style={{ transform: "translateZ(28px)" }}>
                <span className="flex items-center justify-center w-7 h-7 rounded-[6px] bg-charcoal text-offwhite text-[13px] font-semibold btn-inset">
                  K
                </span>
                <span className="text-[15px] font-semibold text-charcoal">KnowAI</span>
                <span className="ml-auto flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-charcoal/25 animate-ping motion-reduce:animate-none" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-charcoal/50" />
                  </span>
                  <span className="text-[10px] text-muted tracking-[0.1em]">LIVE</span>
                </span>
              </div>

              {/* 主标语 */}
              <div className="mt-5" style={{ transform: "translateZ(44px)" }}>
                <p className="text-[20px] sm:text-[22px] font-semibold text-charcoal tracking-[-0.01em] leading-snug m-0">
                  驾驭大模型，构建智能体
                </p>
              </div>

              {/* 栏目 pill */}
              <div className="mt-4 flex gap-1.5 flex-wrap" style={{ transform: "translateZ(32px)" }}>
                {["AI 日报", "知识文档", "创作分享"].map((label) => (
                  <span
                    key={label}
                    className="text-[11px] text-muted px-2.5 py-1 rounded-full border border-border-light bg-cream"
                  >
                    {label}
                  </span>
                ))}
              </div>

              {/* 数据行 */}
              <div
                className="mt-auto flex items-center gap-1.5 text-[11px] text-muted"
                style={{ transform: "translateZ(20px)" }}
              >
                <span>已收录 {entryCount} 期日报</span>
                <span aria-hidden="true">&middot;</span>
                <span>{CATEGORIES.length} 大分类</span>
                <span aria-hidden="true">&middot;</span>
                <span>持续更新</span>
              </div>
            </div>

            {/* 光泽层：跟随光标的柔和高光 */}
            <div
              className="pointer-events-none absolute inset-0 rounded-[16px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                transform: "translateZ(52px)",
                background:
                  "radial-gradient(420px circle at var(--gx, 50%) var(--gy, 50%), rgba(255,255,255,0.32), transparent 60%)",
              }}
            />
          </div>
        </div>
      </div>

      {/* 地面投影：不随卡片悬浮，独立呼吸 */}
      <div
        aria-hidden="true"
        className="animate-hero-shadow motion-reduce:animate-none absolute -bottom-8 inset-x-0 mx-auto w-[220px] h-[18px] rounded-[50%]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(28,28,28,0.14), transparent 70%)",
        }}
      />
    </div>
  );
}
