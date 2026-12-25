/**
 * 首页 · Bold（精简版）
 *
 * 只保留五段，每段只说一件事：
 *   1. Hero：开场动画 → 弧线短片与学习入口，按需打开协作演示
 *   2. 模块：五个栏目共用文字目录
 *   3. Attention 实验室：悬停词元，看懂 Transformer
 *   4. FAQ
 *   5. 随站内主题切换的 CTA + Footer
 */

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Plus } from "lucide-react";
import { prefetchRoute } from "../routes/lazyPages";
import { Reveal } from "../components/landing/Reveal";
import { Stitches } from "../components/landing/Stitches";
import { HorizonHero } from "../components/landing/HorizonHero";
import { AttentionPlayground } from "../components/landing/AttentionPlayground";
import { CtaFooter } from "../components/landing/CtaFooter";
import { IntroSplash } from "../components/landing/IntroSplash";
import { OPEN_PALETTE_EVENT } from "../components/CommandPalette";

const MODULES = [
  { title: "知视", path: "/ai-knowledge", description: "从图解和互动示例看懂 AI 概念" },
  { title: "文章", path: "/ai-article", description: "读懂论文、工程实践与技术观察" },
  { title: "提示词", path: "/ai-prompts", description: "填写变量，试用实战指令和编程方法" },
  { title: "作品", path: "/ai-application", description: "在 LeiBox 探索交互组件与动效" },
  { title: "日报", path: "/ai-daily", description: "追踪近期热点，回看每日进展与来源" },
];

const FAQ_ITEMS = [
  {
    q: "KnowAI 里的内容全部免费吗？",
    a: "全部免费开源：AI 知视、深度文章、实战提示词、AI 编程方法、系统源码拆解与每日 AI 日报，不收邮箱、不弹窗，点开即读。",
  },
  {
    q: "什么是 Agent Harness？和 Agent Cast 有什么关系？",
    a: "Harness 是包在模型外面的那层「工作台」：上下文、工具调用、会话与权限。Agent Cast 不重造 Harness，而是在 Claude Code、Codex、Antigravity 等原生客户端之上加一层薄薄的调度，让它们互相派活、交叉审查。",
  },
  {
    q: "实战提示词和普通模板库有什么区别？",
    a: "每条指令都可以填变量、一键加只读护栏，并写明什么时候用、为什么有效；还完整收录了三模型协同与两轮代码审查的工作流。",
  },
  {
    q: "有哪些快捷键？",
    a: "任意页面按 ⌘K / Ctrl+K 打开搜索；在非输入区域按 D 切换深浅色；向下阅读时顶栏自动收起，回滑立即出现。",
  },
];

