export interface DailyEntry {
  id: string;
  issue: number;
  date: string;
  title: string;
  excerpt: string;
  tags: string[];
  body: string;
  category: "model" | "product" | "industry" | "safety" | "research" | "tools";
  isHot: boolean;
  hotScore?: number;
  sources?: { name: string; url: string }[];
  editorComment?: string;
}

export const CATEGORIES = [
  { key: "model", label: "模型发布" },
  { key: "product", label: "产品更新" },
  { key: "industry", label: "行业动态" },
  { key: "safety", label: "安全/对齐" },
  { key: "research", label: "论文研究" },
  { key: "tools", label: "工具教程" },
] as const;

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: string;
  tags: string[];
  image: string;
  /** 站内静态项目介绍页（public/ 下）；配置后「查看详情」直接新标签页打开它 */
  introUrl?: string;
  links?: {
    demo?: string;
    source?: string;
  };
}

/**
 * 章节学习资料：动态列表，长度不限。
 * 传什么显示什么——后续新增 PPT / 视频 / 文档时往数组里加一条即可。
 */
export interface ChapterResource {
  /** 资源类型，决定图标（doc 为通用文档兜底） */
  kind: "ppt" | "video" | "article" | "code" | "doc";
  label: string;
  desc?: string;
  url: string;
  /** true = 新标签页打开；缺省 = 站内路由跳转 */
  external?: boolean;
}

export interface BookChapter {
  num: string;
  title: string;
  page: number;
  summary: string;
  /** 弹窗左栏的阅读指南；缺省时退回 summary */
  guide?: string;
  resources?: ChapterResource[];
}

export const siteConfig = {
  name: "KnowAI",
  title: "KnowAI",
  tagline: "驾驭大模型，构建智能体",
  subtitle: "从 0 到 Agent 开发全链路，覆盖上下文工程、RAG、工具调用、记忆、微调、评估与多智能体协作，每日追踪大模型前沿",
  about: "热爱技术与创作，专注于 AI 应用开发和产品设计。目前在探索大语言模型的实际应用场景，同时维护自己的技术博客和开源项目。在这里记录学习、思考和作品。",
  icp: "蒙ICP备2026008389号-1",
};
