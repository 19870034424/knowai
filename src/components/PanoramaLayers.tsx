import Reveal from "./Reveal";
import { LAYERS, itemCount } from "../data/panorama";

/**
 * 大模型技术全景图的内容主体（8 层级 × 39 概念）。
 /panorama 独立页与文档页的原地切换视图共用。
 */
export default function PanoramaLayers() {
  return (
    <div>
      {LAYERS.map((layer) => (
        <div key={layer.num} className="mb-11 last:mb-0">
          <Reveal>
            <div className="flex items-baseline gap-3 mb-1.5 flex-wrap">
              <span className="text-[13px] font-semibold text-charcoal tabular-nums">
                {layer.num}
              </span>
              <h2 className="text-[20px] md:text-[22px] font-semibold text-charcoal tracking-[-0.01em] m-0">
                {layer.title}
              </h2>
              <span className="text-[10px] tracking-[0.2em] text-muted">{layer.en}</span>
            </div>
            <p className="text-[13px] text-muted leading-relaxed m-0 mb-5">{layer.desc}</p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {layer.items.map((item, i) => (
              <Reveal key={item.name} delay={(i % 3) * 55}>
                <div className="group h-full bg-cream border border-border-light rounded-[12px] px-4 py-3.5 hover:border-charcoal/40 transition-colors">
                  <p className="text-[14.5px] font-semibold text-charcoal m-0 mb-1 leading-snug">
                    {item.name}
                  </p>
                  <p className="text-[12.5px] text-muted leading-relaxed m-0">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      ))}

      <Reveal>
        <div className="mt-12 border-t border-border-light pt-8">
          <p className="text-[13px] text-muted m-0 leading-relaxed">
            共 {LAYERS.length} 个层级 · {itemCount} 个关键概念——每个概念在《AI Agent
            构建指南》里都有对应篇章展开。
          </p>
        </div>
      </Reveal>
    </div>
  );
}