const Home: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="page-enter flex flex-1 flex-col overflow-x-clip bg-cream text-ink">
      <IntroSplash />

      <HorizonHero />

      <div className="relative mx-auto w-full max-w-6xl">
        <div aria-hidden="true" className="landing-rail absolute inset-y-0 left-0" />
        <div aria-hidden="true" className="landing-rail absolute inset-y-0 right-0" />

        {/* ═══════════════════════════ MODULES ═══════════════════════════ */}
        <section aria-labelledby="modules-heading" className="relative border-t border-dashed border-lb-border/60 py-14 sm:py-20">
          <Stitches />
          <div className="px-5 sm:px-8">
            <Reveal className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs tracking-widest text-ink-secondary uppercase">The modules</p>
                <h2 id="modules-heading" tabIndex={-1} className="mt-3 text-3xl font-medium tracking-tighter text-balance text-ink sm:text-4xl">
                  探索 KnowAI
                </h2>
              </div>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
                className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-ink transition-colors duration-150 hover:text-ink-secondary"
              >
                <span>查找栏目</span>
                <kbd className="rounded-md border border-lb-border px-1.5 py-0.5 font-mono text-[10.5px] text-ink-tertiary">⌘K</kbd>
              </button>
            </Reveal>

            <Reveal delay={80} className="mt-8 border-t border-lb-border">
              {MODULES.map((item, index) => (
                <Link key={item.path} to={item.path}
                  onMouseEnter={() => prefetchRoute(item.path)}
                  onFocus={() => prefetchRoute(item.path)}
                  className="group grid grid-cols-[24px_minmax(0,1fr)_22px] items-center gap-x-3 gap-y-1 border-b border-lb-border py-5 transition-colors hover:bg-lb-muted/50 focus-visible:outline-offset-[-2px] sm:grid-cols-[52px_24%_1fr_32px] sm:py-7">
                  <span aria-hidden="true" className="font-mono text-xs text-ink-secondary sm:pl-3">0{index + 1}</span>
                  <h3 className="text-xl font-medium tracking-tight sm:text-2xl">{item.title}</h3>
                  <span className="col-start-2 row-start-2 text-sm leading-6 text-ink-secondary sm:col-start-3 sm:row-start-1 sm:text-[15px]">{item.description}</span>
                  <ArrowUpRight aria-hidden="true" className="col-start-3 row-start-1 h-5 w-5 transition-transform group-hover:rotate-45 group-focus-visible:rotate-45 motion-reduce:transition-none sm:col-start-4" />
                </Link>
              ))}
            </Reveal>
          </div>
        </section>

        {/* ═══════════════════════════ ATTENTION LAB ═══════════════════════════ */}
        <section aria-labelledby="attn-heading" className="relative border-t border-dashed border-lb-border/60 py-24 sm:py-32">
          <Stitches />
          <div className="px-5 sm:px-8">
            <Reveal className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
              <div>
                <p className="font-mono text-xs tracking-widest text-ink-secondary uppercase">Attention lab</p>
                <h2 id="attn-heading" className="mt-3 text-3xl font-medium tracking-tighter text-balance text-ink sm:text-4xl">
                  Transformer 的秘密，
                  <br className="hidden sm:block" />
                  一次悬停就看懂。
                </h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-ink-secondary lg:justify-self-end">
                句子里每个词都会「回头看」其它词。把鼠标停在任意一个词上，切换不同的注意力头，看模型如何同时捕捉指代、语法和局部搭配。
              </p>
            </Reveal>
            <Reveal delay={80} className="mt-12">
              <AttentionPlayground />
            </Reveal>
          </div>
        </section>

        {/* ═══════════════════════════ FAQ ═══════════════════════════ */}
        <section aria-labelledby="faq-heading" className="relative border-t border-dashed border-lb-border/60">
          <Stitches />
          <div className="w-full px-5 py-24 sm:px-8 sm:py-32">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
              <Reveal>
                <p className="font-mono text-xs tracking-widest text-ink-secondary uppercase">FAQ</p>
                <h2 id="faq-heading" className="mt-3 text-3xl font-medium tracking-tighter text-balance text-ink sm:text-4xl">
                  你可能想问的。
                </h2>
              </Reveal>
              <Reveal delay={100}>
                <div className="-mt-5">
                  {FAQ_ITEMS.map((item, index) => {
                    const open = openFaq === index;
                    return (
                      <div key={item.q} className="border-b border-dashed border-lb-border/60">
                        <button
                          type="button"
                          aria-expanded={open}
                          onClick={() => setOpenFaq(open ? null : index)}
                          className="flex w-full items-center justify-between gap-4 py-5 text-left"
                        >
                          <span className="text-[15px] font-medium tracking-tight text-ink sm:text-base">{item.q}</span>
                          <Plus
                            aria-hidden="true"
                            strokeWidth={2}
                            className={`h-4 w-4 shrink-0 text-ink-secondary transition-transform duration-200 ease-out ${open ? "rotate-45" : ""}`}
                          />
                        </button>
                        <div
                          className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                          style={{ transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)" }}
                        >
                          <div className="overflow-hidden">
                            <p className={`max-w-2xl pb-5 text-sm leading-6 text-ink-secondary transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0"}`}>
                              {item.a}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </div>

      <CtaFooter />
    </div>
  );
};

export default Home;
