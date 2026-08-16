const directions = [
  { num: "01", title: "Agent 开发", desc: "上下文、工具、记忆，构建能自主规划执行的智能体" },
  { num: "02", title: "上下文工程", desc: "提示工程、上下文结构、分层压缩" },
  { num: "03", title: "RAG 与记忆", desc: "分块、嵌入、混合检索的完整管道" },
  { num: "04", title: "模型微调", desc: "SFT / RL，后训练三阶段" },
  { num: "05", title: "评估", desc: "LLM-as-a-Judge、可观测性、统计显著性" },
  { num: "06", title: "多智能体协作", desc: "协作拓扑、上下文共享、Agent 社会" },
];

// 专注方向：奶油色区段背景，同色卡片 + 黑线描边
export default function SkillsSection() {
  return (
    <section className="bg-cream py-[100px]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col gap-3 mb-12">
          <h2 className="text-[28px] sm:text-[32px] md:text-[40px] font-bold text-charcoal leading-tight tracking-[-0.02em] m-0">
            专注方向
          </h2>
          <p className="text-base text-ink-secondary m-0">我长期投入的六个方向</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {directions.map(({ num, title, desc }) => (
            <div
              key={num}
              className="flex flex-col gap-2.5 bg-cream border border-charcoal/40 rounded-[20px] p-6 transition-all duration-300 hover:-translate-y-0.5"
            >
              <span className="text-[12px] font-medium text-ink-tertiary tracking-[0.14em]">{num}</span>
              <h3 className="text-[18px] font-semibold text-charcoal m-0">{title}</h3>
              <p className="text-[14px] text-ink-secondary leading-relaxed m-0">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
