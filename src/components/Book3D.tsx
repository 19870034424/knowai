import { useEffect, useRef, useState } from "react";
import type { BookChapter } from "../data/types";
import "./Book3D.css";

interface Book3DProps {
  title: string;
  subtitle: string;
  chapters: BookChapter[];
  /** 点击书本：打开第 1 章资料弹窗 */
  onOpenFirstChapter: () => void;
}

/**
 * CSS 3D 立体书：悬停时封面缓缓翻开，露出内页目录；整体随光标轻微偏转。
 * 纯 CSS 3D + 少量指针跟随，无依赖；prefers-reduced-motion 下为静态姿态。
 */
export default function Book3D({ title, subtitle, chapters, onOpenFirstChapter }: Book3DProps) {
  const tiltRef = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const handlePointerMove = (e: React.PointerEvent) => {
    if (reduced) return;
    const el = tiltRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `rotateY(${-13 + px * 9}deg) rotateX(${3 - py * 7}deg)`;
  };

  const handlePointerLeave = () => {
    const el = tiltRef.current;
    if (el) el.style.transform = "";
  };

  return (
    <div
      className="book-scene"
      role="button"
      tabIndex={0}
      aria-label={`打开《${title}》`}
      onClick={onOpenFirstChapter}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpenFirstChapter();
        }
      }}
    >
      <div
        ref={tiltRef}
        className="book"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className="book__back" />
        <div className="book__spine">
          <span className="book__spine-text">{title}</span>
        </div>
        <div className="book__edge" />
        <div className="book__page" aria-hidden="true">
          <p className="book__page-title">目 录</p>
          <div className="book__page-rule" />
          {chapters.slice(0, 9).map((ch) => (
            <div key={ch.num} className="book__page-item">
              <span className="book__page-item-num">{ch.num}</span>
              <span>{ch.title.replace(/^第 \d+ 章\s*/, "")}</span>
              <span className="book__page-item-page">{ch.page}</span>
            </div>
          ))}
        </div>
        <div className="book__cover">
          <p className="book__cover-series">KNOWAI · 专著系列</p>
          <h2 className="book__cover-title">{title}</h2>
          <div className="book__cover-divider" />
          <p className="book__cover-sub">{subtitle}</p>
          <div className="book__cover-meta">
            <span>全十册</span>
            <span>316 PAGES</span>
          </div>
          <span className="book__cover-open">翻开阅读 →</span>
        </div>
      </div>
      <div className="book__shadow" aria-hidden="true" />
    </div>
  );
}
