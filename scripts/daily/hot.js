const { createHash } = require("node:crypto");
const { cluster, distinctReports, merit, organization } = require("./events");
const { section } = require("./edition");
const { canonical } = require("./feeds");

const WINDOW_HOURS = 48;
const MIN_SOURCES = 2;
const WINDOW = WINDOW_HOURS * 3600000;

// 冷启动时能从最近几期找回已滚出 RSS 的首篇报道。只读取有原文链接和原始发布时间的条目。
// 原刊的其他链接只用于跳转，不能拿主稿的标题冒充第二家媒体的报道。
function addArchives(rows, issues, now) {
  const byUrl = new Map(rows.map(row => [row.url, row]));
  const references = new Map();
  for (const { date, markdown } of issues) {
    const articles = markdown.split(/^#####\s+/m).slice(1);
    articles.forEach((article, index) => {
      const [title, ...rest] = article.split(/\r?\n/);
      const links = rest.find(line => /^\s*>\s*相关链接[：:]/.test(line));
      if (!links) return;
      const illustration = article.match(/!\[([^\]\n]*)\]\((\/imgs\/daily\/[\w.-]+\.(?:png|jpe?g|webp))\)/i);
      const picture = illustration?.[2];
      const credit = illustration?.[1];
      const sources = [...links.matchAll(/\[([^\]\n]+?) · (\d{2}-\d{2} \d{2}:\d{2})\]\((https?:\/\/[^\s)]+)\)/g)];
      sources.forEach(([, source, stamp, href], i) => {
        const url = canonical(href);
        if (!url) return;
        if (!references.has(url)) references.set(url, { date, number: index + 1 });
        if (i !== 0) return;
        const year = Number(date.slice(0, 4)) - Number(stamp.slice(0, 5) > date.slice(5));
        const time = Date.parse(year + "-" + stamp.replace(" ", "T") + ":00+08:00");
        if (!Number.isFinite(time) || time <= now - WINDOW || time > now) return;
        const existing = byUrl.get(url);
        if (existing) {
          if (picture && !existing.image) byUrl.set(url, { ...existing, image: picture, credit });
          return;
        }
        const summary = rest.find(line => line.trim() && !/^\s*(?:>|!|#|---)/.test(line)) || "";
        byUrl.set(url, { title, summary: summary.slice(0, 200), image: picture, credit, url, source, time });
      });
    });
  }
  return { news: [...byUrl.values()], references };
}

function buildHot(rows, now, issues = [], previous = null) {
  const { news, references } = addArchives(rows, issues, now);
  const { groups } = cluster(news, now - WINDOW + 1, now + 1);
  const ids = new Map();
  for (const event of previous?.events ?? []) {
    for (const report of event.reports) ids.set(report.url, event.id);
  }
  const assigned = new Set();
  const events = [];
  for (const items of groups) {
    const reports = distinctReports(items);
    if (reports.length < MIN_SOURCES) continue;
    // 同一事件换了主稿，使用原文链接维持已有分享地址。
    const existing = reports.map(row => ids.get(row.url)).find(id => id && !assigned.has(id));
    const id = existing || createHash("sha256").update(reports[0].url).digest("hex").slice(0, 16);
    assigned.add(id);
    const archive = items.map(row => references.get(row.url)).find(Boolean);
    reports.sort((a, b) => merit(b) - merit(a) || b.time - a.time);
    events.push({
      id, archive, section: section(reports[0].title),
      reports: reports.map(({ title, summary, image, credit, time, url, source, firstParty }) => ({
        title, summary, image, credit, time, url, source, organization: organization(source), official: firstParty,
      })),
    });
  }
  return { version: 1, generatedAt: now, windowHours: WINDOW_HOURS, minSources: MIN_SOURCES, events };
}

module.exports = { buildHot };
