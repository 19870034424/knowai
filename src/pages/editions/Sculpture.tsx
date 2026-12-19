import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";

const figures = [
  { name: "Agent Loop", id: "agent-loop" },
  { name: "多头注意力", id: "multi-head-attention" },
  { name: "表征空间", id: "representation-space" }
];
const tau = Math.PI * 2;
const rings = 340, samples = 66;
type Point = [number, number, number];

function spine(t: number, kind: number): Point {
  const {sin, cos} = Math;
  if (kind === 0) return [sin(t)+2*sin(2*t), cos(t)-2*cos(2*t)+.44, -1.19*sin(3*t)];
  if (kind === 1) return [2.52*cos(t),1.84*sin(2*t),1.14*sin(t)];
  return [2.28*cos(t), 2.28*sin(t), .89*sin(5*t)];
}

// 沿空间曲线的切线建立截面，缓存坐标和法线。每帧只需要旋转、投影和绘点。
function surface(kind: number) {
  const mesh = new Float32Array(rings*samples*6);
  let n = 0;
  for (let i=0; i<rings; i++) {
    const t = tau*i/rings;
    const [x,y,z] = spine(t,kind);
    const [u,v,w] = spine(t+.0001,kind);
    const length = Math.hypot(u-x,v-y,w-z);
    const dx = (u-x)/length, dy = (v-y)/length, dz = (w-z)/length;
    const norm = Math.hypot(dx,dy);
    const ax = -dy/norm, ay = dx/norm;
    const radius = kind === 2 ? .88+.23*Math.cos(t*5) : .68;
    for (let j=0; j<samples; j++) {
      const angle = tau*j/samples + t*2;
      const a = Math.cos(angle), b = Math.sin(angle);
      const nx = a*ax - b*ay*dz, ny = a*ay+b*ax*dz, nz = b*norm;
      mesh.set([x+radius*nx,y+radius*ny,z+radius*nz,nx,ny,nz],n);
      n+=6;
    }
  }
  return mesh;
}

export function Sculpture() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(()=>!matchMedia("(prefers-reduced-motion: reduce)").matches);
  const phase = useRef(0);
  const figure = figures[index];

  useEffect(()=>{
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    const toggle=()=>setPlaying(!motion.matches);
    motion.addEventListener("change",toggle);
    return ()=>motion.removeEventListener("change",toggle);
  },[]);

  useEffect(() => {
    const element = canvas.current!;
    const ctx = element.getContext("2d");
    if (!ctx) return;
    const mesh = surface(index);
    let frame = 0, previous = 0, visible = false;
    const paint = () => {
      const width = element.width, height = element.height;
      const unit = Math.min(width/7.9,height/7.65);
      const tilt = .25*Math.sin(phase.current*.91) + .11;
      const turn = .41*Math.cos(phase.current*.82+.6);
      const spin = -.38 + phase.current*.22;
      const a = Math.cos(tilt), b = Math.sin(tilt), c = Math.cos(turn), d = Math.sin(turn);
      const e = Math.cos(spin), f = Math.sin(spin);
      ctx.clearRect(0,0,width,height);
      ctx.fillStyle = "#eeffe8";
      for(let n=0; n<mesh.length; n+=6) {
        const x = c*mesh[n]+d*mesh[n+2], z = c*mesh[n+2]-d*mesh[n];
        const y = a*mesh[n+1]-b*z, depth = b*mesh[n+1]+a*z;
        const nx = c*mesh[n+3]+d*mesh[n+5], nz = c*mesh[n+5]-d*mesh[n+3];
        const ny = a*mesh[n+4]-b*nz, facing = b*mesh[n+4]+a*nz;
        if(facing < -.04) continue;
        const light = Math.max(0, .42*nx-.68*ny+.58*facing);
        const rim = Math.pow(1-Math.max(0,facing),3);
        const scale = unit * 12/(12-.8*depth);
        const size = Math.max(1,scale*(.022+.018*light+.012*rim));
        ctx.globalAlpha = Math.min(1,(.21+.72*light+.48*rim)*(.79+.15*depth));
        ctx.fillRect(width*.5 + (x*e-y*f)*scale, height*.5 + (x*f+y*e)*scale, size, size);
      }
    };
    const draw = (now: number) => {
      if (now-previous >= 1000/24) {
        if (previous) phase.current += Math.min(now-previous,80)*.00048;
        previous = now;
        paint();
      }
      frame = requestAnimationFrame(draw);
    };
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio||1,2);
      element.width = Math.round(element.clientWidth*ratio);
      element.height = Math.round(element.clientHeight*ratio);
      paint();
    });
    resize.observe(element);
    const sync = () => {
      cancelAnimationFrame(frame);
      previous = 0;
      if (playing && visible && !document.hidden) frame=requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry])=>{ visible=entry.isIntersecting; sync(); });
    observer.observe(element);
    document.addEventListener("visibilitychange",sync);
    return ()=>{
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange",sync);
    };
  },[playing,index]);

  return <figure className="i-sculpt">
    <canvas aria-hidden="true" ref={canvas} />
    <figcaption>
      <span>0{index+1} / 03</span>
      <Link to={"/ai-knowledge/"+figure.id} aria-live="polite">{figure.name}<ArrowUpRight size={15}/></Link>
      <button aria-label="上一件图形" onClick={()=>setIndex((index+2)%3)}><ArrowLeft size={16}/></button>
      <button aria-label={playing ? "暂停旋转" : "开始旋转"} onClick={()=>setPlaying(!playing)}>{playing?<Pause size={13}/>:<Play size={13}/>}</button>
      <button aria-label="下一件图形" onClick={()=>setIndex((index+1)%3)}><ArrowRight size={16}/></button>
    </figcaption>
  </figure>;
}
