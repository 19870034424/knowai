import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Components } from "react-markdown";

/**
 * 基于 react-markdown + remark-gfm 的正文渲染器。
 * 用于《AI Agent 构建指南》系列文章（支持标题、表格、图片、代码块、引用等完整 Markdown 语法），
 * 样式对齐本站 cream + charcoal 设计系统。
 */
const components: Components = {
  h1: ({ children }) => (
    <h1 className="text-[28px] sm:text-[32px] font-semibold text-charcoal leading-[1.25] tracking-[-0.015em] mt-0 mb-5">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-[22px] sm:text-[24px] font-semibold text-charcoal leading-snug mt-10 mb-4">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-lg font-semibold text-charcoal mt-8 mb-3">{children}</h3>
  ),
  h4: ({ children }) => (
    <h4 className="text-base font-semibold text-charcoal mt-6 mb-2">{children}</h4>
  ),
  p: ({ children }) => (
    <p className="text-[15px] leading-relaxed text-charcoal my-4">{children}</p>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-charcoal">{children}</strong>
  ),
  em: ({ children }) => <em className="italic">{children}</em>,
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-charcoal no-underline border-b border-charcoal/30 hover:opacity-70 transition-opacity"
    >
      {children}
    </a>
  ),
  ul: ({ children }) => (
    <ul className="list-disc pl-5 my-4 space-y-1.5">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal pl-5 my-4 space-y-1.5">{children}</ol>
  ),
  li: ({ children }) => (
    <li className="text-[15px] leading-relaxed text-charcoal">{children}</li>
  ),
  blockquote: ({ children }) => (
    <blockquote className="bg-cream border-l-[3px] border-charcoal/40 py-4 px-5 my-6 rounded-r-lg text-[15px] text-muted leading-relaxed [&>p]:m-0">
      {children}
    </blockquote>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto my-6">
      <table className="w-full border-collapse text-[14px]">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead>{children}</thead>,
  tbody: ({ children }) => <tbody>{children}</tbody>,
  tr: ({ children }) => (
    <tr className="border-b border-charcoal/20 last:border-b-0">{children}</tr>
  ),
  th: ({ children }) => (
    <th className="text-left font-semibold text-charcoal px-3 py-2 border-b border-charcoal/40 bg-charcoal-03 whitespace-nowrap">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="text-muted px-3 py-2 align-top leading-relaxed">{children}</td>
  ),
  img: ({ src, alt }) => (
    <img
      src={src}
      alt={alt ?? ""}
      loading="lazy"
      className="block max-w-full h-auto my-6 rounded-[12px] border border-border-light"
    />
  ),
  code: ({ className, children }) => {
    const isBlock = /language-/.test(className ?? "");
    if (isBlock) {
      return <code className="font-mono text-[13px] text-charcoal">{children}</code>;
    }
    return (
      <code className="font-mono text-[13px] text-charcoal bg-charcoal-03 px-1.5 py-0.5 rounded-[4px]">
        {children}
      </code>
    );
  },
  pre: ({ children }) => (
    <pre className="bg-cream border border-charcoal/20 rounded-[12px] p-4 my-6 overflow-x-auto text-[13px] leading-relaxed text-charcoal">
      {children}
    </pre>
  ),
  hr: () => <hr className="border-border-light my-8" />,
};

export default function MarkdownProse({ body }: { body: string }) {
  return (
    <div className="markdown-prose">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {body}
      </ReactMarkdown>
    </div>
  );
}
