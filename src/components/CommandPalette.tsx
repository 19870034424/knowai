/**
 * 全站 ⌘K / Ctrl+K 命令面板：模块直达、快捷操作与外部链接
 * 键盘 ↑↓ 选择、↵ 打开、Esc 关闭；顶栏搜索按钮通过 "knowai:palette" 事件唤起
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useModalFocus } from "../hooks/useModalFocus";
import {
  ArrowUpRight,
  BookOpen,
  Brain,
  CornerDownLeft,
  Github,
  Mail,
  Moon,
  Newspaper,
  Search,
  Sparkles,
  Terminal,
  Layers,
  Home as HomeIcon,
  X,
} from "lucide-react";
import { SITE_EMAIL, SITE_MAILTO, SITE_REPO } from "../site";
import { useTheme } from "../hooks/useTheme";
import { prefetchRoute } from "../routes/lazyPages";

export const OPEN_PALETTE_EVENT = "knowai:palette";

type PaletteItem = {
  id: string;
  group: "模块" | "操作" | "外部";
  title: string;
  desc: string;
  keywords: string;
  icon: React.ReactNode;
  path?: string;
  href?: string;
  action?: "theme";
};

const ic = "w-4 h-4";

const ITEMS: PaletteItem[] = [
  { id: "home", group: "模块", title: "首页", desc: "回到 KnowAI 首页", keywords: "home index 首页", icon: <HomeIcon className={ic} />, path: "/" },
  { id: "knowledge", group: "模块", title: "AI 知视", desc: "74 篇可视化概念图解", keywords: "knowledge transformer attention rag agent lora 概念 图解", icon: <Brain className={ic} />, path: "/ai-knowledge" },
  { id: "article", group: "模块", title: "AI 文章", desc: "深度长文与工程观察", keywords: "article 文章 长文", icon: <BookOpen className={ic} />, path: "/ai-article" },
  { id: "prompts", group: "模块", title: "提示词与实战", desc: "21 条实战指令 · 8 套 AI 编程方法 · 40 份系统源码", keywords: "prompt 提示词 agent cast claude gpt gemini harness 编程 方法", icon: <Terminal className={ic} />, path: "/ai-prompts" },
  { id: "works", group: "模块", title: "AI 作品", desc: "LeiBox · 前端交互与动效库", keywords: "作品 works 项目 前端设计 组件 React Bits 原型 HTML 模板", icon: <Layers className={ic} />, path: "/ai-application" },
  { id: "daily", group: "模块", title: "AI 日报", desc: "模型更新、开源工具与 AI 工程实践", keywords: "daily news 日报 资讯", icon: <Newspaper className={ic} />, path: "/ai-daily" },
  { id: "theme", group: "操作", title: "切换深浅色", desc: "柔焦径向过渡 · 快捷键 D", keywords: "theme dark light 主题 深色 浅色 夜间", icon: <Moon className={ic} />, action: "theme" },
  { id: "github", group: "外部", title: "GitHub 仓库", desc: "KnowAI 项目仓库", keywords: "github 源码 star", icon: <Github className={ic} />, href: SITE_REPO },
  { id: "contact", group: "外部", title: "联系 KnowAI", desc: SITE_EMAIL, keywords: "邮箱 联系 反馈 邮件 email", icon: <Mail className={ic} />, href: SITE_MAILTO },
  { id: "agentcast", group: "外部", title: "Agent Cast Skill", desc: "让 Claude / GPT / Gemini 互相派活", keywords: "agent cast skill 多模型 协同 harness", icon: <Sparkles className={ic} />, href: "https://github.com/KKKKhazix/khazix-skills/tree/main/agent-cast" },
];

export const CommandPalette: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const { pathname } = useLocation();
  const listRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { toggleTheme } = useTheme();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ITEMS;
    return ITEMS.filter((item) =>
      `${item.title} ${item.desc} ${item.keywords}`.toLowerCase().includes(q)
    );
  }, [query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  const modal = useModalFocus(open, close);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) close();
        else if (!document.querySelector('[aria-modal="true"]')) setOpen(true);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, [open, close]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    el?.scrollIntoView({ block: "nearest" });
    const item = results[active];
    if (item?.path) prefetchRoute(item.path);
  }, [active, results]);

  const run = (item: PaletteItem | undefined) => {
    if (!item) return;
    close();
    if (item.path) navigate(item.path);
    else if (item.href === SITE_MAILTO) window.location.href = SITE_MAILTO;
    else if (item.href) window.open(item.href, "_blank", "noopener,noreferrer");
    else if (item.action === "theme") window.setTimeout(() => toggleTheme(), 60);
  };

  const onInputKey = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => Math.max(0, Math.min(results.length - 1, i + 1)));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      run(results[active]);
    }
  };

  if (!open) return null;

  let lastGroup = "";

  return (
    <div
      ref={modal}
      className="fade-in fixed inset-0 z-[1100] flex items-start justify-center bg-black/40 px-3 pt-[6dvh] sm:pt-[14vh] backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="命令面板"
    >
      <div className="palette-in w-full max-w-xl overflow-hidden rounded-2xl border border-lb-border bg-cream shadow-soft-lg">
        <div className="flex items-center gap-3 border-b border-lb-border/70 px-4">
          <Search className="w-4 h-4 shrink-0 text-ink-tertiary" />
          <input
            data-initial-focus
            aria-label="搜索栏目、操作或链接"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKey}
            placeholder="搜索模块、操作或链接…"
            className="h-14 min-w-0 flex-1 bg-transparent text-[16px] text-ink placeholder:text-ink-tertiary focus:outline-none"
          />
          <button type="button" aria-label="关闭搜索" onClick={close}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink-secondary hover:bg-lb-muted">
            <X size={18} />
          </button>
        </div>

        <div ref={listRef} className="max-h-[min(70dvh,calc(84dvh-105px))] overflow-y-auto p-2">
          {results.length === 0 && (
            <p className="px-3 py-10 text-center text-sm text-ink-secondary">
              没有找到「{query}」相关的内容
            </p>
          )}
          {results.map((item, index) => {
            const header = item.group !== lastGroup ? item.group : null;
            lastGroup = item.group;
            const selected = index === active;
            return (
              <React.Fragment key={item.id}>
                {header && (
                  <p className="px-3 pt-3 pb-1.5 font-mono text-[10.5px] uppercase tracking-widest text-ink-tertiary">
                    {header}
                  </p>
                )}
                <button
                  type="button"
                  data-index={index}
                  aria-current={item.path && (item.path === pathname || pathname.startsWith(item.path + "/")) ? "page" : undefined}
                  onMouseMove={() => setActive(index)}
                  onClick={() => run(item)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-100 ${
                    selected ? "bg-lb-muted" : ""
                  }`}
                >
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border ${
                      selected ? "border-lb-border-strong bg-cream text-ink" : "border-lb-border text-ink-secondary"
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-ink">{item.title}
                      {item.path === pathname && <span className="ml-2 text-xs text-ink-secondary">当前</span>}
                    </span>
                    <span className="block truncate text-xs text-ink-secondary">{item.desc}</span>
                  </span>
                  {selected &&
                    (item.href ? (
                      <ArrowUpRight className="w-4 h-4 shrink-0 text-ink-secondary" />
                    ) : (
                      <CornerDownLeft className="w-4 h-4 shrink-0 text-ink-secondary" />
                    ))}
                </button>
              </React.Fragment>
            );
          })}
        </div>

        <div className="flex items-center justify-between border-t border-lb-border/70 px-4 py-2.5 font-mono text-[10.5px] text-ink-tertiary">
          <span className="hidden sm:inline">↑↓ 选择 · ↵ 打开 · esc 关闭</span><span className="sm:hidden">点选栏目或操作</span>
          <span>KnowAI</span>
        </div>
      </div>
    </div>
  );
};
