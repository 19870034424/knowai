import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Edition, Issues } from "./Shared";
import "./journal.css";

const features = [
  { title: "一双眼睛够用吗？", label: "知视", meta: "多头注意力", path: "/ai-knowledge/multi-head-attention",
    lead: "同一句话里，词语位置、语法和指代如何被同时捕捉？" },
  { title: "Attention Is All You Need", label: "文章", meta: "论文导读", path: "/ai-article/transformer",
    lead: "回到 2017 年的那篇论文，看一个新架构如何重新组织语言。" },
  { title: "给 Agent 留下什么？", label: "文章", meta: "上下文工程", path: "/ai-article/context",
    lead: "当对话越来越长，筛选、压缩和取回信息就成了设计问题。" },
];

// 点阵、相交的平面、逐层收窄的窗口，分别对应三篇选读的主题。
function Plate({ index }: { index: number }) {
  return <svg className={"j-plate j-p" + index} viewBox="0 0 400 202" aria-hidden="true">
    {index === 0 && Array.from({length: 23}, (_, x) => Array.from({length: 11}, (_, y) => {
      const d = Math.hypot(Math.abs(x - 11) - 4, y - 5);
      return <circle key={x + "-" + y} cx={24 + 16*x} cy={21 + 16*y}
        r={d < 1.6 ? 7.5 : 1.2 + 5.5 * (.5 + Math.cos(d * 1.15) / 2)}
        fill={d < 1.6 ? "#e7331d" : "#1e211f"} />;
    }))}
    {index === 1 && <g transform="translate(200 100) rotate(-24)">
      {Array.from({length: 29}, (_, i) =>
        <ellipse key={i} rx="128" ry="43" transform={"rotate(" + (i*3.1-43) + ")"} fill="none" stroke="#fbf4de" strokeWidth="1.3"/>)}
      <circle r="23" fill="#171714" />
    </g>}
    {index === 2 && <g transform="translate(200 101)">
      {Array.from({length: 28}, (_, i) => <rect key={i} x="-124" y="-126" width="248" height="252"
        transform={"scale(" + Math.pow(.932,i) + ") rotate(" + (i*7.6) + ")"}
        stroke={i>18 ? "#fa4a29" : "#f3ead6"} strokeWidth="1.4" vectorEffect="non-scaling-stroke" fill="none"/>)}
    </g>}
  </svg>;
}

export default function Journal() {
  return <Edition id="a">
    <div className="ka-wrap">
      <section className="j-cover" aria-labelledby="cover-title">
        <div className="j-copy">
          <div className="j-kicker"><i /> KNOWAI JOURNAL <span>/</span> 封面专题</div>
          <h1 id="cover-title">一句话里，<br/><em>AI</em> 在看谁？</h1>
          <p>“小猫钻进纸箱，因为它困了。” 这里的「它」指谁？跟着一句话，看看注意力机制怎样把词语联系起来。</p>
          <Link className="j-read" to="/ai-knowledge/attention"><span><ArrowRight size={22}/></span>阅读交互图解</Link>
        </div>
        <figure>
          <Link to="/ai-knowledge/attention" aria-label="打开注意力机制图解">
            <img src="/editions/attention.webp" alt="眼睛与像素相接的雕像剪影，背后一轮朱红色圆日" width="1536" height="1024" />
          </Link>
          <figcaption><span>FIG. 01</span> 注意力机制 <em>Attention</em></figcaption>
        </figure>
      </section>
      <section className="j-chapter" aria-labelledby="features-title">
        <div className="j-head"><h2 id="features-title">延伸阅读</h2><em>Further reading</em><Link to="/ai-article">全部文章 <ArrowUpRight size={16}/></Link></div>
        <div className="j-trio">
          {features.map((item,i)=><Link to={item.path} key={item.path}>
            <Plate index={i}/>
            <div className="j-tag"><b>0{i+1}</b>{item.label}　/　{item.meta}</div>
            <h3>{item.title}</h3><p>{item.lead}</p>
          </Link>)}
        </div>
      </section>
      <section className="j-digest j-chapter" aria-label="日报与实践">
        <div><div className="j-head"><h2>AI 日报</h2><em>Dispatches</em><Link to="/ai-daily">往期 <ArrowUpRight size={16}/></Link></div>
          <Issues /></div>
        <aside><span>实践手记　/　PROMPTS</span><h2>让模型先问你<br/>三个问题。</h2>
          <p>动手前，先把目标、约束和验收标准说清楚。去提示词库试试「先反问对齐，再出 3 版方案」。</p>
          <Link to="/ai-prompts">打开提示词库 <ArrowUpRight size={17}/></Link>
        </aside>
      </section>
      <Link className="j-end" to="/ai-application"><span>作品选登</span>LeiBox <em>前端交互与动效库</em><ArrowRight /></Link>
    </div>
  </Edition>;
}
