import React, { useId, useState } from "react";

export interface Picture {
  src: string;
  label?: string;
}
type Props = {
  title: string;
  section: string;
  pictures?: Picture[];
  className: string;
  eager?: boolean;
  caption?: boolean;
};

// 断网时也能在本地绘制。主题决定图形，标题决定配色和细节，不调用生图服务。
const palettes = [
  ["#1137ae", "#548fff", "#82f4ee"], ["#4b309f", "#9a6cf3", "#ffc5de"],
  ["#004d57", "#079185", "#b3f2bd"], ["#822342", "#ec7058", "#ffdc9d"],
  ["#182c66", "#3764bd", "#bbc8ff"], ["#3f327c", "#517bed", "#b1f4fd"],
];

function CoverArt({ title, section, className }: Pick<Props, "title" | "section" | "className">) {
  const uid = useId().replace(/:/g, "");
  const seed = Array.from(title).reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 17);
  const [ink, mid, bright] = palettes[seed % palettes.length];
  const audio = /语音|音乐|音樂|音频|音訊|music|voice|audio/i.test(title);
  const stack = /应用|工具|开发|开发者|代码|智能体|agent|编程|手机|组件|浏览器/i.test(section + title);
  const subject = title.replace(/^(?:meet|announcing|introducing|how|what's new in|a new)\s+/i, "");
  const product = subject.match(/\b[A-Za-z][\w-]{1,18}(?:\s+[A-Za-z]{2,12})?\s*[vV]?\d{1,2}(?:\.\d+)*/)?.[0] ||
    subject.match(/\b[A-Z][a-zA-Z0-9-]{2,17}(?:\.js)?\b/)?.[0] || section || "KnowAI";
  const thumb = className.includes("thumb");
  const angle = -12 - (seed % 22);
  return (
    <svg className={className} role="img" aria-label={product + " 主题示意图"} viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={uid + "bg"} x1="0" y1="1" x2="1" y2="0">
          <stop stopColor={ink} /><stop offset=".59" stopColor={mid} /><stop offset="1" stopColor={bright} />
        </linearGradient>
        <linearGradient id={uid + "face"} x1="0" y1="0" x2={audio ? "0" : ".7"} y2={audio ? "345" : "1"}
          gradientUnits={audio ? "userSpaceOnUse" : "objectBoundingBox"}>
          <stop stopColor="#fff" stopOpacity=".95" /><stop offset=".43" stopColor={bright} stopOpacity=".54" />
          <stop offset=".7" stopColor={mid} stopOpacity=".52" /><stop offset="1" stopColor={ink} stopOpacity=".42" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill={"url(#" + uid + "bg)"} />
      {audio ? (
        <g stroke={"url(#" + uid + "face)"} strokeWidth="10" strokeLinecap="round">
          {Array.from({ length: 46 }, (_, i) => {
            const h = 10 + (90 + 40 * Math.cos(i * .33)) * Math.sin(i * .18 + seed) ** 2;
            return <path key={i} d={"M" + (i * 15 - 18) + " " + (172 - h) + "v" + (h * 2)} />;
          })}
        </g>
      ) : stack ? (
        <g transform={"translate(" + (thumb ? 320 : 420) + " 180) rotate(" + angle + ") skewX(12)"}>
          {[4, 3, 2, 1, 0].map(i => (
            <rect key={i} x={-92 - i * 26} y={-152 + i * 23} width="269" height="209" rx="42"
              fill={"url(#" + uid + "face)"} stroke="#fff" strokeOpacity=".64" strokeWidth="2" />
          ))}
        </g>
      ) : (
        <g transform={"translate(" + (thumb ? 320 : 414) + " 172) rotate(" + angle + ")"}>
          {Array.from({ length: 25 }, (_, i) => (
            <ellipse key={i} cx={i * 6 - 75} cy="0" rx="103" ry="178" transform={"rotate(" + (i * 4 - 53) + ")"}
              fill={"url(#" + uid + "face)"} fillOpacity=".09" stroke="white" strokeWidth="2" strokeOpacity=".64" />
          ))}
        </g>
      )}
      {!thumb && <text x="42" y="348" fill="#fff" fontSize={Math.min(46, 825 / product.length)} fontWeight="650"
        letterSpacing="-1.3" fontFamily="system-ui,sans-serif">{product}</text>}
    </svg>
  );
}

function ImageWithFallback({ title, section, pictures = [], className, eager, caption }: Props) {
  const [index, setIndex] = useState(0);
  const current = pictures[index];
  const skip = () => setIndex(index + 1);
  return (
    <>
      {current ? (
        <img key={current.src} src={current.src} className={className} loading={eager ? "eager" : "lazy"}
          alt={caption ? current.label || "" : ""} referrerPolicy="no-referrer" onError={skip}
          onLoad={({ currentTarget }) => { if (Math.min(currentTarget.naturalWidth, currentTarget.naturalHeight) < 60) skip(); }} />
      ) : <CoverArt title={title} section={section} className={className} />}
      {caption && <span className="mt-2 block text-center text-xs text-ink-secondary">
        {current ? current.label : "自动绘制的主题示意图"}
      </span>}
    </>
  );
}

export function StoryCover(props: Props) {
  const pictures = props.pictures?.filter((picture, i, list) => list.findIndex(p => p.src === picture.src) === i);
  return <ImageWithFallback key={props.title + pictures?.map(p => p.src).join("|")} {...props} pictures={pictures} />;
}
