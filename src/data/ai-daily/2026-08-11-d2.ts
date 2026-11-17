import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-11-d2",
  issue: 251,
  date: "2026-08-11",
  category: "safety",
  isHot: true,
  hotScore: 85,
  title: "OpenAI 发布 GPT-5.6-Cyber：网络安全专用模型完成 95% 攻击任务",
  excerpt:
    "GPT-5.6-Cyber 基于 GPT-5.6 Sol 构建，专攻漏洞研究与渗透测试，在高级网络安全评估中完成 95.0% 的请求（Sol 仅 1.5%），发现 V8 引擎高危漏洞 CVE-2026-15903，通过 Daybreak Red 向授权安全团队开放。",
  tags: ["OpenAI", "网络安全", "GPT-5.6-Cyber", "漏洞"],
  sources: [
    { name: "FreeBuf", url: "https://www.freebuf.com/articles/ai-security/494440.html" },
    { name: "APIDog", url: "https://apidog.com/blog/gpt-5-6-cyber-vs-gemini-3-5-flash-cyber/" },
  ],
  editorComment:
    "GPT-5.6-Cyber 把「进攻性安全」做成了产品：95% 的完成率 vs Sol 的 1.5%，差距不是能力而是「护栏」。它和 Google 的 Gemini 3.5 Flash Cyber（偏防御）形成互补。当 AI 既能挖零日又能修漏洞，攻防两端同时被自动化，安全团队的护城河正在从「手速」转向「策略」。",
  body: `## 模型定位

- 基于 GPT-5.6 Sol 构建，是 GPT-5.5-Cyber（6 月发布）的后续版本
- 面向漏洞研究、渗透测试和事件响应
- 通过 Daybreak Red 层级向经过审查的安全团队开放，不提供公开 API

## 能力表现

- 「高级网络安全完成率」评估中完成 95.0% 的请求，GPT-5.6 Sol 仅 1.5%
- 发现 V8 JavaScript 引擎高危漏洞 CVE-2026-15903（CVSS 8.8）
- 发现主流移动操作系统、数据库和操作系统内核中的多个漏洞

## 合作方

已提供给埃森哲、思科、Cloudflare、CrowdStrike、IBM、Palo Alto Networks 等合作伙伴。

> 攻防两端同时被 AI 自动化，安全竞赛进入新阶段。`,
};

export default entry;
