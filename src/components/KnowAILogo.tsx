import React from "react";

// 按原稿的轮廓绘制，镂空处直接透出页面背景。图标和字标都不依赖系统字体。
const symbol = [
  "M0 0H99V72.5L0 171.5Z",
  "M0 203L203 0H313V71L61 323H0Z M49.5 223L223 49.5H265.5L49.5 265.5Z",
  "M148 268L182 234L221.5 273.5H265L203.5 212L238.5 177L313 251.5V323H203Z"
];
const letters = [
  "M0 0H18.1V38L51 0H73L40.1 36L74.5 85.7H52.2L27.2 48.8L18.1 58.1V85.7H0Z",
  "M80 21.7H97.2V29.6C100.8 23.5 106.9 20.1 115.5 20.1C129.1 20.1 137.6 29 137.6 44.8V85.7H120V48.2C120 39 116.6 34.8 109.3 34.8C101.8 34.8 97.9 40.2 97.9 49.6V85.7H80Z",
  "M179.7 20.1C199.1 20.1 211.3 33.1 211.3 53.7S199.1 87.5 179.7 87.5S148.1 74.5 148.1 53.7S160.3 20.1 179.7 20.1Z M179.7 34.3C171.1 34.3 166.1 41.3 166.1 53.7S171.1 73.2 179.7 73.2S193.3 66.2 193.3 53.7S188.3 34.3 179.7 34.3Z",
  "M214.8 21.7H233.1L243.4 68.5L254.9 21.7H271.1L282.1 68.5L292.3 21.7H309.9L290.6 85.7H272L262.2 41.8L251.6 85.7H233.5Z",
  "M308 85.7L336.8 0H359.8L390 85.7H370.3L363.7 66.4H332.6L326.2 85.7Z M337 51.6H359.3L347.7 15Z",
  "M399.1 0H417.5V85.7H399.1Z"
];

const wordmarkTransform = "translate(423 54) scale(2.45)";

// 开场与导航共用同一套路径。只在开场拆成独立部件，便于错开入场时间。
function AnimatedBrand() {
  return (
    <>
      <defs>
        <clipPath id="intro-cut">
          <path d={symbol.join(" ")} clipRule="evenodd" />
        </clipPath>
        <linearGradient id="intro-reflection">
          <stop stopColor="#89b8f8" stopOpacity="0" />
          <stop offset=".42" stopColor="#89b8f8" stopOpacity=".6" />
          <stop offset=".55" stopColor="#dcecff" stopOpacity=".86" />
          <stop offset=".6" stopColor="#bebafa" stopOpacity=".68" />
          <stop offset="1" stopColor="#bebafa" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g className="intro-symbol">
        {symbol.map(path => <path key={path} d={path} />)}
        <g clipPath="url(#intro-cut)">
          <rect className="intro-glint" width="186" y="-380" height="760" fill="url(#intro-reflection)" />
        </g>
      </g>
      <g transform={wordmarkTransform}>
        {letters.map((path, index) => (
          <path key={path} d={path} className="intro-letter" style={{ animationDelay: `${1050 + index * 31}ms` }} />
        ))}
      </g>
    </>
  );
}

type Props = {
  variant?: "horizontal" | "mark" | "intro";
  className: string;
};

export function KnowAILogo({ variant = "horizontal", className }: Props) {
  const markOnly = variant === "mark";
  return (
    <svg
      className={className}
      viewBox={markOnly ? "0 0 313 323" : "0 0 1446 323"}
      fill="currentColor"
      fillRule="evenodd"
      role={variant === "horizontal" ? "img" : undefined}
      aria-hidden={variant !== "horizontal" || undefined}
      aria-label={variant === "horizontal" ? "KnowAI" : undefined}
    >
      {variant === "intro" ? <AnimatedBrand /> : (
        <>
          <path d={symbol.join(" ")} />
          {!markOnly && <path transform={wordmarkTransform} d={letters.join(" ")} />}
        </>
      )}
    </svg>
  );
}
