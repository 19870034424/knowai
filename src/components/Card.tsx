import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  as?: "div" | "article";
}

export default function Card({ children, className = "", onClick, as: Tag = "div" }: CardProps) {
  return (
    <Tag
      className={`bg-cream border border-border-light rounded-[12px] overflow-hidden ${onClick ? "cursor-pointer hover:border-charcoal/40 transition-colors" : ""} ${className}`}
      onClick={onClick}
    >
      {children}
    </Tag>
  );
}
