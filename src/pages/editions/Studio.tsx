import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, Copy, Layers, Network, Newspaper, TerminalSquare, Waypoints } from "lucide-react";
import { practicalPromptsData } from "../../data/practicalPromptsData";
import { aiKnowledgeConceptData } from "../../data/aiKnowledgeConceptData";
import { aiArticleData } from "../../data/aiArticleData";
import { Edition, Issues } from "./Shared";
import "./studio.css";

const demo = [
  { word: "小猫", to: [1, 5, 4], note: "“小猫”是动作的发出者。看看它和“钻进”“困了”的关系。" },
  { word: "钻进", to: [2, 0, 3], note: "谁钻进了哪里？这个动词把“小猫”和“纸箱”连在一起。" },
  { word: "纸箱", to: [1, 0, 4], note: "“钻进”提示我们，纸箱是动作指向的地点。" },
  { word: "因为", to: [5, 1, 4], note: "“因为”连接前面的动作和后面的原因。" },
  { word: "它", to: [0, 5, 2], note: "“困了”提示我们，这里的“它”更可能指小猫。" },
  { word: "困了", to: [4, 0, 3], note: "谁会犯困？从“它”回看“小猫”，理解这句话的因果关系。" },
];
const panels = [
  { name: "交互图解", icon: Network, url: "/ai-knowledge/attention", link: "深入了解注意力" },
  { name: "提示词练习", icon: TerminalSquare, url: "/ai-prompts", link: "全部提示词" },
  { name: "AI 日报", icon: Newspaper, url: "/ai-daily", link: "全部日报" },
];
const tracks = [
  { name: "初识大模型", text: "把一句话拆给模型读", ids: ["token","llm","attention","transformer"] },
  { name: "搭建知识库", text: "从文档到有依据的回答", ids: ["chunk","embedding","vector-database","rag"] },
  { name: "开发智能体", text: "让模型调用工具完成任务", ids: ["agent","function-calling","mcp","multi-agent"] }
];

function SignalField() {
  return <svg className="s-field" aria-hidden="true" viewBox="0 0 1600 680" preserveAspectRatio="none">
    <defs>
      <linearGradient id="s-spectrum" x2="100%">
        <stop stopColor="#0760fa"/><stop offset=".27" stopColor="#609aff" stopOpacity=".22"/>
        <stop offset=".51" stopColor="#fff" stopOpacity="0"/>
        <stop offset=".77" stopColor="#7a9bff" stopOpacity=".5"/><stop offset="1" stopColor="#205dff"/>
      </linearGradient>
    </defs>
    <g fill="none" stroke="url(#s-spectrum)">
      {Array.from({length:58}, (_,i) => {
        const t=i/57;
        return <path key={i} strokeWidth={i%10 === 0 ? .85 : 1.8}
          strokeDasharray={i%10 === 0 ? undefined : "0.1 7.4"} strokeLinecap="round"
          d={`M-10 ${126+t*390} C305 ${540-300*t} 454 ${50+640*t} 811 395 S1300 ${50+t*734} 1610 ${410-310*t}`}/>;
      })}
    </g>
  </svg>;
}

function Attention() {
  const [target, setTarget] = useState(4);
  const {to, note} = demo[target];
  return <div className="s-demo">
    <h2>注意力机制如何关联词语？</h2>
    <div className="s-phrase">
      <svg key={target} aria-hidden="true" viewBox="0 0 600 96" preserveAspectRatio="none">
        {to.map((end,i) => <path key={end} d={`M${target*100+50} 97 C${target*100+50} ${-20+i*32} ${end*100+50} ${-20+i*32} ${end*100+50} 97`}
          fill="none" stroke="currentColor" strokeWidth={3-i*.65} opacity={1-i*.32} pathLength="1" />)}
      </svg>
      {demo.map(({word},i) => <button type="button" key={word} aria-pressed={target===i}
        className={to[0]===i ? "s-match" : ""} onClick={()=>setTarget(i)}>{word}</button>)}
    </div>
    <p aria-live="polite">{note}</p>
    <small>点击任意词语切换连线 · 教学示意</small>
  </div>;
}

