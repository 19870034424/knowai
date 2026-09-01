import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost";
  children: ReactNode;
  /** 传入时渲染为 <a>，用于站内锚点跳转（如 #chapters） */
  href?: string;
}

export default function Button({ variant = "primary", children, className = "", href, ...props }: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 px-4 py-2 text-base font-normal cursor-pointer transition-opacity rounded-[6px] no-underline";
  const variants = {
    primary: "bg-charcoal text-offwhite btn-inset",
    ghost: "btn-ghost text-charcoal",
  };
  const cls = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}
