import { useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  LAYERS,
  LINKS,
  RELATION_META,
  itemCount,
  type RelationType,
} from "../data/panorama";
import "./PanoramaGraph.css";

/**
 * 大模型技术全景图（图谱视图）：8 条层级泳道 × 胶囊概念节点，泳道各带主题色贯穿线。
 * 悬停/点按节点时浮出释义，并按关系类型（前置/机制/平行/方案/对照/跨主题）
 * 点亮跨线关联曲线、给关联概念描边，其余淡出。
 * /panorama 独立页与文档页的原地切换视图共用。
 * 本组件是全站唯一的彩色区域（低饱和暖色，经站主确认豁免黑白灰约束）。
 */

// ---- 布局常量（px） ----
const PAD_X = 28;
const PAD_Y = 26;
const HEADER_W = 170;
const HEADER_GAP = 26;
const PILL_H = 36;
const PILL_FS = 13;
const BASE_GAP = 44;
const MAX_GAP = 88;
const ROW_H = 58; // 同一泳道两行节点中心的垂直间距（蛇形回流）
const LANE_PAD_V = 30;

const CJK_RE = /[\u2e80-\u9fff\u3000-\u303f\uff00-\uffef]/;

/** 无衬线混合文本的宽度估算（首帧用，挂载后用 getComputedTextLength 精确替换） */
function estimateTextWidth(s: string, fs: number) {
  let w = 0;
  for (const ch of s) w += CJK_RE.test(ch) ? fs : ch === " " ? fs * 0.3 : fs * 0.55;
  return w;
}

