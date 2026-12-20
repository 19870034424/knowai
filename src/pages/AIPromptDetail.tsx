import { BookReader } from "../components/prompts/BookReader";
import { systemBook } from "../components/prompts/BookCover";
import React, { useEffect, useMemo, useState } from "react";
import { useBackToList } from "../hooks/useListHistory";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Copy,
  FileText,
  GraduationCap,
  Languages,
  Loader2,
} from "lucide-react";
import {
  aiPromptIndex,
  aiPromptIndexById,
} from "../data/aiPromptIndex";

type PromptTab = "learning" | "translation" | "original";

const tabs: Record<PromptTab, { label: string; hint: string; icon: React.ReactNode }> = {
  learning: {
    label: "学习分析",
    hint: "先看结构和设计思路",
    icon: <GraduationCap className="w-4 h-4" strokeWidth={2.5} />,
  },
  translation: {
    label: "中文翻译",
    hint: "完整中文对照",
    icon: <Languages className="w-4 h-4" strokeWidth={2.5} />,
  },
  original: {
    label: "原文",
    hint: "保留原始 Prompt",
    icon: <FileText className="w-4 h-4" strokeWidth={2.5} />,
  },
};

const AIPromptDetail: React.FC = () => {
  const { id } = useParams();
  const backToList = useBackToList("/ai-prompts");
  const item = id ? aiPromptIndexById[id] : undefined;
  const [activeTab, setActiveTab] = useState<PromptTab>("learning");
  const [content, setContent] = useState("");
  const [state, setState] = useState<"loading" | "ready" | "missing" | "error">(
    "loading",
  );
  const [copied, setCopied] = useState(false);

  const related = useMemo(() => {
    if (!item) return [];
    return aiPromptIndex
      .filter((candidate) => candidate.id !== item.id)
      .filter(
        (candidate) =>
          candidate.category === item.category ||
          candidate.learningModules.some((module) =>
            item.learningModules.includes(module),
          ),
      )
      .slice(0, 3);
  }, [item]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    if (!item) return;
    const path =
      activeTab === "original"
        ? item.originalPath
        : activeTab === "translation"
          ? item.translationPath
          : item.learningPath;

    const controller = new AbortController();
    setContent("");
    setState("loading");

    fetch(encodeURI(path), { signal: controller.signal })
      .then((res) => {
        if (res.status === 404) {
          setState("missing");
          return "";
        }
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((text) => {
        if (text) {
          setContent(text);
          setState("ready");
        }
      })
      .catch((error) => {
        if (error.name !== "AbortError") setState("error");
      });

    return () => controller.abort();
  }, [activeTab, item]);

  if (!item) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center px-6">
        <div className="bg-white border-2 border-ink rounded-3xl shadow-stamp-lg p-8 text-center max-w-md">
          <AlertCircle className="w-10 h-10 text-coral mx-auto mb-4" />
          <h1 className="font-display font-extrabold text-[28px] text-ink">
            没找到这份提示词
          </h1>
          <button
            onClick={backToList}
            className="mt-6 inline-flex items-center gap-2 px-5 py-3 bg-butter border-2 border-ink rounded-full font-sans font-extrabold text-[14px] shadow-stamp"
          >
            <ArrowLeft className="w-4 h-4" />
            回到提示词目录
          </button>
        </div>
      </div>
    );
  }

  const handleCopy = async () => {
    if (!content) return;
    await navigator.clipboard.writeText(content);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <BookReader book={systemBook(item, aiPromptIndex.indexOf(item))} contentKey={activeTab + state}
      intro={item.summary} metadata={[item.category, item.difficulty, item.promptType, item.versionLabel, item.sourceStatus].join(" · ")}
      actions={
        <button className="reader-button" onClick={handleCopy} disabled={state !== "ready"}>
          {copied ? <Check size={15} /> : <Copy size={15} />}
          {copied ? "已复制" : "复制当前内容"}
        </button>
      }>
      <div className="reader-tabs">
        {(Object.keys(tabs) as PromptTab[]).map(tab => (
          <button key={tab} className="reader-button" title={tabs[tab].hint} aria-pressed={activeTab === tab}
            onClick={() => { setActiveTab(tab); setCopied(false); }}>
            {tabs[tab].icon}{tabs[tab].label}
          </button>
        ))}
      </div>
      <h2>{tabs[activeTab].label}</h2>
      <Reader state={state} content={content} activeTab={activeTab} />
      <h2>学习模块</h2>
      <div className="flex flex-wrap gap-2">
        {item.learningModules.map((module) => (
          <span
            key={module}
            className="inline-flex items-center px-3 py-1.5 bg-white border border-ink/15 rounded-full font-sans font-bold text-[12px] text-ink"
          >
            {module}
          </span>
        ))}
      </div>
      <h2>亮点</h2>
      <ul className="space-y-3">
        {item.highlights.map((text, index) => (
          <li key={text} className="font-sans text-[13.5px] text-ink-secondary leading-[1.65]">
            <span className="font-serif italic text-coral mr-2">
              {index + 1}.
            </span>
            {text}
          </li>
        ))}
      </ul>
      <h2>使用注意事项</h2>
      <ul className="space-y-2">
        {item.cautions.map((text) => (
          <li key={text} className="font-sans text-[13.5px] text-ink-secondary leading-[1.65]">
            {text}
          </li>
        ))}
      </ul>
      {related.length > 0 && (
        <>
          <h2>继续读</h2>
          <div className="grid sm:grid-cols-3 gap-3">
            {related.map((prompt) => (
              <Link
                key={prompt.id}
                to={`/ai-prompts/${prompt.id}`}
                className="block bg-white border border-ink/15 rounded-2xl px-3 py-3 hover:border-ink transition-colors"
              >
                <div className="font-sans font-extrabold text-[14px] text-ink">
                  {prompt.product}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/45 mt-1">
                  {prompt.category}
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </BookReader>
  );
};

// 复制按钮切换状态时无需重新解析整篇 Markdown。
const Reader = React.memo(function Reader({ state, content, activeTab }: {
  state: "loading" | "ready" | "missing" | "error";
  content: string;
  activeTab: PromptTab;
}) {
  if (state === "loading") {
    return (
      <div className="min-h-[420px] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-10 h-10 text-coral animate-spin mx-auto mb-4" />
          <p className="font-sans font-semibold text-ink/65">正在打开资料...</p>
        </div>
      </div>
    );
  }

  if (state === "missing") {
    return (
      <Notice
        title="这部分还在整理"
        body={
          activeTab === "translation"
            ? "中文翻译文件还没有生成。你可以先切到原文阅读。"
            : "学习分析文件还没有生成。后续补齐后这里会自动展示。"
        }
      />
    );
  }

  if (state === "error") {
    return <Notice title="资料加载失败" body="请检查索引路径或稍后再试。" />;
  }

  return (
    <div className="prompt-reader">
      <style>{readerStyles}</style>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={mdComponents}>
        {content}
      </ReactMarkdown>
    </div>
  );
});

const Notice: React.FC<{ title: string; body: string }> = ({ title, body }) => (
  <div className="min-h-[420px] flex items-center justify-center">
    <div className="max-w-md bg-cream border-2 border-ink rounded-3xl shadow-stamp-lg p-8 text-center">
      <AlertCircle className="w-10 h-10 text-coral mx-auto mb-4" strokeWidth={2.5} />
      <h3>{title}</h3>
      <p className="font-sans text-[15px] text-ink-secondary leading-[1.7] mt-3">
        {body}
      </p>
    </div>
  </div>
);

type MdProps = {
  children?: React.ReactNode;
  href?: string;
  inline?: boolean;
  className?: string;
};

const mdComponents = {
  h1: ({ children }: MdProps) => (
    <p className="font-bold mb-5">{children}</p>
  ),
  h2: ({ children }: MdProps) => (
    <h2>
      {children}
    </h2>
  ),
  h3: ({ children }: MdProps) => (
    <h3>
      {children}
    </h3>
  ),
  p: ({ children }: MdProps) => (
    <p className="font-sans text-[15.5px] md:text-[16.5px] text-ink leading-[1.9] mb-5">
      {children}
    </p>
  ),
  ul: ({ children }: MdProps) => (
    <ul className="font-sans text-[15.5px] md:text-[16.5px] text-ink leading-[1.85] mb-5 space-y-2 list-none pl-0">
      {children}
    </ul>
  ),
  ol: ({ children }: MdProps) => (
    <ol className="font-sans text-[15.5px] md:text-[16.5px] text-ink leading-[1.85] mb-5 space-y-2 list-decimal pl-6">
      {children}
    </ol>
  ),
  li: ({ children }: MdProps) => (
    <li className="pl-1 marker:text-coral">{children}</li>
  ),
  a: ({ children, href }: MdProps & { href?: string }) => (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      className="font-semibold text-ink underline decoration-coral decoration-2 underline-offset-[3px] hover:text-coral"
    >
      {children}
    </a>
  ),
  code: ({ inline, children, className }: MdProps) => {
    if (inline) {
      return (
        <code className="px-1.5 py-0.5 mx-0.5 bg-cream border border-ink/10 rounded font-mono text-[0.88em] text-ink-secondary">
          {children}
        </code>
      );
    }
    return (
      <code className={`${className || ""} font-mono text-[13px] leading-[1.75]`}>
        {children}
      </code>
    );
  },
  pre: ({ children }: MdProps) => (
    <pre className="my-7 px-5 py-4 bg-ink text-white border-2 border-ink rounded-2xl shadow-stamp overflow-x-auto font-mono text-[13px] leading-[1.75]">
      {children}
    </pre>
  ),
  blockquote: ({ children }: MdProps) => (
    <blockquote className="my-6 pl-5 pr-5 py-4 bg-butter/25 border-l-[4px] border-coral rounded-r-2xl font-sans text-[15px] text-ink-secondary leading-[1.75]">
      {children}
    </blockquote>
  ),
  strong: ({ children }: MdProps) => (
    <strong className="font-extrabold text-ink">{children}</strong>
  ),
};

const readerStyles = `
  .prompt-reader > :first-child { margin-top: 0 !important; }
  .prompt-reader > :last-child { margin-bottom: 0 !important; }
  .prompt-reader ul ul,
  .prompt-reader ol ol,
  .prompt-reader ul ol,
  .prompt-reader ol ul { margin-top: 0.5rem; margin-bottom: 0; }
`;

export default AIPromptDetail;
