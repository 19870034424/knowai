import React, { useEffect, useRef, useState } from "react";

type Role = "you" | "cast" | "claude" | "gemini" | "gpt";

const SCRIPT: { role: Role; text: string }[] = [
  { role: "you", text: "这个落地页让 Gemini 也出一份方案，后端派给 GPT，你负责验收" },
  { role: "cast", text: "agent-cast · 场景③ 派活 · 拆成 3 个子任务，各自独立工作树" },
  { role: "claude", text: "前端视觉与交互 → 自己做 · ./web" },
  { role: "gemini", text: "独立出方案 · 只给原始需求，不给草稿与倾向 ✓" },
  { role: "gpt", text: "接口与数据层 → codex-worker ./api · 推理档位 xhigh" },
  { role: "gpt", text: "✓ 12 tests passed · diff +284 −31" },
  { role: "cast", text: "审改动 · 第 1 轮 → 高 0 · 中 1 · 低 2（最多两轮）" },
  { role: "claude", text: "已逐条核实并修复中风险 · 合并完成，交付 ✓" },
];

const ROLE_META: Record<Role, { label: string; color: string }> = {
  you: { label: "› you", color: "text-ink" },
  cast: { label: "cast", color: "text-violet-800 dark:text-violet-300" },
  claude: { label: "claude", color: "text-amber-800 dark:text-amber-300" },
  gemini: { label: "gemini", color: "text-sky-800 dark:text-sky-300" },
  gpt: { label: "gpt", color: "text-emerald-800 dark:text-emerald-300" },
};

const LANES: {
  role: Exclude<Role, "you" | "cast">;
  name: string;
  duty: string;
  dot: string;
  beam: string;
}[] = [
  { role: "claude", name: "Claude", duty: "统筹 · 审美 · 验收", dot: "bg-amber-400", beam: "via-amber-300" },
  { role: "gemini", name: "Gemini", duty: "独立方案 · 文案顾问", dot: "bg-sky-400", beam: "via-sky-300" },
  { role: "gpt", name: "GPT / Codex", duty: "后端 · 测试 · 审查", dot: "bg-emerald-400", beam: "via-emerald-300" },
];

// 需求和任务拆分始终可见，循环回放各模型的执行过程。
const FIRST_RESPONSE = 2;

/** 首页 Hero 的多模型协作终端。 */
export const HarnessConsole: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [lineIndex, setLineIndex] = useState(FIRST_RESPONSE);
  const [charIndex, setCharIndex] = useState(0);
  const [active, setActive] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) {
      setReduced(true);
      setLineIndex(SCRIPT.length);
      return;
    }
    const el = rootRef.current;
    if (!el) return;
    let inView = false;
    const sync = () => setActive(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  useEffect(() => {
    if (!active || reduced) return;
    if (lineIndex >= SCRIPT.length) {
      const t = window.setTimeout(() => {
        setLineIndex(FIRST_RESPONSE);
        setCharIndex(0);
      }, 3800);
      return () => window.clearTimeout(t);
    }
    const line = SCRIPT[lineIndex];
    if (charIndex < line.text.length) {
      const t = window.setTimeout(() => setCharIndex((c) => c + 2), 16);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => {
      setLineIndex((i) => i + 1);
      setCharIndex(0);
    }, 460);
    return () => window.clearTimeout(t);
  }, [active, reduced, lineIndex, charIndex]);

  const laneStatus = (role: Role): "idle" | "working" | "done" => {
    if (lineIndex < SCRIPT.length && SCRIPT[lineIndex].role === role) return "working";
    const seen = SCRIPT.slice(0, Math.min(lineIndex, SCRIPT.length)).some((l) => l.role === role);
    return seen ? "done" : "idle";
  };

  return (
    <div
      ref={rootRef}
      className="hero-panel-enter relative overflow-hidden rounded-2xl border border-ink/10 bg-butter-tint dark:bg-[linear-gradient(120deg,#1f2026,#121316_70%)] text-ink"
    >
      {/* 窗口栏 */}
      <div className="flex items-center gap-2 border-b border-ink/10 px-4 py-3 xl:px-6 xl:py-3.5">
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#ff5f57]/80" />
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#febc2e]/80" />
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#28c840]/80" />
        <span
          className="ml-2 truncate font-mono text-[11px] text-ink/70 xl:text-xs"
          title="Harness 只管派活与验收，上下文与工具交给各家原生客户端。"
        >
          <span className="hidden sm:inline">~/knowai — </span>agent-cast · harness
        </span>
        <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 font-mono text-[10.5px] text-emerald-800 dark:text-emerald-300/90">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          live
        </span>
      </div>

      {/* 预留完整日志的行高，避免右栏随打字和换行反复伸缩。 */}
      <div className="px-3 py-4 text-left font-mono text-xs leading-[1.75] sm:px-4 sm:leading-[2] lg:text-[clamp(0.8125rem,1.04vw,0.9375rem)] xl:px-6 xl:py-5">
        {SCRIPT.map((line, i) => {
          const meta = ROLE_META[line.role];
          const typing = i === lineIndex;
          return (
            <div key={i} className={`flex gap-2 sm:gap-3 ${i > lineIndex ? "invisible" : "line-in"}`}>
              <span className={`w-12 shrink-0 xl:w-14 ${meta.color}`}>{meta.label}</span>
              <span className={`relative min-w-0 flex-1 text-pretty ${line.role === "you" ? "text-ink" : "text-ink/75"}`}>
                {typing ? (
                  <>
                    <span className="invisible" aria-hidden="true">{line.text}</span>
                    <span className="absolute inset-0">
                      {line.text.slice(0, charIndex)}
                      <span className="console-caret absolute mt-1 text-ink/80" />
                    </span>
                  </>
                ) : line.text}
              </span>
            </div>
          );
        })}
        <div aria-hidden="true" className={`flex gap-2 text-ink/70 sm:gap-3 ${lineIndex < SCRIPT.length || reduced ? "invisible" : "line-in"}`}>
          <span className="w-12 xl:w-14">›</span>
          <span><span className="console-caret" /></span>
        </div>
      </div>

      {/* 三个模型并排，日志独占上方整行。 */}
      <div className="hidden grid-cols-3 divide-x divide-ink/10 border-t border-ink/10 bg-ink/[0.02] sm:grid">
        {LANES.map((lane) => {
          const status = laneStatus(lane.role);
          return (
            <div
              key={lane.role}
              className={`relative overflow-hidden p-3 text-left transition-colors duration-300 xl:p-4 ${
                status === "working" ? "bg-ink/[0.06]" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <div className="flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 rounded-full ${lane.dot}`} />
                  <span className="text-[12.5px] font-medium xl:text-sm">{lane.name}</span>
                </div>
                <span
                  className={`font-mono text-[10px] uppercase min-[900px]:max-[1079px]:sr-only ${
                    status === "working"
                      ? "text-ink"
                      : status === "done"
                        ? "text-emerald-800 dark:text-emerald-300/80"
                        : "text-ink/70"
                  }`}
                >
                  {status === "working" ? "running" : status === "done" ? "done" : "idle"}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-ink/70 xl:text-xs">{lane.duty}</p>
              {status === "working" && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] overflow-hidden">
                  <div
                    className={`animate-flow-beam h-full w-1/2 bg-gradient-to-r from-transparent ${lane.beam} to-transparent`}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
