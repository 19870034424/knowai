import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, Pause, Play, X } from "lucide-react";
import { prefetchRoute } from "../../routes/lazyPages";
import { HarnessConsole } from "./HarnessConsole";
import "./HorizonHero.css";

// 横竖版共用剪辑点。start 按秒，still 为手动暂停选镜时展示的镜内时刻。
// 影片与封面一起更新缓存，制作和检查流程见 scripts/horizon。
const edition = "?v=relay60-2";
const scenes = [
  { start: 0, still: 0.6, title: "探索", en: "Explore", subject: "沙丘上的旅人" },
  { start: 4.2, still: 1.9, title: "穿行", en: "Travel", subject: "山间列车" },
  { start: 7, still: 1.7, title: "远航", en: "Sail", subject: "海上的帆船" },
  { start: 10, still: 0.94, title: "飞越", en: "Soar", subject: "草坡与飞鸟" },
  { start: 12.6, still: 0.84, title: "静思", en: "Reflect", subject: "茶盏边的水滴" },
  { start: 14.8, still: 1.44, title: "滑行", en: "Glide", subject: "极光下的滑雪者" },
  { start: 17.4, still: 1.47, title: "洞察", en: "Discover", subject: "地球的日出" },
];
// 只在横竖屏换源的短暂间隔保留最后一帧。把裁切中心放在当前接力点。
const stations = [0.095, 0.18, 0.385, 0.533, 0.656, 0.7396, 0.8592, 1.0536];
function holdFrame(video: HTMLVideoElement, canvas: HTMLCanvasElement) {
  if (video.readyState < 2 || !video.videoWidth || !video.currentTime) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const time = video.currentTime;
  let i = scenes.length - 1;
  while (i && scenes[i].start > time) i--;
  const end = scenes[i + 1]?.start ?? video.duration;
  const fraction = (time - scenes[i].start) / (end - scenes[i].start);
  const focus = stations[i] + fraction * (stations[i + 1] - stations[i]);
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  ctx.drawImage(video, 0, 0);
  canvas.style.objectPosition = `${Math.min(1, focus) * 100}% 53%`;
  canvas.hidden = false;
}

const motionQuery = "(prefers-reduced-motion: reduce)";
const portraitQuery = "(max-aspect-ratio: 1/1)";

function startsPaused() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return window.matchMedia(motionQuery).matches || !!connection?.saveData;
}

function Demo({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog ref={dialog} className="horizon-demo" aria-label="智能体协作演示"
      onClose={onClose} onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
      <div>
        <div className="horizon-demo-heading">
          智能体协作演示
          <button onClick={() => dialog.current?.close()} aria-label="关闭演示"><X size={19} /></button>
        </div>
        <HarnessConsole />
      </div>
    </dialog>
  );
}

export function HorizonHero() {
  const opening = useRef<HTMLDivElement>(null);
  const lead = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const container = opening.current!;
    const intro = lead.current!;
    let distance = 0;
    let last = -1;

    // 导语刚好滚出顶栏时画框铺满。只调边距，保持文字大小和播放器状态。
    const sync = () => {
      const inset = 1 - Math.min(1, Math.max(0, window.scrollY / distance));
      if (inset === last) return;
      last = inset;
      container.style.setProperty("--film-inset", String(inset));
    };
    const measure = () => {
      distance = Math.max(1, intro.offsetHeight);
      sync();
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(intro, { box: "border-box" });
    window.addEventListener("scroll", sync, { passive: true });
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", sync);
    };
  }, []);

  return (
    <div className="horizon-opening" ref={opening}>
      <p className="horizon-lead" data-nav-lead ref={lead}>
        <strong>让 AI 学习变得简单。</strong>
        <span>从注意力机制</span><span>到智能体协作，</span>KnowAI 用<span>交互图解、</span>
        <span>论文解读</span><span>和实战案例，</span>带你一步步看懂模型如何工作。
      </p>
      <HorizonFilm />
    </div>
  );
}

