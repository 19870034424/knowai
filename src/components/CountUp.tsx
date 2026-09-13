import { useEffect, useRef } from "react";

interface CountUpProps {
  to: number;
  from?: number;
  /** 秒 */
  duration?: number;
  /** 秒 */
  delay?: number;
  className?: string;
}

/**
 * 移植自 React Bits 的 CountUp（reactbits.dev）的无依赖变体：
 * 进入视口后数字从 from 缓动滚到 to（easeOutExpo）。
 * prefers-reduced-motion 下直接显示终值。
 */
export default function CountUp({ to, from = 0, duration = 1.6, delay = 0, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fmt = (v: number) => String(Math.round(v));
    el.textContent = fmt(from);

    let raf = 0;
    let timer = 0;
    let started = false;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        io.disconnect();

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          el.textContent = fmt(to);
          return;
        }

        timer = window.setTimeout(() => {
          const t0 = performance.now();
          const tick = (now: number) => {
            const p = Math.min(1, (now - t0) / (duration * 1000));
            // easeOutExpo：结尾缓收
            const eased = p >= 1 ? 1 : 1 - Math.pow(2, -10 * p);
            el.textContent = fmt(from + (to - from) * eased);
            if (p < 1) raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);
        }, delay * 1000);
      },
      { threshold: 0.4 }
    );

    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [to, from, duration, delay]);

  return <span ref={ref} className={className} />;
}
