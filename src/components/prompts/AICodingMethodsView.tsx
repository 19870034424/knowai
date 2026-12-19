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
import { PracticalPromptItem } from "../../data/practicalPromptsData";

interface MethodsViewProps {
  methods: AICodingMethod[];
  promptById: Record<string, PracticalPromptItem>;
  onSelectPrompt: (promptId: string) => void;
}

export const AICodingMethodsView: React.FC<MethodsViewProps> = ({
  methods,
  promptById,
  onSelectPrompt,
}) => {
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

  return (
    <div className="space-y-8">
      {/* 顶部心法总览条 */}
      <div className="rounded-2xl border border-lb-border bg-lb-well/70 px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="font-sans text-[13.5px] leading-[1.7] text-ink-secondary">
          <span className="font-medium text-ink">
            AI 时代拉开 10 倍差距的不是单条咒语，而是工程管理学：
          </span>
          摸清 Claude / GPT / Gemini 各自性格与分工，用薄层 Skill（如 Agent Cast）串联原生 Harness，再配合先对齐、改全硬拦、闭环验证与 Git 安全网持续复利。
        </p>
        <span className="font-mono text-[11px] text-ink-tertiary shrink-0">
          {methods.length} 套核心方法
        </span>
      </div>

      {/* 方法论建筑画廊卡片 */}
      <div className="divide-y divide-dashed divide-lb-border/80 border-y border-dashed border-lb-border/80">
        {methods.map((method) => (
          <article key={method.id} className="cv-card py-10 sm:py-12">
            <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 lg:gap-12 items-start">
              {/* 左栏：编号 + 标题 + 痛点 + 开源链接 */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-mono text-[11.5px] font-medium text-ink-tertiary tabular-nums">
                    {method.serial}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full border border-lb-border bg-white text-[11px] font-medium text-ink-secondary">
                    {method.badge}
                  </span>
                </div>

                <h2 className="font-display font-medium text-[21px] sm:text-[23px] leading-[1.28] tracking-[-0.025em] text-ink">
                  {method.title}
                </h2>
                <div className="font-mono text-[11.5px] text-ink-tertiary mt-1.5">
                  {method.enTitle}
                </div>

                <p className="font-sans text-[13.5px] leading-[1.7] text-ink-secondary mt-4">
                  {method.summary}
                </p>

                <div className="mt-4 rounded-xl border border-lb-border bg-lb-well p-3.5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-tertiary mb-1">
                    PAIN POINT · 常见痛点
                  </div>
                  <p className="font-sans text-[12.5px] leading-[1.6] text-ink-secondary">
                    {method.painPoint}
                  </p>
                </div>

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
              </div>

              {/* 右栏：特色矩阵/场景速查 + 3 步实操流 + 推荐/避坑对照 + 配套实战指令 */}
              <div className="space-y-5">
                {/* 可选：三模型角色性格分工矩阵（M01 专属） */}
                {method.modelMatrix && method.modelMatrix.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                    {method.modelMatrix.map((m) => (
                      <div
                        key={m.name}
                        className="rounded-xl border border-lb-border bg-white p-4 shadow-stamp flex flex-col"
                      >
                        <div className="flex items-baseline justify-between gap-2 mb-1">
                          <span className="font-sans font-semibold text-[15px] text-ink">
                            {m.name}
                          </span>
                        </div>
                        <div className="font-mono text-[11px] text-ink-tertiary mb-3">
                          {m.role}
                        </div>
                        <div className="space-y-2 text-[12px] leading-[1.6] text-ink-secondary flex-1">
                          <p>
                            <span className="font-medium text-ink">长板：</span>
                            {m.strengths}
                          </p>
                          <p>
                            <span className="font-medium text-ink">短板：</span>
                            {m.weaknesses}
                          </p>
                          <p className="pt-2 border-t border-dashed border-lb-border">
                            <span className="font-medium text-ink">派活：</span>
                            {m.bestFor}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* 可选：一键安装指令条（M07 Agent Cast 专属） */}
                {method.installCommand && (
                  <div className="rounded-xl border border-lb-border bg-white overflow-hidden">
                    <div className="flex items-center justify-between gap-2 px-4 py-2 border-b border-lb-border bg-lb-well">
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
                )}

                {/* 可选：5 大协同场景速查表（M07 Agent Cast 专属） */}
                {method.quickScenarios && method.quickScenarios.length > 0 && (
                  <div className="rounded-xl border border-lb-border bg-white overflow-hidden">
                    <div className="px-4 py-2.5 border-b border-lb-border bg-lb-well font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-tertiary">
                      5 SCENARIOS · 顺嘴一句话触发 5 大协同场景
                    </div>
                    <div className="divide-y divide-dashed divide-lb-border/80">
                      {method.quickScenarios.map((sc) => (
                        <div
                          key={sc.no}
                          className="px-4 py-3 grid grid-cols-1 md:grid-cols-[120px_1fr] gap-2 items-baseline"
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[11px] text-ink-tertiary tabular-nums">
                              {sc.no}
                            </span>
                            <span className="font-sans font-medium text-[13px] text-ink">
                              {sc.name}
                            </span>
                          </div>
                          <div>
                            <div className="font-sans text-[13px] text-ink">
                              “{sc.say}”
                            </div>
                            <div className="font-sans text-[12px] text-ink-secondary mt-0.5">
                              {sc.note}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 3 步流程卡 */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  {method.steps.map((step) => (
                    <div
                      key={step.num}
                      className="rounded-xl border border-lb-border bg-white p-4 shadow-stamp"
                    >
                      <div className="font-mono text-[11px] text-ink-tertiary mb-2 tabular-nums">
                        STEP {step.num}
                      </div>
                      <h3 className="font-sans font-medium text-[14.5px] text-ink mb-1.5">
                        {step.title}
                      </h3>
                      <p className="font-sans text-[12.5px] leading-[1.65] text-ink-secondary">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>

                {/* 正反对照 */}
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

                {/* 联动配套实战指令 */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-tertiary mr-1">
                    配套指令 →
                  </span>
                  {method.relatedPromptIds.map((pid) => {
                    const p = promptById[pid];
                    if (!p) return null;
                    return (
                      <button
                        key={pid}
                        type="button"
                        onClick={() => onSelectPrompt(pid)}
                        className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-lb-border bg-white text-[12.5px] font-medium text-ink hover:bg-ink hover:text-cream hover:border-ink transition-colors"
                      >
                        <span className="font-mono text-[10.5px] opacity-60">
                          {p.serial}
                        </span>
                        <span>{p.title}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
