import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

const TOKENS = ["猫", "坐", "在", "垫子", "上", "，", "因为", "它", "很", "累"];
const N = TOKENS.length;

function buildMatrix(boosts: [number, number, number][], neighbor = false): number[][] {
  const m = Array.from({ length: N }, (_, i) =>
    Array.from({ length: N }, (_, j) => {
      let v = i === j ? 0.14 : 0.03;
      if (neighbor && Math.abs(i - j) === 1) v += 0.34;
      if (neighbor && Math.abs(i - j) === 2) v += 0.1;
      return v;
    })
  );
  boosts.forEach(([i, j, w]) => {
    m[i][j] += w;
  });
  return m.map((row) => {
    const sum = row.reduce((a, b) => a + b, 0);
    return row.map((v) => v / sum);
  });
}

// 索引：猫0 坐1 在2 垫子3 上4 ，5 因为6 它7 很8 累9
const HEADS = [
  {
    key: "coref",
    name: "Head 1 · 指代",
    hint: "代词会回头寻找它指向的名词",
    rgb: "245, 158, 11",
    matrix: buildMatrix([
      [7, 0, 0.85],
      [7, 9, 0.12],
      [7, 3, 0.08],
      [9, 0, 0.75],
      [9, 7, 0.6],
      [8, 9, 0.5],
      [6, 9, 0.35],
      [0, 7, 0.3],
    ]),
  },
  {
    key: "syntax",
    name: "Head 2 · 语法",
    hint: "动词找主语与宾语，介词找它的对象",
    rgb: "59, 130, 246",
    matrix: buildMatrix([
      [1, 0, 0.95],
      [1, 3, 0.6],
      [4, 3, 0.95],
      [2, 3, 0.75],
      [2, 4, 0.3],
      [9, 8, 0.85],
      [6, 9, 0.6],
      [7, 6, 0.3],
      [3, 4, 0.3],
      [0, 1, 0.5],
    ]),
  },
  {
    key: "local",
    name: "Head 3 · 邻近",
    hint: "只盯住左右相邻的词，捕捉局部搭配",
    rgb: "16, 185, 129",
    matrix: buildMatrix([], true),
  },
];

const AUTO_FOCUS = [7, 9, 1, 4];

