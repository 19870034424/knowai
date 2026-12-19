const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { parseFeed, collect } = require("./feeds");
const { windows, select, makeEdition } = require("./edition");
const { update, parseArgs } = require("../index");
const { parseDailyStories, frontPageStories } = require("../../src/utils/dailyStories.ts");

const now = Date.parse("2026-01-01T11:05:00+08:00");
const [today, previous] = windows(now, 2);
const example = [
  "研究团队发布多模态大模型，支持语音输入",
  "开源智能体新增本地工具调用",
  "开源语言模型新增低精度推理支持",
].map((title, i) => ({
  title, time: today.from + i * 1000, url: "https://example.org/" + i,
  summary: "这是一段来自订阅源的简单介绍。", source: i ? "乙报" : "甲报",
}));

// 多来源规则下，给需要进入日报的测试事件配备另一家机构的独立稿件。
function covered(rows) {
  return rows.flatMap((row, i) => [row, {
    ...row, url: row.url + "/secondary", title: row.title + "｜简讯",
    source: "独立媒体" + i, time: row.time + 50, image: undefined, summary: "",
  }]);
}

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "knowai-daily-"));
  const index = path.join(root, "src/utils/dailyData.json");
  const md = path.join(root, "data/daily/md");
  fs.mkdirSync(path.dirname(index), { recursive: true });
  fs.mkdirSync(md, { recursive: true });
  fs.writeFileSync(index, "[]");
  t.after(() => {
    if (path.dirname(root) === path.resolve(os.tmpdir()) && path.basename(root).startsWith("knowai-daily-")) {
      fs.rmSync(root, { recursive: true });
    }
  });
  return { root, index, md };
}

test("北京 11 点截稿，跨年窗口相邻且不重叠", () => {
  assert.equal(today.date, "2026-01-01");
  assert.equal(previous.date, "2025-12-31");
  assert.equal(today.from, previous.to);
  assert.equal(new Date(today.to).toISOString(), "2026-01-01T03:00:00.000Z");
  assert.deepEqual(windows(today.to - 1, 1), [previous]);
  assert.deepEqual(windows(today.to, 1), [today]);
  assert.throws(() => parseArgs(["--days", "0"]));
});

test("解析 RSS 时去掉跟踪参数、不安全链接、脚本和窗口外新闻", () => {
  const row = (url, time) => '<item><title>测试 AI 新闻标题</title><pubDate>' +
    new Date(time).toUTCString() + '</pubDate><link>' + url +
    '</link><description><![CDATA[<script>bad()</script><p>第一句话是一条人工智能新闻。第二句不会出现。</p>]]></description></item>';
  const xml = "<rss><channel>" + row("https://example.org/a(b)?utm_source=rss#foo", today.from)
    + row("javascript:alert(1)", today.from) + row("https://example.org/2", today.to)
    + row("https://example.org/3", today.from - 1000) + "</channel></rss>";
  const news = parseFeed(xml, "测试", today.from, today.to);
  assert.equal(news.length, 1);
  assert.equal(news[0].summary, "第一句话是一条人工智能新闻。");
  assert.equal(news[0].url, "https://example.org/a%28b%29");
  assert.throws(() => parseFeed("<html/>", "测试", today.from, today.to));
});

test("一个源失败时仍读取其他来源", async () => {
  const news = await collect(today.from, today.to, async url => {
    if (!url.includes("ithome")) throw new Error("测试超时");
    return "<rss><channel><item><title>AI 新闻标题</title><link>https://example.org/1</link><pubDate>" +
      new Date(today.from).toUTCString() + "</pubDate></item></channel></rss>";
  });
  assert.equal(news.length, 1);
  assert.equal(news[0].source, "IT之家");
});

test("从 RSS 媒体、附件和正文中选图，过滤不可用地址、视频及小图", () => {
  function readImage(contents) {
    const xml = "<rss><channel><item><title>图片测试</title><link>https://www.ithome.com/1/a.htm</link>" +
      "<pubDate>" + new Date(today.from).toUTCString() + "</pubDate>" + contents + "</item></channel></rss>";
    return parseFeed(xml, "IT之家", today.from, today.to)[0].image;
  }
  assert.equal(readImage('<media:thumbnail url="https://img.ithome.com/a.jpg?utm_source=x"/>'),
    "https://img.ithome.com/a.jpg");
  assert.equal(readImage('<enclosure type="image/png" url="//img.ithome.com/b(1).png"/>'),
    "https://img.ithome.com/b%281%29.png");
  assert.equal(readImage('<media:content medium="video" url="https://img.ithome.com/ad"/>' +
    '<description><![CDATA[<img src="/one.jpg" width="1"><img src="/logo.jpg">]]></description>' +
    '<content:encoded><![CDATA[<img data-src="/cover.jpg">]]></content:encoded>'),
    "https://www.ithome.com/cover.jpg");
  for (const url of ["javascript:alert(1)", "data:image/png,foo", "https://ithome.com.other.org/x.jpg",
    "https://user:pass@img.ithome.com/image.png", "http://img.ithome.com/a.jpg", "https://img.ithome.com/x.svg"]) {
    assert.equal(readImage('<description><![CDATA[<img src="' + url + '">]]></description>'), undefined);
  }
});

