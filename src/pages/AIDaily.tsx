import { useNavigate } from "react-router-dom";
import { dailyEntries } from "../data/content";

export default function AIDaily() {
  const navigate = useNavigate();

  return (
    <div>
      <section className="text-center pt-[80px] pb-12 px-6">
        <h1 className="text-[48px] font-semibold text-charcoal leading-tight tracking-[-0.025em] m-0 mb-3">AI 日报</h1>
        <p className="text-lg text-muted m-0">每日人工智能行业观察与思考</p>
      </section>

      <section className="max-w-[720px] mx-auto px-6 pb-20">
        {dailyEntries.map((entry) => (
          <div key={entry.id} className="flex gap-6 pb-10 cursor-pointer" onClick={() => navigate(`/ai-daily/${entry.id}`)}>
            <div className="text-right min-w-[100px] pt-1">
              <span className="text-[13px] text-muted block">{entry.date}</span>
              <span className="text-xs text-charcoal/40">#{entry.issue}</span>
            </div>
            <div className="border-l-2 border-border-light pl-6">
              <h3 className="text-xl font-semibold text-charcoal leading-[1.3] m-0 mb-2">{entry.title}</h3>
              <p className="text-[15px] text-muted leading-relaxed mb-2.5">{entry.excerpt}</p>
              <div className="flex gap-2 flex-wrap">
                {entry.tags.map((tag) => (
                  <span key={tag} className="text-xs text-muted px-2.5 py-0.5 border border-border-light rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
