import type { DailyReport } from "../types/daily";

export interface DailyStory {
  number: number;
  section: string;
  title: string;
  body: string;
}

// 和 scripts/formatter.js 的栏目、条目层级对应。保留正文 Markdown 和原始出处。
export function parseDailyStories(markdown: string): DailyStory[] {
  const stories: DailyStory[] = [];
  let section = "";
  let title = "";
  let paragraphs: string[] = [];

  function finish() {
    const body = paragraphs.join("\n").trim();
    if (title && body) stories.push({ number: stories.length + 1, section, title, body });
    title = "";
    paragraphs = [];
  }

  for (const line of markdown.split(/\r?\n/)) {
    const heading = line.match(/^(#{4,5})\s+(.+)$/);
    if (heading) {
      finish();
      const text = heading[2].replace(/\*\*/g, "").trim();
      if (heading[1].length === 4) section = text;
      else title = text;
    } else if (title && !/^---\s*$/.test(line)) {
      paragraphs.push(line);
    }
  }
  finish();
  return stories;
}

// 可选的编辑短标题，用原题片段对照，正文调整顺序后仍指向正确条目。
type Pick = { match: string; headline: string; summary?: string };
const editions: Record<string, Pick[]> = {
  "2026-12-15": [
    {
      match: "DeepSeek V4.1-Flash-1214",
      headline: "DeepSeek 更新 V4.1 Flash，强化长程任务执行能力",
      summary: "DeepSeek 将 V4.1 Flash 从 1017 版更新至 1214 版，重点改进了电脑操作（CUA）能力，让模型能更好地完成耗时长、步骤多的任务。",
    },
    {
      match: "Casvisor 开源堡垒机",
      headline: "Casvisor 为 AI 智能体新增 MCP 支持",
      summary: "Claude Code 和 Codex 可以通过 MCP 操作服务器、数据库和 Kubernetes。",
    },
    { match: "可灵AI发布Kling", headline: "可灵发布 Kling 4.5 Preview" },
    { match: "虚幻引擎 5.9", headline: "虚幻引擎 5.9 将 Agent 接入编辑器" },
    { match: "Tabbit 2.0", headline: "美团 AI 浏览器 Tabbit 2.0 上线" },
  ],
  "2026-07-10": [
    {
      match: "OpenAI 发布 GPT-5.6：Sol",
      headline: "GPT-5.6 发布，\n三档模型怎么选？",
      summary: "Sol 主打复杂任务，Terra 平衡性能与价格，Luna 侧重速度和低成本。",
    },
    { match: "Meta 发布 Muse Spark 1.1", headline: "Meta 发布 Muse Spark 1.1" },
    { match: "Anthropic 验证", headline: "多 Agent 分工，成本能降多少？" },
    { match: "Manus 推出 Branch", headline: "Manus 让并行会话共享上下文" },
    { match: "Google Research 发布 SensorFM", headline: "Google 用可穿戴数据训练 SensorFM" },
  ],
};

// RSS 原标题在详情中完整保留，头版优先在分句处收短，型号尽量不拆行。
export function newsHeadline(title: string, lead: boolean) {
  const first = title.split(/[，｜丨；]/)[0].trim();
  const text = title.length > 30 && first.length >= 15 && !/[：:后前]$/.test(first) ? first : title;
  if (lead) {
    const release = text.match(/^(.{2,14}发布)(?:全新|新一代)旗舰模型\s+([A-Za-z0-9 .-]+)$/);
    if (release) return release[1] + "新旗舰\n" + release[2];
  }
  return text;
}

// 兼容手工编排的旧刊和 RSS 生成的「媒体 · 月-日 时:分」署名。
function storyPreview(body: string) {
  const links = body.match(/^\s*>\s*相关链接[：:]\s*(.*)$/m)?.[1] ?? "";
  const label = links.match(/^\[([^\]]+)\]/)?.[1] ?? "";
  const sources = Array.from(links.matchAll(/\[([^\]]+?)\s*·\s*\d{2}-\d{2} \d{2}:\d{2}\]\(/g), m => m[1]);
  const [source, published] = label.split(/\s*·\s*(?=\d{2}-\d{2} \d{2}:\d{2}$)/);
  const pictures = /!\[([^\]\n]*)\]\(([^\s)]+)(?:\s+"[^"]*")?\)/g;
  const image = pictures.exec(body);
  const summary = body.replace(pictures, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*/g, "")
    .split("\n").map(line => line.trim()).find(line => line && !line.startsWith(">")) ?? "";
  return {
    summary, source, published, sources,
    official: sources.length === 1 && /^(?:OpenAI|Google DeepMind|Google AI|Hugging Face)$/.test(source),
    imageLabel: image?.[1],
    image: image && /^(?:https:\/\/|\/(?![\\/]))/i.test(image[2]) ? image[2] : undefined,
  };
}

export function frontPageStories(date: string, stories: DailyStory[], storyOrder?: number[]) {
  const selected = new Map<DailyStory, Pick | undefined>();
  // 新版自动刊的头版按事件排序，正文仍按栏目排。旧刊和手工校订沿用原选题。
  if (!editions[date] && Array.isArray(storyOrder) && storyOrder.length === stories.length &&
      new Set(storyOrder).size === stories.length && storyOrder.every(n => Number.isInteger(n) && n >= 1 && n <= stories.length)) {
    for (const n of storyOrder.slice(0, 10)) selected.set(stories[n - 1], undefined);
  }
  for (const pick of editions[date] ?? []) {
    const story = stories.find((item) => item.title.includes(pick.match));
    if (story) selected.set(story, pick);
  }
  // 优先展示编辑选题和不同栏目，其余按原刊顺序补齐。保留原序号用于单条分享。
  const sections = new Set(Array.from(selected.keys(), (item) => item.section));
  for (const story of stories) {
    if (selected.size >= 3) break;
    if (sections.has(story.section)) continue;
    selected.set(story, undefined);
    sections.add(story.section);
  }
  for (const story of stories) {
    if (selected.size >= 10) break;
    if (!selected.has(story)) selected.set(story, undefined);
  }
  return Array.from(selected, ([story, pick], index) => {
    const preview = storyPreview(story.body);
    return {
      ...story,
      ...preview,
      headline: pick?.headline ?? newsHeadline(story.title, index === 0),
      summary: pick?.summary ?? preview.summary,
    };
  });
}

export type FrontPageStory = ReturnType<typeof frontPageStories>[number];

const recentTitles: Record<string, string> = {
  "2026-06-30": "两台 M5 Max 跑起 GLM-5.2",
  "2026-06-25": "OpenAI 更新 GPT-5.5 Instant",
  "2026-06-20": "GLM-5.2 逼近前沿编码模型",
};

export function shortTitle(issue: DailyReport) {
  return editions[issue.date]?.[0]?.headline ?? recentTitles[issue.date] ?? issue.title.split(/[；;]/)[0];
}

export function weekday(date: string) {
  return "周" + "日一二三四五六"[new Date(date + "T12:00:00").getDay()];
}
