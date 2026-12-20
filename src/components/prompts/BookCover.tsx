import React from "react";
import { Link } from "react-router-dom";
import type { PracticalPromptItem } from "../../data/practicalPromptsData";
import type { AICodingMethod } from "../../data/aiCodingMethodsData";
import type { AIPromptIndexItem } from "../../data/aiPromptIndex";
import "./BookCover.css";

export type Book = {
  id: string;
  to: string;
  title: string;
  cover: string;
  series: string;
  shelf: "practical" | "methods" | "system";
  topic: string;
  number: string;
};

// 书封用短题，书架、阅读页和无障碍名称始终显示完整篇名。
const shortTitles: Record<string, string> = {
  "100x-first-principles": "百倍优化",
  "align-then-3-options": "需求对齐",
  "challenge-problem-definition": "问题定义",
  "red-team-falsification": "红队证伪",
  "second-third-order-effects": "连锁推演",
  "root-cause-no-bandaid": "追溯根因",
  "cognitive-load-audit": "认知成本",
  "distill-bugs-to-rules": "返工复盘",
  "halve-codebase-keep-features": "代码瘦身",
  "cross-domain-ideation": "跨域类比",
  "socratic-6-questions": "苏格拉底六问",
  "independent-code-verifier": "独立验真",
  "git-legacy-archaeology": "Git 考古",
  "feynman-3-rounds": "费曼学习法",
  "hv-analysis-report": "横纵分析",
  "de-ai-writing-editor": "去 AI 味",
  "tiered-code-review-2-rounds": "分级审查",
  "double-blind-dual-proposals": "双盲协作",
  "ux-copy-advisor-review": "界面文案",
  "agent-cast-install-and-dispatch": "Agent Cast",
  "claude-md-collaboration-charter": "协作宪章",
  "multi-model-relay": "多模型协作",
  "agent-cast-orchestration": "多智能体调度",
  "claude-md-hard-guards": "工程规则",
  "plan-first-alignment": "计划先行",
  "context-engineering": "上下文工程",
  "verification-loop": "验证闭环",
  "git-safety-net": "Git 安全网",
  "distill-into-skills": "复利工程",
};

export function practicalBook(item: PracticalPromptItem): Book {
  return {
    id: item.id, title: item.title, to: "/ai-prompts/practical/" + item.id,
    shelf: "practical", series: "实战指令", topic: item.category, number: item.isCustom ? "MY" : item.serial,
    cover: item.isCustom ? item.title.slice(0, 12) : shortTitles[item.id] || item.title,
  };
}

export function methodBook(item: AICodingMethod): Book {
  return {
    id: item.id, title: item.title, to: "/ai-prompts/method/" + item.id,
    shelf: "methods", series: "编程方法", topic: item.badge, number: item.serial.slice(1),
    cover: shortTitles[item.id] || item.title,
  };
}

export function systemBook(item: AIPromptIndexItem, index: number): Book {
  return {
    id: item.id, title: item.title, to: "/ai-prompts/" + item.id,
    shelf: "system", series: "系统源码", topic: item.vendor, number: String(index + 1).padStart(2, "0"),
    cover: item.product,
  };
}

// 以 240 × 320 为纸张坐标。将线条合并成路径，在整排书之间复用图样。
function lines(count: number, draw: (i: number) => string) {
  return Array.from({ length: count }, (_, i) => draw(i)).join(" ");
}

