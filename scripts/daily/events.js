const topic = /(?<![a-z])ai(?![a-z0-9])|人工智能|大模型|基座模型|智能体|深度学习|机器学习|具身智能|生成式|(?:扩散|视频|语音|语言|开源|权重|推理|视觉|多模态)模型|GPT|OpenAI|AlphaFold|智谱|Claude|Anthropic|豆包|Gemini|千问|Qwen|DeepSeek|MiniMax|DeepMind|Hugging Face|Codex|文心|通义|Kimi|智能代理|人工智慧|大語言模型|語音模型|機器學習|多模態|Copilot|可灵|Kling|(?<![a-z])(?:agents?|llms?|rag|mcp|vllm|transformers?)\b/i;
const progress = /发布|升级|新增|上线|推出|支持|开源|接入|调用|推理|接进|开放|更新|训练|微调|蒸馏|量化|多模态|嵌入|向量检索|数据集|编程|权重|评测|实测|基准|研究|论文|实现|优化|压缩|加速|部署|集成|架构|算法|工作流|工具链|API|SDK|benchmark|改版|首发|亮相|官宣|加入|可用|公测|内测|开放试用|生成|报告|调查|操控|适配|發布|支援|升級|評測|實測|報告|訓練|開源|測試/i;
const finance = /港股|美股|A股|股市|股民|股票|股价|板块|大模型股|概念股|市值|拉升|涨超|跌超|大涨|大跌|收盘|开盘|募資|投資|股價|收購|涨停|跌停|财报|营收|融资|募资|募投|收购|估值|投资|并购|上市公司|招股|IPO|净利|销售额|订单金额|裁员|人事变动|辞职|离职|任命/i;
const publicAffairs = /监管|反垄断|監管|法規|總統|法案|法规|新规|条例|政策|政府|国会|议会|总统|总理|部长|外交|白宫|工信部|网信办|全民\s*AI|行政令|禁令|制裁|罚款|立案|起诉|诉讼|判决|仲裁|涉嫌|临时措施|征求意见|军事|选举|\b(?:CMA|FTC)\b/i;
const noise = /早报|晚报|晨报|晨訊|快报合集|周报|早知道|点1氪|今日看点|[；;].+[；;]|入选|报名|限时|福利|招商|成功举办|@MEET|低至|优惠券|补贴|掀桌|暴涨|碾压|离大谱|猜想|代数独立|递归时代|杀死|藏不住|丑闻|还难追|各玩各的|最可惜|停售/i;

const official = new Map([
  ["OpenAI", "openai.com"], ["Google DeepMind", "deepmind.google"],
  ["Google AI", "blog.google"], ["Hugging Face", "huggingface.co"],
]);
function isFirstParty({ source, url }) {
  const domain = official.get(source);
  if (!domain) return false;
  try {
    const { protocol, hostname } = new URL(url);
    return protocol === "https:" && hostname.replace(/^www\./, "") === domain;
  } catch {
    return false;
  }
}
const hasChinese = text => /\p{Script=Han}/u.test(text);
const announcement = /发布|推出|新版|首发|开放|上线|开源|更新|改版|新增|升级|公测|發布|開放|開源|升級|上線|\b(?:meet|introducing|introduces?|announc\w+|launch\w*|unveil\w*|releases?|open[- ]sourc\w+|rolls? out|preview|adds?)\b/i;
const foreignProgress = /\b(?:new|improves?|lets?|brings?|offers?|gets?|now|builds?|reports?|research|stud(?:y|ies)|benchmark\w*|training|inference|generat\w+|frontier|model|update|introducing|evaluat\w+|performance|open[- ]weight|supports?|opens?)\b/i;
const foreignNoise = /\b(?:raises?|funding|valuation|acquires?|acquisition|investment|investors?|earnings|shares|stocks?|lawsuit|suing|sues|regulatory|parliament|legislation|regulators?|layoffs?|roundup|newsletter|weekly digest)\b/i;

// 公司名或产品名本身不是事件。订阅往往把动作写在摘要，把结果或产品名写在标题。
function rejection({ title, summary = "", source }) {
  const text = title + " " + summary;
  if (noise.test(title) || /^(?:Release Notes|Sponsored)\b/i.test(title) || title.length < 4) return "合集或推广";
  if (finance.test(text) || publicAffairs.test(text) || foreignNoise.test(title)) return "财经或公共事务";
  const direct = official.has(source);
  const english = !hasChinese(title);
  const ai = topic.test(title) || direct || /AI 编程|大语言模型|扩散语言|视频理解模型|生成式 AI|人工智能|大模型|智能体|多模态|生成模型/i.test(summary)
    || (/模型|代理人|算法|演算法|助手|机器人|機器人|开发工具|開發工具/.test(title) && topic.test(summary))
    || (english && /\b(?:language models?|world model|AI|inference|machine learning|generative|LLMs?|diffusion|neural network)\b/i.test(text));
  if (!ai) return "缺少 AI 主题";
  const evidence = english
    ? announcement.test(title) || foreignProgress.test(title) || (direct && foreignProgress.test(summary))
    : progress.test(title) || announcement.test(title) || /发布|推出|开放|上线|开源|研究发现|报告显示|新功能|實測|報告|發表|發布/.test(summary);
  if (!evidence) return "缺少进展证据";
  return "";
}

