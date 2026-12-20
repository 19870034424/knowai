import React, { useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  XCircle,
} from "lucide-react";
import { AICodingMethod } from "../../data/aiCodingMethodsData";
import { Link } from "react-router-dom";
import { practicalPromptsData } from "../../data/practicalPromptsData";
import { BookCard, methodBook, practicalBook } from "./BookCover";
import { BookReader } from "./BookReader";

interface MethodsViewProps {
  methods: AICodingMethod[];
  activeId?: string;
}

export const AICodingMethodsView: React.FC<MethodsViewProps> = ({ methods, activeId }) => {
  const [copiedCmdId, setCopiedCmdId] = useState<string | null>(null);

  const copyCommand = async (id: string, cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCmdId(id);
      setTimeout(() => {
        setCopiedCmdId((curr) => (curr === id ? null : curr));
      }, 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  if (!activeId) {
    return (
      <div className="book-shelf">
        {[...methods].sort((a, b) => a.serial.localeCompare(b.serial)).map(method => <BookCard key={method.id} book={methodBook(method)} />)}
      </div>
    );
  }

  const method = methods.find(item => item.id === activeId);
  if (!method) return <div className="p-12 text-center">找不到这篇方法。<Link to="/ai-prompts" className="underline">返回书架</Link></div>;

  return (
    <BookReader book={methodBook(method)} intro={method.summary} metadata={method.enTitle}>
      <h2>常见痛点</h2>
      <p>{method.painPoint}</p>
      {method.sourceLink && (
        <a
          href={method.sourceLink.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-lb-border bg-white text-[12px] font-medium text-ink-secondary hover:text-ink hover:border-lb-border-strong transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span className="truncate max-w-[220px]">
            {method.sourceLink.label}
          </span>
        </a>
      )}

      {method.modelMatrix && method.modelMatrix.length > 0 && (
        <>
          <h2>模型分工</h2>
          {method.modelMatrix.map(model => (
            <section key={model.name}>
              <h3>{model.name} · {model.role}</h3>
              <p><strong>长板　</strong>{model.strengths}</p>
              <p><strong>短板　</strong>{model.weaknesses}</p>
              <p><strong>派活　</strong>{model.bestFor}</p>
            </section>
          ))}
        </>
      )}

      {method.installCommand && (
        <>
          <h2>安装指令</h2>
          <div className="rounded-xl border border-lb-border bg-white overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-b border-lb-border bg-lb-well">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-tertiary">
                ONE-LINE INSTALL · 发给你的主控 Agent 即可安装
              </span>
              <button
                type="button"
                onClick={() =>
                  copyCommand(method.id, method.installCommand!)
                }
                className="inline-flex items-center gap-1 h-6 px-2.5 rounded-full border border-lb-border bg-white text-[11px] font-medium text-ink hover:bg-lb-muted transition-colors"
              >
                {copiedCmdId === method.id ? (
                  <>
                    <Check className="w-3 h-3" />
                    <span>已复制</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>复制安装指令</span>
                  </>
                )}
              </button>
            </div>
            <div className="px-4 py-3 font-mono text-[12.5px] text-ink break-all">
              {method.installCommand}
            </div>
          </div>
        </>
      )}

      {method.quickScenarios && method.quickScenarios.length > 0 && (
        <>
          <h2>协同场景</h2>
          {method.quickScenarios.map(scenario => (
            <section key={scenario.no}>
              <h3>{scenario.no} · {scenario.name}</h3>
              <p>“{scenario.say}”</p>
              <p className="text-ink-secondary">{scenario.note}</p>
            </section>
          ))}
        </>
      )}

      <h2>实操步骤</h2>
      {method.steps.map(step => (
        <section key={step.num}>
          <h3>{step.num}　{step.title}</h3>
          <p>{step.detail}</p>
        </section>
      ))}

      <h2>建议与常见问题</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="rounded-xl border border-lb-border bg-white p-4">
          <div className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink mb-2.5">
            <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.8} />
            <span>推荐做法</span>
          </div>
          <ul className="space-y-2">
            {method.doList.map((d) => (
              <li
                key={d}
                className="text-[13px] leading-[1.6] text-ink-secondary pl-3 relative before:content-['·'] before:absolute before:left-0 before:text-ink"
              >
                {d}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-lb-border bg-lb-well/70 p-4">
          <div className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-secondary mb-2.5">
            <XCircle className="w-3.5 h-3.5" strokeWidth={1.8} />
            <span>常见踩坑</span>
          </div>
          <ul className="space-y-2">
            {method.dontList.map((d) => (
              <li
                key={d}
                className="text-[13px] leading-[1.6] text-ink-secondary pl-3 relative before:content-['—'] before:absolute before:left-0 before:text-ink-tertiary"
              >
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <h2>配套指令</h2>
      <div className="space-y-2">
        {method.relatedPromptIds.map(id => {
          const prompt = practicalPromptsData.find(item => item.id === id);
          if (!prompt) return null;
          return (
            <Link key={id} to={practicalBook(prompt).to} state={{ fromList: true, fromMethod: true }}
              className="flex items-center justify-between gap-3 text-[15px] hover:underline">
              <span>{prompt.serial}　{prompt.title}</span><ArrowUpRight className="shrink-0" size={16} />
            </Link>
          );
        })}
      </div>
    </BookReader>
  );
};
