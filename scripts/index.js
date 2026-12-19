// npm run daily:update [-- --days 3 --dry-run | --poll | --audit [--match 关键词]]
const fs = require("node:fs");
const path = require("node:path");
const { windows, makeEdition } = require("./daily/edition");
const { collect } = require("./daily/feeds");
const { buildHot } = require("./daily/hot");
const DAY = 86400000;

function parseArgs(args) {
  const options = { days: 3, dryRun: false };
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--dry-run") options.dryRun = true;
    else if (args[i] === "--poll") options.poll = true;
    else if (args[i] === "--hot-only") options.hotOnly = options.poll = true;
    else if (args[i] === "--audit") options.audit = options.dryRun = true;
    else if (args[i] === "--match" && args[i + 1]) options.match = args[++i];
    else if (args[i] === "--days" && /^[1-3]$/.test(args[i + 1])) options.days = Number(args[++i]);
    else throw new Error("用法：npm run daily:update -- [--days 1|2|3] [--dry-run | --poll | --hot-only | --audit [--match 关键词]]");
  }
  return options;
}

// 榜单和固定的日报刊期分别发布。读者始终读取完整快照，不会读到一半的 JSON。
function refreshHot(data, fileFor, news, now) {
  const file = path.join(data, "hot.json");
  const issues = [];
  for (const { date } of windows(now, 3)) {
    const md = fileFor(date);
    if (fs.existsSync(md)) issues.push({ date, markdown: fs.readFileSync(md, "utf8") });
  }
  let previous;
  if (fs.existsSync(file)) {
    try { previous = JSON.parse(fs.readFileSync(file, "utf8")); }
    catch { console.warn("旧榜单无法读取，将重新生成。"); }
  }
  if (previous?.generatedAt > now) return;
  const board = buildHot(news, now, issues, previous);
  const temp = file + "." + process.pid + ".tmp";
  fs.writeFileSync(temp, JSON.stringify(board));
  fs.renameSync(temp, file);
  console.log("近 48 小时 · " + board.events.length + " 个多来源热点。");
}

// 订阅只保留最近若干条。连续采样同一 URL 只保留一份，避免重发或更新推迟首次发布时间。
function mergeSamples(earlier, incoming, now) {
  const byUrl = new Map();
  for (const row of [...earlier, ...incoming]) {
    if (row.time < now - 5 * DAY || row.time > now) continue;
    const old = byUrl.get(row.url);
    byUrl.set(row.url, old ? {
      ...row, time: Math.min(old.time, row.time), image: row.image || old.image,
      summary: row.summary || old.summary,
    } : row);
  }
  return [...byUrl.values()];
}

async function sample({ now, cacheDir, fetchNews, write, from, to }) {
  const file = path.join(cacheDir, "candidates.json");
  let earlier = [];
  if (fs.existsSync(file)) earlier = JSON.parse(fs.readFileSync(file, "utf8"));
  const rows = await fetchNews(from, to);
  const news = mergeSamples(earlier, rows, now);
  if (write) {
    // 仅保存已清洗的候选，缓存位于网站目录之外，永不打入构建产物。
    fs.mkdirSync(cacheDir, { recursive: true, mode: 0o700 });
    const temp = file + "." + process.pid + ".tmp";
    fs.writeFileSync(temp, JSON.stringify(news), { mode: 0o600 });
    fs.renameSync(temp, file);
  }
  console.log("本轮读取 " + rows.length + " 条，合并后 " + news.length + " 条候选。");
  return news;
}

// 先独占写入新正文，最后原子替换索引。手工编辑或其他进程已写入时不覆盖。
function publish(issues, archive, original, index, fileFor) {
  const temp = index + "." + process.pid + ".tmp";
  const written = [];
  const records = [...archive];
  for (const { entry } of issues) {
    const at = records.findIndex(old => old.date < entry.date);
    records.splice(at === -1 ? records.length : at, 0, entry);
  }
  let json = JSON.stringify(records, null, 4);
  if (original.includes("\r\n")) json = json.replace(/\n/g, "\r\n");
  try {
    for (const issue of issues) {
      const file = fileFor(issue.entry.date);
      const fd = fs.openSync(file, "wx");
      written.push(file);
      try {
        fs.writeFileSync(fd, issue.markdown);
      } finally {
        fs.closeSync(fd);
      }
    }
    if (fs.readFileSync(index, "utf8") !== original) throw new Error("日报索引已改变，请重试");
    fs.writeFileSync(temp, json, { flag: "wx" });
    fs.renameSync(temp, index);
  } catch (error) {
    for (const file of written) fs.unlinkSync(file);
    if (fs.existsSync(temp)) fs.unlinkSync(temp);
    throw error;
  }
}

async function update({
  days = 3, dryRun = false, now = Date.now(),
  root = path.resolve(__dirname, ".."), fetchNews = collect, publicDir,
  cacheDir = path.join(root, ".cache/knowai-daily"), hotOnly = false, poll = hotOnly, audit = false, match,
} = {}) {
  // 线上直接发布到独立静态目录，先落正文再原子更新列表，无需重建网站。
  const data = publicDir || path.join(root, "data/daily");
  const index = publicDir ? path.join(data, "index.json") : path.join(root, "src/utils/dailyData.json");
  const fileFor = date => path.join(data, "md", date + ".md");
  const original = fs.readFileSync(index, "utf8");
  const archive = JSON.parse(original);
  const dates = new Set(archive.map(item => item.date));
  const periods = windows(now, days);
  const pending = hotOnly ? [] : periods.filter(({ date }) => {
    const exists = fs.existsSync(fileFor(date));
    if (exists !== dates.has(date)) throw new Error(date + " 索引与正文不一致，请先核对");
    return !exists || audit;
  });

  if (!pending.length && !poll) {
    console.log("日报已更新至 " + periods[0].date + "，跳过采集。");
    return [];
  }
  const news = await sample({
    now, cacheDir, fetchNews, write: poll && !dryRun && !audit,
    from: poll ? now - 5 * DAY : pending.at(-1).from - DAY,
    to: poll ? now + 1 : pending[0].to,
  });
  const issues = [];
  // 多期缺刊先编最早一期，后一期能排除上一期已发的事件。
  for (const period of [...pending].reverse()) {
    const prior = new Date(period.from).toISOString().slice(0, 10);
    const previous = issues.find(issue => issue.entry.date === prior)?.markdown ??
      (fs.existsSync(fileFor(prior)) ? fs.readFileSync(fileFor(prior), "utf8") : "");
    const issue = makeEdition(news, { ...period, previous, audit, match });
    if (!issue) {
      console.warn(period.date + " 有效新闻或独立来源不足，保留原有日报。");
      continue;
    }
    console.log(period.date + " · " + issue.count + " 条 · " + issue.entry.title);
    issues.unshift(issue);
  }
  const insufficient = pending[0] === periods[0] && issues[0]?.entry.date !== periods[0].date;
  if (issues.length && !insufficient && !dryRun && !audit) {
    publish(issues, archive, original, index, fileFor);
    console.log("已写入 " + issues.length + " 期日报。");
  }
  if (poll && !dryRun && !audit) refreshHot(data, fileFor, news, now);
  if (insufficient) {
    throw new Error("最新一期未达到收录条件，未写入日报，稍后可重试。");
  }
  return issues;
}

if (require.main === module) {
  Promise.resolve().then(() => update({
    ...parseArgs(process.argv.slice(2)),
    publicDir: process.env.KNOWAI_DAILY_DIR, cacheDir: process.env.KNOWAI_DAILY_CACHE,
  })).catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

module.exports = { update, parseArgs };
