export interface HotReport {
  source: string;
  organization: string;
  title: string;
  summary: string;
  url: string;
  time: number;
  image?: string;
  credit?: string;
  official: boolean;
}

interface HotEvent {
  id: string;
  section: string;
  reports: HotReport[];
  archive?: { date: string; number: number };
}

export interface HotSnapshot {
  generatedAt: number;
  windowHours: number;
  minSources: number;
  events: HotEvent[];
}

function webAddress(url: unknown, image = false): url is string {
  if (typeof url !== "string") return false;
  if (image && /^\/imgs\/daily\/[\w.-]+\.(?:webp|png|jpe?g)$/i.test(url)) return true;
  try {
    const parsed = new URL(url);
    return !parsed.username && !parsed.password &&
      (parsed.protocol === "https:" || (!image && parsed.protocol === "http:"));
  } catch {
    return false;
  }
}

// 后端只写出过门槛的事件。前端也要在页面长期开着或采集暂时中断时准时下榜。
export function readHotSnapshot(data: any): HotSnapshot {
  if (data?.version !== 1 || !Number.isSafeInteger(data.generatedAt) || data.windowHours !== 48 ||
    data.minSources !== 2 || !Array.isArray(data.events)) throw new Error("热点数据格式不正确");
  const events: HotEvent[] = [];
  for (const event of data.events) {
    if (!event || !/^[a-f0-9]{16}$/.test(event.id) || typeof event.section !== "string" || !Array.isArray(event.reports)) continue;
    const sources = new Set<string>();
    const links = new Set<string>();
    const reports: HotReport[] = [];
    for (const row of event.reports) {
      if (!row || !Number.isSafeInteger(row.time) || row.time > data.generatedAt ||
        ![row.source, row.organization, row.title].every(s => typeof s === "string" && s.trim()) ||
        sources.has(row.organization) || !webAddress(row.url) || links.has(row.url)) continue;
      sources.add(row.organization);
      links.add(row.url);
      reports.push({
        title: row.title, source: row.source, organization: row.organization, url: row.url, time: row.time,
        summary: typeof row.summary === "string" ? row.summary : "",
        image: webAddress(row.image, true) ? row.image : undefined, official: row.official === true,
        credit: typeof row.credit === "string" ? row.credit : undefined,
      });
    }
    const archive = event.archive;
    if (reports.length >= data.minSources) events.push({
      id: event.id, section: event.section, reports,
      archive: /^\d{4}-\d\d-\d\d$/.test(archive?.date) && Number.isSafeInteger(archive?.number) && archive.number > 0
        ? archive : undefined,
    });
  }
  return { generatedAt: data.generatedAt, windowHours: data.windowHours, minSources: data.minSources, events };
}

export const HOUR = 3600000;

export function currentHot(snapshot: HotSnapshot, now: number) {
  const windowMs = snapshot.windowHours * HOUR;
  const clock = Math.max(snapshot.generatedAt, now);
  return snapshot.events.flatMap(event => {
    const active = event.reports.filter(report => clock - report.time < windowMs);
    if (active.length < snapshot.minSources) return [];
    const lead = active[0];
    // 每家机构最多贡献一次，24 小时后权重减半。没有用点击量或想象的讨论数填充榜单。
    const score = active.reduce((sum, report) => sum + 2 ** ((report.time - clock) / (24 * HOUR)), 0);
    const reports = [...active].sort((a, b) => b.time - a.time);
    const expiresAt = reports[snapshot.minSources - 1].time + windowMs;
    return [{
      ...event, lead, reports, score, expiresAt,
      latest: reports[0].time, pictures: active.filter(r => r.image).map(r => ({
        src: r.image!, label: r.image!.startsWith("/imgs/") ? r.credit || "本站示意图" : r.source + "配图",
      })),
    }];
  }).sort((a, b) => b.score - a.score || b.latest - a.latest || a.id.localeCompare(b.id));
}

export type HotStory = ReturnType<typeof currentHot>[number];

export function shanghaiStamp(time: number) {
  return new Date(time + 8 * HOUR).toISOString().slice(5, 16).replace("-", "/").replace("T", " ");
}

export function ageLabel(time: number, now: number) {
  const minutes = Math.floor((now - time) / 60000);
  if (minutes < 1) return "刚刚";
  if (minutes < 60) return minutes + " 分钟前";
  return Math.floor(minutes / 60) + " 小时前";
}
