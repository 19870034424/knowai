import { useState } from "react";
import type { ChapterStepProps } from "../../registry/types";
import { choices, useLesson } from "../../lesson";
import "./FirstVote.css";

function Asterisk() {
  return <svg className="fv-burst" aria-hidden="true" viewBox="-50 -50 100 100">
    {Array.from({ length: 6 }, (_, i) =>
      <path key={i} d="M0 -48V48" stroke="currentColor" strokeWidth="11" transform={'rotate('+i*30+')'} />
    )}
  </svg>;
}

function Next({ children = "继续" }: { children?: string }) {
  const { next, restart, isLast } = useLesson();
  return <button type="button" className="fv-next" onClick={isLast ? restart : next} data-no-advance>
    {isLast ? "重新体验" : children}
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
      <path d={isLast ? "M7 18A14 14 0 1 1 9 29 M7 5V18H19" : "M3 20H36M22 6L36 20L22 34"} fill="none" stroke="currentColor" strokeWidth="2.6"/>
    </svg>
  </button>;
}

function Ring() {
  return <svg className="fv-ring" aria-hidden="true" viewBox="0 0 196 122" fill="none">
    <path pathLength="1" d="M139 12C108 0 22 17 8 66C-8 124 143 126 182 74C214 25 117 -3 50 32" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round"/>
  </svg>;
}

function Clip() {
  return <svg className="fv-clip" viewBox="0 0 80 200" fill="none" aria-hidden="true">
    <path d="M65 53V155C65 203 7 203 7 155V30Q7 7 29 7T51 30V149C51 173 22 173 22 149V57" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
  </svg>;
}

function Document({ complete = false }: { complete?: boolean }) {
  return <article className={'fv-doc' + (complete ? " fv-full" : "")} aria-label="员工手册原文">
    <div className="fv-leaf card">
      <Clip />
      <div className="fv-id"><span>员工手册</span><span>HR–04</span></div>
      <hr className="rule"/>
      <h3>第四章　假期制度</h3>
      <p>入职不满一年的员工，<br/>全年带薪年假额度为 <b>5 天<Ring /></b>。</p>
      {complete
        ? <p className="fv-condition">新员工首年<span>按月折算</span>。</p>
        : <div className="fv-ruling" aria-hidden="true" />}
      <div className="fv-filing">虚构案例</div>
    </div>
  </article>;
}

function Pencil() {
  return <svg aria-hidden="true" className="fv-pencil" viewBox="0 0 62 640" fill="none">
    <path d="M6 538V22Q6 8 20 8H42Q56 8 56 22V538L31 632Z" fill="var(--surface-3)" stroke="var(--text-2)" strokeWidth="2"/>
    <path d="M7 532V22Q7 9 20 9H42Q55 9 55 22V532Q46 506 39 534Q30 505 22 534Q15 506 7 532" fill="var(--accent)" />
    <path d="M7 532V48H22V534Q15 506 7 532" fill="var(--surface-2)" opacity=".35"/>
    <path d="M39 534V48H55V532Q46 506 39 534" fill="var(--text)" opacity=".24"/>
    <path d="M22 599L31 632L40 599Q32 589 22 599ZM5 48H57V95H5Z" fill="var(--text)"/>
    <path d="M7 55H55M7 87H55M7 79H55" stroke="var(--surface-2)" strokeWidth="3"/>
    <path d="M20 101V502" stroke="var(--surface-2)" strokeWidth="2" opacity=".5"/>
  </svg>;
}

function Cover() {
  return <section className="fv-screen fv-cover">
    <div className="fv-heading">
      <h1><span className="fv-brand"><Asterisk/>轻松理解</span>
        <span className="fv-word">RAG</span></h1>
      <p className="fv-translation">检索增强生成 <i/> Retrieval-Augmented Generation</p>
      <p className="fv-hook">哪一条写了 <strong>3 天年假</strong>？</p>
      <Next>开始查证</Next>
    </div>
    <div className="fv-papers">
      <Document/>
      <div className="fv-sticky">
        <span>助手回答</span><b><i className="hero-num">3</i> 天</b>
        <svg viewBox="0 0 210 40" aria-hidden="true"><path d="M5 31Q93 10 205 11L62 30" stroke="currentColor" fill="none" strokeWidth="5" strokeLinecap="round" /></svg>
      </div>
      <Pencil/>
    </div>
  </section>;
}

