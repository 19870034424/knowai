import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

export type ThemeMode = "light" | "dark";

const STORAGE_KEY = "knowai-leibox-theme";

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
  skipTransition?: () => void;
}

type ActiveThemeTransition = {
  theme: ThemeMode;
  finish: () => void;
};

// 全站按钮与快捷键共享同一份文档级过渡状态，连点时无缝衔接不卡顿
let activeTransition: ActiveThemeTransition | null = null;

// 订阅全局主题变更，保证多个组件使用 useTheme 时保持同步
const themeListeners = new Set<(theme: ThemeMode) => void>();

function notifyThemeListeners(theme: ThemeMode): void {
  themeListeners.forEach((listener) => listener(theme));
}

function readInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return "light";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // ignore storage errors
  }
  if (
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }
  return "light";
}

export function applyTheme(theme: ThemeMode): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.setAttribute("data-theme", theme);
  root.style.colorScheme = theme;
}

export function initTheme(): void {
  applyTheme(readInitialTheme());
}

/** 等价于 GSAP power2.inOut 缓动曲线，零外部依赖 */
function power2InOut(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

export function useTheme() {
  const [theme, setThemeState] = useState<ThemeMode>(() => readInitialTheme());
  const ownedTransitionRef = useRef<ActiveThemeTransition | null>(null);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    const listener = (next: ThemeMode) => setThemeState(next);
    themeListeners.add(listener);
    return () => {
      themeListeners.delete(listener);
      ownedTransitionRef.current?.finish();
    };
  }, []);

  const setTheme = useCallback(
    (next: ThemeMode, source?: HTMLElement | null) => {
      const root = document.documentElement;
      activeTransition?.finish();

      const persist = () => {
        try {
          window.localStorage.setItem(STORAGE_KEY, next);
        } catch {
          // ignore storage errors
        }
      };

      const commitSync = () => {
        applyTheme(next);
        persist();
        setThemeState(next);
        notifyThemeListeners(next);
      };

      const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => ViewTransitionLike;
      };

      if (!doc.startViewTransition || motion.matches || document.hidden) {
        commitSync();
        return;
      }

      const button =
        source ??
        Array.from(
          document.querySelectorAll<HTMLElement>("[data-theme-toggle]")
        ).find((el) => el.getClientRects().length > 0);
      const rect = button?.getBoundingClientRect();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
      const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;

      // 额外 +260px 补偿 250px 柔焦羽化边缘，确保圆环完全扫出视口角落
      const radius =
        Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y)
        ) + 260;

      const snapshots: Animation[] = [];
      const previousName = root.style.viewTransitionName;
      const geometry = document.createElement("style");
      geometry.textContent = `
        :root::view-transition-image-pair(theme-incoming) {
          width: ${radius * 2}px;
          height: ${radius * 2}px;
          left: ${x - radius}px;
          top: ${y - radius}px;
          transform-origin: ${radius}px ${radius}px;
        }
        :root::view-transition-new(theme-incoming) {
          width: ${window.innerWidth}px;
          height: ${window.innerHeight}px;
          left: ${radius - x}px;
          top: ${radius - y}px;
          transform-origin: ${x}px ${y}px;
        }
      `;

      let committed = false;
      let finished = false;
      let transition: ViewTransitionLike | null = null;

      const commit = () => {
        if (committed) return;
        committed = true;
        applyTheme(next);
        persist();
        flushSync(() => {
          setThemeState(next);
          notifyThemeListeners(next);
        });
      };

      const finish = () => {
        if (finished) return;
        finished = true;
        commit();
        snapshots.forEach((animation) => animation.cancel());
        transition?.skipTransition?.();
        geometry.remove();
        motion.removeEventListener("change", finish);
        document.removeEventListener("visibilitychange", onVisibilityChange);
        if (activeTransition === state) {
          activeTransition = null;
          delete root.dataset.themeTransition;
          root.style.viewTransitionName = previousName;
        }
        if (ownedTransitionRef.current === state) {
          ownedTransitionRef.current = null;
        }
      };

      const onVisibilityChange = () => {
        if (document.hidden) finish();
      };

      const state: ActiveThemeTransition = { theme: next, finish };
      activeTransition = state;
      ownedTransitionRef.current = state;

      // 核心：使用 LeiBox 原版 soft-focus 双向合成层缩放方案，零全屏 filter: blur()
      root.dataset.themeTransition = "soft-focus";
      root.style.viewTransitionName = "theme-outgoing";
      document.head.appendChild(geometry);
      motion.addEventListener("change", finish);
      document.addEventListener("visibilitychange", onVisibilityChange);

      transition = doc.startViewTransition(() => {
        if (finished) return;
        root.style.viewTransitionName = "theme-incoming";
        commit();
      });

      void transition.ready.then(() => {
        if (finished) return;
        // 烘焙 192 帧 power2.inOut 合成层关键帧：
        // 外层遮罩从 0.001 放大到 1，内层画面同步反向缩放 1/scale 保持像素 1:1 绝对静止
        // 全程纯 GPU Compositor transform，无主线程掉帧、无模糊着色器开销
        const maskFrames: Keyframe[] = [];
        const imageFrames: Keyframe[] = [];
        for (let index = 0; index <= 192; index++) {
          const offset = index / 192;
          const scale = Math.max(0.001, power2InOut(offset));
          maskFrames.push({ offset, transform: `scale(${scale})` });
          imageFrames.push({ offset, transform: `scale(${1 / scale})` });
        }

        for (const [keyframes, pseudoElement] of [
          [maskFrames, "::view-transition-image-pair(theme-incoming)"],
          [imageFrames, "::view-transition-new(theme-incoming)"],
        ] as const) {
          const animation = root.animate(keyframes, {
            duration: 650,
            fill: "both",
            pseudoElement,
          });
          snapshots.push(animation);
        }

        void Promise.all(snapshots.map((a) => a.finished)).then(finish, finish);
      }, finish);

      void transition.finished.then(finish, finish);
    },
    []
  );

  const toggleTheme = useCallback(
    (sourceOrEvent?: HTMLElement | React.MouseEvent<HTMLElement>) => {
      const root = document.documentElement;
      const current: ThemeMode =
        activeTransition?.theme ??
        (root.classList.contains("dark") ? "dark" : "light");
      const next: ThemeMode = current === "dark" ? "light" : "dark";
      const source =
        sourceOrEvent && "currentTarget" in sourceOrEvent
          ? sourceOrEvent.currentTarget
          : (sourceOrEvent as HTMLElement | undefined);
      setTheme(next, source);
    },
    [setTheme]
  );

  return { theme, setTheme, toggleTheme };
}
