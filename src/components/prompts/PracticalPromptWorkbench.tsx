import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useBackToList, useListState } from "../../hooks/useListHistory";
import { BookCard, practicalBook } from "./BookCover";
import { BookReader } from "./BookReader";
import { useModalFocus } from "../../hooks/useModalFocus";
import {
  Bookmark,
  Check,
  Copy,
  Download,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import {
  PRACTICAL_CATEGORIES,
  PracticalPromptCategory,
  PracticalPromptItem,
  READONLY_GUARDRAIL_TEXT,
} from "../../data/practicalPromptsData";

const FAVORITES_KEY = "knowai-prompt-favorites";
const CUSTOM_PROMPTS_KEY = "knowai-custom-prompts";

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

function extractVariables(template: string) {
  const seen = new Set<string>();
  const matches = Array.from(template.matchAll(/\{\{([^}]+)\}\}/g));
  const vars: { key: string; label: string; placeholder: string; example: string }[] = [];
  for (const m of matches) {
    const key = m[1].trim();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    vars.push({
      key,
      label: key,
      placeholder: `输入 ${key}`,
      example: "",
    });
  }
  return vars;
}

export function renderPromptText(
  item: PracticalPromptItem,
  values: Record<string, string>,
  withGuardrail: boolean
): string {
  let out = item.template.replace(/\{\{([^}]+)\}\}/g, (_, rawKey) => {
    const key = String(rawKey).trim();
    const val = (values[key] ?? "").trim();
    if (val) return val;
    const def = item.variables.find((v) => v.key === key);
    return `【${def?.label ?? key}】`;
  });
  if (withGuardrail && item.supportsGuardrail) {
    out += READONLY_GUARDRAIL_TEXT;
  }
  return out;
}

interface WorkbenchProps {
  builtInPrompts: PracticalPromptItem[];
  activePromptId?: string;
}