test("自动刊的配图、来源和时间可以回读，摘要不混入图片或链接语法", () => {
  const image = "https://img.ithome.com/cover.webp?x=2&y=3";
  const issue = makeEdition(covered([{ ...example[0], image }, ...example.slice(1)]), today);
  const parsed = parseDailyStories(issue.markdown);
  const picks = frontPageStories(today.date, parsed);
  const story = picks.find(item => item.title === example[0].title);
  assert.equal(story.image, image);
  assert.equal(story.summary, example[0].summary);
  assert.equal(story.source, "甲报");
  assert.equal(story.published, "12-31 11:00");
  assert.equal(picks.filter(item => item.image).length, 1);
  assert.ok(parsed[story.number - 1].body.includes(image));
});

test("头版最多十条且按原文序号跳转，兼容图片在前、旧式来源和无图条目", () => {
  const lines = Array.from({ length: 12 }, (_, i) => "##### 新闻 " + i + "\n简短摘要。");
  lines[4] = "##### DeepSeek V4.1-Flash-1214 发布\n![封面](/imgs/news.webp)\n介绍。";
  lines[7] = "##### 旧式新闻\n![图](/imgs/topic.png)\n**正文**见[论文](https://example.org)。\n > 相关链接：[论文](https://example.org)";
  const stories = parseDailyStories("#### 栏目\n" + lines.join("\n"));
  const picks = frontPageStories("2026-12-15", stories);
  assert.equal(picks.length, 10);
  assert.equal(new Set(picks.map(s => s.number)).size, 10);
  assert.equal(picks[0].number, 5);
  assert.equal(picks[0].image, "/imgs/news.webp");
  assert.equal(picks[1].number, 1);
  assert.equal(picks[1].image, undefined);
  const old = picks.find(item => item.number === 8);
  assert.equal(old.summary, "正文见论文。");
  assert.equal(old.source, "论文");
  assert.equal(old.published, undefined);
  assert.equal(frontPageStories("2026-01-01", stories.slice(0, 1)).length, 1);
  assert.deepEqual(frontPageStories("2026-01-01", []), []);
});

