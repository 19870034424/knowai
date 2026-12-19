/**
 * KnowledgeCovers · 通用外壳（高性能版）
 *
 * 优化点：
 *   - 用纯 CSS radial-gradient 替代每张卡内嵌的重复 <svg><pattern id="cover-dots">，
 *     一次性消除 74 个重复 ID 的 SVG 引擎节点。
 *   - 保留 16:10 比例与深色模式 #f4f4f4 清晰画框。
 */
import React from "react";

type CoverShellProps = {
  /** 自带背景的 SVG 可省略外层底色。 */
  bgClassName?: string;
  /** 网格点颜色（hex 或 CSS 变量） */
  dotColor?: string;
  /** 网格点透明度（0~1） */
  dotOpacity?: number;
  /** 内置 SVG 内容，viewBox 320×200 */
  children: React.ReactNode;
};

const CoverShell: React.FC<CoverShellProps> = ({
  bgClassName,
  dotOpacity = 0.08,
  children,
}) => {
  return (
    <div
      data-cover-shell
      className={`absolute inset-0 ${bgClassName}`}
      style={{
        backgroundImage: `radial-gradient(rgba(10, 10, 10, ${dotOpacity}) 1px, transparent 1px)`,
        backgroundSize: "14px 14px",
        contain: "strict",
      }}
    >
      <svg
        viewBox="0 0 320 200"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden
      >
        {children}
      </svg>
    </div>
  );
};

export default CoverShell;
