export interface DocArticle {
  id: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  body: string;
}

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
  { key: "model", label: "模型发布", icon: "🚀" },
  { key: "product", label: "产品更新", icon: "📦" },
  { key: "industry", label: "行业动态", icon: "📊" },
  { key: "safety", label: "安全/对齐", icon: "🛡️" },
  { key: "research", label: "论文研究", icon: "📄" },
  { key: "tools", label: "工具教程", icon: "🔧" },
] as const;

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: string;
  tags: string[];
  featured: boolean;
  image: string;
}

export const siteConfig = {
  name: "Your Name",
  title: "你好，我是 [你的名字]",
  subtitle: "技术 · AI · 创作 — 探索与分享",
  about: "热爱技术与创作，专注于 AI 应用开发和产品设计。目前在探索大语言模型的实际应用场景，同时维护自己的技术博客和开源项目。在这里记录学习、思考和作品。",
};
