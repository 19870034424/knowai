import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { prefetchRoute } from "../../routes/lazyPages";
import { Reveal } from "./Reveal";
import { Stitches } from "./Stitches";

const STEPS = [
  {
    index: "01",
    title: "挑一个模块，看懂底层原理",
    body: "从 74 张可视化 AI 知视卡片切入，不用啃几十页公式，三分钟理清 Transformer、Agent、RAG 与微调的核心机制。",
    tag: "KnowAI / 知视",
    path: "/ai-knowledge",
  },
  {
    index: "02",
    title: "直接套用实战指令与编程方法",
    body: "打开提示词与 AI 编程方法库：填入变量参数、开启只读护栏，或一键接入 Agent Cast 让 Claude、GPT 与 Gemini 协同交付。",
    tag: "KnowAI / 提示词与实战",
    path: "/ai-prompts",
  },
  {
    index: "03",
    title: "每天三分钟，同步前沿动态",
    body: "每天从公开订阅源筛选模型发布、开源工具和工程实践。遇到感兴趣的技术，可以直接查阅原文。",
    tag: "KnowAI / 每日情报",
    path: "/ai-daily",
  },
];

const DURATION = 5200;

const Panel: React.FC<{ phase: number }> = ({ phase }) => {
  if (phase === 0) {
    return (
      <Link
        key="p0"
        to="/ai-knowledge"
        onMouseEnter={() => prefetchRoute("/ai-knowledge")}
        className="animate-enter-fade group block overflow-hidden rounded-xl border border-lb-border/70 bg-lb-muted/25 transition-colors duration-200 hover:border-lb-border-strong"
      >
        <div className="aspect-[16/10] overflow-hidden bg-lb-well">
          <img
            src="/imgs/gallery/card-knowledge.webp"
            alt="AI 知视 · 74 概念"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
          />
        </div>
        <div className="px-3 py-2.5">
          <p className="truncate text-[13px] font-medium text-ink">AI 知视 · 74 概念</p>
          <p className="mt-0.5 font-mono text-[10.5px] text-ink-tertiary">Transformer / RAG</p>
        </div>
      </Link>
    );
  }
  if (phase === 1) {
    return (
      <div key="p1" className="animate-enter-fade space-y-3">
        <div className="relative aspect-[2.6/1] overflow-hidden rounded-xl border border-lb-border/60 bg-[#0d1015]">
          <img src="/imgs/gallery/card-prompts.webp" alt="Agent Harness" loading="lazy" decoding="async" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between text-snow">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-sky-300/90">Agent Cast · Harness</p>
              <p className="mt-0.5 text-sm font-medium">Claude 统筹 · Gemini 军师 · GPT 交付</p>
            </div>
            <span className="rounded-full border border-snow/20 bg-snow/10 px-2.5 py-0.5 font-mono text-[10px] backdrop-blur-md">5 种场景</span>
          </div>
        </div>
        {[
          { model: "Claude", role: "总指挥 · 前端审美 · 拆解验收", badge: "Orchestrator", dot: "bg-amber-400", beam: "via-amber-400/90", delay: "0s" },
          { model: "Gemini", role: "独立双方案 · 创意脑暴 · 文案顾问", badge: "Strategist", dot: "bg-sky-400", beam: "via-sky-400/90", delay: "0.7s" },
          { model: "GPT / Codex", role: "后端算法 · 严谨 Debug · 两轮审查", badge: "Reviewer", dot: "bg-emerald-400", beam: "via-emerald-400/90", delay: "1.4s" },
        ].map((row) => (
          <div key={row.model} className="relative overflow-hidden rounded-xl border border-lb-border/70 bg-lb-muted/35 px-3.5 py-2.5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className={`h-2 w-2 shrink-0 rounded-full ${row.dot}`} />
                <div className="min-w-0">
                  <p className="text-[13.5px] font-medium text-ink">{row.model}</p>
                  <p className="truncate text-xs text-ink-secondary">{row.role}</p>
                </div>
              </div>
              <span className="shrink-0 rounded-full border border-lb-border bg-cream px-2.5 py-0.5 font-mono text-[10px] text-ink-secondary">{row.badge}</span>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] overflow-hidden">
              <div className={`animate-flow-beam h-full w-1/3 bg-gradient-to-r from-transparent ${row.beam} to-transparent`} style={{ animationDelay: row.delay }} />
            </div>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div key="p2" className="animate-enter-fade space-y-3">
      <div className="grid grid-cols-2 gap-3">
        {[
          { img: "/imgs/gallery/card-daily.webp", label: "每日 AI 日报" },
          { img: "/imgs/gallery/card-articles.webp", label: "深度长文专栏" },
        ].map((c) => (
          <div key={c.label} className="relative aspect-[16/10] overflow-hidden rounded-xl border border-lb-border/60">
            <img src={c.img} alt={c.label} loading="lazy" decoding="async" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <span className="absolute bottom-2.5 left-3 text-xs font-medium text-snow">{c.label}</span>
          </div>
        ))}
      </div>
      <div className="divide-y divide-dashed divide-lb-border/70 rounded-xl border border-lb-border/70 bg-lb-muted/25 px-4">
        {[
          { label: "模型进展", dot: "bg-cyan-500", title: "新一代推理模型与多模态原生交互能力梳理" },
          { label: "工程实践", dot: "bg-blue-400", title: "多 Agent 调度协议（ACP）与两轮上限代码审查机制" },
          { label: "开源精选", dot: "bg-amber-400", title: "本周值得收藏的轻量级本地部署与交互组件库" },
        ].map((n) => (
          <div key={n.label} className="py-2.5">
            <div className="flex items-center gap-1.5">
              <span className={`h-1.5 w-1.5 rounded-full ${n.dot}`} />
              <span className="font-mono text-[10px] uppercase tracking-wider text-ink-tertiary">{n.label}</span>
            </div>
            <p className="mt-1 text-[13px] font-medium leading-snug text-ink">{n.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

/** 三步工作流：左侧带「进度条」的可点击步骤，右侧自动轮播的图文演示面板（悬停暂停） */
export const HowItWorks: React.FC = () => {
  const [phase, setPhase] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => {
      setPhase((p) => (p + 1) % STEPS.length);
      setCycle((c) => c + 1);
    }, DURATION);
    return () => window.clearTimeout(timer);
  }, [phase, paused, cycle]);

  const go = (i: number) => {
    setPhase(i);
    setCycle((c) => c + 1);
  };

  return (
    <section aria-labelledby="how-heading" className="relative border-t border-dashed border-lb-border/60">
      <Stitches />
      <div className="w-full px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <p className="font-mono text-xs tracking-widest text-ink-secondary uppercase">How it works</p>
          <h2 id="how-heading" className="mt-3 text-3xl font-medium tracking-tighter text-balance text-ink sm:text-4xl">
            探索，理解，用起来。
          </h2>
        </Reveal>

        <Reveal
          delay={80}
          className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16"
        >
          <ol className="order-2 flex flex-col lg:order-1">
            {STEPS.map((step, index) => {
              const active = phase === index;
              return (
                <li key={step.index}>
                  <button type="button" onClick={() => go(index)} aria-current={active ? "step" : undefined} className="w-full py-5 text-left">
                    <p className={`font-mono text-sm transition-colors duration-200 ${active ? "text-ink" : "text-ink-tertiary/75"}`}>{step.index}</p>
                    <h3 className={`mt-2 text-lg font-medium tracking-tight transition-colors duration-200 ${active ? "text-ink" : "text-ink-secondary"}`}>
                      {step.title}
                    </h3>
                    <div className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${active ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <div className="overflow-hidden">
                        <p className={`max-w-sm pt-2 text-sm leading-6 text-ink-secondary transition-opacity duration-300 ${active ? "opacity-100" : "opacity-0"}`}>
                          {step.body}
                        </p>
                      </div>
                    </div>
                  </button>
                  {/* 与 LeiBox 一致：激活步骤下方的线条随时间填满 */}
                  <div className="relative h-px overflow-hidden bg-lb-border/60">
                    {active && (
                      <div
                        key={`${index}-${cycle}`}
                        className="hiw-fill absolute inset-0 origin-left bg-ink"
                        style={{
                          animationDuration: `${DURATION}ms`,
                          animationPlayState: paused ? "paused" : "running",
                        }}
                      />
                    )}
                  </div>
                </li>
              );
            })}
          </ol>

          <div
            className="order-1 min-w-0 lg:order-2"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="lb-panel flex min-h-[440px] flex-col p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 border-b border-lb-border/60 pb-4">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  <span className="font-mono text-xs text-ink-secondary">{STEPS[phase].tag}</span>
                </div>
                <span className="font-mono text-[11px] text-ink-tertiary tabular-nums">
                  {paused ? "PAUSED" : "LIVE"} · 0{phase + 1} / 03
                </span>
              </div>
              <div className="flex-1 py-5">
                <Panel phase={phase} />
              </div>
              <div className="mt-auto flex items-center justify-between border-t border-lb-border/50 pt-3">
                <div className="flex items-center gap-1.5">
                  {STEPS.map((s, i) => (
                    <button
                      key={s.index}
                      type="button"
                      onClick={() => go(i)}
                      aria-label={`切换到步骤 ${s.index}`}
                      className={`h-[2.5px] w-7 rounded-full transition-colors duration-200 ${phase === i ? "bg-ink" : "bg-lb-border-strong/70 hover:bg-ink/40"}`}
                    />
                  ))}
                </div>
                <Link to={STEPS[phase].path} className="inline-flex items-center gap-1 text-xs font-medium text-ink transition-opacity duration-150 hover:opacity-65">
                  <span>进入模块</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
