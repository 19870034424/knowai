import { useState } from "react";

const EMAIL = "hello@knowai.site";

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
    <section className="max-w-[1200px] mx-auto px-6 py-24 text-center border-t border-border-light">
      <h2 className="text-[28px] sm:text-[32px] md:text-[40px] font-semibold text-charcoal leading-tight tracking-[-0.02em] m-0 mb-3">
        有想法想聊聊？
      </h2>
      <p className="text-base text-muted m-0 mb-8">
        发现错误、有建议，或者只是对 AI 感兴趣想交流，欢迎来信。
      </p>
      <div className="flex items-center justify-center gap-3">
        <a
          href={`mailto:${EMAIL}`}
          className="text-[18px] md:text-[22px] font-semibold text-charcoal no-underline hover:opacity-70 transition-opacity"
        >
          {EMAIL}
        </a>
        <button
          onClick={copyEmail}
          className="px-3.5 py-1.5 rounded-full border border-border-interactive text-[13px] text-charcoal bg-transparent cursor-pointer hover:bg-charcoal hover:text-offwhite transition-colors"
        >
          {copied ? "已复制" : "复制"}
        </button>
      </div>
    </section>
  );
}
