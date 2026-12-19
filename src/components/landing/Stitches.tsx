import React from "react";

/** LeiBox 标志性 11×11 虚线网格交点 × 十字缝线锚点 */
export const Stitches: React.FC = () => (
  <>
    {["-left-[5px]", "-right-[5px]"].map((side) => (
      <span
        key={side}
        aria-hidden="true"
        className={`pointer-events-none hidden sm:block absolute -top-[6px] ${side} z-10 w-[11px] h-[11px] before:absolute before:top-1/2 before:left-0 before:h-px before:w-full before:-translate-y-1/2 before:rotate-45 before:rounded-full before:bg-ink/40 after:absolute after:top-1/2 after:left-0 after:h-px after:w-full after:-translate-y-1/2 after:-rotate-45 after:rounded-full after:bg-ink/40`}
      />
    ))}
  </>
);
