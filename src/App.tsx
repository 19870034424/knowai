/**
 * 应用主组件
 * 路由级代码拆分（React.lazy + Suspense）—— 首屏仅加载 Home，子页面按需加载 + 导航悬停预取
 * 适配 LeiBox 固定 56px 顶栏：首页自带通顶 Hero 留白，子页面自动补齐 pt-14 避免遮挡
 */

import React, { Suspense, useEffect } from "react";
import {
  HashRouter as Router,
  Navigate,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Header from "./components/Header";
import { CommandPalette } from "./components/CommandPalette";
import Home from "./pages/Home";
import {
  AIKnowledge,
  AIKnowledgeDetail,
  AIArticles,
  AIArticleDetail,
  Works,
  AIDaily,
  DailyDetail,
  AIPrompts,
  PromptMethodology,
  AIPromptDetail,
} from "./routes/lazyPages";

const RouteFallback: React.FC = () => (
  <div
    className="fixed inset-x-0 top-14 z-40 h-[2px] overflow-hidden bg-transparent pointer-events-none"
    aria-hidden="true"
  >
    <div className="h-full w-1/3 bg-ink/70 animate-route-progress" />
  </div>
);

// 方案选择保留在 # 之前，进入站内详情再返回时仍是同一版首页。
const edition = new URLSearchParams(window.location.search).get("design");
const StartPage = edition === "a" ? React.lazy(() => import("./pages/editions/Journal"))
  : edition === "b" ? React.lazy(() => import("./pages/editions/Studio"))
  : edition === "c" ? React.lazy(() => import("./pages/editions/Index"))
  : Home;

const AppShell: React.FC = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  // 路由切换时回到顶部，保证阅读连贯
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-cream text-ink" data-edition={isHome && StartPage !== Home ? edition : undefined}>
      <Header />
      <CommandPalette />
      <main className={`flex flex-1 flex-col ${isHome ? "" : "pt-14"}`}>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<StartPage />} />
            <Route path="/ai-knowledge" element={<AIKnowledge />} />
            <Route path="/ai-knowledge/:id" element={<AIKnowledgeDetail />} />
            <Route path="/ai-article" element={<AIArticles />} />
            <Route path="/ai-article/:id" element={<AIArticleDetail />} />
            <Route path="/ai-prompts" element={<AIPrompts />} />
            <Route
              path="/ai-prompts/methodology"
              element={<PromptMethodology />}
            />
            <Route path="/ai-prompts/:id" element={<AIPromptDetail />} />
            <Route path="/ai-application" element={<Works />} />
            <Route path="/ai-application/*" element={<Navigate to="/ai-application" replace />} />
            <Route path="/ai-daily" element={<AIDaily />} />
            <Route path="/ai-daily/:date" element={<DailyDetail />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AppShell />
    </Router>
  );
};

export default App;
