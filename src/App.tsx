import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";
import { reloadOnStaleChunk } from "./utils/chunk";
import Home from "./pages/Home";
import Prompts from "./pages/Prompts";
import Works from "./pages/Works";
import WorkDetail from "./pages/WorkDetail";
import NotFound from "./pages/NotFound";

const Docs = lazy(reloadOnStaleChunk(() => import("./pages/Docs")));
const BookChapter = lazy(
  reloadOnStaleChunk(() => import("./pages/BookChapter"))
);
const Panorama = lazy(() => import("./pages/Panorama"));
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

function PageLoading() {
  return (
    <p className="mx-auto max-w-[880px] px-6 pt-24 pb-20 text-sm text-muted md:pt-28" role="status">
      页面加载中…
    </p>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageViewBeacon />
      <div className="min-h-screen bg-cream flex flex-col">
        <Nav />
        <main className="flex-1">
          <ErrorBoundary>
            <Suspense fallback={<PageLoading />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/docs" element={<Docs />} />
                <Route path="/docs/:id" element={<BookChapter />} />
                <Route path="/panorama" element={<Panorama />} />
                <Route path="/works" element={<Works />} />
                <Route path="/works/:id" element={<WorkDetail />} />
                <Route path="/prompts" element={<Prompts />} />
                <Route path="/ai-daily" element={<AIDaily />} />
                <Route path="/ai-daily/:id" element={<AIDailyDetail />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
