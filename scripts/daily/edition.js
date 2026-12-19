const { rank } = require("./events");
const { formatToMarkdown, validateData } = require("../formatter");

const DAY = 86400000;
const HOUR = 3600000;
const CUTOFF = 3 * HOUR; // 北京时间 11:00，所有运行环境都按同一时区分期。

function windows(now, days) {
  const until = Math.floor((now - CUTOFF) / DAY) * DAY + CUTOFF;
  return Array.from({ length: days }, (_, i) => {
    const to = until - i * DAY;
    return { date: new Date(to).toISOString().slice(0, 10), from: to - DAY, to };
  });
}

function section(title) {
  if (/安全|隐私|防护|对齐/.test(title)) return "AI 安全技术";
  if (/论文|实测|评测|基准|研究|报告|報告|實測|評測|research|report|benchmark/i.test(title)) return "研究与评测";
  if (/智能体|agent|编程|开发平台|開發平台|代码|Copilot|MCP|SDK/i.test(title)) return "智能体与开发";
  if (/算力|GPU|芯片|晶片|加速卡|推理加速|量化|分布式训练|部署/i.test(title)) return "训练与推理";
  if (/模型|model|GPT|Claude|Gemini|Qwen|DeepSeek|AlphaFold|可灵|Kling|千问/i.test(title)) return "模型与能力";
  return "工具与应用";
}

// 将外部文案当作纯文本，避免插入额外的标题、图片或链接。
function plain(text) {
  return text.replace(/[\[\]<>\\*_~\x60#]/g, ch => String.fromCharCode(ch.charCodeAt(0) + 0xfee0))
    .replace(/^([-+])\s/, "$1").trim();
}

function select(news, options) {
  const { stories, excluded } = rank(news, options);
  if (options?.audit) {
    const counts = {};
    for (const { reason } of excluded) counts[reason] = (counts[reason] || 0) + 1;
    console.log(options.date, "未入选", counts);
    stories.forEach((story, i) => console.log(i + 1, story.coverage + " 个来源", story.direct ? "含官方" : "", story.title));
    if (options.match) {
      const query = options.match.toLowerCase();
      let hits = 0;
      for (const event of [...stories, ...excluded]) {
        for (const item of event.items ?? [event]) {
          if (!item.title.toLowerCase().includes(query)) continue;
          hits++;
          console.log(event.reason || "入选第 " + (stories.indexOf(event) + 1) + " 条", item.title,
            item.title === event.title ? "" : "→ " + event.title);
        }
      }
      if (!hits) console.log("本期 48 小时候选标题中未找到", options.match);
    }
  }
  return stories.map(story => ({ ...story, category: section(story.title) }));
}

function makeEdition(news, period) {
  const { date } = period;
  const stories = select(news, period);
  // 每条已满足多来源或官方首发，稀疏日允许短刊，不为凑足条数降低门槛。
  if (!stories.length) return null;
  const groups = new Map();
  for (const [index, story] of stories.entries()) {
    const { title, category, summary, reports } = story;
    const picture = reports.find(report => report.image);
    if (!groups.has(category)) groups.set(category, []);
    const text = summary ? plain(summary) : "信源仅提供标题，详情见原文。";
    groups.get(category).push({
      rank: index + 1,
      title: plain(title),
      content: picture ? `${text}\n\n![${picture.source}配图](${picture.image})\n` : text,
      links: reports.map(({ source, time, url }) => {
        const stamp = new Date(time + 8 * HOUR).toISOString().slice(5, 16).replace("T", " ");
        return { text: source + " · " + stamp, url };
      }),
    });
  }
  const sections = Array.from(groups, ([category, items]) => ({ category, items }));
  if (!validateData(sections)) throw new Error("格式校验失败 " + date);
  const markdown = formatToMarkdown(sections).replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, "\n\n").trim() + "\n";
  // 正文按栏目分组，索引记录头版顺序，原文序号和分享链接保持不变。
  const grouped = sections.flatMap(section => section.items);
  const storyOrder = stories.map((_, i) => grouped.findIndex(item => item.rank === i + 1) + 1);
  const title = stories.slice(0, 3).map(story => {
    const text = plain(story.title);
    const first = text.split(/[，｜丨；]/)[0];
    return first.length >= 12 ? first : text;
  }).join("；");
  return { entry: { date, title, tags: [...groups.keys()], storyOrder }, markdown, count: stories.length };
}

module.exports = { windows, select, makeEdition, section };
