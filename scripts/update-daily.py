"""Write the latest RSS headlines as a static JSON file."""

import json
import re
import sys
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from urllib.request import Request, urlopen
from xml.etree import ElementTree


SOURCES = Path(__file__).with_name("daily-sources.json")
MAX_FEED_BYTES = 5 * 1024 * 1024
PER_SOURCE = 3
TOTAL = 12


def published_at(value):
    try:
        date = datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError:
        try:
            date = parsedate_to_datetime(value)
        except (TypeError, ValueError):
            return None
    if date.tzinfo is None:
        date = date.replace(tzinfo=timezone.utc)
    return date.astimezone(timezone.utc)


def read_source(source, now):
    request = Request(source["url"], headers={"User-Agent": "KnowAI RSS reader"})
    try:
        with urlopen(request, timeout=12) as response:
            content = response.read(MAX_FEED_BYTES + 1)
        if len(content) > MAX_FEED_BYTES:
            raise ValueError("feed exceeds size limit")
        root = ElementTree.fromstring(content)
    except (OSError, ValueError, ElementTree.ParseError) as error:
        print(f'{source["name"]}: {error}', file=sys.stderr)
        return []

    posts = []
    for item in root.findall("./channel/item") + root.findall("./{*}entry"):
        title = " ".join(item.findtext("{*}title", "").split())
        link = item.findtext("link", "").strip()
        if not link:
            link = next(
                (element.get("href", "") for element in item.findall("{*}link")
                 if element.get("rel", "alternate") == "alternate"),
                "",
            )
        date = published_at(
            item.findtext("pubDate") or item.findtext("{*}published") or item.findtext("{*}updated") or ""
        )
        if not title or not link or not date or not now - timedelta(days=3) <= date <= now + timedelta(minutes=15):
            continue
        url = urljoin(source["url"], link)
        parts = urlsplit(url)
        if parts.scheme not in ("https", "http") or not parts.hostname:
            continue
        posts.append({"title": title, "url": url, "source": source["name"], "publishedAt": date.isoformat()})
    return sorted(posts, key=lambda post: post["publishedAt"], reverse=True)[:PER_SOURCE]


def main(output):
    now = datetime.now(timezone.utc)
    sources = json.loads(SOURCES.read_text(encoding="utf-8"))
    with ThreadPoolExecutor(max_workers=6) as pool:
        posts = [post for results in pool.map(lambda source: read_source(source, now), sources) for post in results]
    posts.sort(key=lambda post: post["publishedAt"], reverse=True)

    unique, titles, urls = [], set(), set()
    for post in posts:
        title = re.sub(r"[^\w]+", "", post["title"].casefold())
        parts = urlsplit(post["url"])
        url = (parts.hostname, parts.path.rstrip("/"), parts.query)
        if title in titles or url in urls:
            continue
        titles.add(title)
        urls.add(url)
        unique.append(post)
    if not unique:
        sys.exit("No recent RSS headlines. Keeping the previous snapshot.")

    output = Path(output)
    snapshot = {"generatedAt": now.isoformat(), "items": unique[:TOTAL]}
    output.parent.mkdir(parents=True, exist_ok=True)
    temporary = output.with_suffix(".tmp")
    temporary.write_text(json.dumps(snapshot, ensure_ascii=False) + "\n", encoding="utf-8")
    temporary.replace(output)
    print(f"Published {len(snapshot['items'])} headlines.")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("Usage: python scripts/update-daily.py PATH_TO_OUTPUT.json")
    main(sys.argv[1])
