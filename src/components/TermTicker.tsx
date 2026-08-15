import type { CSSProperties } from "react";

// AI 行业专业名词，从右往左无缝滚动
const TERMS = [
  "大语言模型",
  "RAG 检索增强生成",
  "AI Agent 智能体",
  "Transformer",
  "指令微调 SFT",
  "RLHF 强化学习",
  "提示工程",
  "多模态",
  "向量检索",
  "知识图谱",
  "Function Calling",
  "MCP 模型上下文协议",
  "注意力机制",
  "扩散模型",
  "知识蒸馏",
  "混合专家 MoE",
  "思维链 CoT",
  "AI 对齐 Alignment",
  "Embedding 词嵌入",
  "多智能体协作",
];

export default function TermTicker() {
  // 复制一份实现无缝循环（与 index.css 的 marquee 动画 -50% 对应）
  const doubled = [...TERMS, ...TERMS];

  return (
    <div className="border-y border-border-light bg-cream/70 py-3.5 overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_5%,black_95%,transparent_100%)]">
      <div
        className="flex items-center whitespace-nowrap animate-marquee hover:[animation-play-state:paused]"
        style={{ "--scroll-duration": "48s" } as CSSProperties}
      >
        {doubled.map((term, i) => (
          <span key={i} className="flex items-center" aria-hidden={i >= TERMS.length}>
            <span className="px-6 text-[15px] font-medium text-charcoal/60 tracking-wide">
              {term}
            </span>
            <span className="w-1 h-1 rounded-full bg-charcoal/20" />
          </span>
        ))}
      </div>
    </div>
  );
}
