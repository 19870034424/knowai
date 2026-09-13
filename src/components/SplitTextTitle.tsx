import { useEffect, useRef, useState, type CSSProperties, type ElementType } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

interface SplitTextTitleProps {
  text: string;
  /** 渲染的标题标签，默认 h1 */
  tag?: ElementType;
  className?: string;
  style?: CSSProperties;
  /** 相邻字符的错峰间隔（秒） */
  stagger?: number;
  /** 单字符动画时长（秒） */
  duration?: number;
}

/**
 * 移植自 React Bits 的 SplitText（reactbits.dev），基于 gsap 官方 SplitText 插件（3.13 起免费）。
 * 标题按字符拆分、带行内裁剪从下方升起入场；等 webfont 加载完成后再拆分避免重排。
 * prefers-reduced-motion 下不动画，直接静态呈现。
 */
export default function SplitTextTitle({
  text,
  tag: Tag = "h1",
  className = "",
  style,
  stagger = 0.04,
  duration = 0.9,
}: SplitTextTitleProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    let alive = true;
    document.fonts.ready.then(() => {
      if (alive) setFontsLoaded(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !fontsLoaded) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const split = new SplitText(el, {
      type: "chars",
      mask: "chars",
      charsClass: "split-char",
    });
    const tween = gsap.fromTo(
      split.chars,
      { yPercent: 115 },
      {
        yPercent: 0,
        duration,
        ease: "power4.out",
        stagger,
      }
    );
    return () => {
      tween.kill();
      split.revert();
    };
  }, [fontsLoaded, text, stagger, duration]);

  return (
    <Tag ref={ref} className={className} style={style}>
      {text}
    </Tag>
  );
}
