import React, { useEffect, useRef } from "react";

/**
 * 复刻 LeiBox 的轻量级 2D Canvas 环境微粒场：
 * - 独立于 DOM 重绘，离开视口或标签页隐藏时自动暂停
 * - day: Hero 画框内的细腻暖白浮尘
 * - night: 底部悬浮深色 CTA 卡片内的微光蓝银星尘
 */
export const AmbientParticles: React.FC<{ tone?: "day" | "night" }> = ({
  tone = "night",
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    let width = 0;
    let height = 0;
    let last = 0;
    let inView = false;
    let rafId = 0;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const points = Array.from(
      { length: tone === "day" ? 140 : 65 },
      (_, index) => ({
        x: (index * 0.61803398875) % 1,
        y: (index * 0.41421356237) % 1,
        radius: 0.45 + (index % 5) * 0.22,
        speed: 0.004 + (index % 7) * 0.001,
      })
    );

    const paint = (time: number) => {
      if (!width || !height) return;
      context.clearRect(0, 0, width, height);
      const seconds = time / 1000;
      for (const point of points) {
        const y = (((point.y - seconds * point.speed) % 1) + 1) % 1;
        const x =
          (point.x + Math.sin(seconds * 0.16 + point.y * 8) * 0.012) * width;
        const opacity =
          tone === "day"
            ? 0.24
            : (0.16 + y * 0.52) * Math.sin(Math.PI * y);
        context.fillStyle =
          tone === "day"
            ? `rgba(255,255,255,${opacity})`
            : `rgba(113,162,239,${opacity})`;
        context.beginPath();
        context.arc(x, y * height, point.radius, 0, Math.PI * 2);
        context.fill();
      }
    };

    const loop = (time: number) => {
      if (time - last > 32) {
        paint(time);
        last = time;
      }
      rafId = window.requestAnimationFrame(loop);
    };

    const sync = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (inView && !document.hidden && !reduced.matches) {
        rafId = window.requestAnimationFrame(loop);
      } else {
        paint(0);
      }
    };

    const resize = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      paint(0);
    });

    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });

    resize.observe(host);
    visibility.observe(host);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resize.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
      canvas.width = 0;
      canvas.height = 0;
    };
  }, [tone]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
};