export const PracticalPromptWorkbench: React.FC<WorkbenchProps> = ({
  builtInPrompts,
  activePromptId,
}) => {
  const navigate = useNavigate();
  const back = useBackToList("/ai-prompts");
  const [searchQuery, setSearchQuery] = useListState("promptSearch", "");
  const [selectedCategory, setSelectedCategory] = useListState<"全部" | PracticalPromptCategory>("promptCategory", "全部");
  const [onlyFavorites, setOnlyFavorites] = useListState("onlyFavorites", false);
  const [favorites, setFavorites] = useState<string[]>(() =>
    readStorage<string[]>(FAVORITES_KEY, ["100x-first-principles", "align-then-3-options"])
  );
  const [customPrompts] = useState<PracticalPromptItem[]>(() =>
    readStorage<PracticalPromptItem[]>(CUSTOM_PROMPTS_KEY, [])
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const allPrompts = useMemo(
    () => [...customPrompts, ...builtInPrompts],
    [customPrompts, builtInPrompts]
  );

  const activePrompt = useMemo(
    () => allPrompts.find((p) => p.id === activePromptId) ?? null,
    [allPrompts, activePromptId]
  );

  const filteredPrompts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allPrompts.filter((item) => {
      if (onlyFavorites && !favorites.includes(item.id)) return false;
      if (selectedCategory !== "全部" && item.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        item.title,
        item.tagline,
        item.category,
        item.stage,
        item.whenToUse,
        item.template,
        ...item.tags,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [allPrompts, onlyFavorites, favorites, selectedCategory, searchQuery]);

  const toggleFavorite = (id: string) => {
    const next = favorites.includes(id) ? favorites.filter(x => x !== id) : [id, ...favorites];
    setFavorites(next);
    writeStorage(FAVORITES_KEY, next);
  };

  const quickCopy = async (item: PracticalPromptItem) => {
    const text = renderPromptText(item, {}, item.supportsGuardrail);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((curr) => (curr === item.id ? null : curr)), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleAddCustomPrompt = (item: PracticalPromptItem) => {
    writeStorage(CUSTOM_PROMPTS_KEY, [item, ...customPrompts]);
    setShowCreateModal(false);
    navigate(practicalBook(item).to, { state: { fromList: true } });
  };

  const handleDeleteCustomPrompt = (id: string) => {
    writeStorage(CUSTOM_PROMPTS_KEY, customPrompts.filter(p => p.id !== id));
    if (favorites.includes(id)) toggleFavorite(id);
    back();
  };

  const handleExportCustom = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      favorites,
      customPrompts,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "knowai-prompts-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  if (activePromptId) {
    if (!activePrompt) return <div className="p-12 text-center">找不到这条指令。<Link to="/ai-prompts" className="underline">返回书架</Link></div>;
    return (
      <PromptStudio
        item={activePrompt}
        isFavorite={favorites.includes(activePrompt.id)}
        onToggleFavorite={() => toggleFavorite(activePrompt.id)}
        onDelete={activePrompt.isCustom ? () => handleDeleteCustomPrompt(activePrompt.id) : undefined}
      />
    );
  }

  return (
    <div>
      {/* ─── 搜索 + 分类筛选 + 收藏/新建工具条 ─── */}
      <div className="space-y-4 mb-10">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-ink-tertiary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.8}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索实战指令、场景或关键词（如：100倍、红队、根因）"
              className="w-full h-10 pl-10 pr-9 rounded-full border border-lb-border bg-white text-[13.5px] text-ink placeholder:text-ink-tertiary focus:outline-none focus:border-ink transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="清空搜索"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full inline-flex items-center justify-center text-ink-tertiary hover:text-ink hover:bg-lb-muted"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setOnlyFavorites((v) => !v)}
              className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border text-[13px] font-medium transition-colors ${
                onlyFavorites
                  ? "bg-ink text-cream border-ink"
                  : "bg-white text-ink-secondary border-lb-border hover:text-ink hover:border-lb-border-strong"
              }`}
            >
              <Bookmark
                className={`w-3.5 h-3.5 ${onlyFavorites ? "fill-current" : ""}`}
                strokeWidth={1.8}
              />
              <span>我的常用 ({favorites.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setShowCreateModal(true)}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-ink text-cream text-[13px] font-medium hover:opacity-85 active:scale-[0.98] transition-all"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={2} />
              <span>新建指令</span>
            </button>

            {(customPrompts.length > 0 || favorites.length > 0) && (
              <button
                type="button"
                onClick={handleExportCustom}
                title="导出我的收藏与自定义指令 (JSON)"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-lb-border bg-white text-ink-secondary hover:text-ink hover:border-lb-border-strong transition-colors"
              >
                <Download className="w-3.5 h-3.5" strokeWidth={1.8} />
              </button>
            )}
          </div>
        </div>

        {/* 分类胶囊行 */}
        <div className="flex flex-wrap items-center gap-1.5">
          {PRACTICAL_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            const count =
              cat === "全部"
                ? allPrompts.length
                : allPrompts.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] transition-colors ${
                  active
                    ? "bg-ink text-cream font-medium"
                    : "bg-lb-well text-ink-secondary hover:text-ink border border-lb-border/70"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    active ? "opacity-70" : "text-ink-tertiary"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ─── 实战指令书架 ─── */}
      {filteredPrompts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-lb-border py-16 px-6 text-center">
          <p className="font-sans text-[15px] font-medium text-ink">
            没有找到匹配的实战指令
          </p>
          <p className="font-sans text-[13.5px] text-ink-secondary mt-1.5">
            试试清空关键词或切换分类，也可以直接点击右上角「新建指令」沉淀你自己的模板。
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("全部");
              setOnlyFavorites(false);
            }}
            className="mt-5 inline-flex items-center h-9 px-4 rounded-full border border-lb-border bg-white text-[13px] text-ink hover:border-lb-border-strong"
          >
            重置筛选
          </button>
        </div>
      ) : (
        <div className="book-shelf">
          {filteredPrompts.map(item => {
            const isFav = favorites.includes(item.id);
            const isCopied = copiedId === item.id;
            return (
              <BookCard key={item.id} book={practicalBook(item)}>
                <button type="button" onClick={() => toggleFavorite(item.id)}
                  aria-pressed={isFav} aria-label={isFav ? "取消收藏" : "收藏到我的常用"}
                  title={isFav ? "取消收藏" : "收藏到我的常用"}>
                  <Bookmark size={15} fill={isFav ? "currentColor" : "none"} />
                </button>
                <button type="button" onClick={() => quickCopy(item)} aria-label={isCopied ? "已复制" : "复制指令"} title="复制指令">
                  {isCopied ? <Check size={16} /> : <Copy size={15} />}
                </button>
              </BookCard>
            );
          })}
        </div>
      )}

      {/* ─── 新建自定义私房指令弹窗 ─── */}
      {showCreateModal && (
        <CreatePromptModal
          onSave={handleAddCustomPrompt}
          onClose={() => setShowCreateModal(false)}
        />
      )}
    </div>
  );
};

const PromptStudio: React.FC<{
  item: PracticalPromptItem;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onDelete?: () => void;
}> = ({ item, isFavorite, onToggleFavorite, onDelete }) => {
  const [values, setValues] = useState<Record<string, string>>({});
  const [withGuardrail, setWithGuardrail] = useState(item.supportsGuardrail);
  const [copied, setCopied] = useState(false);

  const renderedText = useMemo(
    () => renderPromptText(item, values, withGuardrail),
    [item, values, withGuardrail]
  );

  const fillExamples = () => {
    const next: Record<string, string> = {};
    for (const v of item.variables) {
      if (v.example) next[v.key] = v.example;
    }
    setValues(next);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(renderedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const actions = (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onToggleFavorite}
        className={`w-8 h-8 rounded-full inline-flex items-center justify-center border transition-colors ${
          isFavorite
            ? "bg-ink text-cream border-ink"
            : "border-lb-border text-ink-secondary hover:text-ink"
        }`}
        title={isFavorite ? "取消收藏" : "收藏到我的常用"}
      >
        <Bookmark
          className={`w-3.5 h-3.5 ${isFavorite ? "fill-current" : ""}`}
        />
      </button>
      {onDelete && (
        <button
          type="button"
          onClick={onDelete}
          className="w-8 h-8 rounded-full inline-flex items-center justify-center border border-lb-border text-ink-secondary hover:text-pop hover:border-pop/50 transition-colors"
          title="删除自定义指令"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );

  return (
    <BookReader book={practicalBook(item)} actions={actions} intro={item.tagline} metadata={`阶段 · ${item.stage}`}>
      <h2>触发时机</h2>
      <p>{item.whenToUse}</p>
      <h2>为什么有效</h2>
      <p>{item.whyItWorks}</p>
      <h2>推荐用法</h2>
      <p>{item.modelTip}</p>
      {item.variables.length > 0 && (
        <>
          <h2>实时变量填空</h2>
          <div className="flex items-center gap-2 mb-3">
            {item.variables.some((v) => v.example) && (
              <button
                type="button"
                onClick={fillExamples}
                className="inline-flex items-center gap-1 text-[12px] text-ink-secondary hover:text-ink transition-colors"
              >
                <Sparkles className="w-3 h-3" />
                填入示范
              </button>
            )}
            {Object.keys(values).length > 0 && (
              <button
                type="button"
                onClick={() => setValues({})}
                className="text-[12px] text-ink-tertiary hover:text-ink transition-colors"
              >
                清空
              </button>
            )}
          </div>
          <div className="space-y-3">
            {item.variables.map((v) => (
              <label key={v.key} className="block">
                <span className="block text-[12.5px] font-medium text-ink mb-1">
                  {v.label}
                  <span className="ml-1.5 font-mono text-[11px] text-ink-tertiary">
                    {`{{${v.key}}}`}
                  </span>
                </span>
                <input
                  type="text"
                  value={values[v.key] ?? ""}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, [v.key]: e.target.value }))
                  }
                  placeholder={v.placeholder}
                  className="w-full h-9 px-3 rounded-lg border border-lb-border bg-cream text-[13.5px] text-ink placeholder:text-ink-tertiary focus:outline-none focus:border-ink transition-colors"
                />
              </label>
            ))}
          </div>
        </>
      )}

      <h2>成品指令</h2>
      {item.supportsGuardrail && (
        <label className="inline-flex items-center gap-2 cursor-pointer select-none text-[12px] text-ink-secondary hover:text-ink">
          <input
            type="checkbox"
            checked={withGuardrail}
            onChange={(e) => setWithGuardrail(e.target.checked)}
            className="rounded border-lb-border accent-ink"
          />
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>附加「先给方案、暂不改代码」护栏</span>
        </label>
      )}
      <pre className="mt-4 p-5 rounded-xl border border-lb-border bg-lb-well font-sans text-[15px] leading-[1.95] whitespace-pre-wrap break-words">
        {renderedText}
      </pre>
      <div className="flex flex-wrap items-center justify-between mt-4 gap-3">
        <div className="flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-full bg-lb-well border border-lb-border/70 text-[11px] text-ink-tertiary"
            >
              #{tag}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-ink text-cream font-sans font-medium text-[13.5px] hover:opacity-85 active:scale-[0.98] transition-all shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              <span>已复制成品指令</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>一键复制成品指令</span>
            </>
          )}
        </button>
      </div>
    </BookReader>
  );
};

/* ──────────────── 新建私房指令弹窗 ──────────────── */
const CreatePromptModal: React.FC<{
  onSave: (item: PracticalPromptItem) => void;
  onClose: () => void;
}> = ({ onSave, onClose }) => {
  const modal = useModalFocus(true, onClose);
  const [title, setTitle] = useState("");
  const [tagline, setTagline] = useState("");
  const [category, setCategory] = useState<PracticalPromptCategory>("开工对齐");
  const [template, setTemplate] = useState("");
  const [whenToUse, setWhenToUse] = useState("");
  const [supportsGuardrail, setSupportsGuardrail] = useState(true);

  const detectedVars = useMemo(() => extractVariables(template), [template]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !template.trim()) return;
    onSave({
      id: `custom-${Date.now()}`,
      serial: "MY",
      title: title.trim(),
      tagline: tagline.trim() || "自定义实战指令模板",
      category,
      stage: "执行",
      whenToUse: whenToUse.trim() || "日常高频实战场景",
      whyItWorks: "沉淀自个人高频协作经验，避免重复输入约束与上下文。",
      modelTip: "可配合任意主流 Coding Agent 或对话模型使用。",
      supportsGuardrail,
      template: template.trim(),
      variables: detectedVars,
      tags: ["自定义", category],
      isCustom: true,
    });
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/55 backdrop-blur-sm"
      onClick={onClose}
      ref={modal}
      role="dialog"
      aria-modal="true"
      aria-label="新建私房指令"
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl max-h-[90dvh] rounded-2xl border border-lb-border bg-cream shadow-soft-lg overflow-y-auto"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-lb-border bg-white">
          <h3 className="font-sans font-medium text-[16px] text-ink">
            新建私房实战指令
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full inline-flex items-center justify-center text-ink-secondary hover:text-ink hover:bg-lb-muted"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block">
              <span className="block text-[12.5px] font-medium text-ink mb-1">
                指令名称 *
              </span>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="如：PR 合并前严格自检"
                className="w-full h-9 px-3 rounded-lg border border-lb-border bg-white text-[13.5px] text-ink focus:outline-none focus:border-ink"
              />
            </label>
            <label className="block">
              <span className="block text-[12.5px] font-medium text-ink mb-1">
                分类
              </span>
              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as PracticalPromptCategory)
                }
                className="w-full h-9 px-3 rounded-lg border border-lb-border bg-white text-[13.5px] text-ink focus:outline-none focus:border-ink"
              >
                {PRACTICAL_CATEGORIES.filter((c) => c !== "全部").map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="block">
            <span className="block text-[12.5px] font-medium text-ink mb-1">
              一句话说明
            </span>
            <input
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="概括这条指令解决什么核心问题"
              className="w-full h-9 px-3 rounded-lg border border-lb-border bg-white text-[13.5px] text-ink focus:outline-none focus:border-ink"
            />
          </label>

          <label className="block">
            <span className="block text-[12.5px] font-medium text-ink mb-1">
              Prompt 正文 *（用{" "}
              <code className="font-mono text-[11.5px]">{`{{变量名}}`}</code>{" "}
              自动生成可填占位）
            </span>
            <textarea
              required
              rows={5}
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
              placeholder="例如：请审查 {{目标文件}} 中潜在的竞态条件与边界漏洞，列出复现路径与修复建议。"
              className="w-full p-3 rounded-lg border border-lb-border bg-white text-[13.5px] leading-relaxed text-ink focus:outline-none focus:border-ink"
            />
            {detectedVars.length > 0 && (
              <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11.5px] text-ink-tertiary">
                <span>已自动识别变量：</span>
                {detectedVars.map((v) => (
                  <span
                    key={v.key}
                    className="px-2 py-0.5 rounded-full bg-lb-well border border-lb-border font-mono text-ink"
                  >
                    {`{{${v.key}}}`}
                  </span>
                ))}
              </div>
            )}
          </label>

          <label className="block">
            <span className="block text-[12.5px] font-medium text-ink mb-1">
              何时使用（选填）
            </span>
            <input
              value={whenToUse}
              onChange={(e) => setWhenToUse(e.target.value)}
              placeholder="如：每次提交核心逻辑 PR 之前"
              className="w-full h-9 px-3 rounded-lg border border-lb-border bg-white text-[13.5px] text-ink focus:outline-none focus:border-ink"
            />
          </label>

          <label className="inline-flex items-center gap-2 text-[12.5px] text-ink-secondary cursor-pointer">
            <input
              type="checkbox"
              checked={supportsGuardrail}
              onChange={(e) => setSupportsGuardrail(e.target.checked)}
              className="accent-ink"
            />
            <span>默认启用「先给方案、暂不改代码」只读护栏开关</span>
          </label>
        </div>

        <div className="flex items-center justify-end gap-2 px-5 py-3.5 border-t border-lb-border bg-white">
          <button
            type="button"
            onClick={onClose}
            className="h-9 px-4 rounded-full border border-lb-border text-[13px] text-ink-secondary hover:text-ink"
          >
            取消
          </button>
          <button
            type="submit"
            className="h-9 px-5 rounded-full bg-ink text-cream text-[13px] font-medium hover:opacity-85"
          >
            保存到本地指令库
          </button>
        </div>
      </form>
    </div>
  );
};
