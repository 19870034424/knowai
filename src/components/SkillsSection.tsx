const directions = [
  { num: "01", title: "Agent 开发", desc: "上下文、工具、记忆，构建能自主规划执行的智能体" },
  { num: "02", title: "上下文工程", desc: "提示工程、上下文结构、分层压缩" },
  { num: "03", title: "RAG 与记忆", desc: "分块、嵌入、混合检索的完整管道" },
  { num: "04", title: "模型微调", desc: "SFT / RL，后训练三阶段" },
  { num: "05", title: "评估", desc: "LLM-as-a-Judge、可观测性、统计显著性" },
  { num: "06", title: "多智能体协作", desc: "协作拓扑、上下文共享、Agent 社会" },
];

export default function SkillsSection() {
  return (
    <section className="max-w-[1200px] mx-auto px-6 py-24 border-t border-border-light">
      <h2 className="text-[28px] sm:text-[32px] md:text-[40px] font-semibold text-charcoal leading-tight tracking-[-0.02em] m-0 mb-2">
        专注方向
      </h2>
      <p className="text-base text-muted m-0 mb-10">我长期投入的六个方向</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {directions.map(({ num, title, desc }) => (
          <div
            key={num}
            className="bg-cream border border-border-light rounded-[16px] p-6 transition-colors hover:border-charcoal/40"
          >
            <span className="text-[12px] text-muted tracking-[0.14em]">{num}</span>
            <h3 className="text-[18px] font-semibold text-charcoal m-0 mt-3 mb-1.5">{title}</h3>
            <p className="text-[14px] text-muted leading-relaxed m-0">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
