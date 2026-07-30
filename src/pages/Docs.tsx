const WIKI = "https://scnbio8zfrdf.feishu.cn/wiki";

interface DocItem {
  title: string;
  token: string;
}

interface Chapter {
  num: string;
  title: string;
  token: string;
  children: DocItem[];
}

const chapters: Chapter[] = [
  {
    num: "01",
    title: "入门基础线",
    token: "R8eHwMMcciPiipkkQLAclhVmn0d",
    children: [
      { title: "NLP · 自然语言处理", token: "AQ3OwUfyriDFqpk9ofucyTUkndh" },
      { title: "Token · 词元", token: "VSI4wcx3piUUtykWWwvc6NdCnDd" },
      { title: "LLM · 大语言模型", token: "JBzLw79RTi0L31kNgNYc8iUgnJd" },
      { title: "Transformer · 神经网络架构", token: "SF5zwoUZBiMIPKkmgzocKl9Un8f" },
      { title: "Attention · 注意力机制", token: "UL45wn3ariZkNdk6tMccevvRnMb" },
      { title: "Multi-Head Attention", token: "X2g6w6C9oi192SksMolctJFonVf" },
      { title: "Multi-Query Attention", token: "GowhwkjGKiQJfDkoaDwcgErsnFb" },
    ],
  },
  {
    num: "02",
    title: "提示词工程",
    token: "PA9nwKwaDi3z7hk9I2Mca0B4nZd",
    children: [
      { title: "Prompt · 提示词", token: "OQwswOFNZiXGhok1xo4c7Dj6nyb" },
      { title: "System Prompt · 系统提示词", token: "Yo8IwxHFkijMBrkQPrpcodVNnTd" },
      { title: "Few-Shot · 给模型几个示例", token: "PgtqwWmTsinUq4kbhlTcF4IJnuf" },
      { title: "Chain of Thought · 思维链", token: "KrB5w4XUKiQSthkCxNKcVLCPn2f" },
    ],
  },
  {
    num: "03",
    title: "Memory",
    token: "Mrt0w1HMYiZqWQkgbqacwA6mnEG",
    children: [
      { title: "AI Agent 的记忆架构", token: "HFwAwOGdriC3THkN3wLcSUIPndf" },
    ],
  },
  {
    num: "04",
    title: "RAG",
    token: "LUyHwRFriiZz8Fk2SElcuBkvnoe",
    children: [
      { title: "RAG 概述", token: "YlvFw8pTGi3D0IkAaqycEb80nXb" },
      { title: "Embedding", token: "VCDYwjID9iAdTxkDhDvcMTMVnFb" },
      { title: "Chunk 分块策略", token: "Vq7BwBIUgixdGvkXi5ecgHYKnDe" },
      { title: "向量数据库", token: "M87twLGjii7ngjkIUBCcLSfwnqg" },
      { title: "召回与重排", token: "JNJxwd29viepDsk1UAncsKz3n5g" },
      { title: "知识图谱", token: "VOv7w6C4TiXdWikvhjvc813SnFc" },
      { title: "GraphRAG", token: "DCrmwdV45iDel4kHHvecDqafn0b" },
      { title: "模型幻觉", token: "F49kwlELliO0v0kscLJc01gKnci" },
    ],
  },
  {
    num: "05",
    title: "Agent",
    token: "IJYqwQGiQiUAkekjYf2c4JdGnUc",
    children: [
      { title: "AI Agent · 智能体", token: "EMuUwNfW4ixtGHkeekBcBIL9nsg" },
      { title: "Agent Loop · 执行循环", token: "HMgZwEZE7idREZkHVbVcrAOenMg" },
      { title: "Function Calling", token: "CdeSwvsX2iy2rkkGS9OcTGnon2c" },
      { title: "MCP · Model Context Protocol", token: "IF2Tw41X9iajAYkWbqOcjetMnLb" },
      { title: "SubAgent", token: "QjlIwwKUCi5cMukz7sccEIY8naf" },
      { title: "Agent TodoList", token: "NRIiw5A86iJFMTkECrBct0ROnJg" },
      { title: "Agent 运行模式", token: "HoT7wEfF2icZtck9WL1cs0vbnEc" },
      { title: "Agent 沙箱 · 安全围栏", token: "KN1RwwDuFiwgznkvGrCcSSBJn1b" },
      { title: "Agent 记忆系统", token: "QKQmwu4WSip6fnkG6oGcQfOunmc" },
      { title: "Context Window", token: "GZm8wHzE6iYC43k6VRkci4YsnsL" },
      { title: "Multi Agent", token: "SzuawykQCii2SekvrQTcwvcNnsc" },
      { title: "Context Engineering", token: "QbKgw3PF1id1UGkuAeQcNynMnWb" },
    ],
  },
  {
    num: "06",
    title: "多模态入门",
    token: "V0jWwo7g4iu6i6kW2NScaA47n7s",
    children: [
      { title: "多模态入门", token: "V0jWwo7g4iu6i6kW2NScaA47n7s" },
    ],
  },
  {
    num: "07",
    title: "微调认知",
    token: "E4PJwzSJqi6m1xkDUAkcjWwJnWh",
    children: [
      { title: "微调认知", token: "E4PJwzSJqi6m1xkDUAkcjWwJnWh" },
    ],
  },
  {
    num: "08",
    title: "部署与工程化",
    token: "DGPDwXj2aiz9OQkn99ZcFrh2n3c",
    children: [
      { title: "部署与工程化", token: "DGPDwXj2aiz9OQkn99ZcFrh2n3c" },
    ],
  },
  {
    num: "09",
    title: "大模型应用",
    token: "PomQwQQ2JiZvxwk5Httca655n6c",
    children: [
      { title: "安装 Claude Code 及修改模型", token: "GSpowKwVIi8XdWkenNocuF4FnJc" },
      { title: "Claude 基础", token: "GZQIwGc23iRfnJkrEwNcbpMZn7g" },
      { title: "Claude Code 使用教程", token: "P9H8wmhBFiiiynku6keccuvWnOe" },
      { title: "什么是 Agent-Skill", token: "X7mHwuNUZifxbdk2Pl7c6XS1nZb" },
      { title: "什么是 MCP", token: "RMu2wjO0Qi185ykDIU1cfyqhnid" },
    ],
  },
];

