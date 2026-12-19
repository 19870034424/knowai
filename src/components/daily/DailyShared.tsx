import React from "react";
import { Archive, Newspaper } from "lucide-react";
import { Link } from "react-router-dom";

const publishers: Record<string, [string, string]> = {
  开源中国: ["OS", "#168455"],
  IT之家: ["IT", "#d52828"],
  量子位: ["量", "#6e50c8"],
  "36氪": ["36", "#1576d3"],
  雷峰网: ["雷", "#d35023"],
  极客公园: ["极", "#176585"],
  钛媒体: ["钛", "#2a3741"],
  爱范儿: ["爱", "#d42748"],
  OpenAI: ["O", "#181818"],
  "Google DeepMind": ["G", "#2652bb"],
  "Google AI": ["G", "#2652bb"],
  "Hugging Face": ["HF", "#925109"],
  "The Decoder": ["D", "#735093"],
  "InfoQ 中文站": ["iQ", "#08628c"],
  TechCrunch: ["TC", "#08784b"],
  MarkTechPost: ["M", "#222e3e"],
  蓝点网: ["蓝", "#1266ac"],
  科技新报: ["科", "#9a4c20"],
  少数派: ["少", "#c52b2b"],
};

export function SourceMark({ name }: { name: string }) {
  const [label, background] = publishers[name] ?? [name.slice(0, 1), "#426474"];
  return (
    <span aria-hidden="true" className="daily-mark" style={{ background }}>{label}</span>
  );
}


export function DailyViews({ archive = false }: { archive?: boolean }) {
  return (
    <nav className="daily-views" aria-label="日报视图">
      <div>
        <Link to="/ai-daily" aria-current={!archive ? "page" : undefined}><Newspaper size={15} />最新日报</Link>
        <Link to="/ai-daily?view=archive" aria-current={archive ? "page" : undefined}><Archive size={15} />往期日报</Link>
      </div>
    </nav>
  );
}
