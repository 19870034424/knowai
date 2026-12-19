/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{html,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // LeiBox 零色度纯黑白画廊色板（由 CSS 变量驱动浅色 / 深色模式）
        white: "rgb(var(--card-rgb) / <alpha-value>)",
        // 真正恒定的纯白（不随主题反转），用于图片遮罩与深色画框中的文字
        snow: "rgb(255 255 255 / <alpha-value>)",
        cream: "rgb(var(--bg-rgb) / <alpha-value>)",
        butter: {
          DEFAULT: "rgb(var(--muted-rgb) / <alpha-value>)",
          deep: "rgb(var(--accent-hover-rgb) / <alpha-value>)",
          soft: "rgb(var(--well-rgb) / <alpha-value>)",
          tint: "rgb(var(--surface-subtle-rgb) / <alpha-value>)",
        },
        ink: {
          DEFAULT: "rgb(var(--fg-rgb) / <alpha-value>)",
          secondary: "rgb(var(--muted-fg-rgb) / <alpha-value>)",
          tertiary: "rgb(var(--subtle-fg-rgb) / <alpha-value>)",
        },
        // 极度克制的单色强调（零色度反色，不抢内容主角）
        coral: "rgb(var(--fg-rgb) / <alpha-value>)",
        teal: "rgb(var(--primary-rgb) / <alpha-value>)",
        pop: "rgb(var(--destructive-rgb) / <alpha-value>)",
        // LeiBox 显式语义 Token
        lb: {
          bg: "var(--background)",
          fg: "var(--foreground)",
          card: "var(--card)",
          muted: "var(--muted)",
          "muted-fg": "var(--muted-foreground)",
          border: "var(--border)",
          "border-strong": "var(--border-strong)",
          primary: "var(--primary)",
          "primary-fg": "var(--primary-foreground)",
          well: "var(--well)",
        },
      },
      fontFamily: {
        // Geist Sans + MiSans / Noto Sans SC 极简双语排版
        sans: [
          '"Geist"',
          '"MiSans VF"',
          '"MiSans"',
          '"PingFang SC"',
          '"Hiragino Sans GB"',
          '"Noto Sans SC"',
          '"Microsoft YaHei"',
          "system-ui",
          "sans-serif",
        ],
        display: [
          '"Geist"',
          '"MiSans VF"',
          '"MiSans"',
          '"PingFang SC"',
          '"Hiragino Sans GB"',
          '"Noto Sans SC"',
          '"Microsoft YaHei"',
          "system-ui",
          "sans-serif",
        ],
        serif: [
          '"Geist"',
          '"PingFang SC"',
          '"Noto Sans SC"',
          "system-ui",
          "sans-serif",
        ],
        mono: [
          '"Geist Mono"',
          "ui-monospace",
          "SFMono-Regular",
          '"SF Mono"',
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      fontSize: {
        // LeiBox 招牌中文紧字距、克制字重 (500) 标题尺
        "display-2xl": [
          "clamp(2.25rem, 5.2vw, 3.75rem)",
          {
            lineHeight: "1.16",
            letterSpacing: "-0.035em",
            fontWeight: "500",
          },
        ],
        "display-xl": [
          "clamp(1.875rem, 3.8vw, 2.75rem)",
          {
            lineHeight: "1.18",
            letterSpacing: "-0.03em",
            fontWeight: "500",
          },
        ],
        "display-lg": [
          "clamp(1.5rem, 2.6vw, 2rem)",
          {
            lineHeight: "1.22",
            letterSpacing: "-0.025em",
            fontWeight: "500",
          },
        ],
        eyebrow: [
          "0.75rem",
          {
            lineHeight: "1.2",
            letterSpacing: "0.1em",
            fontWeight: "500",
          },
        ],
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        30: "7.5rem",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        // LeiBox 极简精致阴影体系
        stamp: "var(--shadow-card)",
        "stamp-lg": "var(--shadow-card)",
        "stamp-xl": "var(--shadow-elevated)",
        "stamp-hover": "var(--shadow-card-hover)",
        soft: "var(--shadow-elevated)",
        "soft-lg": "var(--shadow-pop)",
      },
      transitionTimingFunction: {
        // LeiBox 标志性 Expo-out 物理缓动曲线
        spring: "cubic-bezier(0.23, 1, 0.32, 1)",
        editorial: "cubic-bezier(0.23, 1, 0.32, 1)",
      },
      transitionDuration: {
        250: "250ms",
        400: "400ms",
        600: "600ms",
      },
      animation: {
        "spin-slow": "spinSlow 16s linear infinite",
        "spin-rev": "spinRev 22s linear infinite",
        wiggle: "wiggle 4s ease-in-out infinite",
        "float-y": "floatY 6s ease-in-out infinite",
        "float-y-sm": "floatYSm 4.5s ease-in-out infinite",
        "float-y-md": "floatYMd 5.5s ease-in-out infinite",
        "sway-leaf": "sway 3.6s ease-in-out infinite",
        "pulse-bulb": "pulseBulb 2.6s ease-in-out infinite",
        twinkle: "twinkle 2.2s ease-in-out infinite",
        breath: "breath 4.5s ease-in-out infinite",
        // 入场动画
        "enter-pop": "enterPop 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) both",
        "enter-up": "enterUp 0.85s cubic-bezier(0.22, 1, 0.36, 1) both",
        "enter-down": "enterDown 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) both",
        "enter-spin":
          "enterSpin 1s cubic-bezier(0.34, 1.56, 0.64, 1) both",
        "enter-fade": "enterFade 1.2s ease-out both",
        // Manifesto 成长剧场 (8s 循环)
        "m-seed": "mSeed 8s ease-in-out infinite",
        "m-sprout": "mSprout 8s ease-in-out infinite",
        "m-young": "mYoung 8s ease-in-out infinite",
        "m-tree": "mTree 8s ease-in-out infinite",
        "m-can": "mCan 8s ease-in-out infinite",
        "m-drops": "mDrops 8s linear infinite",
        "m-spark": "mSpark 8s ease-out infinite",
        // CTA 庆祝场景
        wave: "wave 6s ease-in-out infinite",
        "star-pulse": "starPulse 5s ease-in-out infinite",
        "dot-pulse": "dotPulse 2.5s ease-in-out infinite",
      },
      keyframes: {
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        floatY: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        floatYSm: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4px)" },
        },
        floatYMd: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        sway: {
          "0%, 100%": { transform: "rotate(-9deg)" },
          "50%": { transform: "rotate(9deg)" },
        },
        spinSlow: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        spinRev: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(-360deg)" },
        },
        pulseBulb: {
          "0%, 100%": {
            transform: "scale(1)",
            filter: "brightness(1) drop-shadow(0 0 0 rgba(244,211,94,0))",
          },
          "50%": {
            transform: "scale(1.07)",
            filter:
              "brightness(1.15) drop-shadow(0 0 16px rgba(244,211,94,0.55))",
          },
        },
        twinkle: {
          "0%, 100%": {
            opacity: "0.45",
            transform: "scale(0.82) rotate(0deg)",
          },
          "50%": { opacity: "1", transform: "scale(1.15) rotate(35deg)" },
        },
        breath: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        // ─── 入场 keyframes ───
        enterPop: {
          "0%": { opacity: "0", transform: "scale(0.3)" },
          "60%": { opacity: "1", transform: "scale(1.12)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        enterUp: {
          "0%": {
            opacity: "0",
            transform: "translateY(50px) scale(0.7)",
          },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        enterDown: {
          "0%": {
            opacity: "0",
            transform: "translateY(-50px) scale(0.6)",
          },
          "70%": {
            opacity: "1",
            transform: "translateY(8px) scale(1.05)",
          },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        enterSpin: {
          "0%": {
            opacity: "0",
            transform: "scale(0) rotate(-180deg)",
          },
          "100%": {
            opacity: "1",
            transform: "scale(1) rotate(0deg)",
          },
        },
        enterFade: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        // ─── Manifesto 成长剧场 keyframes (12s 周期) ───
        mSeed: {
          "0%": { opacity: "1", transform: "scale(1)" },
          "26%, 30%": {
            opacity: "1",
            transform: "scale(1.04) translateY(-2px)",
          },
          "33%": { opacity: "0", transform: "scale(1.06)" },
          "92%": { opacity: "0", transform: "scale(0.85)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        mSprout: {
          "0%, 30%": { opacity: "0", transform: "scale(0.4)" },
          "34%": { opacity: "1", transform: "scale(1.15)" },
          "38%, 46%": { opacity: "1", transform: "scale(1)" },
          "50%, 100%": { opacity: "0", transform: "scale(1)" },
        },
        mYoung: {
          "0%, 47%": { opacity: "0", transform: "scale(0.6)" },
          "51%": { opacity: "1", transform: "scale(1.12)" },
          "54%, 60%": { opacity: "1", transform: "scale(1)" },
          "63%, 100%": { opacity: "0", transform: "scale(1)" },
        },
        mTree: {
          "0%, 62%": { opacity: "0", transform: "scale(0.6)" },
          "66%": { opacity: "1", transform: "scale(1.1)" },
          "70%, 88%": { opacity: "1", transform: "scale(1)" },
          "92%": { opacity: "0", transform: "scale(0.85)" },
          "100%": { opacity: "0", transform: "scale(0.6)" },
        },
        mCan: {
          "0%, 8%": {
            opacity: "0",
            transform:
              "translateX(85%) translateY(-25%) rotate(35deg) scaleX(-1)",
          },
          "14%": {
            opacity: "1",
            transform:
              "translateX(15%) translateY(-8%) rotate(5deg) scaleX(-1)",
          },
          "20%, 28%": {
            opacity: "1",
            transform:
              "translateX(0%) translateY(0%) rotate(-18deg) scaleX(-1)",
          },
          "32%": {
            opacity: "1",
            transform:
              "translateX(15%) translateY(-8%) rotate(5deg) scaleX(-1)",
          },
          "38%, 100%": {
            opacity: "0",
            transform:
              "translateX(85%) translateY(-25%) rotate(35deg) scaleX(-1)",
          },
        },
        mDrops: {
          "0%, 18%": {
            opacity: "0",
            transform: "translateY(-15px) scale(0.6)",
          },
          "22%": { opacity: "1", transform: "translateY(0px) scale(1.05)" },
          "26%": { opacity: "1", transform: "translateY(30px) scale(1)" },
          "30%": { opacity: "1", transform: "translateY(60px) scale(0.95)" },
          "34%, 100%": {
            opacity: "0",
            transform: "translateY(90px) scale(0.75)",
          },
        },
        mSpark: {
          "0%, 62%": { opacity: "0", transform: "scale(0.4)" },
          "66%": { opacity: "1", transform: "scale(1.3)" },
          "72%": { opacity: "0.85", transform: "scale(1.05)" },
          "85%": { opacity: "0.55", transform: "scale(1)" },
          "92%, 100%": { opacity: "0", transform: "scale(0.5)" },
        },
        // ─── CTA 庆祝场景 keyframes ───
        // 主角偶尔挥手 (90% 静止，10% 抖动几下)
        wave: {
          "0%, 70%, 100%": { transform: "rotate(0deg)" },
          "74%": { transform: "rotate(-5deg)" },
          "78%": { transform: "rotate(6deg)" },
          "82%": { transform: "rotate(-4deg)" },
          "86%": { transform: "rotate(3deg)" },
          "92%": { transform: "rotate(0deg)" },
        },
        // 大星星呼吸 + 摇摆旋转
        starPulse: {
          "0%, 100%": { transform: "rotate(-6deg) scale(1)" },
          "25%": { transform: "rotate(4deg) scale(1.06)" },
          "50%": { transform: "rotate(8deg) scale(1)" },
          "75%": { transform: "rotate(-2deg) scale(1.04)" },
        },
        // 绿色圆点 scale + opacity pulse
        dotPulse: {
          "0%, 100%": { opacity: "0.7", transform: "scale(0.88)" },
          "50%": { opacity: "1", transform: "scale(1.18)" },
        },
      },
    },
  },
  plugins: [],
};
