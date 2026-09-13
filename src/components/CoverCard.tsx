import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

/**
 * 《AI Agent 构建指南》封面卡：深色平面卡片，光标靠近时轻微 3D 倾斜 + 光泽跟随。
 * 布局参照印刷封面：系列标识 / 大标题 / 核心公式 / 底部卷标。点击进入篇一。
 * prefers-reduced-motion 下为静态卡片。
 */
export default function CoverCard({ articleCount }: { articleCount: number }) {
  const navigate = useNavigate();
  const tiltRef = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el || reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.transition = "transform 130ms ease-out";
    el.style.transform = `rotateX(${-(py - 0.5) * 2 * 7}deg) rotateY(${(px - 0.5) * 2 * 9}deg)`;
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
    <div
      className="relative inline-block cursor-pointer select-none"
      style={{ perspective: "1100px" }}
      onClick={() => navigate("/docs/01")}
      role="link"
      tabIndex={0}
      aria-label="阅读《AI Agent 构建指南》篇一"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          navigate("/docs/01");
        }
      }}
    >
      <div
        className="group relative w-[292px] h-[396px] rounded-[14px] bg-charcoal text-cream p-8 flex flex-col outline-none [transform-style:preserve-3d]"
        style={{
          boxShadow: "inset 0 0 0 1px rgba(247,244,237,0.16)",
          touchAction: "none",
        }}
        ref={tiltRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        {/* 系列标识 */}
        <div className="flex items-center justify-between" style={{ transform: "translateZ(24px)" }}>
          <span className="text-[10px] tracking-[0.3em] text-cream/50">KNOWAI · 系列</span>
          <span className="text-[10px] tracking-[0.2em] text-cream/40 tabular-nums">{articleCount} 篇</span>
        </div>

        {/* 大标题 */}
        <div className="mt-9" style={{ transform: "translateZ(36px)" }}>
          <p className="m-0 text-[38px] font-semibold leading-[1.22] tracking-[-0.01em]">
            AI Agent
            <br />
            构建指南
          </p>
          <div className="w-9 h-px bg-cream/35 my-5" />
          <p className="m-0 text-[12.5px] leading-[1.9] text-cream/65">
            从一条公式出发，
            <br />
            走完 Agent 的整条旅程。
          </p>
        </div>

        {/* 核心公式 */}
        <div
          className="mt-auto rounded-[10px] px-4 py-3.5 font-mono text-[12px] leading-[1.8] text-cream/75"
          style={{
            transform: "translateZ(20px)",
            boxShadow: "inset 0 0 0 1px rgba(247,244,237,0.2)",
            background: "rgba(247,244,237,0.04)",
          }}
        >
          Agent&nbsp;=&nbsp;LLM
          <br />
          &nbsp;&nbsp;+ 上下文
          <br />
          &nbsp;&nbsp;+ 工具
        </div>

        {/* 底部卷标 */}
        <div className="mt-5 flex items-baseline justify-between" style={{ transform: "translateZ(16px)" }}>
          <span className="text-[10px] tracking-[0.22em] text-cream/45">BUILD GUIDE</span>
          <span className="text-[10px] tracking-[0.14em] text-cream/60 group-hover:text-cream transition-colors">
            开始阅读 →
          </span>
        </div>

        {/* 光泽层：跟随光标的柔和高光 */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[14px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            transform: "translateZ(40px)",
            background:
              "radial-gradient(340px circle at var(--gx, 50%) var(--gy, 50%), rgba(255,255,255,0.09), transparent 62%)",
          }}
        />
      </div>

      {/* 地面落影（radial，不用 box-shadow） */}
      <div
        aria-hidden="true"
        className="absolute -bottom-5 inset-x-0 mx-auto w-[220px] h-[16px] rounded-[50%] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(28,28,28,0.13), transparent 70%)",
        }}
      />
    </div>
  );
}
