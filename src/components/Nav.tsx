import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "首页" },
  { to: "/docs", label: "文档" },
  { to: "/ai-daily", label: "AI日报" },
  { to: "/works", label: "作品" },
];

export default function Nav() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cream border-b border-border-light">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between px-6 h-14">
        <Link to="/" className="text-lg font-semibold text-charcoal no-underline">
          [你的名字]
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`text-base text-charcoal no-underline hover:underline ${pathname === to ? "underline" : ""}`}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex items-center justify-center w-9 h-9 rounded-[6px] border border-border-interactive text-charcoal cursor-pointer"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            {open ? (
              <path d="M4 4l8 8M12 4l-8 8" />
            ) : (
              <path d="M2 4h12M2 8h12M2 12h12" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-border-light bg-cream px-6 py-4 flex flex-col gap-3">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className={`text-base text-charcoal no-underline ${pathname === to ? "underline" : ""}`}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
