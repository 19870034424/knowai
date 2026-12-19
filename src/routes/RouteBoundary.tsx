import React, { Suspense, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { RefreshCw } from "lucide-react";

function Recovery({ failed }: { failed: boolean }) {
  return (
    <div role={failed ? "alert" : "status"} className="px-5 py-24 text-center">
      <h2 className="text-xl font-semibold">{failed ? "页面加载失败" : "页面加载时间较长"}</h2>
      <p className="mt-3 text-sm text-ink-secondary">
        {failed ? "请检查网络连接，或刷新页面获取最新版本。" : "仍在等待页面资源。你可以继续等待，也可以重新加载。"}
      </p>
      <div className="mt-6 flex items-center justify-center gap-5 text-sm">
        <button type="button" onClick={() => window.location.reload()}
          className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-cream">
          <RefreshCw size={15} aria-hidden />重新加载
        </button>
        <Link to="/" className="underline underline-offset-4">返回首页</Link>
      </div>
    </div>
  );
}

export function RouteLoading({ label = "页面" }: { label?: string }) {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setSlow(true), 8000);
    return () => window.clearTimeout(timer);
  }, []);
  if (slow) return <Recovery failed={false} />;
  return (
    <div role="status" className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
      <div className="fixed inset-x-0 top-14 z-40 h-[2px] overflow-hidden" aria-hidden>
        <div className="h-full w-1/3 bg-ink/70 animate-route-progress" />
      </div>
      <p className="text-sm text-ink-secondary">正在加载{label}…</p>
      <div aria-hidden className="mt-6 grid gap-5 motion-safe:animate-pulse sm:grid-cols-3">
        {[1, 2, 3].map(n => <div key={n} className="h-40 rounded-2xl bg-lb-muted" />)}
      </div>
    </div>
  );
}

// React.lazy 会缓存失败的导入。刷新可同时获取新入口及最新的资源文件名。
export class RouteBoundary extends React.Component<React.PropsWithChildren, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return <Recovery failed />;
    return <Suspense fallback={<RouteLoading />}>{this.props.children}</Suspense>;
  }
}