function HorizonFilm() {
  const hero = useRef<HTMLElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const controls = useRef<HTMLDivElement>(null);
  const heldFrame = useRef<HTMLCanvasElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const resumeAt = useRef(0);
  const [portrait, setPortrait] = useState(() => window.matchMedia(portraitQuery).matches);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(startsPaused);
  const [visible, setVisible] = useState(false);
  const [demo, setDemo] = useState(false);
  const [failed, setFailed] = useState(false);
  const playing = visible && !paused && !demo && !failed;
  const asset = portrait ? "/horizons/horizon-mobile" : "/horizons/horizon";
  const current = scenes[active];
  const adjacent = (step: number) => (active + step + scenes.length) % scenes.length;

  useEffect(() => {
    const motion = window.matchMedia(motionQuery);
    const format = window.matchMedia(portraitQuery);
    const onMotion = () => { if (motion.matches) setPaused(true); };
    const reframe = () => {
      const video = film.current;
      if (video && heldFrame.current) holdFrame(video, heldFrame.current);
      if (video && video.readyState >= 1) resumeAt.current = video.currentTime;
      setPortrait(format.matches);
      setFailed(false);
    };

    let inView = false;
    const sync = () => setVisible(inView && !document.hidden &&
      !document.documentElement.classList.contains("intro-playing") &&
      !document.querySelector('[role="dialog"][aria-modal="true"]'));
    const observer = new IntersectionObserver(([entry]) => {
      // 滚到下一屏时两块区域的边刚好重合，isIntersecting 仍可能为 true。
      inView = entry.intersectionRatio >= 0.01;
      sync();
    }, { threshold: 0.01 });
    observer.observe(hero.current!);
    // 开场标记和命令面板分别在 html 和 body 上切换滚动锁。
    const overlays = new MutationObserver(sync);
    overlays.observe(document.documentElement, { attributeFilter: ["class"] });
    overlays.observe(document.body, { attributeFilter: ["style"] });
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", onMotion);
    format.addEventListener("change", reframe);
    return () => {
      observer.disconnect();
      overlays.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", onMotion);
      format.removeEventListener("change", reframe);
    };
  }, []);

  useEffect(() => {
    const video = film.current;
    if (!video || !playing) return;
    let disposed = false;
    let frame = 0;
    let previousTime = -1;
    let previousScene = -1;
    const sync = (time: number) => {
      if (time !== previousTime && !video.seeking) {
        previousTime = time;
        let index = scenes.length - 1;
        while (index && scenes[index].start > time) index--;
        if (index !== previousScene) {
          previousScene = index;
          setActive(index);
        }
        const start = scenes[index].start;
        const end = scenes[index + 1]?.start ?? video.duration;
        const progress = (time - start) / (end - start);
        controls.current?.style.setProperty("--shot-progress", String(Math.min(progress, 1)));
      }
    };
    // 优先跟随已显示的视频帧。卡顿或系统降帧时，章节指示仍与画面一致。
    const onFrame: VideoFrameRequestCallback = (_, info) => {
      if (disposed) return;
      sync(info.mediaTime);
      frame = video.requestVideoFrameCallback(onFrame);
    };
    const onPaint = () => {
      if (disposed) return;
      sync(video.currentTime);
      frame = requestAnimationFrame(onPaint);
    };
    const byFrame = typeof video.requestVideoFrameCallback === "function";
    video.muted = true;
    video.play().then(() => {
      if (disposed) return;
      sync(video.currentTime);
      frame = byFrame ? video.requestVideoFrameCallback(onFrame) : requestAnimationFrame(onPaint);
    }).catch(() => {
      // 低电量模式等策略可能阻止自动播放，保留封面和手动播放按钮。
      if (!disposed) setPaused(true);
    });
    return () => {
      disposed = true;
      if (byFrame) video.cancelVideoFrameCallback(frame);
      else cancelAnimationFrame(frame);
      video.pause();
    };
  }, [asset, playing]);

  function releaseFrame() {
    const canvas = heldFrame.current;
    if (!canvas || canvas.hidden) return;
    canvas.hidden = true;
    canvas.width = canvas.height = 0;
  }

  function select(i: number) {
    const video = film.current;
    if (!video || failed) return;
    setActive(i);
    controls.current?.style.setProperty("--shot-progress", "0");
    // 暂停浏览时定位到能看清主体的帧，正在播放时从该镜头开头继续。
    const target = scenes[i].start + (paused ? scenes[i].still : 0);
    if (video.readyState >= 1) {
      video.currentTime = target;
    } else {
      resumeAt.current = target;
      video.preload = "auto";
      if (video.networkState !== video.NETWORK_LOADING) video.load();
    }
  }

  return (
    <section ref={hero} className="horizon" aria-labelledby="hero-heading"
      data-playing={playing || undefined} data-portrait={portrait || undefined}
      onTouchStart={event => {
        const point = event.touches[0];
        touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
      }}
      onTouchCancel={() => { touch.current = null; }}
      onTouchEnd={event => {
        if (!touch.current || demo) return;
        const point = event.changedTouches[0];
        const dx = point.clientX - touch.current.x;
        const dy = point.clientY - touch.current.y;
        touch.current = null;
        if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.6)) select(adjacent(dx < 0 ? 1 : -1));
      }}>
      <div aria-hidden="true" className="horizon-scenes">
        {failed ? (
          <img src={asset + "-cover.webp" + edition} alt="" />
        ) : (
          <video key={asset} ref={film} muted loop playsInline disablePictureInPicture tabIndex={-1}
            poster={asset + "-cover.webp" + edition} preload={paused && !resumeAt.current ? "none" : "metadata"}
            onLoadedMetadata={e => {
              if (resumeAt.current > 0) e.currentTarget.currentTime = resumeAt.current;
              resumeAt.current = 0;
            }}
            onSeeked={releaseFrame}
            onError={e => { if (e.target === e.currentTarget) setFailed(true); }}>
            <source src={asset + ".mp4" + edition} type="video/mp4" />
            <source src={asset + ".webm" + edition} type='video/webm; codecs="vp9"' onError={() => setFailed(true)} />
          </video>
        )}
        {!failed && <canvas ref={heldFrame} hidden width={0} height={0} />}
      </div>
      <div className="horizon-copy">
        <h1 className="hero-enter" id="hero-heading">输入一句话，<span>AI 如何作答？</span></h1>
        <p className="hero-enter">跟着交互图解，走一遍从分词到生成的过程。</p>
        <div className="horizon-actions hero-enter">
          <Link to="/ai-knowledge" onMouseEnter={() => prefetchRoute("/ai-knowledge")}
            onFocus={() => prefetchRoute("/ai-knowledge")}>
            开始探索 <ArrowRight size={18} strokeWidth={1.8} />
          </Link>
          <button onClick={() => setDemo(true)} aria-haspopup="dialog">
            <Play size={14} fill="currentColor" strokeWidth={1.5} /> 协作演示
          </button>
        </div>
      </div>
      <div className="horizon-foot">
        {!failed && (
          <div className="horizon-caption" aria-live={paused ? "polite" : "off"}>
            <span>{String(active + 1).padStart(2, "0")}</span>
            <i />{current.title}<span lang="en">{current.en}</span>
          </div>
        )}
        <button className="horizon-down" aria-label="浏览首页模块"
          onClick={() => {
            const heading = document.getElementById("modules-heading");
            heading?.focus({ preventScroll: true });
            heading?.closest("section")?.scrollIntoView({
              behavior: window.matchMedia(motionQuery).matches ? "instant" : "smooth",
            });
          }}>
          <ArrowDown size={23} strokeWidth={1.4} />
        </button>
        {!failed && (
          <div ref={controls} className="horizon-controls" role="group" aria-label="首屏画面"
            onKeyDown={e => {
              if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
              e.preventDefault();
              const next = adjacent(e.key === "ArrowRight" ? 1 : -1);
              select(next);
              e.currentTarget.querySelector<HTMLButtonElement>(`[data-index="${next}"]`)?.focus();
            }}>
            {scenes.map(({ subject }, i) => (
              <button key={i} data-index={i} className="horizon-track"
                aria-label={`切换到${subject}`} title={subject}
                aria-pressed={active === i} onClick={() => select(i)}>
                {active === i && <i />}
              </button>
            ))}
            <button className="horizon-pause" aria-label={paused ? "播放首屏视频" : "暂停首屏视频"}
              onClick={() => setPaused(value => !value)}>
              {paused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
            </button>
          </div>
        )}
      </div>
      {demo && <Demo onClose={() => setDemo(false)} />}
    </section>
  );
}
