const cheerio = require("cheerio");
const axios = require("axios");

// 只读取公开订阅提供的内容和图片地址，不抓取原文。
const feeds = [
  ["开源中国", "https://www.oschina.net/news/rss"],
  ["IT之家", "https://www.ithome.com/rss/"],
  ["量子位", "https://www.qbitai.com/feed"],
  ["36氪", "https://www.36kr.com/feed"],
  ["雷峰网", "https://www.leiphone.com/feed"],
  ["Solidot", "https://www.solidot.org/index.rss"],
  ["极客公园", "https://www.geekpark.net/rss"],
  ["钛媒体", "https://www.tmtpost.com/rss"],
  ["爱范儿", "https://www.ifanr.com/feed"],
  ["少数派", "https://sspai.com/feed"],
  ["蓝点网", "https://www.landiannews.com/feed"],
  ["科技新报", "https://technews.tw/category/ai/feed/"],
  ["InfoQ 中文站", "https://www.infoq.cn/feed"],
  ["OpenAI", "https://openai.com/news/rss.xml"],
  ["Google DeepMind", "https://deepmind.google/blog/rss.xml"],
  ["Google AI", "https://blog.google/technology/ai/rss/"],
  ["Hugging Face", "https://huggingface.co/blog/feed.xml"],
  ["TechCrunch", "https://techcrunch.com/category/artificial-intelligence/feed/"],
  ["The Decoder", "https://the-decoder.com/feed/"],
  ["MarkTechPost", "https://www.marktechpost.com/feed/"],
];

function cleanText(text) {
  return text.replace(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, "")
    .replace(/\s+/g, " ").replace(/[‑‐]/g, "-").trim();
}

function canonical(raw) {
  try {
    const url = new URL(raw.trim());
    if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) return "";
    url.hash = "";
    for (const k of [...url.searchParams.keys()]) {
      if (/^utm_|^(spm|from|ref|fbclid|gclid|rss)$/i.test(k)) url.searchParams.delete(k);
    }
    return url.href.replace(/\(/g, "%28").replace(/\)/g, "%29");
  } catch {
    return "";
  }
}

// RSS 可包含广告和跟踪像素。只保留媒体及其图片 CDN 的 HTTPS 地址。
const imageHosts = /(?:^|\.)(?:oschina\.net|ithome\.com|qbitai\.com|36kr\.com|36krcdn\.com|leiphone\.com|solidot\.org|geekpark\.net|tmtpost\.com|ifanr\.com|ifanr\.cn|sspai\.com|landiannews\.com|technews\.tw|infoq\.cn|openai\.com|deepmind\.google|blog\.google|huggingface\.co|techcrunch\.com|the-decoder\.com|marktechpost\.com)$/i;

function feedImage($, item, html, article) {
  const candidates = [];
  const tooSmall = ({ width, height }) => [width, height].some(size => parseInt(size, 10) < 80);
  $(item).find("media\\:content, media\\:thumbnail, enclosure").each((_, el) => {
    const { url, type, medium } = el.attribs;
    if (tooSmall(el.attribs)) return;
    if (url && (!type || type.startsWith("image/")) && (!medium || medium === "image")) {
      candidates.push(url);
    }
  });
  const doc = cheerio.load(html.slice(0, 16000));
  doc("img").each((_, el) => {
    const attrs = el.attribs;
    if (tooSmall(attrs)) return;
    candidates.push(attrs["data-original"], attrs["data-src"], attrs.src);
  });
  for (const raw of candidates) {
    if (!raw || raw.length > 2048) continue;
    try {
      const url = new URL(raw, article);
      if (url.protocol !== "https:" || url.port || !imageHosts.test(url.hostname)) continue;
      if (/\.(?:svg|gif|mp[34])$|(?:^|[\/_.-])(?:avatar|logo|icon|qrcode|pixel|spacer|loading)(?:[\/_.-]|$)/i.test(url.pathname)) continue;
      const src = canonical(url.href);
      if (src) return src;
    } catch {
      // 无效配图不影响其他候选图或新闻正文。
    }
  }
}