// 版本是强标识，保留小版本号、版本后缀和变体。不同版本不能靠标题相似度合并。
function version(title) {
  title = title.replace(/可灵\s*(?:AI)?\s*(?=\d)/ig, "Kling ").replace(/通义千问|千问/g, " Qwen ")
    .replace(/豆包(?=\s*[\d])/g, " Doubao ");
  const m = title.match(/\b([a-z][a-z0-9]{1,24}?(?:-[a-z]{2,})*)[\s-]*v?(\d{1,3}(?:\.\d+)*)(?:[\s-]+(flash|pro|mini|max|preview|turbo|plus|lite|ultra|nano|beta|sonnet|opus))?(?:[- ](\d{4,8}))?(?![a-z\d]|\.\d)/i);
  if (!m || /^(?:ios|macos|android|windows|the|to|with|in|on|at|of|by|from|for|over|new|top|its|us|and|vs|api|ai)$/i.test(m[1])) return "";
  // 接入旧模型、拿它做对比，不等同于发布该模型。
  if (/(?:支持|接入|调用|兼容|搭载|基于|对标|超过|超越|对比|比|集成|适配|支援|相容|(?:based on|powered by|integrates?|supports?|beats?|vs\.?|than))\s*$/i.test(title.slice(0, m.index))) return "";
  const prefix = title.slice(0, m.index).match(/\b(Gemini|Qwen|Claude|Llama|GPT|DeepSeek|Kimi)\s+$/i);
  return [prefix?.[1], m[1], m[2], m[3], m[4]].join("/").toLowerCase();
}

// 除了型号，常见的产品功能也有中英文别名。同产品的不同功能不能只靠品牌去重。
const features = [
  /小组件|小工具|\bwidgets?\b/i, /智能体|代理人|\bagents?\b/i, /语音|語音|\bvoice\b/i,
  /图像生成|图片生成|圖片生成|\bimage generation\b/i, /视频生成|影片生成|\bvideo generation\b/i,
  /记忆功能|記憶功能|\bmemory\b/i, /浏览器|瀏覽器|\bbrowser\b/i, /深度研究|\bdeep research\b/i,
];

// 同一家机构的量化报告，中英文标题可能使用不同的数字写法。只在机构、指标、数量和主题都一致时合并。
function reportKey(title, summary) {
  if (!/调查|调研|研究|报告|報告|report|survey|study/i.test(title + " " + summary)) return "";
  const issuer = title.match(/\b(?:Anthropic|OpenAI|Google|Meta|Microsoft|NVIDIA|Apple|Hugging Face|DeepMind)\b/i)?.[0];
  const metric = title.match(/(\d+(?:\.\d+)?|[一二三四五六七八九])\s*(倍|%|％)/);
  if (!issuer || !metric) return "";
  const count = "〇一二三四五六七八九".indexOf(metric[1]);
  const topic = title.replace(/員工/g, "员工").replace(/代理人?|智能体/g, "智能体");
  const subject = [ /员工/, /智能体/, /算力/, /模型/, /推理/, /编程|編程/, /训练|訓練/ ].map(re => re.test(topic));
  if (subject.filter(Boolean).length < 2) return "";
  return [issuer.toLowerCase(), count > 0 ? count : metric[1], metric[2].replace("％", "%"), ...subject].join("/");
}

// 无版本号的新产品用发布语境中的专名匹配，不能按厂商或某个通用功能词直接合并。
function releaseName(text) {
  const product = text.match(/(?:发布|推出|上线|開源|開放|發布|开源|\b(?:meet|introducing|introduces?|launches?|releases?|unveils?)\s+)[\s：“「《]*([A-Z][a-zA-Z0-9.]{3,})/i)?.[1]?.replace(/\.+$/, "");
  return product && /^[A-Z]/.test(product) && !/^(?:OpenAI|Google|Gemini|Android|Microsoft|Meta|Apple|ChatGPT|GPT|Claude|DeepSeek|Anthropic|MacOS|Windows|Agent[s]?|Model[s]?|Tools?|Code|New|Free|Introducing|Support|Team|Video|Image|Smart|Release|Research|DeepMind|Nvidia)$/i.test(product)
    ? product.toLowerCase() : "";
}

