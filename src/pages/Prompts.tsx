import { useState } from "react";
import Button from "../components/Button";
import usePageTitle from "../hooks/usePageTitle";

const prompts = [
  {
    title: "改写提示词",
    text: `请把下方提示词改写为清晰、可执行的指令。保留原有目标和约束，明确输入、输出格式和验收条件。若缺少会影响结果的信息，先列出需要澄清的问题。最后给出可直接使用的版本。

原提示词：[粘贴原文]
使用场景：[填写场景]`,
  },
  {
    title: "从材料中提取行动项",
    text: `阅读下方材料，提取已确认的行动项。用表格输出事项、负责人、截止时间和原文依据。材料里缺失的字段填「待确认」。将尚未决定的问题单独列出。

材料：[粘贴会议纪要或项目文档]`,
  },
  {
    title: "设计 Agent 评估用例",
    text: `根据下方 Agent 的任务和工具，设计 6 条可复现的评估用例，覆盖常见输入、边界条件、信息缺失和工具失败。每条给出输入、必要的模拟环境、预期行为和可观察的通过标准。

任务与工具：[填写 Agent 的职责、工具和限制]`,
  },
];

function PromptCard({ title, text }: (typeof prompts)[number]) {
  const [status, setStatus] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("已复制");
    } catch {
      setStatus("复制失败，请选中文本手动复制。");
    }
  };

  return (
    <article className="rounded-card border border-charcoal/40 p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-lg font-semibold leading-snug">{title}</h2>
        <Button
          type="button"
          variant="ghost"
          className="shrink-0"
          aria-label={`复制「${title}」`}
          onClick={copy}
        >
          复制
        </Button>
      </div>
      <p className="mt-4 whitespace-pre-wrap break-words text-[15px] leading-relaxed text-muted">
        {text}
      </p>
      <p role="status" className={status ? "mt-3 text-sm text-charcoal" : "sr-only"}>
        {status}
      </p>
    </article>
  );
}

export default function Prompts() {
  usePageTitle("提示词");

  return (
    <div className="mx-auto max-w-[880px] px-6 pt-24 pb-20 md:pt-28">
      <h1 className="mb-8 text-[40px] font-semibold leading-tight tracking-[-0.02em] md:text-[52px]">
        提示词
      </h1>
      <div className="grid gap-4">
        {prompts.map((prompt) => <PromptCard key={prompt.title} {...prompt} />)}
      </div>
    </div>
  );
}