/** 按最大宽度贪心折行（用于泳道副标题） */
function wrapText(text: string, maxW: number, fs: number) {
  const lines: string[] = [];
  let cur = "";
  let curW = 0;
  for (const ch of text) {
    const cw = CJK_RE.test(ch) ? fs : fs * 0.55;
    if (curW + cw > maxW && cur) {
      lines.push(cur);
      cur = ch;
      curW = cw;
    } else {
      cur += ch;
      curW += cw;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

interface NodePos {
  key: string;
  name: string;
  desc: string;
  core: boolean;
  layerIdx: number;
  x: number; // 胶囊中心
  y: number;
  w: number;
}

interface EdgePos {
  from: NodePos;
  to: NodePos;
  type: RelationType;
}

function buildLayout(widthOf: (name: string) => number, gap: number) {
  const x0 = PAD_X + HEADER_W + HEADER_GAP;
  const lanes: {
    layer: (typeof LAYERS)[number];
    li: number;
    top: number;
    h: number;
    rowYs: number[];
    rows: NodePos[][];
    endX: number;
  }[] = [];
  const nodeMap = new Map<string, NodePos>();
  let top = PAD_Y;

  LAYERS.forEach((layer, li) => {
    // 按 row 分组（0 = 主行从左到右；>0 = 右对齐蛇形回流）
    const rowItems: (typeof layer.items)[] = [];
    layer.items.forEach((item) => {
      const r = item.row ?? 0;
      (rowItems[r] ||= []).push(item);
    });
    const rowCount = rowItems.filter(Boolean).length;
    const laneTop = top;
    const laneH = LANE_PAD_V * 2 + PILL_H + (rowCount - 1) * ROW_H;
    const rowYs = rowItems.map((_, k) => laneTop + LANE_PAD_V + k * ROW_H);

    const rows: NodePos[][] = [];
    let endX = x0;
    rowItems.forEach((items, k) => {
      if (!items) return;
      const widths = items.map((it) => Math.max(56, Math.ceil(widthOf(it.name)) + 32));
      if (k % 2 === 0) {
        // 偶数行：从左往右（第 0 行同时定下泳道右边界）
        let x = x0;
        const nodes = items.map((item, ii) => {
          const w = widths[ii];
          const node: NodePos = {
            key: `${li}-${k}-${ii}`,
            name: item.name,
            desc: item.desc,
            core: !!item.core,
            layerIdx: li,
            x: x + w / 2,
            y: rowYs[k],
            w,
          };
          x += w + gap;
          nodeMap.set(item.name, node);
          return node;
        });
        if (k === 0) endX = x - gap;
        rows.push(nodes);
      } else {
        // 奇数行：右对齐，从右端向左蛇形回流
        let acc = 0;
        const nodes = items.map((item, ii) => {
          const w = widths[ii];
          const node: NodePos = {
            key: `${li}-${k}-${ii}`,
            name: item.name,
            desc: item.desc,
            core: !!item.core,
            layerIdx: li,
            x: endX - acc - w / 2,
            y: rowYs[k],
            w,
          };
          acc += w + gap;
          nodeMap.set(item.name, node);
          return node;
        });
        rows.push(nodes);
      }
    });

    lanes.push({ layer, li, top: laneTop, h: laneH, rowYs, rows, endX });
    top += laneH;
  });

  const edges: EdgePos[] = LINKS.flatMap((l) => {
    const from = nodeMap.get(l.from);
    const to = nodeMap.get(l.to);
    return from && to ? [{ from, to, type: l.type }] : [];
  });

  const W = Math.max(...lanes.map((l) => l.endX)) + PAD_X;
  const H = top + PAD_Y;
  return { lanes, edges, nodeMap, W, H };
}

/** 跨线关联曲线路径：同泳道同行走上方拱桥，跨泳道同行走波浪线，跨行/跨线走竖向 S 形贝塞尔 */
function edgePath(a: NodePos, b: NodePos) {
  if (a.layerIdx === b.layerIdx && a.y === b.y) {
    const top = Math.min(a.y, b.y) - PILL_H / 2 - 20;
    return `M ${a.x} ${a.y - PILL_H / 2 - 3} C ${a.x} ${top}, ${b.x} ${top}, ${b.x} ${b.y - PILL_H / 2 - 3}`;
  }
  if (a.y === b.y) {
    const mid = (a.x + b.x) / 2;
    return `M ${a.x} ${a.y} C ${mid} ${a.y - 24}, ${mid} ${b.y + 24}, ${b.x} ${b.y}`;
  }
  const dir = b.y > a.y ? 1 : -1;
  const sy = a.y + dir * (PILL_H / 2 + 3);
  const ty = b.y - dir * (PILL_H / 2 + 3);
  const k = Math.abs(ty - sy) * 0.5;
  const bow = Math.max(-70, Math.min(70, (b.x - a.x) * 0.25));
  return `M ${a.x} ${sy} C ${a.x + bow} ${sy + dir * k}, ${b.x + bow} ${ty - dir * k}, ${b.x} ${ty}`;
}

export default function PanoramaGraph() {
  // 首帧用估算宽度排版，挂载后用真实文本长度精确重排（含字体加载完成后兜底一次）
  const [measured, setMeasured] = useState<Map<string, number> | null>(null);
  const textRefs = useRef(new Map<string, SVGTextElement>());
  const lastMeasured = useRef<Map<string, number> | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const m = new Map<string, number>();
      let changed = false;
      const prev = lastMeasured.current;
      textRefs.current.forEach((el, name) => {
        const w = el.getComputedTextLength();
        if (w > 0) {
          m.set(name, w);
          if (Math.abs(w - (prev?.get(name) ?? -1)) > 0.5) changed = true;
        }
      });
      if (m.size > 0 && changed) {
        lastMeasured.current = m;
        setMeasured(m);
      }
    };
    measure();
    document.fonts?.ready.then(measure).catch(() => {});
  }, []);

  // 画布可用宽度：宽屏时把富余宽度分进节点间距（撑满容器），窄屏走横向滚动
  const wrapRef = useRef<HTMLDivElement>(null);
  const [availW, setAvailW] = useState(0);
  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setAvailW(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const gap = useMemo(() => {
    if (availW <= 0) return BASE_GAP;
    const widthOf = (name: string) => measured?.get(name) ?? estimateTextWidth(name, PILL_FS);
    // 所有泳道、所有行里「最宽一行的总宽」与「最多节点数」，用于把剩余宽度均分进间距
    let maxSum = 0;
    let maxN = 0;
    LAYERS.forEach((l) => {
      const sums = new Map<number, number>();
      const counts = new Map<number, number>();
      l.items.forEach((it) => {
        const r = it.row ?? 0;
        sums.set(r, (sums.get(r) ?? 0) + Math.max(56, Math.ceil(widthOf(it.name)) + 32));
        counts.set(r, (counts.get(r) ?? 0) + 1);
      });
      sums.forEach((s) => (maxSum = Math.max(maxSum, s)));
      counts.forEach((c) => (maxN = Math.max(maxN, c)));
    });
    const fixed = PAD_X * 2 + HEADER_W + HEADER_GAP + maxSum;
    if (availW <= fixed + (maxN - 1) * BASE_GAP) return BASE_GAP;
    const g = (availW - fixed) / (maxN - 1);
    return Math.min(MAX_GAP, Math.max(BASE_GAP, g));
  }, [availW, measured]);

  const layout = useMemo(
    () =>
      buildLayout(
        (name) => measured?.get(name) ?? estimateTextWidth(name, PILL_FS),
        gap
      ),
    [measured, gap]
  );
  const { lanes, edges, nodeMap, W, H } = layout;

  // 交互态：hovered（悬停/聚焦）优先于 pinned（点按/回车固定）；laneHover 为泳道头部悬停
  const [hovered, setHovered] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const [laneHover, setLaneHover] = useState<number | null>(null);
  const activeName = hovered ?? pinned;
  const activeNode = activeName ? nodeMap.get(activeName) ?? null : null;
  const dimLane = activeNode ? activeNode.layerIdx : laneHover;

  // 关联索引：概念名 → [{ other, type }]
  const relMap = useMemo(() => {
    const m = new Map<string, { other: string; type: RelationType }[]>();
    edges.forEach((e) => {
      if (!m.has(e.from.name)) m.set(e.from.name, []);
      if (!m.has(e.to.name)) m.set(e.to.name, []);
      m.get(e.from.name)!.push({ other: e.to.name, type: e.type });
      m.get(e.to.name)!.push({ other: e.from.name, type: e.type });
    });
    return m;
  }, [edges]);

  const nodeState = (n: NodePos): { dim: boolean; active: boolean; rel: RelationType | null } => {
    if (!activeName) return { dim: laneHover !== null && n.layerIdx !== laneHover, active: false, rel: null };
    if (n.name === activeName) return { dim: false, active: true, rel: null };
    const rel = relMap.get(n.name)?.find((r) => r.other === activeName) ?? null;
    return { dim: !rel, active: false, rel: rel?.type ?? null };
  };

  const softCls = (li: number) =>
    dimLane !== null && li !== dimLane ? " pg-dim-soft" : "";
  // 贯穿线分段：任一端节点处于淡出态时，这一段一起淡出（亮线只连可见节点）
  const segCls = (a: NodePos, b: NodePos) => {
    if (dimLane !== null && a.layerIdx !== dimLane) return " pg-dim-soft";
    if (!activeName) return "";
    return nodeState(a).dim || nodeState(b).dim ? " pg-dim-soft" : "";
  };
  const edgeOn = (e: EdgePos) => !!activeName && (e.from.name === activeName || e.to.name === activeName);

  const togglePin = (name: string) => setPinned((p) => (p === name ? null : name));

  const tip = activeNode
    ? (() => {
        const n = activeNode;
        // 浮层约 72px 高：上方放不下就翻到节点下方（画布容器 overflow 会裁掉越界部分）
        const fitsAbove = n.y - PILL_H / 2 - 10 - 72 >= 0;
        const fitsBelow = n.y + PILL_H / 2 + 12 + 72 <= H;
        const above = fitsAbove || !fitsBelow;
        return {
          node: n,
          layer: LAYERS[n.layerIdx],
          left: Math.min(Math.max(n.x, 130), W - 130),
          top: above ? n.y - PILL_H / 2 - 10 : n.y + PILL_H / 2 + 12,
          above,
        };
      })()
    : null;

  return (
    <div>
      {/* 工具行：计数 + 小屏滑动提示 */}
      <div className="flex items-center justify-between gap-x-4 gap-y-2 mb-3 flex-wrap">
        <span className="text-[11px] text-muted tracking-[0.18em]">
          GRAPH · {LAYERS.length} LAYERS · {itemCount} CONCEPTS · {LINKS.length} LINKS
        </span>
        <span className="sm:hidden text-muted/70 text-[12px]">← 滑动查看 →</span>
      </div>

      {/* 画布：点空白处取消固定 */}
      <div
        ref={wrapRef}
        className="relative overflow-x-auto rounded-[16px] border border-charcoal/40 bg-cream"
        onClick={() => setPinned(null)}
      >
        <div style={{ width: W }}>
          <svg
            width={W}
            height={H}
            className="block"
            role="group"
            aria-label={`大模型技术全景图谱：${LAYERS.length} 个层级、${itemCount} 个概念、${LINKS.length} 条跨线关联`}
          >
            {/* 隐藏度量文本：挂载后取真实宽度重排胶囊 */}
            <g visibility="hidden" aria-hidden="true">
              {lanes.flatMap((lane) =>
                lane.rows.flat().map((n) => (
                  <text
                    key={n.key}
                    ref={(el) => {
                      if (el) textRefs.current.set(n.name, el);
                      else textRefs.current.delete(n.name);
                    }}
                    fontSize={PILL_FS}
                    fontWeight={600}
                  >
                    {n.name}
                  </text>
                ))
              )}
            </g>

            {lanes.map((lane) => (
              <g
                key={lane.layer.num}
                className="pg-lane"
                style={{ animationDelay: `${0.08 + lane.li * 0.08}s` }}
              >
                {/* 斑马纹泳道底色（隔行） */}
                {lane.li % 2 === 1 && (
                  <rect
                    x={PAD_X - 12}
                    y={lane.top - 8}
                    width={W - 2 * (PAD_X - 12)}
                    height={lane.h + 16}
                    rx={16}
                    fill="rgba(28,28,28,0.028)"
                  />
                )}

                {/* 泳道头部：主题色方块 + 线名 + 副标题 */}
                <g
                  className={`pg-lane-head${softCls(lane.li)}`}
                  onMouseEnter={() => setLaneHover(lane.li)}
                  onMouseLeave={() => setLaneHover(null)}
                >
                  <rect
                    x={PAD_X}
                    y={lane.top}
                    width={HEADER_W}
                    height={lane.h}
                    fill="transparent"
                  />
                  <rect
                    x={PAD_X}
                    y={lane.top + LANE_PAD_V + 2}
                    width={12}
                    height={12}
                    rx={3.5}
                    fill={lane.layer.color}
                  />
                  <text textAnchor="start">
                    <tspan x={PAD_X + 20} y={lane.top + LANE_PAD_V + 12} fontSize={14.5} fontWeight={600} fill="#1c1c1c">
                      <tspan fontSize={10.5} fill="#5f5f5d">
                        {lane.layer.num}
                      </tspan>
                      <tspan dx={6}>{lane.layer.title}</tspan>
                    </tspan>
                    {wrapText(lane.layer.desc, HEADER_W - 8, 10.5)
                      .slice(0, 3)
                      .map((ln, i) => (
                        <tspan key={i} x={PAD_X} y={lane.top + LANE_PAD_V + 30 + i * 14} fontSize={10.5} fill="#5f5f5d">
                          {ln}
                        </tspan>
                      ))}
                  </text>
                </g>

                {/* 每行贯穿线（相邻节点分段）+ 行间竖连线（主题色，穿过胶囊背后） */}
                {lane.rows.map((nodes, k) =>
                  nodes.slice(1).map((n, i) => {
                    const prev = nodes[i];
                    return (
                      <line
                        key={`s${k}-${i}`}
                        x1={prev.x}
                        y1={lane.rowYs[k]}
                        x2={n.x}
                        y2={lane.rowYs[k]}
                        className={`pg-line${segCls(prev, n)}`}
                        stroke={lane.layer.color}
                        strokeWidth={3}
                        strokeLinecap="round"
                        strokeOpacity={0.85}
                      />
                    );
                  })
                )}
                {/* 蛇形折线：第 k 行末节点 → 第 k+1 行首节点（数据顺序即走线顺序） */}
                {lane.rows.length > 1 &&
                  lane.rows.slice(1).map((nodes, k) => {
                    const a = lane.rows[k][lane.rows[k].length - 1];
                    const b = nodes[0];
                    if (!a || !b) return null;
                    return (
                      <line
                        key={`v${k}`}
                        x1={a.x}
                        y1={lane.rowYs[k] + PILL_H / 2 + 2}
                        x2={b.x}
                        y2={lane.rowYs[k + 1] - PILL_H / 2 - 2}
                        className={`pg-line${segCls(a, b)}`}
                        stroke={lane.layer.color}
                        strokeWidth={3}
                        strokeLinecap="round"
                        strokeOpacity={0.85}
                      />
                    );
                  })}
              </g>
            ))}

            {/* 跨线关联（悬停/点按时才点亮） */}
            <g fill="none">
              {edges.map((e, i) => {
                const meta = RELATION_META[e.type];
                const on = edgeOn(e);
                return (
                  <path
                    key={i}
                    d={edgePath(e.from, e.to)}
                    className="pg-typed"
                    stroke={meta.color}
                    strokeWidth={2}
                    strokeDasharray={meta.dashed ? "6 5" : undefined}
                    strokeLinecap="round"
                    style={{ opacity: on ? 1 : 0 }}
                  />
                );
              })}
            </g>

            {/* 概念胶囊 */}
            {lanes.map((lane) =>
              lane.rows.flat().map((n, ii) => {
                const st = nodeState(n);
                const relColor = st.rel ? RELATION_META[st.rel].color : null;
                return (
                  <g
                    key={n.key}
                    className="pg-node-wrap"
                    style={{ animationDelay: `${0.22 + lane.li * 0.08 + (ii % 6) * 0.05}s` }}
                  >
                    <g
                      className={`pg-node${st.dim ? " is-dim" : ""}`}
                      transform={`translate(${n.x},${n.y})`}
                      role="button"
                      tabIndex={0}
                      aria-label={`${n.name}（${LAYERS[n.layerIdx].title}）：${n.desc}`}
                      onMouseEnter={() => setHovered(n.name)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(n.name)}
                      onBlur={() => setHovered(null)}
                      onClick={(e) => {
                        e.stopPropagation();
                        togglePin(n.name);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          togglePin(n.name);
                        }
                        if (e.key === "Escape" && pinned) setPinned(null);
                      }}
                    >
                      <rect
                        x={-n.w / 2}
                        y={-PILL_H / 2}
                        width={n.w}
                        height={PILL_H}
                        rx={PILL_H / 2}
                        fill={n.core || st.active ? lane.layer.color : "#fcfbf8"}
                        stroke={
                          st.active
                            ? lane.layer.color
                            : relColor
                              ? relColor
                              : n.core
                                ? lane.layer.color
                                : "rgba(28,28,28,0.3)"
                        }
                        strokeWidth={st.active || relColor ? 2 : 1.25}
                      />
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize={PILL_FS}
                        fontWeight={600}
                        fill={n.core || st.active ? "#fcfbf8" : "#1c1c1c"}
                        pointerEvents="none"
                      >
                        {n.name}
                      </text>
                    </g>
                  </g>
                );
              })
            )}
          </svg>

          {/* 释义浮层 */}
          {tip && (
            <div
              className={`absolute z-10 pointer-events-none -translate-x-1/2 ${
                tip.above ? "-translate-y-full" : ""
              }`}
              style={{ left: tip.left, top: tip.top }}
            >
              <div className="bg-charcoal text-cream rounded-[8px] px-3.5 py-2.5 max-w-[260px]">
                <p className="m-0 mb-1 text-[13px] font-semibold leading-snug flex items-center gap-2">
                  {tip.node.name}
                  <span className="inline-block w-2 h-2 rounded-full shrink-0" style={{ background: tip.layer.color }} />
                  <span className="text-[10px] font-normal text-cream/50 tracking-[0.08em]">
                    {tip.layer.num} · {tip.layer.title}
                  </span>
                </p>
                <p className="m-0 text-[12px] leading-relaxed text-cream/80">{tip.node.desc}</p>
              </div>
              <div
                className={`absolute left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-charcoal rotate-45 rounded-[2px] ${
                  tip.above ? "-bottom-[4px]" : "-top-[4px]"
                }`}
              />
            </div>
          )}
        </div>
      </div>

      {/* 图例：连线颜色语义（悬停概念时点亮） */}
      <div className="mt-3 flex items-center gap-x-4 gap-y-1.5 flex-wrap text-[12px] text-muted">
        <span className="text-muted">线的颜色表示关系：</span>
        {(Object.keys(RELATION_META) as RelationType[]).map((k) => {
          const m = RELATION_META[k];
          return (
            <span key={k} className="flex items-center gap-1.5">
              <svg width="22" height="8" aria-hidden="true">
                <line
                  x1="1"
                  y1="4"
                  x2="21"
                  y2="4"
                  stroke={m.color}
                  strokeWidth="2.5"
                  strokeDasharray={m.dashed ? "5 4" : undefined}
                  strokeLinecap="round"
                />
              </svg>
              {m.label}
            </span>
          );
        })}
      </div>

      <p className="mt-2 m-0 text-[12.5px] text-muted leading-relaxed">
        悬停或点按概念：浮出释义，并按关系点亮它的前置、机制与跨线关联（实心为主题色核心概念）。
        每个概念在《AI Agent 构建指南》里都有对应篇章展开。
      </p>
    </div>
  );
}
