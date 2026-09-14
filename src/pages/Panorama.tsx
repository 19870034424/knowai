import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import SplitTextTitle from "../components/SplitTextTitle";
import Reveal from "../components/Reveal";
import usePageTitle from "../hooks/usePageTitle";

/** 技术层级与关键概念（静态策展内容，与站点系列主题对应） */
const LAYERS: {
  num: string;
  title: string;
  en: string;
  desc: string;
  items: { name: string; desc: string }[];
}[] = [
  {
    num: "01",
    title: "基础与预训练",
    en: "PRETRAINING",
    desc: "一切从这里开始：把海量文本压缩成一个会「接话」的神经网络",
    items: [
      { name: "Transformer", desc: "注意力驱动的现代大模型基石架构" },
      { name: "Scaling Laws", desc: "数据、参数与算力的增长规律" },
      { name: "Tokenization", desc: "把文本切成模型可读的最小单元" },
      { name: "数据工程", desc: "清洗、去重与配比决定模型上限" },
      { name: "混合专家 MoE", desc: "稀疏激活：参数大而推理算力省" },
    ],
  },
  {
    num: "02",
    title: "对齐与后训练",
    en: "POST-TRAINING",
    desc: "让「会接话」的模型变成「会做事」的助手",
    items: [
      { name: "SFT 监督微调", desc: "用高质量示范教模型按规矩做事" },
      { name: "RLHF", desc: "人类反馈强化学习，对齐人的偏好" },
      { name: "DPO", desc: "免奖励模型的直接偏好优化" },
      { name: "奖励模型", desc: "给回答打分，驱动强化学习闭环" },
      { name: "知识蒸馏", desc: "把大模型能力压缩进小模型" },
    ],
  },
  {
    num: "03",
    title: "提示与上下文工程",
    en: "CONTEXT ENGINEERING",
    desc: "上下文是 Agent 的第一性约束：模型只能基于它看到的信息做决策",
    items: [
      { name: "系统提示词", desc: "定义 Agent 的身份、规则与流程" },
      { name: "Few-shot 示例", desc: "少量高质量示范显著提升效果" },
      { name: "KV Cache", desc: "前缀缓存：降延迟也降成本" },
      { name: "上下文压缩", desc: "历史太长时的分层取舍艺术" },
      { name: "Agent Skills", desc: "按需加载的能力包与渐进式披露" },
    ],
  },
  {
    num: "04",
    title: "记忆与知识",
    en: "MEMORY & RAG",
    desc: "让 Agent 跨会话记住你，并随时查阅它没学过的知识",
    items: [
      { name: "RAG", desc: "检索增强生成：外挂一个知识库" },
      { name: "Embedding", desc: "语义向量化，让相似度可计算" },
      { name: "混合检索", desc: "向量 + 关键词双路召回融合" },
      { name: "重排序 Rerank", desc: "精排：把最相关的知识排到最前" },
      { name: "知识图谱", desc: "超越扁平文本的结构化知识组织" },
    ],
  },
  {
    num: "05",
    title: "工具与智能体",
    en: "TOOLS & AGENT",
    desc: "工具是 Agent 的手脚，规划是它的大脑皮层",
    items: [
      { name: "Function Calling", desc: "让模型学会调用外部工具" },
      { name: "MCP 协议", desc: "工具与数据源的开放连接协议" },
      { name: "ReAct 循环", desc: "思考 → 行动 → 观察的迭代" },
      { name: "多 Agent 协作", desc: "上下文共享与协作拓扑设计" },
      { name: "Computer Use", desc: "操控图形界面完成真实任务" },
    ],
  },
  {
    num: "06",
    title: "推理与解码",
    en: "REASONING",
    desc: "从「背答案」到「一步步想」：推理能力与推理成本的两个前沿",
    items: [
      { name: "思维链 CoT", desc: "让模型分步推理再下结论" },
      { name: "流式输出", desc: "首 token 延迟与打字机体验" },
      { name: "投机解码", desc: "小模型打草稿、大模型验证" },
      { name: "量化与蒸馏", desc: "更小、更快、更便宜地部署" },
      { name: "推理服务化", desc: "vLLM 等框架的吞吐优化" },
    ],
  },
  {
    num: "07",
    title: "多模态与实时",
    en: "MULTIMODAL",
    desc: "从文本走向声音、画面与实时世界",
    items: [
      { name: "视觉理解", desc: "看懂图像、文档与软件界面" },
      { name: "语音三范式", desc: "级联、端到端与全双工的取舍" },
      { name: "实时交互", desc: "流式感知与低延迟对话" },
      { name: "机器人操作", desc: "从对话走向真实世界控制" },
    ],
  },
  {
    num: "08",
    title: "评估与工程",
    en: "EVALUATION",
    desc: "没有评估就没有迭代：可验证性是一切改进的前提",
    items: [
      { name: "LLM-as-a-Judge", desc: "用模型评模型，规模化质检" },
      { name: "基准与数据集", desc: "任务数据集决定评估上限" },
      { name: "统计显著性", desc: "别被随机波动骗了" },
      { name: "可观测性", desc: "轨迹、成本与延迟的全链路监控" },
      { name: "仿真与消融", desc: "用模拟环境做归因和 AB 实验" },
    ],
  },
];

