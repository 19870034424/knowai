import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost";
  children: ReactNode;
}

export default function Button({ variant = "primary", children, className = "", ...props }: ButtonProps) {
  const base = "inline-flex items-center gap-2 px-4 py-2 text-base font-normal cursor-pointer transition-opacity rounded-[6px]";
  const variants = {
    primary: "bg-charcoal text-offwhite btn-inset",
    ghost: "btn-ghost text-charcoal",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