test("按原文和近似标题去重，剔除无关条目，保留来源和安全的纯文本", () => {
  const extra = [
    { ...example[0], url: "https://example.org/dup", title: "研究团队发布多模态大模型 支持语音输入！" },
    { ...example[1], title: "全新 AI 编程工具开放试用" },
    { ...example[1], url: "https://example.org/4", title: "MacBook Air 新品更新" },
    { ...example[1], url: "https://example.org/5", title: "AI 早报｜一周最新消息" },
  ];
  assert.equal(select([...covered(example), ...extra]).length, 3);
  const rows = example.map(n => ({ ...n, summary: "![图](https://example.org/bad) <b>文本</b>" }));
  const issue = makeEdition(covered(rows), today);
  assert.doesNotMatch(issue.markdown, /!\[|<b>/);
  assert.match(issue.markdown, /甲报 · 12-31 11:00/);
  assert.equal(issue.markdown.match(/^##### /gm).length, 3);
  assert.equal(makeEdition(example.map(n => ({ ...n, source: "仅一家" })), today), null);
});

test("收录技术进展，拦截行情、监管、人物及仅靠品牌名命中的内容", () => {
  const blocked = [
    "港股大模型股拉升，智谱涨超4%",
    "英国 CMA 发布临时措施，Meta 须向 AI 智能体开放接口",
    "韩国总统官宣全民 AI 今日上线",
    "人工智能安全监管法规公开征求意见",
    "OpenAI 宣布新一轮融资并发布模型",
    "这可能是今年最可惜的 AI 故事",
    "Claude 将如何改变世界",
  ].map((title, i) => ({ ...example[0], title, url: "https://example.org/no/" + i }));
  const good = [
    "DeepSeek 发布新一代推理模型",
    "开源智能体新增本地工具调用能力",
    "可灵 AI 发布 Kling 4.5 Preview",
    "研究团队发布语言模型安全评测基准",
  ].map((title, i) => ({ ...example[1], title, url: "https://example.org/yes/" + i }));
  assert.equal(select(covered([...blocked, { ...good[0], summary: "受港股拉升影响" }])).length, 0);
  assert.equal(select(covered(good)).length, 4);
});

test("多家报道同一个模型发布只保留一条，不合并不同版本", () => {
  const news = ["可灵AI发布Kling 4.5 Preview，登顶盲测榜首", "发布 Kling 4.5 Preview，新模型开放体验", "Kling 4.6 Preview 发布，新增参考视频功能"]
    .map((title, i) => ({ ...example[i], title }));
  assert.equal(select(covered(news)).length, 2);
});

test("静态目录模式独立发布并保留历史，重复运行不联网", async t => {
  const { root, index, md } = fixture(t);
  const publicDir = path.dirname(md);
  const liveIndex = path.join(publicDir, "index.json");
  fs.writeFileSync(liveIndex, "[]");
  const options = { publicDir, days: 1, now, fetchNews: async () => covered(example) };
  await update(options);
  assert.equal(JSON.parse(fs.readFileSync(liveIndex, "utf8"))[0].date, today.date);
  assert.equal(fs.readFileSync(index, "utf8"), "[]");
  assert.ok(fs.existsSync(path.join(md, today.date + ".md")));
  await update({ ...options, fetchNews: () => assert.fail("不应重复采集") });
});

test("补刊与重复执行均保留原文件，预览不写盘，无需模型", async t => {
  const { root, index, md } = fixture(t);
  // 每期使用不同的事件和原文链接，避免命中跨期去重。
  const earlier = ["智能体终端新增脚本自动补全", "开放语音模型训练数据集", "研究团队发布 AI 数学推理评测基准"];
  const all = [...example, ...example.map((n, i) => ({
    ...n, title: earlier[i], url: n.url + "/previous", time: previous.from,
  }))];
  let calls = 0;
  const options = { now, root, days: 2, fetchNews: async () => { calls++; return covered(all); } };
  assert.equal((await update({ ...options, dryRun: true })).length, 2);
  assert.deepEqual(fs.readdirSync(md), []);
  assert.equal(fs.readFileSync(index, "utf8"), "[]");
  await update({ ...options, days: 1 });
  const file = path.join(md, today.date + ".md");
  fs.writeFileSync(file, "已人工校订");
  await update(options);
  await update(options);
  assert.equal(calls, 3);
  assert.equal(fs.readFileSync(file, "utf8"), "已人工校订");
  assert.deepEqual(JSON.parse(fs.readFileSync(index)).map(i => i.date), [today.date, previous.date]);
  assert.equal(require.cache[path.resolve(__dirname, "../llm.js")], undefined);
});

test("来源不足和孤立的旧文件都不会触发覆盖", async t => {
  const { root, index, md } = fixture(t);
  const options = { now, root, fetchNews: async () => example.slice(0, 2) };
  await assert.rejects(update(options), /未达到收录条件/);
  const file = path.join(md, today.date + ".md");
  fs.writeFileSync(file, "已有稿");
  await assert.rejects(update(options), /索引与正文不一致/);
  assert.equal(fs.readFileSync(index, "utf8"), "[]");
  assert.equal(fs.readFileSync(file, "utf8"), "已有稿");
});

test("Atom 取正文链接和首发时间，英文官方稿无需中文发布动词", () => {
  const xml = '<feed xmlns="http://www.w3.org/2005/Atom"><entry><title>Meet Aurora</title>' +
    '<link rel="self" href="https://example.org/feed"/><link rel="alternate" href="https://openai.com/aurora"/>' +
    '<published>' + new Date(today.from).toISOString() + '</published><updated>' + new Date(today.to).toISOString() +
    '</updated><summary>Aurora enables real time image generation.</summary></entry></feed>';
  const news = parseFeed(xml, "OpenAI", today.from, today.to);
  assert.equal(news[0].url, "https://openai.com/aurora");
  assert.equal(news[0].summary, "Aurora enables real time image generation.");
  assert.equal(select(news, today).length, 1);
});

test("跨语种聚合，报道广度优先，同一机构和链接不重复计票，头版顺序和原文序号分开", () => {
  const rows = [
    ["Google DeepMind", "Aurora 2.1: A new world model"],
    ["Google AI", "Introducing Aurora 2.1"],
    ["甲报", "AI 团队发布 Aurora 2.1，新模型开放使用"],
    ["甲报", "实测 Aurora 2.1 多模态模型"],
    ["乙报", "多模态模型 Aurora 2.1 上线"],
    ["丙报", "多模态模型 Aurora 2.2 上线"],
    ["丁报", "AI 新品发布 Aurora 2.2，多模态能力更新"],
  ].map(([source, title], i) => ({ ...example[0], source, title, url: "https://news.org/" + i }));
  const news = [...covered(example), ...rows, { ...rows[0], source: "转发" }];
  const picks = select(news, today);
  assert.equal(picks[0].coverage, 3);
  assert.match(picks[0].title, /模型/);
  assert.ok(picks.some(story => story.title.includes("2.2")));
  const issue = makeEdition(news, today);
  const front = frontPageStories(today.date, parseDailyStories(issue.markdown), issue.entry.storyOrder);
  assert.deepEqual(front.map(item => item.title), picks.map(item => item.title));
  assert.equal(front[0].body.match(/https:\/\/news.org\//g).length, 3);
  assert.equal(front[0].sources.length, 3);
  assert.equal(new Set(front.map(item => item.number)).size, front.length);
});

test("同一厂商的不同功能分开，摘要里的发布和调查证据也能入选", () => {
  const news = [
    { title: "AI 辅助实验效率提升 23%", summary: "该团队刚刚发布了对实验人员的调查报告。" },
    { title: "Claude 新增浏览器应用" },
    { title: "Claude 新增语音实时对话" },
    { title: "Claude now supports voice chat" },
    { title: "AI 也许能在未来改变工作", summary: "作者谈到了几种可能。" },
    { title: "AI startup raises $50M to launch a new model" },
  ].map((item, i) => ({ ...example[0], source: "媒体" + i, url: "https://example.org/a" + i, ...item }));
  const second = covered(news.slice(0, 2));
  second[1].summary = "最新报告显示技术辅助实验效果明显。";
  const stories = select([...second, ...news.slice(2)], today);
  assert.equal(stories.length, 3);
  assert.equal(stories.find(s => /语音/.test(s.title)).coverage, 2);
  assert.ok(stories.some(item => item.title.includes("23%")));
});

test("回看 48 小时补遗漏，不重发上期事件，不借用截稿后的报道", () => {
  const first = { ...example[0], title: "AI 工具发布 Aurora，支持语音指令", time: previous.from };
  const official = { ...example[1], source: "OpenAI", url: "https://openai.com/aurora", title: "Meet Aurora", time: previous.from + 1000 };
  const tooLate = { ...example[2], title: "AI 工作流支持新架构", time: today.to };
  assert.equal(select([first, tooLate], today).length, 0);
  const stories = select([first, official, tooLate], today);
  assert.equal(stories.length, 1);
  assert.equal(stories[0].coverage, 2);
  assert.equal(select([{ ...first, time: today.from }], { ...today, previous: "##### Meet Aurora\n介绍" }).length, 0);
  assert.equal(select([{ ...official, time: previous.from - 1 }], today).length, 0);
});

test("旧模型的接入新闻和新发布分开，同一型号的不同功能分别保留", () => {
  const titles = ["Qwen 8.2 新增语音合成", "Qwen 8.2 新增图像生成", "代码智能体支持 Qwen 8.2"];
  assert.equal(select(covered(example.map((item, i) => ({ ...item, title: titles[i] }))), today).length, 3);
});

test("同一机构的多个频道不能单独凑足出刊门槛", () => {
  assert.equal(makeEdition(example.map((row, i) => ({ ...row, source: i ? "Google AI" : "Google DeepMind" })), today), null);
});

test("滚出订阅的早期样本可出刊，发布后继续采样，审计不改缓存和校订稿", async t => {
  const { root, md, index } = fixture(t);
  const cacheDir = path.join(root, "private");
  const file = path.join(cacheDir, "candidates.json");
  const options = { root, cacheDir, now, days: 1, poll: true };
  const early = { ...example[0], time: today.from + 1000 };
  const old = { ...example[0], url: "https://example.org/old", time: now - 6 * 86400000 };
  fs.writeFileSync(index, JSON.stringify([{ date: previous.date }]));
  fs.writeFileSync(path.join(md, previous.date + ".md"), "手工校订的昨日内容");
  const first = { ...options, now: today.from + 3600000, fetchNews: async () => [early, old] };
  await update(first);
  await update(first);
  assert.equal(JSON.parse(fs.readFileSync(file)).length, 1);
  const issues = await update({ ...options, fetchNews: async () => covered(example).slice(1) });
  assert.equal(issues[0].count, 3);
  const published = path.join(md, today.date + ".md");
  assert.match(fs.readFileSync(published, "utf8"), /多模态大模型/);
  fs.writeFileSync(published, "人工校订版");
  const next = { ...example[0], url: "https://example.org/new", time: today.to };
  await update({ ...options, fetchNews: async () => [next] });
  const snapshot = fs.readFileSync(file, "utf8");
  assert.equal(JSON.parse(snapshot).length, 7);
  const preview = await update({ ...options, audit: true, fetchNews: async () => [] });
  assert.equal(preview[0].count, 3);
  assert.equal(fs.readFileSync(file, "utf8"), snapshot);
  assert.equal(fs.readFileSync(published, "utf8"), "人工校订版");
  assert.deepEqual(fs.readdirSync(md).sort(), [previous.date + ".md", today.date + ".md"]);
});

const { buildHot } = require("./hot");
const { currentHot, readHotSnapshot, HOUR, shanghaiStamp } = require("../../src/utils/dailyHot.ts");

function report(source, hours, title = "AI 团队发布 Nebula 3.2 模型") {
  return { title, summary: "", source, time: now - hours * HOUR, url: "https://news.example/" + source };
}
const earlyReport = report("first", 46, "AI 模型 Nebula 3.2 新增图片推理能力");
const recentReport = report("second", 20, "Nebula 3.2 上线，支持多模态模型训练");
const newReport = report("third", 1, "开源多模态模型 Nebula 3.2 现已发布");

test("昨天入刊不影响今日热点，最后一个有效来源退出时无需采集也会下榜", () => {
  const items = [earlyReport, recentReport];
  const previous = "#### 模型\n##### " + earlyReport.title + "\n昨日报道。\n > 相关链接：[first · 12-30 13:05](" + earlyReport.url + ")";
  assert.equal(select(items, { ...today, previous }).length, 0);
  const payload = buildHot(items, now, [{ date: "2025-12-31", markdown: previous }]);
  const snapshot = readHotSnapshot(payload);
  const [story] = currentHot(snapshot, now);
  assert.deepEqual(story.archive, { date: "2025-12-31", number: 1 });
  assert.equal(story.expiresAt, now + 2 * HOUR);
  assert.equal(shanghaiStamp(story.expiresAt), "01/01 13:05");
  assert.equal(currentHot(snapshot, story.expiresAt - 1).length, 1);
  assert.deepEqual(currentHot(snapshot, story.expiresAt), []);
  assert.equal(buildHot(items, story.expiresAt).events.length, 0);
});

test("跨年冷启动从原刊恢复一篇报道，不能把同一篇文章的多条链接变成多篇报道", () => {
  const markdown = "#### 模型\n##### " + earlyReport.title + "\n昨日报道。\n > 相关链接：[first · 12-30 13:05](" +
    earlyReport.url + ")｜[其他链接 · 12-30 13:06](https://example.org/ref)";
  const issues = [{ date: "2026-01-01", markdown }];
  assert.equal(buildHot([], now, issues).events.length, 0);
  const board = buildHot([newReport], now, issues);
  assert.equal(board.events.length, 1);
  assert.equal(board.events[0].reports.find(r => r.source === "first").time, earlyReport.time);
});

test("第三家接力后续留，旧报道到期退出，有效来源和下榜时间同步变化，主稿改变不丢原链接", () => {
  const before = buildHot([earlyReport, recentReport], now);
  const after = buildHot([earlyReport, recentReport, newReport], now, [], before);
  const [story] = currentHot(after, now);
  assert.equal(story.id, before.events[0].id);
  assert.equal(story.reports.length, 3);
  assert.equal(story.expiresAt, now + 28 * HOUR);
  const [next] = currentHot(after, now + 3 * HOUR);
  assert.equal(next.reports.length, 2);
  assert.equal(next.expiresAt, story.expiresAt);
  assert.ok(next.reports.every(r => r.source !== "first"));
  assert.notEqual(next.lead.source, "first");
  assert.equal(currentHot(after, story.expiresAt).length, 0);
  const updated = buildHot([recentReport, newReport], now + 3 * HOUR, [], after);
  assert.equal(updated.events[0].id, story.id);
});

test("官方新品可以单独出短刊，不能单独进榜，官方评论、假冒域名或媒体独家都不能破例", () => {
  const debut = { ...report("OpenAI", 2, "Introducing Aurora"), url: "https://openai.com/test/aurora" };
  assert.equal(makeEdition([debut], today).count, 1);
  assert.equal(buildHot([debut], now).events.length, 0);
  for (const item of [recentReport, { ...debut, title: "How companies use AI for research" },
    { ...debut, url: "https://openai.com.example/aurora" }, { ...debut, source: "媒体" }]) {
    assert.equal(makeEdition([item], today), null);
  }
});

test("不能把转载、同一机构或时间异常的记录算作第二个来源", () => {
  const copy = "这是新闻原文中重复刊载的一段摘要，整段转载不应该成为第二家独立来源。";
  for (const items of [
    [earlyReport, { ...recentReport, source: "first" }],
    [earlyReport, { ...recentReport, url: earlyReport.url }],
    [earlyReport, { ...recentReport, title: earlyReport.title }],
    [{ ...earlyReport, summary: copy }, { ...recentReport, summary: copy }],
    [{ ...earlyReport, source: "Google AI" }, { ...recentReport, source: "Google DeepMind" }],
    [earlyReport, { ...recentReport, time: now + 1 }],
    [earlyReport, { ...recentReport, time: now - 48 * HOUR }],
  ]) assert.equal(buildHot(items, now).events.length, 0);
});

test("同等来源数量时，新近报道优先。旧热点不会因为榜单未刷新无限续期", () => {
  const other = [
    report("other", 3, "开源语言模型 Cumulus 1.3 发布"),
    report("fresh", 1, "Cumulus 1.3 新增工具调用，面向 AI 开发者"),
  ];
  const board = buildHot([earlyReport, recentReport, ...other], now);
  const events = currentHot(board, now);
  assert.equal(events.length, 2);
  assert.match(events[0].lead.title, /Cumulus/);
  assert.equal(currentHot(board, now + 48 * HOUR).length, 0);
});

test("读取快照时拒绝损坏的结构、无效链接、重复机构和未来数据", () => {
  const board = buildHot([earlyReport, recentReport], now);
  const [a, b] = board.events[0].reports;
  assert.throws(() => readHotSnapshot({ events: [] }));
  for (const broken of [{ ...b, url: "javascript:alert(1)" }, { ...b, organization: a.organization },
    { ...b, time: now + 1 }, { ...b, url: a.url }]) {
    assert.equal(readHotSnapshot({ ...board, events: [{ ...board.events[0], reports: [a, broken] }] }).events.length, 0);
  }
  const good = readHotSnapshot({ ...board, events: [{ ...board.events[0], reports: [a, { ...b, image: "data:text/html,test" }] }] });
  assert.equal(currentHot(good, now)[0].pictures.length, 0);
});

test("采样更新榜单与固定归档独立，已出刊和出刊失败都不阻止热点滚动，预览不写盘", async t => {
  const { root, md, index } = fixture(t);
  const file = path.join(md, "../hot.json");
  const opts = { root, now, days: 1, poll: true, fetchNews: async () => [earlyReport, recentReport] };
  await update({ ...opts, hotOnly: true, dryRun: true });
  assert.equal(fs.existsSync(file), false);
  await update({ ...opts, hotOnly: true });
  assert.equal(fs.readFileSync(index, "utf8"), "[]");
  const get = () => JSON.parse(fs.readFileSync(file, "utf8"));
  assert.equal(get().events.length, 1);
  await update(opts);
  const edition = path.join(md, today.date + ".md");
  const original = fs.readFileSync(edition, "utf8");
  assert.equal(get().events[0].archive.date, today.date);
  await update({ ...opts, now: now + HOUR, fetchNews: async () => [newReport] });
  assert.equal(get().events[0].reports.length, 3);
  assert.equal(fs.readFileSync(edition, "utf8"), original);
  const before = fs.readFileSync(file, "utf8");
  await assert.rejects(update({ ...opts, fetchNews: async () => { throw new Error("离线"); } }), /离线/);
  assert.equal(fs.readFileSync(file, "utf8"), before);
  await assert.rejects(update({ ...opts, now: now + 72 * HOUR, fetchNews: async () => [] }), /未达到收录条件/);
  assert.deepEqual(get().events, []);
  assert.equal(fs.readFileSync(edition, "utf8"), original);
});