const itemCount = LAYERS.reduce((n, l) => n + l.items.length, 0);

export default function Panorama() {
  usePageTitle("大模型技术全景图");
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-border-light bg-cream">
        <div className="max-w-[1040px] mx-auto px-6 pt-14 md:pt-16 pb-12 md:pb-14">
          <Reveal>
            <div className="flex items-center justify-between mb-5 text-[11px] text-muted tracking-[0.18em]">
              <span>KNOWAI · 全景图</span>
              <span className="hidden sm:inline">{LAYERS.length} LAYERS · {itemCount} CONCEPTS</span>
            </div>
          </Reveal>
          <SplitTextTitle
            text="大模型技术全景图"
            className="text-[clamp(38px,5.6vw,68px)] font-semibold text-charcoal leading-[1.08] tracking-[-0.025em] m-0 mb-4"
            stagger={0.035}
            duration={0.85}
          />
          <Reveal delay={120}>
            <p className="text-[15px] md:text-base text-muted leading-relaxed max-w-[560px] m-0">
              一张图看懂大模型技术的整片大陆：从预训练到 Agent 的八个层级、
              {" "}{itemCount} 个关键概念，以及它们之间的关系。
            </p>
          </Reveal>
        </div>
      </section>

      {/* 分层图 */}
      <section className="max-w-[1040px] mx-auto px-6 py-12 md:py-14">
        {LAYERS.map((layer) => (
          <div key={layer.num} className="mb-11 last:mb-0">
            <Reveal>
              <div className="flex items-baseline gap-3 mb-1.5 flex-wrap">
                <span className="text-[13px] font-semibold text-charcoal tabular-nums">
                  {layer.num}
                </span>
                <h2 className="text-[20px] md:text-[22px] font-semibold text-charcoal tracking-[-0.01em] m-0">
                  {layer.title}
                </h2>
                <span className="text-[10px] tracking-[0.2em] text-muted">{layer.en}</span>
              </div>
              <p className="text-[13px] text-muted leading-relaxed m-0 mb-5">{layer.desc}</p>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {layer.items.map((item, i) => (
                <Reveal key={item.name} delay={(i % 3) * 55}>
                  <div className="group h-full bg-cream border border-border-light rounded-[12px] px-4 py-3.5 hover:border-charcoal/40 transition-colors">
                    <p className="text-[14.5px] font-semibold text-charcoal m-0 mb-1 leading-snug">
                      {item.name}
                    </p>
                    <p className="text-[12.5px] text-muted leading-relaxed m-0">{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        ))}

        {/* 收尾 */}
        <Reveal>
          <div className="mt-12 border-t border-border-light pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[13px] text-muted m-0 leading-relaxed">
              每个概念在《AI Agent 构建指南》里都有对应篇章展开。
            </p>
            <Button onClick={() => navigate("/docs/01")}>从篇一开始读</Button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
