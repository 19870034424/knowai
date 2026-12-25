import React from "react";
import { KnowAILogo } from "../KnowAILogo";
import { Link } from "react-router-dom";
import { SITE_EMAIL, SITE_MAILTO, SITE_REPO } from "../../site";
import { Mail } from "lucide-react";
import { prefetchRoute } from "../../routes/lazyPages";
import { Reveal } from "./Reveal";
import { AmbientParticles } from "./AmbientParticles";

const FooterColumn: React.FC<{
  title: string;
  links: { name: string; path: string; external?: boolean }[];
}> = ({ title, links }) => (
  <nav aria-label={title}>
    <h3 className="text-sm font-medium text-ink">{title}</h3>
    <ul className="mt-4 flex flex-col gap-3">
      {links.map((link) => (
        <li key={link.name}>
          {link.external ? (
            <a href={link.path} target={link.path.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer" className="text-sm text-ink/70 transition-colors duration-150 hover:text-ink">
              {link.name}
            </a>
          ) : (
            <Link to={link.path} onMouseEnter={() => prefetchRoute(link.path)} className="text-sm text-ink/70 transition-colors duration-150 hover:text-ink">
              {link.name}
            </Link>
          )}
        </li>
      ))}
    </ul>
  </nav>
);

/** 随页面主题切换的 CTA 与页脚（实时 Canvas 星尘粒子） */
export const CtaFooter: React.FC = () => (
  <section aria-labelledby="cta-heading" className="px-2.5 pb-2.5">
    <Reveal>
      <div className="relative mx-auto w-full overflow-hidden rounded-2xl border border-lb-border bg-cream text-ink">
        <AmbientParticles tone="night" />
        {/* 浅色降低光晕强度，保持正文对比度 */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[520px] overflow-hidden opacity-40 dark:opacity-100">
          <div className="aurora-a absolute left-[18%] top-24 h-72 w-72 rounded-full bg-sky-500/20 blur-[110px]" />
          <div className="aurora-b absolute right-[16%] top-36 h-80 w-80 rounded-full bg-violet-500/15 blur-[120px]" />
        </div>
        <div className="relative z-10 flex min-h-[46rem] flex-col sm:min-h-[48rem]">
          <div className="flex flex-1 flex-col items-center justify-center px-6 pt-28 pb-20 text-center sm:pt-36 sm:pb-24">
            <h2 id="cta-heading" className="max-w-2xl text-3xl font-medium tracking-tighter text-balance text-ink sm:text-5xl">
              让好思路，触手可及。
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-ink/70 sm:text-balance">
              发现内容有误，或有想了解的 AI 话题？欢迎来信。
            </p>
            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-5">
              <a
                href={SITE_MAILTO}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink px-6 text-[15px] font-medium tracking-[-0.01em] text-cream transition-[opacity,transform] duration-150 ease-out hover:opacity-85 active:scale-[0.98]"
              >
                <Mail className="w-[15px] h-[15px]" strokeWidth={2.1} />
                <span>{SITE_EMAIL}</span>
              </a>
              <Link
                to="/ai-prompts"
                onMouseEnter={() => prefetchRoute("/ai-prompts")}
                className="inline-flex h-11 items-center justify-center rounded-full border border-ink/20 px-6 text-[15px] font-medium text-ink transition-colors duration-150 hover:bg-ink/10 active:scale-[0.98]"
              >
                浏览提示词实战库
              </Link>
            </div>
          </div>

          <footer className="mt-auto">
            <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
              <div className="grid grid-cols-1 gap-12 border-t border-ink/10 pt-14 pb-16 sm:grid-cols-[1fr_auto] sm:gap-20">
                <div className="flex flex-col items-start">
                  <Link to="/" aria-label="KnowAI 首页" className="inline-flex text-ink transition-opacity duration-150 hover:opacity-70">
                    <KnowAILogo className="h-[22px] w-auto" />
                  </Link>
                  <p className="mt-5 max-w-64 text-sm leading-6 text-ink/70">
                    面向开发者的极简 AI 知识库与实战提示词工作台。独立编辑维护，持续更新。
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-12 sm:grid-cols-3 sm:gap-16">
                  <FooterColumn
                    title="阅读"
                    links={[
                      { name: "AI 知视", path: "/ai-knowledge" },
                      { name: "AI 文章", path: "/ai-article" },
                      { name: "AI 日报", path: "/ai-daily" },
                    ]}
                  />
                  <FooterColumn
                    title="参考"
                    links={[
                      { name: "提示词与实战", path: "/ai-prompts" },
                      { name: "AI 作品", path: "/ai-application" },
                    ]}
                  />
                  <FooterColumn
                    title="联系"
                    links={[
                      { name: "GitHub", path: SITE_REPO, external: true },
                      { name: SITE_EMAIL, path: SITE_MAILTO, external: true },
                    ]}
                  />
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-ink/10 py-6 text-[13px] text-ink/70">
                <p>© {new Date().getFullYear()} KnowAI</p>
                <span className="font-mono text-xs text-ink/70">⌘K 搜索 · D 切换主题</span>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </Reveal>
  </section>
);