// 优先选完整短句。没有可用简介时不编造正文。
function excerpt(html, title) {
  const doc = cheerio.load(html.slice(0, 3500));
  doc("script,style,iframe,figure,form,noscript").remove();
  doc("p,br,div,li").after("\n");
  const lines = doc("body").text().split(/\n+/).map(cleanText);
  for (let line of lines) {
    line = line.split(/#欢迎关注|更多精彩内容|点击查看原文/)[0]
      .replace(/^#[^\s#]{1,12}\s+/, "").replace(/\s*\[(?:…|\.\.\.)\]\s*$/, "…")
      .replace(/^(IT之家\s*\d+\s*月\s*\d+\s*日消息|36氪获悉|硬氪获悉|雷峰网消息)[，,：:\s]+/, "")
      .replace(/^【[^】]{1,24}】/, "").trim();
    if (!line || line === title || /^(作者|编辑|撰文|文\s*[丨|/]|图片|题图|责编|本文约|来源[：:]|https?:|广告|转载自)/.test(line)) continue;
    if (line.length < 9) continue;
    if (!/\p{Script=Han}/u.test(line)) {
      if (/\p{Script=Han}/u.test(title) || !/[a-z]{3,} [a-z]{3,}/i.test(line)) continue;
      return line.match(/^.{15,180}?[.!?](?=\s|$)/)?.[0] ?? (line.length <= 180 ? line : line.slice(0, 177).replace(/\s\S*$/, "") + "…");
    }
    const sentence = line.match(/^.{8,90}?[。！？](?:[”」])?/u)?.[0];
    if (sentence) return sentence;
    if (line.length <= 84) return line;
    const short = [...line].slice(0, 80).join("");
    const split = Math.max(short.lastIndexOf("，"), short.lastIndexOf("；"));
    return (split >= 40 ? short.slice(0, split) : short).trimEnd() + "…";
  }
  return "";
}

function parseFeed(xml, source, from, to) {
  if (/<!ENTITY\s/i.test(xml)) throw new Error("不支持 XML 实体声明");
  const $ = cheerio.load(xml, { xml: true });
  const rows = $("rss > channel > item, feed > entry");
  if (!rows.length) throw new Error("未找到 RSS / Atom 条目");
  const news = [];
  for (const item of rows.toArray()) {
    const field = name => $(item).children(name).first().text().trim();
    const time = Date.parse(field("pubDate") || field("published") || field("dc\\:date") || field("updated"));
    if (!Number.isFinite(time) || time < from || time >= to) continue;
    const link = $(item).children('link[rel="alternate"], link:not([rel])').first();
    const url = canonical(link.attr("href") || link.text());
    const title = cleanText(field("title")).replace(/^(?:36氪首发|硬氪首发|独家|刚刚)[，丨|｜：:\s]+/, "");
    if (!url || url.length > 2048 || !title || title.length > 220) continue;
    const description = field("description") || field("summary");
    const content = field("content\\:encoded") || field("content");
    const image = feedImage($, item, description + content, url);
    news.push({ title, url, time, source, summary: excerpt(description || content, title), image });
  }
  return news;
}

async function download(url) {
  const response = await axios.get(url, {
    signal: AbortSignal.timeout(12000),
    maxContentLength: 3 * 1024 * 1024,
    responseType: "text",
    maxRedirects: 4,
    headers: { Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9", "User-Agent": "KnowAI-Daily/1.0 (RSS reader)" },
  });
  return response.data;
}

async function collect(from, to, read = download) {
  const sources = [...feeds];
  if (to - from > 86400000) sources.push(["量子位", "https://www.qbitai.com/feed?paged=2"]);
  // 限制同时驻留内存的 XML 数量。保持配置顺序，避免响应快慢改变同分排名。
  const results = [];
  let next = 0;
  async function worker() {
    while (next < sources.length) {
      const i = next++;
      const [name, url] = sources[i];
      try {
        const rows = parseFeed(await read(url), name, from, to);
        results[i] = rows;
        const times = rows.map(row => row.time);
        const span = times.length ? ((Math.max(...times) - Math.min(...times)) / 3600000).toFixed(1) : 0;
        console.log(name + " · " + rows.length + " 条，首尾相距 " + span + " 小时");
      } catch (error) {
        console.warn(name + " · 已跳过 " + (error.cause?.code || error.message));
      }
    }
  }
  await Promise.all(Array.from({ length: 5 }, worker));
  if (!results.length) throw new Error("所有日报信源都不可用");
  return results.flat();
}

module.exports = { collect, parseFeed, canonical, excerpt };
