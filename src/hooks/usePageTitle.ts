import { useEffect } from "react";

const DEFAULT_TITLE = "KnowAI · 驾驭大模型，构建智能体";

/** 按路由设置 document.title；不传参时恢复站点默认标题 */
export default function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · KnowAI` : DEFAULT_TITLE;
  }, [title]);
}