const ruler = (
  <g strokeWidth=".6">
    <path d="M-24 0H255V15H-24ZM27 15v34h16V15m34 0v25h16V15" />
    <path strokeWidth=".4" d={lines(56, i => `M${i * 5 - 20} 0v${i % 5 === 0 ? 9 : 4}`)} />
    <circle cx="138" cy="8" r="23"/><circle cx="138" cy="8" r="19"/>
    <path stroke="#b22d26" d="M138 4v8m-4-4h8"/>
  </g>
);
const net = (
  <g>
    <path opacity=".42" d={lines(14, i => `M-20 ${i * 8}q70 -42 137 -15t148 -9`)}/>
    <path opacity=".35" d={lines(28, i => `M${i * 11 - 45} -10l46 96`)} />
    <path strokeWidth="1.6" strokeLinecap="round" strokeDasharray=".1 10.5" d={lines(13, i => `M-20 ${i * 8}q70 -42 137 -15t148 -9`)}/>
  </g>
);
const motifs = [
  <g opacity=".76">
    <g transform="translate(0 -16) rotate(14)">{ruler}</g>
    <g transform="translate(240 343) rotate(194)">{ruler}</g>
    <path d="M41 142h-8v36h8m166 0h8v-36h-8" strokeWidth="1.2"/>
  </g>,
  <g opacity=".8">{net}<g transform="translate(240 320) rotate(180)">{net}</g></g>,
  <g>
    <path opacity=".27" d={lines(42, i => `M-4 ${i * 9 - 22}c55 ${46 - i} 73 -31 133 -17s65 44 120 11`)}/>
    <circle cx="124" cy="160" r="87" fill="var(--paper)" fillOpacity=".86"/>
    <circle cx="124" cy="160" r="91" strokeDasharray=".6 2.2" strokeWidth="3"/>
  </g>,
  <g transform="rotate(-8 118 160)" strokeWidth="1.2" opacity=".85">
    <path d="M176 131C77 116 2 175 53 189S207 182 200 153Q195 134 149 131" />
    <path d="M175 132Q208 138 202 162T127 193" strokeWidth=".6"/>
  </g>,
  <g transform="translate(120 219)">
    <path opacity=".56" d="M-92 37L0-55l92 92L0 88ZM0-55V88M-92 37H92M0-55l-49 115L92 37M0-55l49 115L-92 37" />
    <circle r="52" strokeDasharray="2 3"/><circle r="64" opacity=".5"/>
    {[[0,-55],[-92,37],[92,37],[0,37],[-49,60],[49,60]].map(([x,y]) => <circle key={x+"-"+y} cx={x} cy={y} r="2.2" fill="currentColor"/>)}
  </g>,
  <g transform="translate(124 222) rotate(-26)" opacity=".78">
    <circle r="83" />
    {Array.from({length: 12}, (_, i) => <ellipse key={i} rx={i * 7} ry="83"/>)}
    <path d={lines(21, i => {
      const y = (i - 10) * 8;
      const x = Math.sqrt(83 ** 2 - y ** 2).toFixed(1);
      return `M-${x} ${y}Q0 ${y + 45 - Math.abs(y) / 2} ${x} ${y}`;
    })}/>
  </g>,
  <g opacity=".7">
    <path d={lines(52, i => `M-8 ${i * 3 + 203} C67 ${300 - i * 3} 131 ${99 + i * 5} 248 ${230 + i * 2}`)} />
    <path strokeWidth="2.3" stroke="#ae3824" d="M88 105q53 5 106-7l-9 6 19-2"/>
  </g>,
  <g>
    <g transform="translate(0 42) rotate(-19)">{ruler}</g>
    <g transform="translate(240 298) rotate(161)">{ruler}</g>
    <path d="M31 139v-12h12m163 0h12v12m0 44v12h-12m-163 0H31v-12" strokeWidth="1.2"/>
  </g>,
];

export function BookCover({ book }: { book: Book }) {
  const number = Number(book.number) || 1;
  const style = (number - 1) % motifs.length;
  const weight = Array.from(book.cover).reduce((n, ch) => n + (ch.charCodeAt(0) < 128 ? .57 : 1), 0);
  const size = Math.min(13.5, Math.max(8.4, (style === 2 ? 55 : 65) / weight));
  return (
    <div aria-hidden="true" className="book-binding">
      <div className={`book-cover print-${style} ${Math.floor((number - 1) / 8) % 2 ? "second-print" : ""}`}>
        <svg className="book-art" viewBox="0 0 240 320" fill="none" stroke="currentColor" strokeWidth=".48">{motifs[style]}</svg>
        <div className="book-type">
          <span>{book.series} · {book.number}</span>
          <b style={{ fontSize: size + "cqw" }}>{book.cover}</b>
          <small>{book.topic}</small>
        </div>
        <i>KnowAI Press</i>
      </div>
    </div>
  );
}

export function BookCard({ book, children }: { book: Book; children?: React.ReactNode }) {
  return (
    <article className="shelf-book">
      <Link to={book.to} data-list-item={book.id} state={{ fromList: true }}>
        <BookCover book={book} />
        <div className="book-caption">{book.number === "MY" ? "我的指令" : `第 ${book.number} 章`}</div>
        <h3>{book.title}</h3>
        <span className="book-topic">{book.topic}</span>
      </Link>
      {children && <div className="book-actions">{children}</div>}
    </article>
  );
}
