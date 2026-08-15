import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** 路由切换时回到页面顶部（SPA 内页跳转不会残留上一个页面的滚动位置） */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
