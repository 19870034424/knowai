const WIKI_BASE = "https://scnbio8zfrdf.feishu.cn/wiki";

interface DocNode {
  title: string;
  token: string;
  children?: DocNode[];
}

const docTree: DocNode[] = [
  {
    title: "Claude 全解析",
    token: "Td1MwssZMiHYrhkVDt2c67u5nw3",
    children: [
      {
        title: "入门基础线",
        token: "R8eHwMMcciPiipkkQLAclhVmn0d",
        children: [
          { title: "NLP · 自然语言处理", token: "AQ3OwUfyriDFqpk9ofucyTUkndh" },
          { title: "Token · 词元", token: "VSI4wcx3piUUtykWWwvc6NdCnDd" },
          { title: "LLM · 大语言模型", token: "JBzLw79RTi0L31kNgNYc8iUgnJd" },
          { title: "Transformer · 神经网络架构", token: "SF5zwoUZBiMIPKkmgzocKl9Un8f" },
          { title: "Attention · 注意力机制", token: "UL45wn3ariZkNdk6tMccevvRnMb" },
          { title: "Multi-Head Attention · 多头注意力", token: "X2g6w6C9oi192SksMolctJFonVf" },
          { title: "Multi-Query Attention · 多查询注意力", token: "GowhwkjGKiQJfDkoaDwcgErsnFb" },
        ],
      },
      {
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
        title: "Memory",
        token: "Mrt0w1HMYiZqWQkgbqacwA6mnEG",
        children: [
          { title: "AI Agent 的记忆架构 —— 从金鱼记忆到数字人格", token: "HFwAwOGdriC3THkN3wLcSUIPndf" },
        ],
      },
      {
        title: "RAG",
        token: "LUyHwRFriiZz8Fk2SElcuBkvnoe",
        children: [
          { title: "RAG", token: "YlvFw8pTGi3D0IkAaqycEb80nXb" },
          { title: "Embedding", token: "VCDYwjID9iAdTxkDhDvcMTMVnFb" },
          { title: "Chunk", token: "Vq7BwBIUgixdGvkXi5ecgHYKnDe" },
          { title: "向量数据库", token: "M87twLGjii7ngjkIUBCcLSfwnqg" },
          { title: "召回与重排", token: "JNJxwd29viepDsk1UAncsKz3n5g" },
          { title: "知识图谱", token: "VOv7w6C4TiXdWikvhjvc813SnFc" },
          { title: "GraphRAG", token: "DCrmwdV45iDel4kHHvecDqafn0b" },
          { title: "模型幻觉", token: "F49kwlELliO0v0kscLJc01gKnci" },
        ],
      },
      {
        title: "Agent",
        token: "IJYqwQGiQiUAkekjYf2c4JdGnUc",
        children: [
          { title: "AI Agent · 智能体", token: "EMuUwNfW4ixtGHkeekBcBIL9nsg" },
          { title: "Agent Loop · 智能体执行循环", token: "HMgZwEZE7idREZkHVbVcrAOenMg" },
          { title: "Function Calling · 函数调用", token: "CdeSwvsX2iy2rkkGS9OcTGnon2c" },
          { title: "MCP · Model Context Protocol", token: "IF2Tw41X9iajAYkWbqOcjetMnLb" },
          { title: "SubAgent · 主 Agent 派的临时工", token: "QjlIwwKUCi5cMukz7sccEIY8naf" },
          { title: "Agent TodoList · 待办清单", token: "NRIiw5A86iJFMTkECrBct0ROnJg" },
          { title: "Agent 运行模式 · 自主权三档", token: "HoT7wEfF2icZtck9WL1cs0vbnEc" },
          { title: "Agent 沙箱 · 安全围栏", token: "KN1RwwDuFiwgznkvGrCcSSBJn1b" },
          { title: "Agent 记忆系统 · 长期记忆", token: "QKQmwu4WSip6fnkG6oGcQfOunmc" },
          { title: "Context Window · 上下文窗口", token: "GZm8wHzE6iYC43k6VRkci4YsnsL" },
          { title: "Multi Agent · 多个 AI 分工干活", token: "SzuawykQCii2SekvrQTcwvcNnsc" },
          { title: "Context Engineering · 上下文工程", token: "QbKgw3PF1id1UGkuAeQcNynMnWb" },
        ],
      },
      { title: "多模态入门", token: "V0jWwo7g4iu6i6kW2NScaA47n7s" },
      { title: "微调认知", token: "E4PJwzSJqi6m1xkDUAkcjWwJnWh" },
      { title: "部署与工程化", token: "DGPDwXj2aiz9OQkn99ZcFrh2n3c" },
    ],
  },
  {
    title: "大模型应用",
    token: "PomQwQQ2JiZvxwk5Httca655n6c",
    children: [
      { title: "如何安装 Claude Code 以及修改模型", token: "GSpowKwVIi8XdWkenNocuF4FnJc" },
      { title: "Claude", token: "GZQIwGc23iRfnJkrEwNcbpMZn7g" },
      {
        title: "Claude Code 使用教程",
        token: "P9H8wmhBFiiiynku6keccuvWnOe",
        children: [
          { title: "Harness Engineering 详解", token: "JpwFwvoPDirXCBkdKjDc9EkLnug" },
        ],
      },
      { title: "什么是 Agent-Skill", token: "X7mHwuNUZifxbdk2Pl7c6XS1nZb" },
      { title: "什么是 MCP", token: "RMu2wjO0Qi185ykDIU1cfyqhnid" },
    ],
  },
];

function DocCard({ title, token }: { title: string; token: string }) {
  return (
    <a
      href={`${WIKI_BASE}/${token}`}
      target="_blank"
      rel="noopener noreferrer"
      className="block aspect-square bg-cream border border-border-light rounded-[12px] p-4 text-[13px] font-semibold text-charcoal no-underline hover:border-charcoal/40 transition-colors flex items-center justify-center text-center leading-snug"
    >
      {title}
    </a>
  );
}

function DocSection({ node, depth = 0 }: { node: DocNode; depth?: number }) {
  if (node.children) {
    return (
      <div>
        <a
          href={`${WIKI_BASE}/${node.token}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`block text-charcoal no-underline hover:opacity-70 transition-opacity mb-2 ${
            depth === 0 ? "text-[15px] font-semibold" : "text-[14px] font-semibold"
          }`}
        >
          {node.title}
        </a>
        <div className="ml-4 pl-4 border-l border-border-light grid grid-cols-2 sm:grid-cols-3 gap-2">
          {node.children.map((child) => (
            <DocSection key={child.token} node={child} depth={depth + 1} />
          ))}
        </div>
      </div>
    );
  }

  return <DocCard title={node.title} token={node.token} />;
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

      <section className="max-w-[880px] mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
          {docTree.map((section) => (
            <div key={section.token} className="bg-cream border border-border-light rounded-[12px] p-6">
              <a
                href={`${WIKI_BASE}/${section.token}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-semibold text-charcoal no-underline hover:opacity-70 transition-opacity"
              >
                {section.title}
              </a>
              <div className="mt-4 ml-1 pl-4 border-l border-border-light flex flex-col gap-2.5">
                {section.children?.map((child) => (
                  <DocSection key={child.token} node={child} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
