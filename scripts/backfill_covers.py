"""Give knowledge-base entries a cover picture: the `cover:` and `cover_kind:` lines of their front matter, which
write_feed.py carries to the Short-Range Wireless WorkBench's Insights feed. Standard library only (Playwright,
when installed, for --screenshot).

    python backfill_covers.py <checkout> [--limit N] [--screenshot] [--dry-run] [--id <entry id>]

For every entry with neither a `cover:` line nor a picture in its `## Images` section, in this order (owner, 2026-12-23):

  1. figure      an arXiv paper's first figure on its HTML page (arxiv.org/html/<id>)
  2. share       the page's own share picture (og:image, else twitter:image), which sites publish for link previews
  3. screenshot  only with --screenshot: the top of the page (1200 x 630), saved as assets/<id>/cover.png

A picture is used only when it answers as PNG, JPEG, GIF or WebP, at most 5 MB. Manners: one request at a time, at
least 1 s apart, an honest User-Agent, at most 3 redirects, and a site that refuses (401, 403, 429) is not asked
again in that run. What was tried is kept in jobs/covers_tried.json (id -> the day it was tried), so a later run
asks only entries not tried yet (--retry asks again). Nothing but entry files, assets/<id>/cover.png and that
file is written; --dry-run writes nothing and prints what it would do.
"""
import argparse
import html.parser
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import date
from pathlib import Path
from typing import Dict, List, Optional, Tuple

UA = "wireless-kb-covers/1 (+https://github.com/ntutangyun/wireless_comm_knowledge_base)"
GAP = 1.0
TIMEOUT = 20
MAX_PAGE = 3 * 1024 * 1024
MAX_PICTURE = 5 * 1024 * 1024
PICTURE_TYPES = ("image/png", "image/jpeg", "image/gif", "image/webp")
REFUSED = (401, 403, 429)
_ARXIV = re.compile(r"arxiv\.org/(?:abs|pdf|html)/([0-9]{4}\.[0-9]{4,5}(?:v[0-9]+)?)", re.I)


class _NoMoreRedirects(urllib.request.HTTPRedirectHandler):
    max_redirections = 3


class Asker:
    """One request at a time, GAP seconds apart; hosts that refused are skipped for the rest of the run."""

    def __init__(self) -> None:
        self.last = 0.0
        self.refused = set()  # type: set
        self.opener = urllib.request.build_opener(_NoMoreRedirects())

    def get(self, url: str, most: int, method: str = "GET") -> Tuple[int, str, bytes]:
        host = urllib.parse.urlsplit(url).hostname or ""
        if host in self.refused:
            return 0, "", b""
        wait = self.last + GAP - time.monotonic()
        if wait > 0:
            time.sleep(wait)
        req = urllib.request.Request(url, method=method, headers={"User-Agent": UA, "Accept": "*/*"})
        try:
            with self.opener.open(req, timeout=TIMEOUT) as r:
                kind = (r.headers.get("Content-Type") or "").split(";")[0].strip().lower()
                body = r.read(most + 1) if method == "GET" else b""
                return r.status, kind, body
        except urllib.error.HTTPError as e:
            if e.code in REFUSED:
                self.refused.add(host)
            return e.code, "", b""
        except (urllib.error.URLError, OSError, ValueError):
            return 0, "", b""
        finally:
            self.last = time.monotonic()


