/**
 * Header · 深度对齐 LeiBox 顶栏架构
 * - 56px (h-14) 固定磨砂顶栏 + ScrollHide 下滑优雅收起 / 上滑微回弹显示
 * - 原版双图标叠加 blur crossfade 日月切换按钮 + D 快捷键 + soft-focus View Transition
 * - 主导航（首页 / 知视 / 文章 / 提示词 / 作品 / 日报）与悬停预取
 */

import React, { useEffect, useRef, useState } from "react";
import { KnowAILogo } from "./KnowAILogo";
import { Link, useLocation } from "react-router-dom";
import { Github, Mail, Sun, Moon, Search, ChevronDown } from "lucide-react";
import { SITE_EMAIL, SITE_MAILTO, SITE_REPO } from "../site";
import { OPEN_PALETTE_EVENT } from "./CommandPalette";
import { NavigationItem } from "../types";
import { useTheme } from "../hooks/useTheme";
import { prefetchRoute } from "../routes/lazyPages";

const navigationItems: NavigationItem[] = [
  { name: "首页", path: "/" },
  { name: "知视", path: "/ai-knowledge" },
  { name: "文章", path: "/ai-article" },
  { name: "提示词", path: "/ai-prompts" },
  { name: "作品", path: "/ai-application" },
  { name: "日报", path: "/ai-daily" },
];

