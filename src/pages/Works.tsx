import React, { useEffect, useRef } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Box, Github, Mail } from "lucide-react";
import { SITE_EMAIL, SITE_MAILTO, SITE_REPO } from "../site";
import "./Works.css";

const projects = [
  {
    name: "LeiBox",
    icon: Box,
    description: "一个可以动手试的前端设计工具箱。在线体验 React Bits 动效，浏览网页原型和 HTML 模板，把喜欢的设计带回自己的项目。",
    url: "https://knowai.site/leibox/",
    image: "/imgs/works/leibox.webp",
    logo: "/imgs/works/leibox.svg",
    more: { label: "浏览组件", url: "https://knowai.site/leibox/components" },
  },
];

const contacts = [
  { name: "GitHub", icon: Github, href: SITE_REPO, label: SITE_REPO.replace("https://github.com/", "") },
  { name: "Email", icon: Mail, href: SITE_MAILTO, label: SITE_EMAIL },
];

function StudioDog() {
  return (
    <svg className="studio-dog" aria-hidden="true" viewBox="149 206 162 167" fill="var(--background)" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="230" cy="363" rx="72" ry="5" fill="currentColor" opacity=".08" stroke="none" />
      <g strokeWidth="2.3">
        <path className="studio-tail" d="M241 343q34 3 39-28 3-13 12-4 12 33-43 47z"/>
        <path d="M187 268q-5 27 4 53l-3 27q-13 5-8 13h68c31-7 5-75-28-94Z"/>
        <path d="M195 290q30-7 35-14 24 17 28 49-23-21-42 2l-6-13z" fill="currentColor" stroke="none" opacity=".17"/>
        <path d="M205 316l-2 32q-12 3-9 13h19l6-25m27 12q-28 0-26 13m9-13q-8-22 11-25" />
        <path d="M182 267q-10 16 4 27l-2-6q17 18 32-2l-1 6q18-8 10-28z" fill="currentColor"/>
        <path d="M170 236q-8 31 2 38 26 25 52 1 13-8 5-40-31-33-59 1Z"/>
        <path d="M185 223q-17-15-26-4-4 12 4 35 7 14 13-8zM213 222q18-15 25-1 8 21-2 35-10 8-13-13Z" fill="currentColor"/>
        <path d="M191 221q-15 1-20 23 4 16 12 18 12-9 8-41m16 0q18 4 18 29l-10 10q-12-4-8-39" stroke="none" fill="currentColor" opacity=".19"/>
        <g fill="currentColor"><circle cx="182" cy="249" r="2"/><circle cx="213" cy="249" r="2"/><path d="M191 262q6-4 12 0-5 10-12 0Z"/></g>
        <path d="M189 270q4 3 8-2 5 5 9 1" fill="none"/>
      </g>
    </svg>
  );
}

function ReadingProgress() {
  const meter = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function update() {
      const progress = Math.min(1, Math.max(0, window.scrollY / (document.documentElement.scrollHeight - innerHeight || 1)));
      meter.current?.style.setProperty("--progress", String(progress));
      if (meter.current) meter.current.dataset.value = String(Math.round(progress * 100)).padStart(2, "0");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return <div ref={meter} className="studio-progress" aria-hidden="true"/>;
}

export default function Works() {
  return (
    <section className="studio" aria-labelledby="works-title">
      <ReadingProgress />
      <div className="studio-intro">
        <div className="studio-lockup">
          <h1 id="works-title" aria-label="KnowAI 作品"><span>KnowAI</span> <span>makes</span> <span>things.</span></h1>
          <StudioDog />
          <p><strong>作品</strong> DESIGN / CODE / OPEN SOURCE</p>
        </div>
        <button type="button" onClick={() => document.getElementById("studio-work")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}>
          <ArrowDown size={17} /> 往下滑
        </button>
      </div>
      <div className="studio-index" id="studio-work">
        <h2 data-order="01">作品 / PROJECTS</h2>
        {projects.map(({ name, icon: Icon, description, url, image, logo, more }, index) => (
          <article key={name} className="studio-project" data-order={String(index + 1).padStart(2, "0")}>
            <a className="studio-art" href={url} target="_blank" rel="noopener noreferrer" aria-label={`打开 ${name}（新窗口）`}>
              <img loading="lazy" src={image} alt="" width="960" height="717" />
              <img loading="lazy" src={logo} alt="" width="604" height="208" />
            </a>
            <div className="studio-copy">
              <h3><Icon aria-hidden strokeWidth={1.8}/>{name}</h3>
              <p>{description}</p>
              <div>
                <a href={url} target="_blank" rel="noopener noreferrer">打开项目<ArrowRight size={16}/></a>
                {more && <a href={more.url} target="_blank" rel="noopener noreferrer">{more.label}<ArrowUpRight size={15}/></a>}
              </div>
            </div>
          </article>
        ))}
        <h2 data-order="02">联系 / ELSEWHERE</h2>
        {contacts.map(({ name, icon: Icon, href, label }, index) => (
          <a className="studio-contact" key={name} href={href} target={index === 0 ? "_blank" : undefined} rel="noopener noreferrer">
            <Icon size={22}/><small>0{index + 1}</small><strong>{name}</strong><span>{label}</span><ArrowUpRight size={22}/>
          </a>
        ))}
        <div className="studio-signature" aria-hidden="true">KnowAI</div>
      </div>
    </section>
  );
}
