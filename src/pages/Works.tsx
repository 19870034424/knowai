import React from "react";
import { ArrowUpRight, AppWindow, Code2, MousePointer2 } from "lucide-react";

const project = {
  name: "LeiBox",
  url: "/leibox/",
  sections: [
    { path: "react-bits", label: "React Bits", icon: MousePointer2 },
    { path: "prototypes", label: "网页原型", icon: AppWindow },
    { path: "templates", label: "HTML 模板", icon: Code2 },
  ],
};

export default function Works() {
  return (
    <section aria-labelledby="works-title" className="page-enter mx-auto w-full max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-16 lg:pt-20">
      <div className="mb-6 flex items-baseline gap-4 border-b border-lb-border pb-5 sm:mb-9">
        <h1 id="works-title" className="text-3xl font-medium tracking-tight sm:text-4xl">AI 作品</h1>
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-secondary">Works</span>
      </div>

      <article aria-labelledby="leibox-title" className="grid items-center gap-7 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
        <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label="打开 LeiBox（新窗口）"
          className="group relative isolate grid aspect-[16/10] w-full place-items-center overflow-hidden rounded-2xl bg-lb-muted sm:aspect-[2/1] lg:aspect-[1.45/1]">
          <img src="/imgs/works/leibox.webp" alt="" width="960" height="717"
            className="absolute inset-0 -z-20 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/5 via-black/25 to-black/10" />
          <img src="/imgs/works/leibox.svg" alt="" width="604" height="208" className="w-[43%] max-w-[255px] drop-shadow-md" />
        </a>
        <div>
          <div className="flex items-center gap-3 text-xs text-ink-secondary">
            <span className="font-mono tracking-wider">01</span>
            <span className="h-px w-7 bg-lb-border-strong" />
            前端设计
          </div>
          <h2 id="leibox-title" className="mt-4 text-4xl font-medium tracking-[-0.055em] sm:text-5xl">{project.name}</h2>
          <p className="mt-4 max-w-md text-[15px] leading-7 text-ink-secondary sm:text-base sm:leading-7">
            在线试用交互动效，拆解网页原型，挑选适合项目的 HTML 模板。选好组件后，可以把接入说明交给 AI 编程助手。
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium">
            <a href={project.url} target="_blank" rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-cream transition-opacity hover:opacity-80">
              打开项目 <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href={project.url + "components"} target="_blank" rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-1 hover:underline underline-offset-4">
              浏览组件 <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
          <nav aria-label="LeiBox 快捷入口" className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-lb-border pt-4">
            {project.sections.map(({ path, label, icon: Icon }) => (
              <a key={path} href={project.url + path} target="_blank" rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1.5 text-[13px] text-ink-secondary transition-colors hover:text-ink">
                <Icon aria-hidden className="h-4 w-4" strokeWidth={1.6} />{label}
              </a>
            ))}
          </nav>
        </div>
      </article>
    </section>
  );
}