function Question() {
  return <section className="fv-screen fv-question">
    <div className="fv-calendar card">
      <div className="fv-spine" aria-hidden="true">{Array.from({length: 9}, (_,i) => <i key={i}/>)}</div>
      <div className="fv-month"><span className="hero-num">06</span><strong>月入职</strong></div>
      <hr className="rule"/>
      <div className="fv-months" aria-label="十二个月，六月入职">
        {Array.from({length: 12},(_,i) =>
          <span key={i}>{i+1}{i === 5 && <Ring/>}</span>)}
      </div>
    </div>
    <div className="fv-copy">
      <div className="fv-kicker"><Asterisk/>新员工提问</div>
      <h2>我六月入职，<br/>今年能休<br/><em>几天年假？</em></h2>
      <Next>看看回答</Next>
    </div>
  </section>;
}

function Citation() {
  const [open, setOpen] = useState(false);
  const { auto } = useLesson();
  const revealed = auto || open;
  return <section className="fv-screen fv-citation">
    <div className="fv-copy">
      <div className="fv-kicker"><Asterisk/>公司助手的回答</div>
      <h2><i className="hero-num">3</i> 天<span>。</span></h2>
      <button className="fv-cite" type="button" data-no-advance aria-expanded={revealed} aria-controls="fv-source" onClick={()=>setOpen(!revealed)}>
        <svg width="39" height="42" viewBox="0 0 36 40" fill="none" aria-hidden="true">
          <path d="M5 3H22L31 12V37H5ZM21 3V13H30M11 20H25M11 27H22" stroke="currentColor" strokeWidth="2.4"/>
        </svg>
        员工手册 · 第 4 章 <span>{revealed ? "收起原文" : "查看原文"}</span>
      </button>
      <Next>我来判断</Next>
    </div>
    <div id="fv-source" className="fv-source">
      {revealed ? <Document complete/> :
        <button type="button" className="fv-book" data-no-advance onClick={()=>setOpen(true)} aria-label="翻开员工手册第四章">
          <span>EMPLOYEE HANDBOOK</span>
          <b>员工手册</b>
          <Asterisk/>
          <span>第四章　假期制度</span>
        </button>}
    </div>
  </section>;
}

function Poll() {
  const { vote, choose } = useLesson();
  return <section className="fv-screen fv-poll">
    <div className="fv-copy">
      <div className="fv-kicker"><Asterisk/>轮到你判断</div>
      <h2>六月入职，<br/>今年能休<br/>几天年假？</h2>
      <p>全年额度为 5 天，首年按月折算。</p>
    </div>
    <div className="fv-ballot card">
      <h3>你会怎么回答？</h3>
      <div role="group" aria-label="选择你的答案">
        {choices.map((choice,i) =>
          <button type="button" key={choice} className="fv-choice" data-no-advance aria-pressed={vote === choice} onClick={()=>choose(choice)}>
            <span className="fv-letter">{'ABC'[i]}{vote === choice && <Ring/>}</span>
            <b>{choice}</b>
          </button>)}
      </div>
      <div className="fv-poll-action">
        <p aria-live="polite">{vote ? '已选「'+vote+'」' : '单选，可改选'}</p>
        <Next>{vote ? "保留选择" : "暂时跳过"}</Next>
      </div>
    </div>
  </section>;
}

function Inspect() {
  const { vote, prev } = useLesson();
  return <section className="fv-screen fv-inspect">
    <div className="fv-copy">
      <button className="fv-back" data-no-advance onClick={prev}>{vote ? '你的选择 · '+vote : '还没选择'}<small>返回投票</small></button>
      <h2>模型到底<br/>读到了<em>哪几行</em>？</h2>
      <Next>打开手册</Next>
    </div>
    <div className="fv-investigation" aria-label="查找影响结论的条款">
      <Document complete/>
      <div className="fv-lens" aria-hidden="true">
        <div><b>按月折算</b></div>
      </div>
    </div>
  </section>;
}

export default function FirstVote({ step }: ChapterStepProps) {
  if (step === 0) return <Cover/>;
  if (step === 1) return <Question/>;
  if (step === 2) return <Citation/>;
  if (step === 3) return <Poll/>;
  if (step === 4) return <Inspect/>;
  return null;
}