/** 可交互的 Self-Attention 演示：悬停任意词元，实时绘制注意力弧线与热力矩阵 */
export const AttentionPlayground: React.FC = () => {
  const [headIndex, setHeadIndex] = useState(0);
  const [focus, setFocus] = useState(7);
  const [touched, setTouched] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const tokenRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [geo, setGeo] = useState<{ w: number; h: number; xs: number[]; y: number }>({
    w: 0,
    h: 0,
    xs: [],
    y: 0,
  });

  const head = HEADS[headIndex];
  const row = head.matrix[focus];

  const measure = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const box = stage.getBoundingClientRect();
    const xs: number[] = [];
    let y = 0;
    tokenRefs.current.forEach((el, i) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      xs[i] = r.left - box.left + r.width / 2;
      if (i === 0) y = r.top - box.top;
    });
    setGeo({ w: box.width, h: box.height, xs, y });
  }, []);

  useLayoutEffect(() => {
    measure();
    const stage = stageRef.current;
    if (!stage) return;
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => ro.disconnect();
  }, [measure]);

  // 用户尚未交互时，自动轮播几个最有代表性的词元，像一段演示小视频
  useEffect(() => {
    if (touched) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let k = 0;
    const timer = window.setInterval(() => {
      k = (k + 1) % AUTO_FOCUS.length;
      setFocus(AUTO_FOCUS[k]);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [touched]);

  const top = useMemo(() => {
    let best = -1;
    let bestW = -1;
    row.forEach((w, j) => {
      if (j !== focus && w > bestW) {
        best = j;
        bestW = w;
      }
    });
    return { index: best, weight: bestW };
  }, [row, focus]);

  const arcs = geo.xs.length === N
    ? row
        .map((w, j) => ({ j, w }))
        .filter(({ j, w }) => j !== focus && w > 0.025)
        .map(({ j, w }) => {
          const x1 = geo.xs[focus];
          const x2 = geo.xs[j];
          const lift = Math.min(118, 26 + Math.abs(x2 - x1) * 0.34);
          return {
            j,
            w,
            d: `M ${x1} ${geo.y} Q ${(x1 + x2) / 2} ${geo.y - lift} ${x2} ${geo.y}`,
          };
        })
    : [];

  const pick = (i: number) => {
    setTouched(true);
    setFocus(i);
  };

  return (
    <div className="lb-panel overflow-hidden">
      {/* 顶部：注意力头切换 */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-lb-border/60 px-5 py-3.5 sm:px-6">
        <div className="flex flex-wrap items-center gap-1.5">
          {HEADS.map((h, i) => (
            <button
              key={h.key}
              type="button"
              onClick={() => {
                setTouched(true);
                setHeadIndex(i);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] transition-colors duration-150 ${
                i === headIndex
                  ? "bg-ink text-cream"
                  : "text-ink-secondary hover:bg-lb-muted hover:text-ink"
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: `rgb(${h.rgb})` }} />
              {h.name}
            </button>
          ))}
        </div>
        <span className="font-mono text-[11px] text-ink-tertiary">
          softmax(QKᵀ / √d) · 悬停任意词元
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_260px]">
        {/* 词元舞台 + 弧线 */}
        <div className="px-5 pt-6 pb-6 sm:px-6">
          <div ref={stageRef} className="relative pt-32 sm:pt-36">
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-visible"
              width={geo.w}
              height={geo.h}
            >
              {arcs.map((a) => (
                <path
                  key={`${head.key}-${focus}-${a.j}`}
                  d={a.d}
                  pathLength={1}
                  fill="none"
                  className="attn-arc"
                  stroke={`rgb(${head.rgb})`}
                  strokeOpacity={Math.min(1, 0.12 + a.w * 1.9)}
                  strokeWidth={0.75 + a.w * 9}
                  strokeLinecap="round"
                />
              ))}
            </svg>

            <div className="flex flex-wrap items-start justify-center gap-x-1.5 gap-y-4 sm:gap-x-2">
              {TOKENS.map((t, i) => {
                const w = row[i];
                const isFocus = i === focus;
                return (
                  <div key={i} className="flex flex-col items-center gap-1.5">
                    <button
                      ref={(el) => (tokenRefs.current[i] = el)}
                      type="button"
                      onMouseEnter={() => pick(i)}
                      onFocus={() => pick(i)}
                      onClick={() => pick(i)}
                      className={`relative rounded-lg border px-2.5 py-1.5 text-[15px] font-medium transition-[transform,border-color,background-color] duration-200 sm:px-3 sm:text-base ${
                        isFocus
                          ? "-translate-y-0.5 border-ink bg-ink text-cream"
                          : "border-lb-border text-ink hover:-translate-y-0.5"
                      }`}
                      style={
                        isFocus
                          ? undefined
                          : { backgroundColor: `rgba(${head.rgb}, ${Math.min(0.55, w * 1.6)})` }
                      }
                    >
                      {t}
                    </button>
                    <span
                      className={`font-mono text-[10px] tabular-nums ${
                        isFocus ? "text-ink" : "text-ink-tertiary"
                      }`}
                    >
                      {isFocus ? "query" : `${Math.round(w * 100)}%`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="mt-6 text-center text-sm leading-6 text-ink-secondary">
            <span className="font-medium text-ink">「{TOKENS[focus]}」</span>
            把 <span className="font-mono text-ink">{Math.round(top.weight * 100)}%</span>{" "}
            的注意力给了
            <span className="font-medium text-ink">「{TOKENS[top.index]}」</span>
            <span className="mx-1.5 text-ink-tertiary">·</span>
            {head.hint}
          </p>
        </div>

        {/* 热力矩阵 */}
        <div className="border-t border-lb-border/60 px-5 py-5 lg:border-t-0 lg:border-l sm:px-6">
          <p className="font-mono text-[10.5px] uppercase tracking-widest text-ink-tertiary">
            Attention Matrix
          </p>
          <div
            className="mt-3 grid gap-[3px]"
            style={{ gridTemplateColumns: `repeat(${N}, minmax(0, 1fr))` }}
          >
            {head.matrix.map((r, i) =>
              r.map((w, j) => (
                <button
                  key={`${i}-${j}`}
                  type="button"
                  tabIndex={-1}
                  aria-label={`${TOKENS[i]} → ${TOKENS[j]}`}
                  onMouseEnter={() => pick(i)}
                  className={`aspect-square rounded-[3px] transition-[outline-color] duration-150 ${
                    i === focus ? "outline outline-1 outline-ink/60" : "outline outline-1 outline-transparent"
                  }`}
                  style={{
                    backgroundColor: `rgba(${head.rgb}, ${Math.min(1, 0.06 + w * 2.2)})`,
                  }}
                />
              ))
            )}
          </div>
          <p className="mt-3 text-xs leading-5 text-ink-secondary">
            每一行是一个词在「看」其它词的比例，行内加起来等于 100%。真实模型有几十层、每层几十个这样的头。
          </p>
        </div>
      </div>
    </div>
  );
};
