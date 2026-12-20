/**
 * 应用主组件
 * 首页、知视目录和作品随入口加载，其余栏目按路由加载。
 * 适配 LeiBox 固定 56px 顶栏：首页自带通顶 Hero 留白，子页面自动补齐 pt-14 避免遮挡
 */

import React, { useEffect } from "react";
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
import AIKnowledge from "./pages/AIKnowledge";
import Works from "./pages/Works";
import { RouteBoundary } from "./routes/RouteBoundary";
import {
  AIKnowledgeDetail,
  AIArticles,
  AIArticleDetail,
  AIDaily,
  DailyDetail,
  AIPrompts,
  PromptMethodology,
  AIPromptDetail,
} from "./routes/lazyPages";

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
        {/* 切换路径时卸载旧页面，避免隐藏的首页继续触发白色导航样式。 */}
        <RouteBoundary key={location.pathname}>
          <Routes>
            <Route path="/" element={<StartPage />} />
            <Route path="/ai-knowledge" element={<AIKnowledge />} />
            <Route path="/ai-knowledge/:id" element={<AIKnowledgeDetail />} />
            <Route path="/ai-article" element={<AIArticles />} />
            <Route path="/ai-article/:id" element={<AIArticleDetail />} />
            <Route path="/ai-prompts" element={<AIPrompts />} />
            <Route path="/ai-prompts/:collection/:bookId" element={<AIPrompts />} />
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
        </RouteBoundary>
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
