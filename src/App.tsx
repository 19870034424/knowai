import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import AIDaily from "./pages/AIDaily";
import Works from "./pages/Works";
import WorkDetail from "./pages/WorkDetail";
import NotFound from "./pages/NotFound";

// 按需拆包：Docs 含 gsap 卡堆动画，BookChapter / AIDailyDetail 含 react-markdown，
// 均为对应路由才加载的独立 chunk，主包保持精简
const Docs = lazy(() => import("./pages/Docs"));
const BookChapter = lazy(() => import("./pages/BookChapter"));
const AIDailyDetail = lazy(() => import("./pages/AIDailyDetail"));

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-cream flex flex-col">
        <Nav />
        <main className="flex-1">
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
            <Route path="/ai-daily" element={<AIDaily />} />
            <Route
              path="/ai-daily/:id"
              element={
                <Suspense fallback={<div className="min-h-[60vh]" />}>
                  <AIDailyDetail />
                </Suspense>
              }
            />
            <Route path="/works" element={<Works />} />
            <Route path="/works/:id" element={<WorkDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
