import type { ReactNode } from "react";

/**
 * 轻量 Markdown 渲染器，覆盖日报/文档正文实际使用的语法：
 * - `## ` 二级标题、`### ` 三级标题
 * - `> ` 引用（连续行合并为一个引用块）
 * - `- ` 无序列表（连续行合并）
 * - 行内 `**加粗**` 与 `[文字](url)` 链接
 */

const INLINE_PATTERN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;

function renderInline(text: string): ReactNode[] {
  return text.split(INLINE_PATTERN).map((part, i) => {
    if (!part) return null;

    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={i} className="font-semibold text-charcoal">
          {part.slice(2, -2)}
        </strong>
      );
    }

    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      return (
        <a
          key={i}
          href={link[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-charcoal no-underline border-b border-border-light hover:opacity-70 transition-opacity"
        >
          {link[1]}
        </a>
      );
    }

    return part;
  });
}

export default function MarkdownBody({ body }: { body: string }) {
  const lines = body.split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim() === "") {
      i += 1;
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push(
        <h3 key={key++} className="text-2xl font-semibold text-charcoal mt-8 mb-3">
          {renderInline(line.slice(3))}
        </h3>
      );
      i += 1;
      continue;
    }

    if (line.startsWith("### ")) {
      blocks.push(
        <h4 key={key++} className="text-lg font-semibold text-charcoal mt-6 mb-2">
          {renderInline(line.slice(4))}
        </h4>
      );
      i += 1;
      continue;
    }

    if (line.startsWith("> ")) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].startsWith("> ")) {
        quote.push(lines[i].slice(2));
        i += 1;
      }
      blocks.push(
        <blockquote
          key={key++}
          className="bg-cream border-l-[3px] border-charcoal/40 py-4 px-5 my-6 rounded-r-lg"
        >
          <p className="text-sm text-muted m-0 leading-relaxed">
            {renderInline(quote.join(" "))}
          </p>
        </blockquote>
      );
      continue;
    }

    if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(lines[i].slice(2));
        i += 1;
      }
      blocks.push(
        <ul key={key++} className="m-0 mb-4 p-0 list-none">
          {items.map((item, j) => (
            <li
              key={j}
              className="flex gap-2.5 text-[15px] text-charcoal leading-relaxed mb-2"
            >
              <span aria-hidden="true" className="text-muted select-none flex-shrink-0">
                &ndash;
              </span>
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    blocks.push(
      <p key={key++} className="text-[15px] text-charcoal leading-relaxed mb-4">
        {renderInline(line)}
      </p>
    );
    i += 1;
  }

  return <div>{blocks}</div>;
}