function DocCard({ title, token, num }: { title: string; token: string; num: number }) {
  return (
    <a
      href={`${WIKI}/${token}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group bg-cream border border-border-light rounded-[16px] p-5 no-underline hover:border-charcoal/40 transition-colors flex flex-col"
    >
      <span className="text-[28px] font-semibold text-charcoal/12 tabular-nums leading-none mb-3">
        {num.toString().padStart(2, "0")}
      </span>
      <h4 className="text-[15px] font-semibold text-charcoal leading-snug m-0 group-hover:text-charcoal/70 transition-colors">
        {title}
      </h4>
    </a>
  );
}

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
        <div className="flex flex-col">
          {chapters.map((ch) => (
            <div key={ch.num} className="pb-12 border-b border-border-light last:border-b-0 last:pb-0">
              {/* 章节标题 */}
              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-[13px] font-semibold text-charcoal/25 tabular-nums">
                  {ch.num}
                </span>
                <a
                  href={`${WIKI}/${ch.token}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[20px] font-semibold text-charcoal no-underline hover:opacity-70 transition-opacity"
                >
                  {ch.title}
                </a>
                <span className="text-[11px] text-muted ml-auto">
                  {ch.children.length} 篇
                </span>
              </div>

              {/* 子文档卡片 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {ch.children.map((doc, i) => (
                  <DocCard key={doc.token} title={doc.title} token={doc.token} num={i + 1} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
