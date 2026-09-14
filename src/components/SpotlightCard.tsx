import { createElement, useRef, type ReactNode, type ElementType } from "react";
import "./SpotlightCard.css";

interface SpotlightCardProps {
  children: ReactNode;
  /** 渲染标签：章节卡传 "button" 保持可聚焦语义 */
  as?: ElementType;
  className?: string;
  /** 光标跟随的高光色（默认暖白微光，符合黑白奶油体系） */
  spotlightColor?: string;
  [key: string]: unknown;
}

/**
 * 移植自 React Bits 的 SpotlightCard（reactbits.dev）：
 * 光标划过时，一道跟随的径向高光在卡片内部浮现。
 * 本站变体：奶油底 + 暖白微光（原版为深底白光）。
 */
export default function SpotlightCard({
  children,
  as: Tag = "div",
  className = "",
  spotlightColor = "rgba(252, 251, 248, 0.7)",
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    el.style.setProperty("--spotlight-color", spotlightColor);
  };

  return createElement(
    Tag,
    { ref, onMouseMove: handleMouseMove, className: `spotlight-card ${className}`, ...rest },
    children
  );
}
