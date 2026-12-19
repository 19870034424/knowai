import React, { Suspense, useDeferredValue, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowRight, ArrowUpRight, BookOpen, Bookmark, Boxes, BrainCircuit, CheckCircle2,
  Circle, Cpu, GraduationCap, LayoutGrid, List, Network, Presentation, Search,
  ShieldCheck, SlidersHorizontal, Terminal, Workflow, X,
} from "lucide-react";
import { useListPosition, useListState } from "../hooks/useListHistory";
import { SITE_MAILTO } from "../site";
import { aiKnowledgeConceptData as concepts, conceptShortLabel, LEARNING_LINES } from "../data/aiKnowledgeConceptData";
import { aiKnowledgeVideoData as lessons } from "../data/aiKnowledgeVideoData";
import { loadKnowledgeCovers } from "../routes/lazyPages";
import { RouteLoading } from "../routes/RouteBoundary";
import { useLearning } from "../hooks/useLearning";
import "./AIKnowledge.css";

const ConceptMap = React.lazy(() => import("../components/ConceptMap"));
const icons = [GraduationCap, Terminal, Boxes, BrainCircuit, SlidersHorizontal, Cpu, Workflow, Search, ShieldCheck];
const lines = LEARNING_LINES.map((line, i) => ({
  ...line, Icon: icons[i] ?? BookOpen, items: concepts.filter(item => item.line === line.id),
})).filter(line => line.items.length);
const routes = [{ id: "all", tag: "全部概念", Icon: LayoutGrid, items: concepts }, ...lines];
const tabs = [
  { id: "catalog", label: "概念图解", Icon: BookOpen },
  { id: "map", label: "全景图谱", Icon: Network },
  { id: "lessons", label: "互动课件", Icon: Presentation },
];
const filters = { all: "全部", todo: "未完成", done: "已完成", saved: "收藏" };
type Filter = keyof typeof filters;
const number = (n: number) => String(n).padStart(2, "0");

function KnowledgeBanner() {
  return (
    <div className="knowledge-banner">
      <div className="knowledge-wrap">
        <div>
          <h1>AI 知视</h1>
          <p>{lines.length} 条学习路线，{concepts.length} 个概念，{lessons.length} 套互动课件</p>
        </div>
        <svg viewBox="0 0 460 144" aria-hidden="true" fill="none" stroke="currentColor">
          {Array.from({ length: 19 }, (_, i) => (
            <path key={i} opacity={0.12 + i * 0.032} d={`M0 ${112 - i * 3} C90 ${140 - i * 5},110 ${-62 + i * 11},210 72 S342 ${-32 + i * 8},460 ${48 + i * 3}`} />
          ))}
          {[60, 132, 210, 298, 392].map((x, i) => <g key={x} transform={`translate(${x} ${[86, 44, 72, 82, 45][i]})`}>
            <circle r="8" fill="var(--background)" /><circle r="3" fill="currentColor" />
          </g>)}
        </svg>
      </div>
    </div>
  );
}

