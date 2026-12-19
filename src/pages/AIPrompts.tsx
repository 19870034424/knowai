/**
 * KnowAI · AI 编程实战与提示词中心（LeiBox 经典黑白灰画廊风）
 *
 * 四个统一视图：
 *   1. 实战指令（默认） —— 16 条高杠杆实战 Prompt + 实时 {{变量}} 填空 + 只读护栏 + 本地收藏/自定义
 *   2. AI 编程方法     —— 6 套工程化 AI 编程工作流（多模型接力、Plan First、上下文工程、验证闭环、Git 安全网、复利 Skill）
 *   3. 系统源码 (40)   —— 完整保留原有 40 份主流 AI 工具系统提示词源码拆解（翻新为黑白灰画廊卡片）
 *   4. 12 条设计法则   —— 直达 Agent 提示词设计方法论专栏
 */

import { useListPosition, useListState } from "../hooks/useListHistory";
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  Compass,
  Search,
  Terminal,
  X,
} from "lucide-react";
import {
  aiPromptIndex,
  AIPromptIndexItem,
  AIPromptLearningModule,
} from "../data/aiPromptIndex";
import {
  practicalPromptsData,
  PracticalPromptItem,
} from "../data/practicalPromptsData";
import { aiCodingMethodsData } from "../data/aiCodingMethodsData";
import { PracticalPromptWorkbench } from "../components/prompts/PracticalPromptWorkbench";
import { AICodingMethodsView } from "../components/prompts/AICodingMethodsView";

type PromptsHubTab = "practical" | "methods" | "system";

const Crosshair: React.FC<{ className?: string }> = ({ className = "" }) => (
  <span
    aria-hidden="true"
    className={`pointer-events-none hidden sm:block absolute w-[11px] h-[11px] z-10 ${className}`}
  >
    <span className="absolute left-1/2 top-0 -translate-x-1/2 w-px h-full bg-ink/35 rotate-45" />
    <span className="absolute left-1/2 top-0 -translate-x-1/2 w-px h-full bg-ink/35 -rotate-45" />
  </span>
);

const SectionDivider: React.FC = () => (
  <div className="relative border-t border-dashed border-lb-border/75">
    <Crosshair className="-top-[6px] -left-[6px]" />
    <Crosshair className="-top-[6px] -right-[6px]" />
  </div>
);

