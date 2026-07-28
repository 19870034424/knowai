import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const links = [
  { to: "/", label: "首页" },
  { to: "/docs", label: "文档" },
  { to: "/ai-daily", label: "AI日报" },
  { to: "/works", label: "作品" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-cream transition-colors"
      style={{ borderBottom: scrolled ? "1px solid #eceae4" : "1px solid transparent" }}
    >
      <div
        className="max-w-[1200px] mx-auto px-6 h-14 grid items-center"
        style={{ gridTemplateColumns: "1fr auto 1fr" }}
      >
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-charcoal no-underline"
          style={{ fontSize: "18px", fontWeight: 600, letterSpacing: "-0.3px" }}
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
            Y
          </span>
          [你的名字]
        </Link>

        {/* Desktop links — centered */}
        <ul className="hidden md:flex items-center gap-8 list-none" style={{ margin: 0 }}>
          {links.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                className="text-charcoal no-underline hover:opacity-70 transition-opacity"
                style={{ fontSize: "14px", fontWeight: 400 }}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right area — mobile hamburger only */}
        <div className="flex justify-end">
          <button
            className="md:hidden flex items-center justify-center text-charcoal cursor-pointer bg-transparent"
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "6px",
              border: "1px solid rgba(28,28,28,0.4)",
            }}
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
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-cream px-6 py-2" style={{ borderTop: "1px solid #eceae4" }}>
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className="block py-3 text-charcoal no-underline"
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