class _Page(html.parser.HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.meta = {}  # type: Dict[str, str]
        self.figures = []  # type: List[str]
        self.base = ""
        self._in_figure = 0

    def handle_starttag(self, tag: str, attrs: List[Tuple[str, Optional[str]]]) -> None:
        a = {k.lower(): (v or "") for k, v in attrs}
        if tag == "meta":
            key = (a.get("property") or a.get("name") or "").lower()
            if key in ("og:image", "og:image:secure_url", "twitter:image", "twitter:image:src") and a.get("content"):
                self.meta.setdefault(key, a["content"].strip())
        elif tag == "base" and a.get("href") and not self.base:
            self.base = a["href"].strip()
        elif tag == "figure":
            self._in_figure += 1
        elif tag == "img" and self._in_figure and a.get("src") and not a["src"].lstrip().lower().startswith("data:"):
            self.figures.append(a["src"].strip())

    def handle_endtag(self, tag: str) -> None:
        if tag == "figure" and self._in_figure:
            self._in_figure -= 1


def parse(page: bytes) -> _Page:
    p = _Page()
    try:
        p.feed(page.decode("utf-8", "replace"))
    except Exception:  # a broken page gives what was read so far
        pass
    return p


def picture_ok(asker: Asker, url: str) -> bool:
    if not re.match(r"^https?://", url, re.I):
        return False
    status, kind, body = asker.get(url, MAX_PICTURE)
    return status == 200 and kind in PICTURE_TYPES and 0 < len(body) <= MAX_PICTURE


def find_cover(asker: Asker, url: str) -> Optional[Tuple[str, str]]:
    """(picture url, kind) for an entry's page by steps 1 and 2, else None."""
    m = _ARXIV.search(url)
    if m:
        # No trailing slash: the page writes its figures as "<id>v<n>/<file>", relative to /html/.
        page_url = "https://arxiv.org/html/%s" % m.group(1)
        status, kind, page = asker.get(page_url, MAX_PAGE)
        if status == 200 and kind == "text/html":
            parsed = parse(page)
            base = urllib.parse.urljoin(page_url, parsed.base) if parsed.base else page_url
            for src in parsed.figures[:3]:
                pic = urllib.parse.urljoin(base, src)
                if picture_ok(asker, pic):
                    return pic, "figure"
        return None  # arXiv's share picture is its own logo, the same on every paper: no cover beats that one
    status, kind, page = asker.get(url, MAX_PAGE)
    if status != 200 or kind not in ("text/html", "application/xhtml+xml") or len(page) > MAX_PAGE:
        return None
    meta = parse(page).meta
    for key in ("og:image:secure_url", "og:image", "twitter:image", "twitter:image:src"):
        if key in meta:
            pic = urllib.parse.urljoin(url, meta[key])
            if picture_ok(asker, pic):
                return pic, "share"
    return None


def screenshot(url: str, out: Path) -> bool:
    """The top of the page, 1200 x 630, as PNG; False without Playwright or when the page does not load."""
    try:
        from playwright.sync_api import sync_playwright  # type: ignore
    except ImportError:
        return False
    try:
        with sync_playwright() as pw:
            browser = None
            for channel in (None, "msedge", "chrome"):  # Playwright's own Chromium, else an installed browser
                try:
                    browser = pw.chromium.launch(channel=channel) if channel else pw.chromium.launch()
                    break
                except Exception:
                    continue
            if browser is None:
                return False
            try:
                page = browser.new_page(viewport={"width": 1200, "height": 630}, user_agent=UA)
                page.goto(url, timeout=TIMEOUT * 1000, wait_until="domcontentloaded")
                page.wait_for_timeout(1500)
                out.parent.mkdir(parents=True, exist_ok=True)
                page.screenshot(path=str(out), clip={"x": 0, "y": 0, "width": 1200, "height": 630})
                return True
            finally:
                browser.close()
    except Exception:
        return False


def front_matter(text: str) -> Tuple[int, Dict[str, str]]:
    """(the line index of the closing ---, the front matter's simple keys); (-1, {}) without front matter."""
    lines = text.split("\n")
    if not lines or lines[0].strip() != "---":
        return -1, {}
    keys = {}
    for i in range(1, len(lines)):
        if lines[i].strip() in ("---", "..."):
            return i, keys
        m = re.match(r"^([A-Za-z_][A-Za-z0-9_-]*):[ \t]*(.*)$", lines[i])
        if m:
            keys[m.group(1)] = m.group(2).strip().strip("\"'")
    return -1, {}


def has_pictures(text: str) -> bool:
    """Whether the entry's Images section holds a picture (a scout keeps the heading with "None." under it)."""
    m = re.search(r"^##[ \t]+Images[^\n]*\n(.+?)(?=\n##[ \t]|\Z)", text, flags=re.S | re.M)
    return bool(m and re.search(r"!\[[^\]]*\]\([^)\s]+", m.group(1)))


def with_cover(text: str, end: int, url: str, kind: str) -> str:
    lines = text.split("\n")
    lines[end:end] = ["cover: %s" % json.dumps(url), "cover_kind: %s" % kind]
    return "\n".join(lines)


def main(argv: Optional[List[str]] = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("checkout", type=Path)
    ap.add_argument("--limit", type=int, default=0, help="at most this many entries (0: all)")
    ap.add_argument("--screenshot", action="store_true", help="step 3 with Playwright")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--retry", action="store_true", help="also entries tried before")
    ap.add_argument("--id", action="append", default=[], help="only this entry (repeatable)")
    a = ap.parse_args(argv)
    root = a.checkout
    tried_file = root / "jobs" / "covers_tried.json"
    tried = json.loads(tried_file.read_text("utf-8")) if tried_file.exists() else {}  # type: Dict[str, str]
    asker = Asker()
    done = {"figure": 0, "share": 0, "screenshot": 0, "none": 0}
    asked = 0
    for path in sorted((root / "entries").glob("*.md"), reverse=True):  # newest first
        eid = path.stem
        if a.id and eid not in a.id:
            continue
        text = path.read_text("utf-8")
        end, keys = front_matter(text)
        if end < 0 or keys.get("cover") or has_pictures(text):
            continue
        if eid in tried and not a.retry and not a.id:
            continue
        url = keys.get("url", "")
        if not re.match(r"^https?://", url, re.I):
            continue
        if a.limit and asked >= a.limit:
            break
        asked += 1
        got = find_cover(asker, url)
        if got is None and a.screenshot:
            shot = root / "assets" / eid / "cover.png"
            if a.dry_run or screenshot(url, shot):
                got = ("assets/%s/cover.png" % eid, "screenshot")
        kind = got[1] if got else "none"
        done[kind] += 1
        print("%-12s %s%s" % (kind, eid, (" " + got[0]) if got else ""))
        if a.dry_run:
            continue
        tried[eid] = date.today().isoformat()
        if got:
            path.write_text(with_cover(text, end, got[0], got[1]), "utf-8")
    if not a.dry_run:
        tried_file.parent.mkdir(parents=True, exist_ok=True)
        tried_file.write_text(json.dumps(tried, indent=0, sort_keys=True) + "\n", "utf-8")
    print("asked %d entries: %s; sites that refused: %s" % (
        asked, ", ".join("%s %d" % kv for kv in done.items()), ", ".join(sorted(asker.refused)) or "none"))
    return 0


if __name__ == "__main__":
    sys.exit(main())