const AIPrompts: React.FC = () => {
  useListPosition();
  const [activeTab, setActiveTab] = useListState<PromptsHubTab>("tab", "practical");
  const [activePromptId, setActivePromptId] = useState<string | null>(null);

  // 系统提示词源码（原有 40 份）筛选状态
  const [sysQuery, setSysQuery] = useListState("query", "");
  const [sysCategory, setSysCategory] = useListState("category", "全部");
  const [sysModule, setSysModule] = useListState("module", "全部");

  const promptById = useMemo(() => {
    const map: Record<string, PracticalPromptItem> = {};
    for (const p of practicalPromptsData) {
      map[p.id] = p;
    }
    return map;
  }, []);

  const sysCategories = useMemo(
    () => [
      "全部",
      ...Array.from(new Set(aiPromptIndex.map((item) => item.category))),
    ],
    []
  );

  const sysModules = useMemo(
    () => [
      "全部",
      ...Array.from(
        new Set(aiPromptIndex.flatMap((item) => item.learningModules))
      ),
    ],
    []
  );

  const filteredSystemPrompts = useMemo(() => {
    const q = sysQuery.trim().toLowerCase();
    return aiPromptIndex.filter((item) => {
      const inCategory =
        sysCategory === "全部" || item.category === sysCategory;
      const inModule =
        sysModule === "全部" ||
        item.learningModules.includes(sysModule as AIPromptLearningModule);
      if (!inCategory || !inModule) return false;
      if (!q) return true;
      const text = [
        item.product,
        item.title,
        item.vendor,
        item.category,
        item.summary,
        ...item.tags,
        ...item.learningModules,
      ]
        .join(" ")
        .toLowerCase();
      return text.includes(q);
    });
  }, [sysQuery, sysCategory, sysModule]);

  /** 从「AI 编程方法」点击配套指令时，无缝切到实战指令台并直接打开该指令弹窗 */
  const handleJumpToPrompt = (promptId: string) => {
    setActiveTab("practical");
    setActivePromptId(promptId);
  };

  return (
    <div className="relative bg-cream text-ink min-h-screen overflow-x-clip">
      <div className="relative max-w-6xl mx-auto border-x border-dashed border-lb-border/75">
        {/* ═══════════════════════ HERO HEADER ═══════════════════════ */}
        <section className="px-5 sm:px-10 pt-14 sm:pt-20 pb-12 sm:pb-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-tertiary mb-3.5">
                PLAYBOOK · AI 编程实战与提示词
              </div>
              <h1 className="font-display font-medium text-[clamp(2rem,4.5vw,3.15rem)] leading-[1.16] tracking-[-0.035em] text-ink">
                指挥 AI 干硬仗的
                <br />
                实战方法与高杠杆指令
              </h1>
              <p className="font-sans text-[15px] leading-[1.75] text-ink-secondary mt-4 max-w-xl">
                不只收录大厂系统提示词源码，更沉淀能立刻上手的 AI 编程工作流、
                可实时填变量的指挥指令，以及防返工的工程护栏。
              </p>
            </div>

            {/* 右侧极简三栏统计指标 */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:w-[340px] shrink-0">
              <div className="rounded-xl border border-lb-border bg-white px-3.5 py-3">
                <div className="font-mono text-[20px] font-medium text-ink tabular-nums">
                  {practicalPromptsData.length}
                </div>
                <div className="text-[11.5px] text-ink-tertiary mt-0.5">
                  实战指令
                </div>
              </div>
              <div className="rounded-xl border border-lb-border bg-white px-3.5 py-3">
                <div className="font-mono text-[20px] font-medium text-ink tabular-nums">
                  {aiCodingMethodsData.length}
                </div>
                <div className="text-[11.5px] text-ink-tertiary mt-0.5">
                  编程方法
                </div>
              </div>
              <div className="rounded-xl border border-lb-border bg-white px-3.5 py-3">
                <div className="font-mono text-[20px] font-medium text-ink tabular-nums">
                  {aiPromptIndex.length}
                </div>
                <div className="text-[11.5px] text-ink-tertiary mt-0.5">
                  系统源码
                </div>
              </div>
            </div>
          </div>

          {/* ─── 4 段极简黑白灰视图切换器 ─── */}
          <div className="mt-10 flex flex-wrap items-center gap-2">
            <div
              role="tablist"
              aria-label="提示词与方法视图"
              className="inline-flex flex-wrap items-center p-1 rounded-full border border-lb-border bg-lb-well"
            >
              <TabButton
                active={activeTab === "practical"}
                onClick={() => setActiveTab("practical")}
                icon={<Terminal className="w-3.5 h-3.5" />}
                label="实战指令"
                count={practicalPromptsData.length}
              />
              <TabButton
                active={activeTab === "methods"}
                onClick={() => setActiveTab("methods")}
                icon={<Compass className="w-3.5 h-3.5" />}
                label="AI 编程方法"
                count={aiCodingMethodsData.length}
              />
              <TabButton
                active={activeTab === "system"}
                onClick={() => setActiveTab("system")}
                icon={<Code2 className="w-3.5 h-3.5" />}
                label="大厂系统源码"
                count={aiPromptIndex.length}
              />
            </div>

            <Link
              to="/ai-prompts/methodology"
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border border-lb-border bg-white text-[13px] font-medium text-ink-secondary hover:text-ink hover:border-lb-border-strong transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>12 条 Agent 设计法则</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
            </Link>
          </div>
        </section>

        <SectionDivider />

        {/* ═══════════════════════ MAIN WORKSPACE ═══════════════════════ */}
        <section className="px-5 sm:px-10 py-12 sm:py-16">
          {activeTab === "practical" && (
            <PracticalPromptWorkbench
              builtInPrompts={practicalPromptsData}
              activePromptId={activePromptId}
              onOpenPrompt={setActivePromptId}
            />
          )}

          {activeTab === "methods" && (
            <AICodingMethodsView
              methods={aiCodingMethodsData}
              promptById={promptById}
              onSelectPrompt={handleJumpToPrompt}
            />
          )}

          {activeTab === "system" && (
            <div>
              {/* 系统提示词筛选条 */}
              <div className="space-y-4 mb-10">
                <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
                  <div className="relative flex-1 max-w-md">
                    <Search
                      className="w-4 h-4 text-ink-tertiary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      strokeWidth={1.8}
                    />
                    <input
                      type="text"
                      value={sysQuery}
                      onChange={(e) => setSysQuery(e.target.value)}
                      placeholder="搜索产品名、厂商或学习模块（如 Claude Code、Cursor、工具调用）"
                      className="w-full h-10 pl-10 pr-9 rounded-full border border-lb-border bg-white text-[13.5px] text-ink placeholder:text-ink-tertiary focus:outline-none focus:border-ink transition-colors"
                    />
                    {sysQuery && (
                      <button
                        type="button"
                        onClick={() => setSysQuery("")}
                        aria-label="清空搜索"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full inline-flex items-center justify-center text-ink-tertiary hover:text-ink hover:bg-lb-muted"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <span className="font-mono text-[12px] text-ink-tertiary tabular-nums">
                    共显示 {filteredSystemPrompts.length} / {aiPromptIndex.length} 份源码拆解
                  </span>
                </div>

                {/* 分类过滤 */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {sysCategories.map((cat) => {
                    const active = sysCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSysCategory(cat)}
                        className={`px-3 py-1 rounded-full text-[12.5px] transition-colors ${
                          active
                            ? "bg-ink text-cream font-medium"
                            : "bg-lb-well text-ink-secondary hover:text-ink border border-lb-border/70"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                {/* 学习模块过滤 */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-[11px] text-ink-tertiary mr-1">
                    拆解维度：
                  </span>
                  {sysModules.map((mod) => {
                    const active = sysModule === mod;
                    return (
                      <button
                        key={mod}
                        type="button"
                        onClick={() => setSysModule(mod)}
                        className={`px-2.5 py-0.5 rounded-full text-[11.5px] transition-colors ${
                          active
                            ? "bg-ink text-cream font-medium"
                            : "bg-white text-ink-tertiary hover:text-ink border border-lb-border"
                        }`}
                      >
                        {mod}
                      </button>
                    );
                  })}
                </div>
              </div>

              {filteredSystemPrompts.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-lb-border py-16 text-center">
                  <p className="text-[15px] font-medium text-ink">
                    没有匹配的系统提示词样本
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSysQuery("");
                      setSysCategory("全部");
                      setSysModule("全部");
                    }}
                    className="mt-4 h-9 px-4 rounded-full border border-lb-border bg-white text-[13px] text-ink hover:border-lb-border-strong"
                  >
                    重置筛选
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredSystemPrompts.map((item) => (
                    <SystemPromptCard key={item.id} item={item} />
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

/* ──────────────── 子组件 ──────────────── */
const TabButton: React.FC<{
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  count: number;
}> = ({ active, onClick, icon, label, count }) => (
  <button
    type="button"
    role="tab"
    aria-selected={active}
    onClick={onClick}
    className={`inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full text-[13px] transition-all duration-150 ${
      active
        ? "bg-white text-ink font-medium shadow-stamp"
        : "text-ink-secondary hover:text-ink"
    }`}
  >
    {icon}
    <span>{label}</span>
    <span className="font-mono text-[11px] text-ink-tertiary tabular-nums">
      {count}
    </span>
  </button>
);

const SystemPromptCard: React.FC<{ item: AIPromptIndexItem }> = React.memo(
  ({ item }) => (
    <Link
      to={`/ai-prompts/${item.id}`}
      data-list-item={item.id}
      state={{ fromList: true }}
      className="cv-card group flex flex-col rounded-2xl border border-lb-border bg-white p-5 shadow-stamp transition-all duration-200 ease-editorial hover:border-lb-border-strong hover:shadow-stamp-hover"
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="px-2 py-0.5 rounded-full border border-lb-border bg-lb-well font-sans text-[11px] font-medium text-ink truncate">
            {item.product}
          </span>
          <span className="font-mono text-[10.5px] text-ink-tertiary truncate">
            {item.vendor}
          </span>
        </div>
        <ArrowUpRight className="w-4 h-4 text-ink-tertiary group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
      </div>

      <h3 className="font-sans font-medium text-[15.5px] tracking-[-0.015em] text-ink leading-snug line-clamp-2">
        {item.title}
      </h3>
      <p className="font-sans text-[13px] leading-[1.65] text-ink-secondary mt-2 line-clamp-3 flex-1">
        {item.summary}
      </p>

      <div className="mt-4 pt-3.5 border-t border-dashed border-lb-border/80 flex flex-wrap items-center gap-1.5">
        {item.learningModules.slice(0, 3).map((mod) => (
          <span
            key={mod}
            className="px-2 py-0.5 rounded-full bg-lb-well border border-lb-border/70 text-[11px] text-ink-tertiary"
          >
            {mod}
          </span>
        ))}
      </div>
    </Link>
  )
);
SystemPromptCard.displayName = "SystemPromptCard";

export default AIPrompts;