function signature(title, summary = "") {
  const normal = normalized(title);
  const pairs = new Set(Array.from(normal.slice(1), (_, i) => normal.slice(i, i + 2)));
  const words = new Set(title.toLowerCase().match(/[a-z][a-z0-9.]{1,}[a-z0-9]/g));
  // 标题可能只有功能描述。摘要必须明确说出了发布动作，不能用文中顺带提到的品牌合并。
  const name = releaseName(title) || releaseName(summary.split(/[。！？]/)[0]);
  const family = title.match(/\b(?:ChatGPT|Claude(?: Code)?|Gemini|Qwen|DeepSeek|Copilot|Codex|Kimi|Grok)\b/i)?.[0].toLowerCase();
  const feature = features.findIndex(pattern => pattern.test(title));
  const featureKey = family && feature !== -1 && !/研究|评测|报告|評測|實測|实测|report|benchmark/i.test(title)
    ? family + "/" + feature : "";
  let release = version(title);
  // 标题常省略型号，只有摘要中的产品在标题也出现时才拿它补全，不把对比对象当成主角。
  if (!release && summary) {
    const extra = version(summary);
    if (extra && words.has(extra.split("/")[1])) release = extra;
  }
  return { pairs, version: release, name, words, featureKey, report: reportKey(title, summary) };
}

function same(a, b) {
  if (a.report && b.report) return a.report === b.report;
  if (a.featureKey && b.featureKey && a.featureKey !== b.featureKey) return false;
  if (a.version && b.version) return a.version === b.version;
  if (a.featureKey && b.featureKey) return a.featureKey === b.featureKey;
  if (a.name && b.name) return a.name === b.name;
  if ((a.name && b.words.has(a.name)) || (b.name && a.words.has(b.name))) return true;
  let overlap = 0;
  for (const pair of a.pairs) if (b.pairs.has(pair)) overlap++;
  return 2 * overlap >= 0.72 * (a.pairs.size + b.pairs.size) && overlap >= 3;
}

// 保留原刊原文链接。跨日重报即使换了媒体、换了标题，也按同一版本或专名比对。
function history(markdown) {
  const titles = Array.from(markdown.matchAll(/^#####\s+(.+)$/gm), m => signature(m[1]));
  const urls = new Set(Array.from(markdown.matchAll(/(?<!!)\[[^\]\n]*\]\((https?:\/\/[^\s)]+)\)/g), m => m[1]));
  return { titles, urls };
}

const DAY = 86400000;
const organization = source => source === "Google DeepMind" || source === "Google AI" ? "Google" : source;

function quality(item) {
  const { title, summary = "" } = item;
  let score = summary.length >= 18 ? 2 : summary ? 1 : 0;
  if (summary.length >= 30 && /[。.!?！？」”]$/.test(summary) && (progress.test(summary) || foreignProgress.test(summary))) score += 2;
  if (announcement.test(title)) score += 2;
  if (/研究|报告|評測|论文|实测|基准|架构|开源|工具调用|推理|report|benchmark/i.test(title)) score++;
  if (item.key.version || item.key.name) score++;
  if (/报告|報告|调研|调查|研究|評測|评测|survey|study|benchmark/i.test(title + summary)
    && /\d[\d.,]*\s*(?:%|％|倍|万|萬|亿|億|个|人|家|million|billion)/i.test(title)) score += 4;
  if (item.debut) score += 4;
  if (item.reason) score -= 4;
  if (title.length > (hasChinese(title) ? 53 : 115) || /曝光|消息称|据悉|被曝|传闻|我觉得|据传|疑似|[？?！!]$|rumou?r/i.test(title)) score -= 2;
  return score;
}

