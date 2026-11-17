import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";
import { reloadOnStaleChunk } from "./utils/chunk";
import { preloadLanyard } from "./utils/preload";
import Home from "./pages/Home";
import Works from "./pages/Works";
import WorkDetail from "./pages/WorkDetail";
import NotFound from "./pages/NotFound";

// 按需拆包：Docs 含 gsap 卡堆动画，BookChapter 含 react-markdown，
// 均为对应路由才加载的独立 chunk，主包保持精简。
// reloadOnStaleChunk：重新部署后旧页面的 hash 文件名失效导致 import 失败时，整页刷新一次拿新版本
const Docs = lazy(reloadOnStaleChunk(() => import("./pages/Docs")));
const BookChapter = lazy(
  reloadOnStaleChunk(() => import("./pages/BookChapter"))
);
const Panorama = lazy(() => import("./pages/Panorama"));
const Prompts = lazy(reloadOnStaleChunk(() => import("./pages/Prompts")));
const AIDaily = lazy(reloadOnStaleChunk(() => import("./pages/AIDaily")));
const AIDailyDetail = lazy(reloadOnStaleChunk(() => import("./pages/AIDailyDetail")));

/**
 * 第一方访问统计信标：路由变化时发一个空图片请求（无 cookie、无第三方脚本），
 * Nginx 把 /_/pv/ 记入独立 pv.log，服务器上用 GoAccess 定期生成报表。
 */
function PageViewBeacon() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (import.meta.env.PROD) {
      new Image().src = `/_/pv${pathname.replace(/\/$/, "")}.gif`;
    }
  }, [pathname]);
  return null;
}

export default function App() {
  // 启动后尽早预取文档页的 3D 分包（~1MB gzip），点击「文档」时不再等下载
  useEffect(() => {
    const warm = () => {
      void preloadLanyard();
    };
    // 首帧渲染完成即开始（不抢首屏），并在 window load 时兜底再触发一次
    const t = setTimeout(warm, 300);
    window.addEventListener("load", warm, { once: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("load", warm);
    };
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageViewBeacon />
      <div className="min-h-screen bg-cream flex flex-col">
        <Nav />
        <main className="flex-1">
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route
                path="/docs"
                element={
                  <Suspense fallback={<div className="min-h-[60vh]" />}>
                    <Docs />
                  </Suspense>
                }
              />
              <Route
                path="/docs/:id"
                element={
                  <Suspense fallback={<div className="min-h-[60vh]" />}>
                    <BookChapter />
                  </Suspense>
                }
              />
              <Route
                path="/panorama"
                element={
                  <Suspense fallback={<div className="min-h-[60vh]" />}>
                    <Panorama />
                  </Suspense>
                }
              />
              <Route path="/works" element={<Works />} />
              <Route path="/works/:id" element={<WorkDetail />} />
              <Route
                path="/prompts"
                element={
                  <Suspense fallback={<div className="min-h-[60vh]" />}>
                    <Prompts />
                  </Suspense>
                }
              />
              <Route
                path="/ai-daily"
                element={
                  <Suspense fallback={<div className="min-h-[60vh]" />}>
                    <AIDaily />
                  </Suspense>
                }
              />
              <Route
                path="/ai-daily/:id"
                element={
                  <Suspense fallback={<div className="min-h-[60vh]" />}>
                    <AIDailyDetail />
                  </Suspense>
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </ErrorBoundary>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
