import React, { useRef } from "react";

/** 鼠标跟随的柔光聚光卡片：只写 CSS 变量，不触发 React 重渲染 */
export const SpotlightCard: React.FC<{
  className?: string;
  glow?: string;
  children: React.ReactNode;
}> = ({ className = "", glow = "rgba(120, 160, 255, 0.22)", children }) => {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <div ref={ref} onMouseMove={onMove} className={`group/spot relative ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px z-[3] rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background: `radial-gradient(460px circle at var(--mx, 50%) var(--my, 50%), ${glow}, transparent 45%)`,
        }}
      />
      {children}
    </div>
  );
};
