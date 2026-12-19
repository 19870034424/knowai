import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Minus, Plus, Search, X } from "lucide-react";
import { aiKnowledgeConceptData, conceptShortLabel } from "../../data/aiKnowledgeConceptData";
import { aiArticleData } from "../../data/aiArticleData";
import { practicalPromptsData } from "../../data/practicalPromptsData";
import { Edition, useIssues } from "./Shared";
import { Sculpture } from "./Sculpture";
import "./index.css";

const filters = ["全部","知视","文章","提示词","日报","作品"] as const;
type Section = typeof filters[number];
type Entry = { key: string; section: Section; name: string; meta: string; search: string; url: string; prompt?: string };
const concepts: Entry[] = aiKnowledgeConceptData.map(item=>({
  key:"concept/"+item.id, section:"知视", name:conceptShortLabel(item), meta:item.category,
  search:[item.id,item.title,item.description].join(" "), url:"/ai-knowledge/"+item.id,
}));
const articles: Entry[] = aiArticleData.map(item=>({
  key:"article/"+item.id, section:"文章", name:item.title, meta:item.readingMinutes ? item.readingMinutes+" 分钟" : item.category,
  search:[item.lead,item.id,...item.tags].join(" "), url:"/ai-article/"+item.id,
}));
const prompts: Entry[] = practicalPromptsData.map(item=>({
  key:"prompt/"+item.id, section:"提示词", name:item.title, meta:item.category,
  search:[item.tagline,...item.tags].join(" "), url:"/ai-prompts", prompt:item.template,
}));
const works: Entry[] = [
  {key:"leibox", section:"作品", name:"LeiBox", meta:"前端交互", search:"网页模板 动效 原型", url:"/ai-application"}
];
const picks = ["article/context","concept/attention","prompt/align-then-3-options","concept/agent-loop","leibox","article/transformer"];
const format = (value: string) => value.toLowerCase().replace(/[\s-]+/g,"");

function Row({ item, n }: {item: Entry; n: number}) {
  const [expanded, setExpanded] = useState(false);
  const [status,setStatus] = useState("");
  const label = <>
    <span>{String(n).padStart(2,"0")}</span><small>{item.section}</small>
    <strong>{item.name}</strong><span>{item.meta}</span>
  </>;
  const copy = async () => {
    try { await navigator.clipboard.writeText(item.prompt!); setStatus("已复制模板"); }
    catch { setStatus("请手动选择上方文字复制"); }
  };
  return <li>
    {item.prompt ? <>
      <button className="i-line" onClick={()=>setExpanded(!expanded)} aria-expanded={expanded}>
        {label}{expanded?<Minus size={19}/>:<Plus size={19}/>}
      </button>
      {expanded && <div className="i-detail">
        <p>{item.prompt}</p>
        <div><button onClick={copy} aria-live="polite">{status||"复制模板"}</button>
          <Link to={item.url}>去提示词库 <ArrowUpRight size={15}/></Link></div>
      </div>}
    </> : <Link className="i-line" to={item.url}>{label}<ArrowUpRight size={19}/></Link>}
  </li>;
}

export default function Index() {
  const issues = useIssues();
  const [query,setQuery] = useState("");
  const [section,setSection] = useState<Section>("全部");
  const [limit,setLimit] = useState(8);
  const input = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLElement>(null);
  const records = useMemo(()=>{
    const daily:Entry[] = issues.map(item=>({
      key:"daily/"+item.date,section:"日报",name:item.title,meta:item.date.replaceAll("-","."),search:item.tags.join(" "),url:"/ai-daily/"+item.date,
    }));
    const entries = [...concepts,...articles,...prompts,...works,...daily];
    const order = [...picks];
    if(daily.length) order.splice(1,0,daily[0].key);
    const first = order.flatMap(key=>entries.filter(item=>item.key===key));
    return [...first,...entries.filter(item=>!order.includes(item.key))];
  },[issues]);
  const filtered = useMemo(()=>{
    const needle = format(query);
    return records.filter(entry=>(section==="全部" || section===entry.section) &&
      format([entry.name,entry.section,entry.meta,entry.search].join(" ")).includes(needle));
  },[records,query,section]);

  useEffect(()=>{
    function focusSearch(event: KeyboardEvent) {
      if (event.key!=="/" || event.metaKey || event.ctrlKey || event.altKey || event.isComposing) return;
      if ((event.target as HTMLElement)?.closest?.("input,textarea,[contenteditable],[role=dialog]")) return;
      event.preventDefault();
      input.current?.focus();
    }
    document.addEventListener("keydown",focusSearch);
    return ()=>document.removeEventListener("keydown",focusSearch);
  },[]);

  function reset() {
    setQuery(""); setSection("全部"); setLimit(8); input.current?.focus();
  }
  return <Edition id="c">
    <div className="i-hero"><div className="ka-wrap i-grid">
      <div className="i-name">
        <span className="i-eyebrow"><i/> OPEN LIBRARY　/　{records.length} ENTRIES</span>
        <h1>KnowAI<span aria-hidden="true"/></h1>
        <p>一座开放的 AI 知识库。<br/>查原理，读实践，找灵感。</p>
      </div>
      <Sculpture/>
      <form className="i-search" role="search" onSubmit={event=>{
        event.preventDefault(); results.current?.focus({preventScroll:true}); results.current?.scrollIntoView();
      }}>
        <Search size={20}/>
        <input ref={input} type="text" value={query} aria-label="检索全部内容" placeholder="搜索概念、文章、提示词…"
          onKeyDown={event=>{if(event.key==="Escape") reset();}}
          onChange={event=>{setQuery(event.target.value);setLimit(8);}} />
        {query ? <button type="button" onClick={reset} aria-label="清空搜索和筛选"><X size={18}/></button> : <kbd>/</kbd>}
        <button type="submit" aria-label="查看结果"><ArrowDown size={19}/></button>
      </form>
    </div></div>
    <section className="i-library ka-wrap" tabIndex={-1} ref={results} aria-labelledby="library-title">
      <div className="i-toolbar">
        <h2 id="library-title">内容索引 <sup aria-live="polite">{filtered.length}</sup></h2>
        <div role="group" aria-label="内容类型">
          {filters.map(category=><button key={category} aria-pressed={section===category}
            onClick={()=>{setLimit(8);setSection(category);}}>{category}</button>)}
        </div>
      </div>
      {(query || !filtered.length) && <div className="i-summary">{filtered.length ? "搜索「"+query+"」" : "未找到匹配内容，试试其他关键词。"}<button onClick={reset}>清除筛选</button></div>}
      <ol>{filtered.slice(0,limit).map((item,index)=><Row key={item.key} item={item} n={index+1}/>)}</ol>
      {limit<filtered.length && <button className="i-more" onClick={()=>setLimit(limit+12)}>显示更多 <Plus size={16}/></button>}
    </section>
  </Edition>;
}
