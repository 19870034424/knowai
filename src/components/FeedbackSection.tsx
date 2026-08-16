import { useState } from "react";

const EMAIL = "hello@knowai.site";

// 联系 CTA：全宽深色通栏，大字号邮箱 + 白底 pill 复制按钮
export default function FeedbackSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* 忽略剪贴板失败 */
    }
  };

  return (
    <section className="bg-charcoal py-[100px]">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col items-center text-center gap-6">
        <h2 className="text-[28px] sm:text-[32px] md:text-[40px] font-bold text-cream leading-tight tracking-[-0.02em] m-0">
          有想法想聊聊？
        </h2>
        <p className="text-base text-ink-tertiary m-0">
          发现错误、有建议，或者只是对 AI 感兴趣想交流，欢迎来信。
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${EMAIL}`}
            className="text-[18px] md:text-[22px] font-semibold text-cream no-underline hover:opacity-80 transition-opacity"
          >
            {EMAIL}
          </a>
          <button
            onClick={copyEmail}
            className="px-4 py-2 rounded-[24px] bg-cream text-[13px] text-charcoal cursor-pointer hover:opacity-85 active:opacity-75 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
          >
            {copied ? "已复制" : "复制"}
          </button>
        </div>
      </div>
    </section>
  );
}
