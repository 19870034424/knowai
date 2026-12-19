import React, { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight } from "lucide-react";
import { KnowAILogo } from "../KnowAILogo";

const STORAGE_KEY = "knowai-intro-mark-seen";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function shouldPlayIntro() {
  if (typeof window === "undefined" || window.matchMedia(REDUCED_MOTION).matches) return false;
  // 显式预览链接可刷新重播，常规访问每个标签页只播一次。
  if (new URLSearchParams(window.location.search).get("intro") === "1") return true;
  try {
    return !sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return true;
  }
}

export function IntroSplash() {
  const [visible, setVisible] = useState(shouldPlayIntro);
  const stage = useRef<HTMLButtonElement>(null);
  const finish = React.useCallback(() => {
    if (window.scrollY) window.scrollTo(0, 0);
    setVisible(false);
  }, []);

  useLayoutEffect(() => {
    if (!visible) return;
    const html = document.documentElement;
    const root = document.getElementById("root");
    const motion = window.matchMedia(REDUCED_MOTION);
    const logo = stage.current!.querySelector<SVGSVGElement>(".intro-brand")!;
    const target = document.querySelector(".header-logo");

    html.classList.add("intro-playing", "intro-hold");
    root?.setAttribute("inert", "");
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // 隐私模式下仍可播放和跳过。
    }

    // 从页面实测导航位置，让两处同一比例的 SVG 在最后一帧重合。
    const from = logo.getBoundingClientRect();
    const to = target?.getBoundingClientRect();
    if (to && to.width && to.height && from.width && to.top >= 0) {
      const dx = to.left + to.width / 2 - from.left - from.width / 2;
      const dy = to.top + to.height / 2 - from.top - from.height / 2;
      logo.style.setProperty("--dock", `translate(${dx}px, ${dy}px) scale(${to.width / from.width})`);
    } else {
      logo.classList.add("intro-no-target");
    }

    const reveal = (event: AnimationEvent) => {
      if (event.animationName !== "intro-dock") return;
      // 刷新时浏览器可能在路由初始化后才恢复旧的滚动位置。
      if (window.scrollY) window.scrollTo(0, 0);
      html.classList.remove("intro-hold");
    };
    const complete = (event: AnimationEvent) => {
      if (event.animationName === "intro-dock") finish();
    };
    logo.addEventListener("animationstart", reveal);
    logo.addEventListener("animationend", complete);
    const timeout = window.setTimeout(finish, 2800); // 浏览器禁用 CSS 动画时也能退出
    window.addEventListener("keydown", finish);
    window.addEventListener("wheel", finish, { passive: true });
    window.addEventListener("touchmove", finish, { passive: true });
    window.addEventListener("resize", finish);
    motion.addEventListener("change", finish);
    return () => {
      window.clearTimeout(timeout);
      html.classList.remove("intro-playing", "intro-hold");
      root?.removeAttribute("inert");
      logo.removeEventListener("animationstart", reveal);
      logo.removeEventListener("animationend", complete);
      window.removeEventListener("keydown", finish);
      window.removeEventListener("wheel", finish);
      window.removeEventListener("touchmove", finish);
      window.removeEventListener("resize", finish);
      motion.removeEventListener("change", finish);
    };
  }, [visible, finish]);

  if (!visible) return null;
  return createPortal(
    <button
      ref={stage}
      type="button"
      aria-label="跳过 KnowAI 开场动画，进入首页"
      className="intro-stage"
      onClick={finish}
    >
      <span className="intro-backdrop" />
      <KnowAILogo variant="intro" className="intro-brand" />
      <span className="intro-skip">跳过 <ArrowRight size={14} strokeWidth={1.6} /></span>
    </button>,
    document.body,
  );
}