const sample = practicalPromptsData.find(p=>p.id==="align-then-3-options")!;
function TryPrompt({goal,setGoal}: {goal: string; setGoal: (value: string) => void}) {
  const [result,setResult] = useState("");
  const text = sample.template.replace("{{task_goal}}", () => goal.trim() || "（填写你的目标）");
  async function copy() {
    try { await navigator.clipboard.writeText(text); setResult("已复制"); }
    catch { setResult("请选中上方文字复制"); }
  }
  return <div className="s-prompt">
    <h2>{sample.title}</h2>
    <label>我想做<input type="text" maxLength={120} value={goal} placeholder="描述你想完成的任务"
      onChange={event=>{setResult("");setGoal(event.target.value);}}/></label>
    <p>{text}</p>
    <button disabled={!goal.trim()} onClick={copy}>{result==="已复制"?<Check size={15}/>:<Copy size={15}/>}<span aria-live="polite">{result||"复制提示词"}</span></button>
  </div>;
}

export default function Studio() {
  const [goal,setGoal] = useState("设计一份能在手机上阅读的 AI 日报");
  const [panel,setPanel]=useState(0);
  const [track,setTrack]=useState(0);
  const current=panels[panel];
  return <Edition id="b">
    <section className="s-sky">
      <SignalField />
      <div className="ka-wrap">
        <div className="s-pitch">
          <h1>学 AI，<span>从动手开始。</span></h1>
          <p>点开图解看懂原理，改写提示词解决手边的难题。<br className="s-sm"/>免费开放，随时开始。</p>
          <div className="s-actions">
            <Link to="/ai-knowledge">开始学习 <ArrowRight size={18}/></Link>
            <button onClick={()=>document.getElementById("s-tracks")?.scrollIntoView()}>选择学习路线 <Waypoints size={17}/></button>
          </div>
        </div>
        <div className="s-window">
          <div className="s-bar">
            <div role="group" aria-label="切换体验">
              {panels.map(({name,icon:Icon},index)=>
                <button key={name} aria-pressed={panel===index} onClick={()=>setPanel(index)}><Icon size={17}/>{name}</button>)}
            </div>
            <Link to={current.url}>{current.link}<ArrowUpRight size={15}/></Link>
          </div>
          <div className="s-body" key={panel}>
            {panel===0 ? <Attention/> : panel===1 ? <TryPrompt goal={goal} setGoal={setGoal}/> : <Issues/>}
          </div>
          <Link className="s-mobile-link" to={current.url}>{current.link} <ArrowUpRight size={16}/></Link>
        </div>
      </div>
    </section>
    <div className="ka-wrap s-lower">
      <div className="s-nums">
        {[[aiKnowledgeConceptData.length,"篇概念图解","/ai-knowledge"],[practicalPromptsData.length,"条实战提示词","/ai-prompts"],[aiArticleData.length,"篇深度文章","/ai-article"]].map(([n,label,url])=>
          <Link key={label} to={String(url)}><b>{n}</b>{label}<ArrowUpRight size={16}/></Link>)}
      </div>
      <section id="s-tracks" aria-labelledby="s-title">
        <h2 id="s-title">从你想做的事出发</h2>
        <div className="s-paths">
          <div role="group" aria-label="选择学习路线">
            {tracks.map((item,i)=><button onClick={()=>setTrack(i)} key={item.name} aria-pressed={i===track}>
              <span>{item.name}<small>{item.text}</small></span><ArrowRight size={18}/></button>)}
          </div>
          <ol key={track} aria-label={tracks[track].name}>
            {tracks[track].ids.map((id,i)=>{
              const topic=aiKnowledgeConceptData.find(item=>item.id===id)!;
              return <li key={id}><Link to={"/ai-knowledge/"+id}>
                <span>0{i+1}</span>{topic.title.replace(/^轻松理解\s*/, "")}<ArrowUpRight size={17}/></Link></li>;
            })}
          </ol>
        </div>
      </section>
      <div className="s-feature">
        <div><Layers size={29}/><h2>下一步，做出自己的作品。</h2>
          <p>打开 LeiBox，试用交互动效、网页原型与前端模板。</p><Link to="/ai-application">浏览作品 <ArrowRight size={16}/></Link></div>
        <img src="/imgs/works/leibox.webp" loading="lazy" width="960" height="717" alt="LeiBox 前端作品预览"/>
      </div>
    </div>
  </Edition>;
}
