import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { GitHubIcon, MailIcon } from "./Icons";
import { preloadLanyard } from "../utils/preload";

const links = [
  { to: "/", label: "首页" },
  { to: "/docs", label: "文档" },
  { to: "/prompts", label: "提示词" },
  { to: "/ai-daily", label: "AI 日报" },
  { to: "/works", label: "作品" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // 首页精确匹配，其余用前缀匹配（覆盖 /docs/:id 等子路由）
  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(to + "/");

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cream border-b border-charcoal/20">
      <div
        className="px-6 lg:px-16 h-14 grid items-center"
        style={{ gridTemplateColumns: "1fr auto 1fr" }}
      >
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-charcoal no-underline"
          style={{ gridColumn: "1", fontSize: "18px", fontWeight: 600, letterSpacing: "-0.3px" }}
        >
          <span
            className="flex items-center justify-center text-offwhite"
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "6px",
              background: "#1c1c1c",
              fontSize: "14px",
              fontWeight: 600,
              boxShadow:
                "rgba(0,0,0,0) 0px 0px 0px 0px, rgba(0,0,0,0) 0px 0px 0px 0px, rgba(255,255,255,0.2) 0px 0.5px 0px 0px inset, rgba(0,0,0,0.2) 0px 0px 0px 0.5px inset, rgba(0,0,0,0.05) 0px 1px 2px 0px",
            }}
          >
            K
          </span>
          KnowAI
        </Link>

        {/* Desktop links — centered。显式占第 2 列：手机上 display:none 后右侧区域才不会掉进中列 */}
        <ul
          className="hidden md:flex items-center gap-4 lg:gap-8 list-none whitespace-nowrap"
          style={{ margin: 0, gridColumn: "2" }}
        >
          {links.map(({ to, label }) => {
            const active = isActive(to);
            return (
              <li key={to}>
                <Link
                  to={to}
                  aria-current={active ? "page" : undefined}
                  onMouseEnter={to === "/docs" ? preloadLanyard : undefined}
                  onFocus={to === "/docs" ? preloadLanyard : undefined}
                  className={`no-underline rounded-full px-3.5 py-1.5 transition-colors ${
                    active ? "bg-charcoal text-offwhite btn-inset" : "text-muted hover:text-charcoal hover:bg-border-light"
                  }`}
                  style={{ fontSize: "14px", fontWeight: active ? 600 : 400 }}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right area — social icons + mobile hamburger */}
        <div className="flex items-center justify-end gap-2" style={{ gridColumn: "3" }}>
          <div className="hidden md:flex items-center gap-2 mr-3">
            <a
              href="https://github.com/19870034424/knowai"
              target="_blank"
              rel="noreferrer noopener"
              className="w-7 h-7 rounded-full border border-border-light flex items-center justify-center text-muted hover:text-charcoal hover:border-charcoal/40 transition-colors"
              aria-label="GitHub"
            >
              <GitHubIcon size={15} />
            </a>
            <a
              href="mailto:hello@knowai.site"
              className="w-7 h-7 rounded-full border border-border-light flex items-center justify-center text-muted hover:text-charcoal hover:border-charcoal/40 transition-colors"
              aria-label="邮箱"
            >
              <MailIcon size={15} />
            </a>
          </div>
          <button
            className="md:hidden flex items-center justify-center text-charcoal cursor-pointer bg-transparent"
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "6px",
              border: "1px solid rgba(28,28,28,0.4)",
            }}
            onClick={() => setOpen(!open)}
            aria-label="导航菜单"
            aria-expanded={open}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
              {open ? (
                <path d="M5 5l10 10M15 5l-10 10" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-cream px-6 py-2" style={{ borderTop: "1px solid #eceae4" }}>
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              aria-current={isActive(to) ? "page" : undefined}
              className={`block py-3 no-underline ${
                isActive(to) ? "text-charcoal font-semibold" : "text-muted"
              }`}
              style={{ fontSize: "16px", borderBottom: "1px solid #eceae4" }}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