export default function AIKnowledge() {
  useListPosition();
  const [params, setParams] = useSearchParams();
  const view = tabs.find(tab => tab.id === params.get("view"))?.id ?? "catalog";
  const [covers, setCovers] = useState<typeof import("../components/KnowledgeCovers").COVER_MAP>();
  useEffect(() => {
    if (view !== "catalog" || covers) return;
    let current = true;
    loadKnowledgeCovers().then(
      data => { if (current) setCovers(data.COVER_MAP); },
      () => { /* 图解资源不可用时保留概念短名，目录与详情入口仍可使用。 */ },
    );
    return () => { current = false; };
  }, [view, covers]);
  const [line, setLine] = useListState("line", "all");
  const [query, setQuery] = useListState("query", "");
  const [filter, setFilter] = useListState<Filter>("filter", "all");
  const [compact, setCompact] = useListState("compact", false);
  const { done, saved, toggle, warning } = useLearning();
  const q = useDeferredValue(query).trim().toLowerCase();
  const matches = (item: typeof concepts[number]) =>
    (!q || [item.title, item.description, item.short, item.id].some(text => text?.toLowerCase().includes(q)));
  const scope = routes.find(route => route.id === line) ?? routes[0];
  const results = scope.items.filter(matches);
  const counts = {
    all: results.length, todo: results.filter(item => !done.has(item.id)).length,
    done: results.filter(item => done.has(item.id)).length, saved: results.filter(item => saved.has(item.id)).length,
  };
  const next = scope.items.find(item => !done.has(item.id)) ?? concepts.find(item => !done.has(item.id));
  const catalog = useRef<HTMLDivElement>(null);
  function selectLine(id: string) {
    setLine(id);
    setQuery("");
    setFilter("all");
    if (catalog.current && catalog.current.getBoundingClientRect().top < 56) {
      catalog.current.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }

  return (
    <div className="knowledge">
      <KnowledgeBanner />
      <div className="knowledge-nav">
        <div className="knowledge-wrap">
          <nav aria-label="知视内容">
            {tabs.map(({ id, label, Icon }) => (
              <button key={id} aria-pressed={view === id} onClick={() => {
                if (view !== id) setParams(id === "catalog" ? {} : { view: id }, { replace: true });
              }}><Icon size={17} />{label}</button>
            ))}
          </nav>
          {view === "catalog" && <div className="knowledge-search">
            <Search size={16} />
            <input aria-label="搜索概念" value={query} placeholder="搜索概念，如 Token、Agent、微调"
              onChange={e => setQuery(e.target.value)} />
            {query && <button aria-label="清除搜索" onClick={() => setQuery("")}><X size={16} /></button>}
          </div>}
        </div>
      </div>
      <div className="knowledge-wrap">
        {view === "map" ? (
          <Suspense fallback={<RouteLoading label="知识图谱" />}>
            <KnowledgeMap />
          </Suspense>
        ) : view === "lessons" ? (
          <div className="grid gap-5 sm:grid-cols-2">
            {lessons.map((item, i) => <Link key={item.id} data-list-item={item.id} to={"/ai-knowledge/" + item.id}
              state={{ fromList: true }} className="knowledge-lesson">
              <span>{number(i + 1)}　/　{item.category} <ArrowUpRight size={18} /></span>
              <h2>{item.title}</h2><p>{item.description}</p>
            </Link>)}
          </div>
        ) : (
          <div ref={catalog} className="knowledge-catalog">
            <aside>
              <div className="knowledge-progress">
                <div>学习进度 <span>{done.size} / {concepts.length}</span></div>
                <progress aria-label="学习进度" max={concepts.length} value={done.size} />
                {next ? <Link to={"/ai-knowledge/" + next.id} state={{ fromList: true }} title={next.title}>
                  <span className="truncate">{done.size ? "继续学习" : "开始学习"} · {conceptShortLabel(next)}</span>
                  <ArrowRight size={16} className="shrink-0" />
                </Link> : <button onClick={() => {selectLine("all"); setFilter("done");}}>全部完成，回顾概念 <CheckCircle2 size={16} /></button>}
              </div>
              <h2>学习路线 <span>完成 / 总数</span></h2>
              <nav aria-label="学习路线">
                {routes.map(({ id, tag, items, Icon }) => (
                  <button key={id} aria-pressed={id === line} onClick={() => selectLine(id)}>
                    <Icon size={16} />{tag}
                    <span>{items.filter(item => done.has(item.id)).length}/{items.length}</span>
                  </button>
                ))}
              </nav>
            </aside>
            <div className="knowledge-results">
              <div className="knowledge-tools">
                <div aria-label="学习状态" role="group">
                  {(Object.keys(filters) as Filter[]).map(id => (
                    <button key={id} aria-pressed={id === filter} onClick={() => setFilter(id)}>
                      {filters[id]}<span>{counts[id]}</span>
                    </button>
                  ))}
                </div>
                <div aria-label="显示方式" role="group">
                  <button aria-label="网格视图" aria-pressed={!compact} onClick={() => setCompact(false)}><LayoutGrid size={16} /></button>
                  <button aria-label="列表视图" aria-pressed={compact} onClick={() => setCompact(true)}><List size={17} /></button>
                </div>
              </div>
              {warning && <p role="status">{warning}</p>}
              {lines.map(({ id, tag, items }, i) => {
                if (line !== "all" && line !== id) return null;
                const visible = items.filter(item => matches(item) && (filter === "all" ||
                  (filter === "saved" ? saved.has(item.id) : done.has(item.id) === (filter === "done"))));
                if (!visible.length) return null;
                return <section key={id}>
                  <header>
                    <h2><span>{number(i + 1)}</span>{tag} <small>{visible.length} 个概念</small></h2>
                    <button onClick={() => selectLine(line === "all" ? id : "all")}>
                      {line === "all" ? "只看这条路线" : "全部路线"} <ArrowRight size={14} />
                    </button>
                  </header>
                  <div className={compact ? "knowledge-list" : "knowledge-grid"}>
                    {visible.map(item => {
                      const Cover = covers?.[item.id];
                      const title = item.title.replace(/^轻松理解\s*/, "");
                      const completed = done.has(item.id);
                      const bookmarked = saved.has(item.id);
                      return <article key={item.id}>
                        <Link to={"/ai-knowledge/" + item.id} state={{ fromList: true }} data-list-item={item.id}>
                          <div className="knowledge-art" aria-hidden="true">
                            {Cover ? <LazyCover Cover={Cover} /> : (
                              <span className="absolute inset-0 grid place-items-center p-3 text-center text-lg font-semibold tracking-tight text-ink-secondary">
                                {conceptShortLabel(item)}
                              </span>
                            )}
                          </div>
                          <div className="knowledge-text"><h3>{title}</h3><p>{item.description}</p></div>
                        </Link>
                        <div className="knowledge-actions">
                          <button aria-label={title + (completed ? " 取消完成" : " 标为完成")} aria-pressed={completed}
                            onClick={() => toggle("done", item.id)}>
                            {completed ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                            <span>{completed ? "已完成" : "标为完成"}</span>
                          </button>
                          <button aria-label={(bookmarked ? "取消收藏 " : "收藏 ") + title} aria-pressed={bookmarked}
                            onClick={() => toggle("saved", item.id)}><Bookmark size={17} fill={bookmarked ? "currentColor" : "none"} /></button>
                        </div>
                      </article>;
                    })}
                  </div>
                </section>;
              })}
              {!counts[filter] && <div className="knowledge-empty">
                <Search size={24} />
                <p>{q ? "没有匹配的概念" : filter === "saved" ? "暂无收藏，点击概念旁的书签即可收藏" : filter === "done" ? "还没有标为完成的概念" : "这条路线已全部完成"}</p>
                <button onClick={() => selectLine("all")}>查看全部概念 <ArrowRight size={15} /></button>
              </div>}
            </div>
          </div>
        )}
        <footer><a href={SITE_MAILTO}>推荐想学的概念 <ArrowUpRight size={15} /></a></footer>
      </div>
    </div>
  );
}

function KnowledgeMap() {
  const navigate = useNavigate();
  return <ConceptMap onSelectConcept={id => navigate("/ai-knowledge/" + id, { state: { fromList: true } })} />;
}

/** 全局共享单个 IntersectionObserver：进入视口前 450px 才挂载 SVG 封面，避免首屏同时创建 3500+ SVG 节点 */
const coverListeners = new WeakMap<Element, () => void>();
let sharedCoverObserver: IntersectionObserver | null = null;

function observeCoverMount(el: Element, onVisible: () => void): () => void {
  if (typeof IntersectionObserver === "undefined") {
    onVisible();
    return () => {};
  }
  if (!sharedCoverObserver) {
    sharedCoverObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cb = coverListeners.get(entry.target);
            if (cb) {
              coverListeners.delete(entry.target);
              sharedCoverObserver?.unobserve(entry.target);
              cb();
            }
          }
        }
      },
      { rootMargin: "450px 0px" }
    );
  }
  coverListeners.set(el, onVisible);
  sharedCoverObserver.observe(el);
  return () => {
    coverListeners.delete(el);
    sharedCoverObserver?.unobserve(el);
  };
}

const LazyCover: React.FC<{ Cover: React.ComponentType }> = React.memo(
  ({ Cover }) => {
    const holderRef = useRef<HTMLDivElement>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
      if (mounted || !holderRef.current) return;
      return observeCoverMount(holderRef.current, () => setMounted(true));
    }, [mounted]);

    return (
      <div ref={holderRef} className="absolute inset-0">
        {mounted ? (
          <Cover />
        ) : (
          <div className="absolute inset-0 bg-lb-well" aria-hidden="true" />
        )}
      </div>
    );
  }
);
LazyCover.displayName = "LazyCover";
