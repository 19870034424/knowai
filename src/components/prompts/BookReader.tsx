import React, { useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowLeft, List } from "lucide-react";
import { useBackToList } from "../../hooks/useListHistory";
import { Book, BookCover } from "./BookCover";
import "./BookReader.css";

interface ReaderProps {
  book: Book;
  children: React.ReactNode;
  actions?: React.ReactNode;
  contentKey?: string;
  intro?: string;
  metadata?: string;
}

// 从实际渲染的章节生成目录，包含按需载入的 Markdown 和可选章节。
export function BookReader({ book, actions, children, intro, metadata, contentKey }: ReaderProps) {
  const { state } = useLocation();
  const backLabel = state?.fromMethod ? "返回编程方法" : "返回书架";
  const back = useBackToList(book.shelf === "practical" ? "/ai-prompts" : "/ai-prompts?tab=" + book.shelf);
  const jumpPosition = useRef<number | null>(null);
  const body = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLElement>(null);
  const [headings, setHeadings] = useState<HTMLElement[]>([]);
  const [current, setCurrent] = useState(0);

  useLayoutEffect(() => {
    const sections = Array.from(body.current!.querySelectorAll<HTMLElement>("h2, h3"));
    setHeadings(sections);
    jumpPosition.current = null;
    function sync() {
      // 页尾几个标题可能共用一个最大滚动位置。保留点选项，直到用户继续滚动。
      if (window.scrollY === jumpPosition.current) return;
      jumpPosition.current = null;
      let at = 0;
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top > 145) break;
        at = i;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        at = Math.max(0, sections.length - 1);
      }
      setCurrent(at);
    }
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [book.id, contentKey]);

  useLayoutEffect(() => {
    const list = nav.current;
    const active = list?.children[current] as HTMLElement | undefined;
    if (!list || !active) return;
    if (active.offsetTop < list.scrollTop || active.offsetTop + active.clientHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = active.offsetTop - list.clientHeight / 2;
    }
  }, [headings, current]);

  function jump(index: number) {
    const target = headings[index];
    if (!target) return;
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "start", behavior: "instant" });
    jumpPosition.current = window.scrollY;
    setCurrent(index);
  }

  return (
    <div className="book-reader">
      <div className="reader-layout">
        <div className="reader-toolbar">
          <button className="reader-button" onClick={back}><ArrowLeft size={15}/>{backLabel}</button>
          {actions}
        </div>
        <aside className="reader-index">
          <div><List size={16}/> 本章目录</div>
          <nav ref={nav} aria-label="本章目录">
            {headings.map((heading, i) => (
              <button key={i} data-level={heading.tagName} aria-current={current === i ? "location" : undefined} onClick={() => jump(i)}>
                {heading.textContent}
              </button>
            ))}
          </nav>
          <select aria-label="跳转到章节" value={current} onChange={event => jump(Number(event.target.value))}>
            {headings.map((h, i) => <option key={i} value={i}>{h.textContent}</option>)}
          </select>
        </aside>
        <article className="reader-paper">
          <header>
            <BookCover book={book}/>
            <div className="reader-meta">
              <h1>{book.title}</h1>
              <span>{book.series} · {book.number}　{book.topic}</span>
              {metadata && <small>{metadata}</small>}
            </div>
          </header>
          {intro && <p className="reader-intro">{intro}</p>}
          <div className="reader-text" ref={body}>{children}</div>
          <button className="reader-button" onClick={back}><ArrowLeft size={15}/>{backLabel}</button>
        </article>
      </div>
    </div>
  );
}
