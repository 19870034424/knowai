import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { initTheme } from "./hooks/useTheme";
import "./entry.css";

// 兼容旧站发出的栏目链接。
const legacyPaths: Record<string, string> = {
  "/ai-daily": "/ai-daily",
  "/prompts": "/ai-prompts",
  "/works": "/ai-application",
  "/docs": "/",
};
const oldPath = window.location.pathname.replace(/\/+$/, "");
if (oldPath && !window.location.hash.startsWith("#/")) {
  const next = legacyPaths[oldPath] || (oldPath.startsWith("/ai-daily/") ? "/ai-daily" : "/");
  window.history.replaceState(null, "", "/#" + next);
}
initTheme();

const root = ReactDOM.createRoot(document.getElementById("root")!);
root.render(<App />);
