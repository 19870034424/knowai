import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowUp, X } from "lucide-react";
import { KnowAILogo } from "../../components/KnowAILogo";
import { SITE_MAILTO, SITE_REPO } from "../../site";
import { bundledIndex, fetchDailyIndex } from "../../utils/dailyApi";
import "./shared.css";

export function useIssues() {
  const [issues, setIssues] = useState(bundledIndex);
  useEffect(() => {
    const request = new AbortController();
    fetchDailyIndex(request.signal).then(setIssues).catch(() => {
      // 保留有真实日期的随包目录，不把旧内容标作今天。
    });
    return () => request.abort();
  }, []);
  return issues;
}

const labels = { a: "编辑特刊", b: "交互学习", c: "内容索引" };
type Edition = keyof typeof labels;

export function Edition({ id, children }: React.PropsWithChildren<{ id: Edition }>) {
  useEffect(() => {
    const previous = document.title;
    document.title = "KnowAI · " + labels[id];
    return () => { document.title = previous; };
  }, [id]);
  return (
    <div className={"ka ka-" + id}>
      {children}
      <footer className="ka-base ka-wrap">
        <Link to="/" aria-label="KnowAI 首页" onClick={() => window.scrollTo(0, 0)}>
          <KnowAILogo className="ka-brand" />
        </Link>
        <a href={SITE_MAILTO}>联系作者</a>
        <a href={SITE_REPO} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
        <button onClick={() => window.scrollTo(0, 0)}>回到顶部 <ArrowUp size={14} /></button>
      </footer>
      {!new URLSearchParams(window.location.search).has("clean") && (
        <nav className="ka-switch" aria-label="切换首页设计方案">
          {(Object.keys(labels) as Edition[]).map(key =>
            <a key={key} href={"?design=" + key + "#/"} aria-label={key.toUpperCase() + " · " + labels[key]}
              title={labels[key]} aria-current={id === key ? "page" : undefined}>{key.toUpperCase()}</a>)}
          <a href="./#/" title="回到原版首页" aria-label="退出预览，回到原版首页"><X size={15} /></a>
        </nav>
      )}
    </div>
  );
}

export function Issues({ limit = 3 }: { limit?: number }) {
  const issues = useIssues();
  return <div className="ka-issues">
    {issues.slice(0, limit).map(issue => (
      <Link to={"/ai-daily/" + issue.date} key={issue.date}>
        <time dateTime={issue.date}>{issue.date.replaceAll("-", ".")}</time>
        <span>{issue.title}</span><ArrowUpRight size={19} />
      </Link>
    ))}
    {!issues.length && <p>暂无可读日报，请稍后再试。</p>}
  </div>;
}