// 仅官方渠道的新品、功能或研究发布可单独入刊。厂商访谈、评论和引用它的媒体没有豁免。
function isDebut(row) {
  if (/^(?:how\b|why\b|tips?\b|meet (?:our|the team|the people)\b)|访谈|对话|专访|评论|教程/i.test(row.title)) return false;
  return row.firstParty && (announcement.test(row.title)
    || (row.key.version && /[:：]/.test(row.title))
    || /\b(?:we(?:'re| are)? (?:introduc|launch|releas|open.sourc)|enters? (?:experimental )?preview|new (?:research|report|study|paper))\w*/i.test(row.summary));
}

function normalized(text = "") {
  return text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}

// 原站相同、转载同一链接、长标题完全相同或简介整段复制均不增加来源数。
function reprint(a, b) {
  if (organization(a.source) === organization(b.source) || a.url === b.url) return true;
  const title = normalized(a.title);
  if (title === normalized(b.title) && (title.length >= 16 || normalized(a.summary) === normalized(b.summary))) return true;
  const body = normalized(a.summary).slice(0, 64);
  return body.length >= 32 && body === normalized(b.summary).slice(0, 64);
}

function distinctReports(items) {
  const reports = [];
  // 先发稿优先，不能用同一机构的重复推送给热点续期。
  for (const row of [...items].sort((a, b) => a.time - b.time || a.url.localeCompare(b.url))) {
    if (!reports.some(report => reprint(report, row))) reports.push(row);
  }
  return reports;
}

function merit(row) {
  return row.quality + 12 * hasChinese(row.title) + Number(row.firstParty);
}

// 热点和归档共用事件识别。只有归档才检查上期和截稿线。
function cluster(news, since, until) {
  const groups = [];
  const excluded = [];
  const candidates = [];
  const urls = new Set();
  for (const item of news) {
    if (item.time < since || item.time >= until || urls.has(item.url)) continue;
    const reason = rejection(item);
    if (reason && reason !== "缺少 AI 主题") {
      excluded.push({ title: item.title, reason });
      continue;
    }
    const row = { ...item, key: signature(item.title, item.summary), firstParty: isFirstParty(item), reason };
    if (row.summary?.includes("\ufffd")) {
      const complete = row.summary.split("\ufffd")[0].replace(/[^，。；、]*$/, "");
      row.summary = complete ? complete.replace(/[，；、]$/, "…") : "";
    }
    if (row.summary) row.summary = row.summary.replace(/^#[^\s#]{1,12}\s+/, "").replace(/\s*\[(?:…|\.\.\.)\]\s*$/, "…");
    if (row.key.version && /我觉得|我認為|我认为|我的看法|我的感受|my thoughts|my take/i.test(item.title)) {
      excluded.push({ title: row.title, reason: "个人评论" });
      continue;
    }
    row.debut = isDebut(row);
    row.quality = quality(row);
    candidates.push(row);
  }
  // 弱线索不能单独创建事件。只有精确型号或发布专名匹配时，才能补充已经确认的 AI 新闻。
  candidates.sort((a, b) => Number(!!a.reason) - Number(!!b.reason)
    || Number(!!b.key.name) - Number(!!a.key.name) || b.quality - a.quality || b.time - a.time);
  for (const row of candidates) {
    if (urls.has(row.url)) continue;
    urls.add(row.url);
    const group = groups.find(items => {
      const key = items[0].key;
      if (row.reason && !(key.version && key.version === row.key.version) &&
        !(key.name && (row.key.words.has(key.name) || row.key.name === key.name))) return false;
      return same(key, row.key) && items.every(other =>
        (!other.key.version || !row.key.version || other.key.version === row.key.version)
        && (!other.key.featureKey || !row.key.featureKey || other.key.featureKey === row.key.featureKey));
    });
    if (group) group.push(row);
    else if (row.reason) excluded.push({ title: row.title, reason: row.reason });
    else groups.push([row]);
  }
  return { groups, excluded };
}

function rank(news, { from = -Infinity, to = Infinity, previous = "" } = {}) {
  const seen = history(previous);
  const { groups, excluded } = cluster(news, from - DAY, to);
  const events = [];
  for (const items of groups) {
    const reports = distinctReports(items);
    const latest = Math.max(...reports.map(item => item.time));
    const direct = reports.some(item => item.firstParty);
    const coverage = reports.length;
    const fresh = latest >= from;
    const priority = row => merit(row) + 2 * (row.time >= from);
    reports.sort((a, b) => priority(b) - priority(a) || b.time - a.time);
    const lead = reports[0];
    let reason = "";
    if (items.some(item => seen.urls.has(item.url) || seen.titles.some(key => same(key, item.key)))) reason = "上期已报道";
    else if (coverage < 2 && !lead.debut) reason = "未获第二家报道";
    if (reason) { excluded.push({ title: lead.title, reason, items }); continue; }
    const score = 6 * Math.min(coverage - 1, 3) + (direct ? 4 : 0)
      + (fresh ? 3 : -3) + (hasChinese(lead.title) ? 3 : 0)
      + Math.max(...reports.map(item => item.quality)) + (latest >= to - DAY / 2 ? 1 : 0);
    events.push({ ...lead, latest, score, coverage, reports, direct, items });
  }
  events.sort((a, b) => b.score - a.score || b.latest - a.latest || a.url.localeCompare(b.url));
  const stories = [];
  for (const event of events) {
    if (stories.length >= 10) excluded.push({ title: event.title, reason: "十条以外", items: event.items });
    else if (stories.filter(item => organization(item.source) === organization(event.source)).length >= 4) excluded.push({ title: event.title, reason: "同一主来源超过四条", items: event.items });
    else stories.push(event);
  }
  return { stories, excluded };
}

module.exports = { rank, organization, cluster, distinctReports, merit };
