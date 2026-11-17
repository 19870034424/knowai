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
 * 篇目配套资料：弹窗右栏的动态列表。
 * kind 决定图标；external: true 表示新窗口打开（PPT / 外链视频等），缺省为站内路由跳转。
 */
export interface GuideResource {
  kind: "article" | "ppt" | "video" | "code" | "doc";
  label: string;
  desc?: string;
  url: string;
  external?: boolean;
}

/**
 * 《AI Agent 构建指南》单篇条目（目录数据来自飞书系列文档）。
 * 正文文件为 src/data/book/build-guide-NN.md（NN = num），存在即视为已上线。
 */
export interface GuideArticle {
  /** 篇号（两位数字，对应路由 /docs/:num 与 build-guide-NN.md） */
  num: string;
  /** 中文篇号（篇一 ~ 篇卅六，与系列目录一致） */
  cn: string;
  title: string;
  /** 弹窗左栏导读（可选）；由 content.ts 根据 build-guide-NN.md 是否存在自动标记 */
  summary?: string;
  published?: boolean;
  /** 配套资料（讲义 / 视频 / 代码等），弹窗右栏展示 */
  resources?: GuideResource[];
}

/** 系列的组成部分（目录分组） */
export interface GuidePart {
  num: string;
  title: string;
  articles: GuideArticle[];
}

export const siteConfig = {
  name: "KnowAI",
  title: "KnowAI",
  tagline: "驾驭大模型，构建智能体",
  subtitle: "从 0 到 Agent 开发全链路，覆盖上下文工程、RAG、工具调用、记忆、微调、评估与多智能体协作",
  about: "热爱技术与创作，专注于 AI 应用开发和产品设计。目前在探索大语言模型的实际应用场景，同时维护自己的技术博客和开源项目。在这里记录学习、思考和作品。",
  icp: "蒙ICP备2026008389号-1",
};
