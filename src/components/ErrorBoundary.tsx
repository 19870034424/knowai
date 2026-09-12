import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
}

/** 顶层错误边界：任何渲染异常都落到这页，而不是白屏 */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="max-w-[720px] mx-auto px-6 pt-[120px] pb-24 text-center">
          <p className="text-[12px] text-muted tracking-[0.1em] m-0 mb-3">出错了</p>
          <h1 className="text-[36px] font-semibold text-charcoal tracking-[-0.02em] m-0 mb-4">
            页面出了点问题
          </h1>
          <p className="text-base text-muted m-0 mb-8">
            可能是刚发布了新版本，刷新一下通常就能解决。
          </p>
          <div className="flex items-center justify-center gap-5">
            <a
              href="/"
              className="inline-flex items-center px-4 py-2 text-base rounded-[6px] no-underline bg-charcoal text-offwhite btn-inset"
            >
              回到首页
            </a>
            <a
              href={window.location.pathname}
              className="text-sm text-charcoal no-underline hover:opacity-70 transition-opacity"
            >
              刷新本页
            </a>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
