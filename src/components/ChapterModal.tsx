import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import type { ChapterResource, BookChapter } from "../data/types";

interface ChapterModalProps {
  chapter: BookChapter;
  onClose: () => void;
}

const IconPpt = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="12" rx="2" />
    <path d="M12 16v4M8 20h8" />
  </svg>
);

const IconVideo = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="5" width="14" height="14" rx="2" />
    <path d="M16 10l6-3v10l-6-3" />
  </svg>
);

const IconArticle = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
    <path d="M14 3v6h6M8 13h8M8 17h5" />
  </svg>
);

const IconCode = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 6l-2 12" />
  </svg>
);

// 通用文档兜底图标（kind: "doc" 或未知类型）
const IconDoc = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
    <path d="M14 3v6h6" />
    <path d="M8 15l2 2 4-4" />
  </svg>
);

const KIND_ICONS: Record<ChapterResource["kind"], React.ReactNode> = {
  ppt: <IconPpt />,
  video: <IconVideo />,
  article: <IconArticle />,
  code: <IconCode />,
  doc: <IconDoc />,
};

interface ResourceRowProps {
  resource: ChapterResource;
  onSelect: () => void;
}

// 单条资料行：图标 + 名称/说明 + 箭头，整行可点
function ResourceRow({ resource, onSelect }: ResourceRowProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="group flex items-center gap-3 text-left w-full bg-cream border border-border-light rounded-[14px] px-4 py-3.5 cursor-pointer transition-colors hover:border-charcoal/40 hover:bg-charcoal-03"
    >
      <span className="flex items-center justify-center w-10 h-10 rounded-[10px] bg-cream border border-charcoal/20 text-charcoal/70 flex-shrink-0">
        {KIND_ICONS[resource.kind] ?? <IconDoc />}
      </span>
      <span className="flex flex-col min-w-0 flex-1">
        <span className="text-[15px] font-semibold text-charcoal leading-snug">{resource.label}</span>
        {resource.desc && (
          <span className="text-[12px] text-muted mt-0.5 truncate">{resource.desc}</span>
        )}
      </span>
      <svg
        width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
        className="text-muted flex-shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:text-charcoal"
        aria-hidden="true"
      >
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    </button>
  );
}

// 左栏小节标题：外边距由调用处控制
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] text-muted uppercase tracking-[0.12em] m-0">{children}</p>
  );
}

export default function ChapterModal({ chapter, onClose }: ChapterModalProps) {
  const navigate = useNavigate();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      // 焦点圈闭：Tab 循环限制在弹窗内，避免跑到底层页面
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled])");
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    dialogRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const openResource = (r: ChapterResource) => {
    if (r.external) window.open(r.url, "_blank", "noopener,noreferrer");
    else navigate(r.url);
  };

  // 站内全文对所有章节恒定可用（/docs/:num），数据里只需声明额外上传的资料；
  // 数据未写 article 时自动补在首位
  const provided = chapter.resources ?? [];
  const resources = provided.some((r) => r.kind === "article")
    ? provided
    : [
        {
          kind: "article" as const,
          label: "文章阅读",
          desc: "站内图文正文 · 全文可读",
          url: `/docs/${chapter.num}`,
        },
        ...provided,
      ];
  const guide = chapter.guide ?? chapter.summary;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* 背景遮罩 */}
      <div className="absolute inset-0 bg-charcoal/40" onClick={onClose} aria-hidden />

      {/* 弹窗：双栏（左 概要+阅读指南 / 右 学习资料） */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={chapter.title}
        tabIndex={-1}
        className="relative w-full max-w-[880px] max-h-[85vh] overflow-y-auto bg-cream border border-charcoal/40 rounded-[20px] p-6 sm:p-8 outline-none"
      >
        {/* 头部 */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <div className="flex items-center gap-2 text-[11px] text-muted tabular-nums mb-2">
              <span>第 {parseInt(chapter.num, 10)} 章</span>
              <span aria-hidden="true">&middot;</span>
              <span>原书 p.{chapter.page}</span>
            </div>
            <h2 className="text-[22px] sm:text-[26px] font-semibold text-charcoal leading-snug tracking-[-0.01em] m-0">
              {chapter.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="关闭"
            className="flex items-center justify-center w-8 h-8 rounded-full border border-border-light text-muted hover:border-charcoal/40 hover:text-charcoal transition-colors cursor-pointer bg-transparent flex-shrink-0"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </button>
        </div>

        {/* 双栏主体 */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.1fr] gap-6 md:gap-8">
          {/* 左栏：文字概要 + 阅读指南 */}
          <div className="min-w-0">
            <div className="mb-2.5">
              <SectionLabel>本章概要</SectionLabel>
            </div>
            <p className="text-[14px] text-charcoal/80 leading-relaxed m-0 mb-6">{chapter.summary}</p>

            <div className="mb-2.5">
              <SectionLabel>阅读指南</SectionLabel>
            </div>
            <p className="text-[14px] text-muted leading-relaxed m-0">{guide}</p>
          </div>

          {/* 右栏：已上传的学习资料（动态列表，传几条显示几条；站内全文恒在） */}
          <div className="min-w-0 md:border-l md:border-border-light md:pl-8">
            <div className="flex items-center gap-2 mb-3">
              <SectionLabel>学习资料</SectionLabel>
              <span className="text-[11px] text-muted tabular-nums border border-border-light rounded-full px-2 py-0.5 leading-none">
                {resources.length}
              </span>
            </div>
            <div className="flex flex-col gap-2.5">
              {resources.map((r) => (
                <ResourceRow key={r.url + r.label} resource={r} onSelect={() => openResource(r)} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