const Header: React.FC = () => {
  const location = useLocation();
  const [navVisible, setNavVisible] = useState(true);
  const headerRef = useRef<HTMLElement>(null);
  const { theme, toggleTheme } = useTheme();

  // LeiBox 同款 ScrollHideHeader 滚动显隐逻辑：下滑超过阈值优雅收起，轻滑回拉立即显现
  useEffect(() => {
    setNavVisible(true);
    // 首页影片展开时保持导航可见，导语划过后恢复原有滚动显隐。
    const lead = location.pathname === "/" ? document.querySelector<HTMLElement>("[data-nav-lead]") : null;
    const getScrollY = () =>
      Math.max(
        0,
        Math.min(
          window.scrollY,
          document.documentElement.scrollHeight - window.innerHeight
        )
      );

    let previousY = getScrollY();
    let direction = 0;
    let distance = 0;
    let visible = true;

    const updateVisible = (show: boolean) => {
      if (visible === show) return;
      visible = show;
      setNavVisible(show);
    };

    const isLocked = () => {
      const header = headerRef.current;
      if (!header) return false;
      const focused = document.activeElement;
      return (
        Boolean(header.querySelector('[aria-expanded="true"]')) ||
        (focused instanceof HTMLElement &&
          header.contains(focused) &&
          focused.matches(":focus-visible"))
      );
    };

    const onScroll = () => {
      const currentY = getScrollY();
      const delta = currentY - previousY;
      previousY = currentY;

      if (currentY <= 48 + (lead?.offsetHeight ?? 0) || isLocked()) {
        distance = 0;
        updateVisible(true);
        return;
      }
      if (!delta) return;

      const nextDirection = Math.sign(delta);
      if (nextDirection !== direction) distance = 0;
      direction = nextDirection;
      distance += Math.abs(delta);

      if (distance >= (direction > 0 ? 24 : 6)) {
        updateVisible(direction < 0);
        distance = 0;
      }
    };

    const reveal = () => {
      previousY = getScrollY();
      distance = 0;
      updateVisible(true);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab") reveal();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", reveal);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", reveal);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [location.pathname]);

  // LeiBox 同款 D 快捷键切换深浅色（避开输入框与组合键）
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.key.toLowerCase() !== "d"
      ) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      toggleTheme();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggleTheme]);

  const isDark = theme === "dark";
  const current = navigationItems.find(({ path }) =>
    path === location.pathname || location.pathname.startsWith(path + "/")
  );

  return (
    <header
      ref={headerRef}
      data-scroll-nav={navVisible ? "visible" : "hidden"}
      className={`fixed inset-x-0 top-0 z-50 border-b border-lb-border/40 bg-cream/70 backdrop-blur-xl backdrop-saturate-150 transition-transform duration-300 will-change-transform motion-reduce:transition-none ${
        navVisible
          ? "translate-y-0 ease-[cubic-bezier(0.23,1,0.32,1)]"
          : "-translate-y-full ease-[cubic-bezier(0.55,0.06,0.68,0.19)] pointer-events-none"
      }`}
    >
      <nav
        aria-label="主导航"
        className={`mx-auto grid h-14 w-full max-w-6xl grid-cols-[auto_1fr_auto] items-center px-3 min-[360px]:px-5 sm:px-8 md:grid-cols-[1fr_auto_1fr] transition-transform duration-500 motion-reduce:transition-none ${
          navVisible
            ? "translate-y-0 ease-[cubic-bezier(0.22,1.2,0.36,1)]"
            : "-translate-y-2"
        }`}
      >
        <Link
          to="/"
          aria-label="KnowAI 首页"
          className="col-start-1 inline-flex shrink-0 items-center justify-self-start text-ink transition-opacity duration-150 hover:opacity-70"
        >
          <KnowAILogo className="header-logo h-[18px] w-auto sm:h-[21px]" />
        </Link>

        <button type="button" aria-haspopup="dialog" aria-label={`切换栏目，当前为${current?.name ?? "首页"}`}
          className="ml-2 inline-flex h-9 items-center gap-1 justify-self-start whitespace-nowrap rounded-full bg-lb-muted px-3 text-sm font-medium md:hidden"
          onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}>
          {current?.name ?? "首页"} <ChevronDown aria-hidden="true" size={15} />
        </button>
        <ul className="col-start-2 hidden items-center gap-1 md:mx-3 md:flex">
          {navigationItems.map((item) => {
            const isHome = item.path === "/";
            const active =
              location.pathname === item.path ||
              (!isHome && location.pathname.startsWith(`${item.path}/`));
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  onClick={isHome && active ? () => window.scrollTo(0, 0) : undefined}
                  onMouseEnter={() => prefetchRoute(item.path)}
                  onFocus={() => prefetchRoute(item.path)}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex whitespace-nowrap rounded-full px-2 py-1.5 text-sm transition-colors duration-150 md:px-2.5 lg:px-3.5 ${
                    active
                      ? "bg-lb-muted text-ink font-medium"
                      : "text-ink-secondary hover:bg-lb-muted hover:text-ink"
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* 搜索、联系、主题和仓库 */}
        <div className="col-start-3 flex items-center justify-self-end gap-1 sm:gap-1.5">
          {/* ⌘K 命令面板入口 */}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
            aria-label="搜索 (Ctrl / ⌘ + K)"
            title="搜索 (Ctrl / ⌘ + K)"
            className="group mr-0.5 inline-flex h-8 items-center gap-2 rounded-full border border-lb-border/80 bg-lb-muted/40 px-2.5 text-[12.5px] text-ink-secondary transition-colors duration-150 hover:border-lb-border-strong hover:text-ink lg:pr-1.5"
          >
            <Search className="w-[14px] h-[14px]" strokeWidth={1.9} />
            <span className="hidden lg:inline">搜索</span>
            <kbd className="hidden rounded-full border border-lb-border bg-cream px-1.5 font-mono text-[10px] leading-[18px] text-ink-tertiary lg:inline">
              ⌘K
            </kbd>
          </button>
          <a
            href={SITE_MAILTO}
            className="hidden w-8 h-8 place-items-center rounded-full border border-transparent text-ink-secondary transition-colors hover:text-ink active:scale-95 sm:grid"
            aria-label="联系 KnowAI"
            title={SITE_EMAIL}
          >
            <Mail className="w-4 h-4" strokeWidth={1.75} />
          </a>

          {/* LeiBox 原版 ThemeToggle：双图标同格叠放 + opacity & 3px blur 柔和交叉淡变 */}
          <button
            type="button"
            data-theme-toggle
            aria-label={isDark ? "切换至浅色模式 (D)" : "切换至深色模式 (D)"}
            title={isDark ? "切换至浅色模式 (按 D)" : "切换至深色模式 (按 D)"}
            aria-pressed={isDark}
            onClick={(event) => toggleTheme(event.currentTarget)}
            className="grid w-8 h-8 place-items-center rounded-full border border-lb-border/70 sm:border-transparent text-ink-secondary transition-[color,transform] duration-150 ease-out hover:text-ink active:scale-95 motion-reduce:transition-none"
          >
            <Sun
              aria-hidden="true"
              strokeWidth={1.8}
              className="col-start-1 row-start-1 w-[17px] h-[17px] opacity-100 blur-none transition-[opacity,filter] duration-300 ease-out dark:opacity-0 dark:blur-[3px] motion-reduce:transition-none"
            />
            <Moon
              aria-hidden="true"
              strokeWidth={1.8}
              className="col-start-1 row-start-1 w-[17px] h-[17px] opacity-0 blur-[3px] transition-[opacity,filter] duration-300 ease-out dark:opacity-100 dark:blur-none motion-reduce:transition-none"
            />
          </button>

          <a
            href={SITE_REPO}
            aria-label="KnowAI GitHub 仓库"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-0.5 hidden sm:inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-lb-border/80 bg-cream/60 text-ink font-sans text-[13px] font-medium hover:bg-lb-muted hover:border-lb-border-strong transition-colors duration-150 active:scale-[0.98]"
          >
            <Github className="w-[14px] h-[14px]" strokeWidth={1.8} />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Header;
