const WIKI_BASE = "https://scnbio8zfrdf.feishu.cn/wiki";

interface Chapter {
  num: string;
  title: string;
  en: string;
  desc: string;
  count: string;
  token: string;
}

const chapters: Chapter[] = [
  {
    num: "01",
    title: "入门基础线",
    en: "Foundations",
    desc: "从 NLP 到 Transformer，拆解大模型的核心概念",
    count: "7 篇",
    token: "R8eHwMMcciPiipkkQLAclhVmn0d",
  },
  {
    num: "02",
    title: "提示词工程",
    en: "Prompt Engineering",
    desc: "从 Prompt 到思维链，掌握与模型对话的艺术",
    count: "4 篇",
    token: "PA9nwKwaDi3z7hk9I2Mca0B4nZd",
  },
  {
    num: "03",
    title: "Memory",
    en: "Memory Systems",
    desc: "AI Agent 的记忆架构：从金鱼记忆到数字人格",
    count: "1 篇",
    token: "Mrt0w1HMYiZqWQkgbqacwA6mnEG",
  },
  {
    num: "04",
    title: "RAG",
    en: "Retrieval-Augmented Generation",
    desc: "Embedding、向量数据库、召回重排与 GraphRAG",
    count: "8 篇",
    token: "LUyHwRFriiZz8Fk2SElcuBkvnoe",
  },
  {
    num: "05",
    title: "Agent",
    en: "AI Agents",
    desc: "从 Agent Loop 到 Multi Agent，智能体的完整图景",
    count: "12 篇",
    token: "IJYqwQGiQiUAkekjYf2c4JdGnUc",
  },
  {
    num: "06",
    title: "多模态入门",
    en: "Multimodal AI",
    desc: "理解文本之外的 AI 能力：图像、语音与视频",
    count: "1 篇",
    token: "V0jWwo7g4iu6i6kW2NScaA47n7s",
  },
  {
    num: "07",
    title: "微调认知",
    en: "Fine-tuning",
    desc: "从预训练到微调，模型定制化的关键认知",
    count: "1 篇",
    token: "E4PJwzSJqi6m1xkDUAkcjWwJnWh",
  },
  {
    num: "08",
    title: "部署与工程化",
    en: "Deployment & Engineering",
    desc: "从开发到生产，模型落地的工程实践",
    count: "1 篇",
    token: "DGPDwXj2aiz9OQkn99ZcFrh2n3c",
  },
  {
    num: "09",
    title: "大模型应用",
    en: "Applied LLM",
    desc: "Claude Code 安装、使用教程与开发工具链",
    count: "5 篇",
    token: "PomQwQQ2JiZvxwk5Httca655n6c",
  },
];

export default function Docs() {
  return (
    <div>
      <section className="text-center pt-[80px] pb-12 px-6">
        <h1 className="text-[48px] font-semibold text-charcoal leading-tight tracking-[-0.025em] m-0 mb-3">
          文档
        </h1>
        <p className="text-lg text-muted m-0">大模型应用开发知识体系</p>
      </section>

      <section className="max-w-[960px] mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {chapters.map((ch) => (
            <a
              key={ch.num}
              href={`${WIKI_BASE}/${ch.token}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-cream border border-border-light rounded-[16px] p-6 no-underline hover:border-charcoal/40 transition-colors flex flex-col"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-[28px] font-semibold text-charcoal/15 tabular-nums leading-none">
                  {ch.num}
                </span>
                <span className="text-[11px] text-muted px-2.5 py-1 rounded-full border border-border-light">
                  {ch.count}
                </span>
              </div>
              <h3 className="text-[17px] font-semibold text-charcoal m-0 mb-1 group-hover:text-charcoal/70 transition-colors">
                {ch.title}
              </h3>
              <p className="text-[12px] text-muted m-0 mb-3">{ch.en}</p>
              <p className="text-[13px] text-muted/70 leading-relaxed m-0 mt-auto">
                {ch.desc}
              </p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
