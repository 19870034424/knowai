import React from "react";

type Importer = () => Promise<{ default: React.ComponentType<any> }>;

const loaders: Record<string, Importer> = {
  "/ai-knowledge": () => import("../pages/AIKnowledge"),
  "/ai-knowledge/:id": () => import("../pages/AIKnowledgeDetail"),
  "/ai-article": () => import("../pages/AIArticles"),
  "/ai-article/:id": () => import("../pages/AIArticleDetail"),
  "/ai-prompts": () => import("../pages/AIPrompts"),
  "/ai-prompts/methodology": () => import("../pages/PromptMethodology"),
  "/ai-prompts/:id": () => import("../pages/AIPromptDetail"),
  "/ai-application": () => import("../pages/Works"),
  "/ai-daily": () => import("../pages/AIDaily"),
  "/ai-daily/:date": () =>
    import("../components/daily/DailyDetail").then((m) => ({
      default: m.DailyDetail,
    })),
};

const prefetched = new Set<string>();

/** 鼠标悬停/聚焦导航项时提前静默拉取对应路由 chunk，实现点击秒开 */
export function prefetchRoute(path: string): void {
  const loader = loaders[path];
  if (!loader || prefetched.has(path)) return;
  prefetched.add(path);
  loader().catch(() => {
    prefetched.delete(path);
  });
}

export const AIKnowledge = React.lazy(loaders["/ai-knowledge"]);
export const AIKnowledgeDetail = React.lazy(loaders["/ai-knowledge/:id"]);
export const AIArticles = React.lazy(loaders["/ai-article"]);
export const AIArticleDetail = React.lazy(loaders["/ai-article/:id"]);
export const AIPrompts = React.lazy(loaders["/ai-prompts"]);
export const PromptMethodology = React.lazy(loaders["/ai-prompts/methodology"]);
export const AIPromptDetail = React.lazy(loaders["/ai-prompts/:id"]);
export const Works = React.lazy(loaders["/ai-application"]);
export const AIDaily = React.lazy(loaders["/ai-daily"]);
export const DailyDetail = React.lazy(loaders["/ai-daily/:date"]);
