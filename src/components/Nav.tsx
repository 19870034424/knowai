import { useState, useEffect } from "react";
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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-cream transition-colors ${
        scrolled ? "border-b border-border-light" : "border-b border-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto flex items-center justify-between px-6 h-14">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-lg font-semibold text-charcoal no-underline tracking-tight">
          <span className="w-7 h-7 rounded-[6px] bg-charcoal text-offwhite flex items-center justify-center text-sm font-semibold btn-inset">
            Y
          </span>
          [你的名字]
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className="text-sm text-charcoal no-underline hover:opacity-70 transition-opacity"
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-[6px] border border-border-interactive text-charcoal cursor-pointer bg-transparent"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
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

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-border-light bg-cream px-6 py-2">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className="block py-3 text-base text-charcoal no-underline border-b border-border-light last:border-b-0"
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
