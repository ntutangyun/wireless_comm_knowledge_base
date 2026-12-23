"""Write the Insights feed from a checkout of the research knowledge base. Standard library only; runs on any PC.

    python write_feed.py <checkout> --out <dir> [--zip <file>] [--days 45] [--strict]

It reads `<checkout>/entries/*.md` (front matter, then a Markdown body), `<checkout>/topics.json` and
`<checkout>/technologies.json`, and writes what the Workbench's Insights reads (wb/insights_feed.py), by pull from
where the folder is published or by upload of the zip:

    <dir>/index.json    {"format": "kb-feed-index/1", "generated": "<UTC time>",
                         "days":   [{"day", "file": "days/<day>.json", "sha256", "entries"}]    the last 45 days found
                         "months": [{"month", "file": "months/<month>.json", "sha256", "entries"}]    every month
                         "taxonomy": {"file": "taxonomy.json", "sha256"}}
    <dir>/days/<day>.json      {"format": "kb-feed/1", "day": "<day>", "entries": [ENTRY, ...]}
    <dir>/months/<month>.json  {"format": "kb-feed/1", "month": "<month>", "entries": [ENTRY, ...]}
    <dir>/taxonomy.json {"format": "kb-taxonomy/1", "technologies": [{"id", "label_en", "label_zh", "order"}],
                         "topics": [{"id", "technology", "label_en", "label_zh", "order"}]}

    ENTRY = {"id", "date_found", "date_published" ("" when unknown), "type", "technology", "title_en", "title_zh",
             "url", "source_quality" (full | partial | abstract | snippet | secondary | primary | other),
             "source_note", "tags": [...] (the front matter's `topics`), "topic_primary", "topics_secondary": [...],
             "novelty_score": 0 to 5, "body_en", "body_zh", "sha256" (of the entry file's bytes),
             "images": [{"url", "caption_en", "caption_zh"}, ...] (its Images section, at most 8),
             "cover": {"url", "kind" (figure | share | screenshot)} or null}

A picture's url is http(s), or relative to the site root (the folder holding feed/), as `assets/<id>/<file>`. The
cover is the front matter's `cover` (with `cover_kind`, else "figure"), else the first image (a figure); entries
without either have none, and a reader draws its own.

A day or month file lists the entries found on that day or in that month (`date_found`), by id. A month file is
whole: whoever reads it may take an entry it held of that month and no longer finds there as withdrawn. A day file
never says so. `body_en` holds the sections whose heading ends "(EN)", the heading written without the mark;
`body_zh` those ending "(ZH)"; a section without a mark goes to both; an "Images" section is left out of both bodies
(its pictures go to "images"). `source_quality` is the first word of the front matter's value, lower case, brought to one of the
seven words above; whatever else the value says is kept in `source_note`. An entry without a `technology` takes its
primary topic's (topics.json), else "wifi" (what the knowledge base's own index does).

The same entries give the same bytes, whenever and wherever the script runs (keys sorted, entries by id, no time
inside a day, month or taxonomy file), so a file's sha256 changes only when its content does. An entry file that
cannot be used (no front matter, an id that is not `YYYY-MM-DD_slug`, no date, no title) is left out and named on
the error output; with --strict the script then ends with status 1 and writes nothing. An id's slug is written in
lower case, any other character in it as a hyphen.

Nothing is fetched and nothing outside <dir> and the --zip file is written. In <dir>/days and <dir>/months a
`*.json` file of an earlier run that this run no longer lists (a day older than the last 45) is removed.
"""
import argparse
import hashlib
import io
import json
import os
import re
import sys
import zipfile
from datetime import date, datetime, timezone
from pathlib import Path
from typing import Any, Dict, Iterable, List, Optional, Tuple

FORMAT_INDEX = "kb-feed-index/1"
FORMAT_FEED = "kb-feed/1"
FORMAT_TAXONOMY = "kb-taxonomy/1"
DAYS = 45                 # the day files an index lists: the last days that have an entry
QUALITIES = ("full", "partial", "abstract", "snippet", "secondary", "primary", "other")
DEFAULT_TECHNOLOGY = "wifi"
# The limits of what the Workbench takes (wb/insights_feed.py): the writer keeps every entry inside them.
MAX_TITLE = 500
MAX_URL = 2000
MAX_NOTE = 2000
MAX_TAGS = 60
MAX_TAG = 100
MAX_TOPICS = 20
MAX_LABEL = 200
MAX_BODY = 900 * 1024     # bytes of one body (two of them stay under the reader's 2 MB an entry)
MAX_IMAGES = 8
MAX_CAPTION = 300
COVER_KINDS = ("figure", "share", "screenshot")
_IMAGE_RE = re.compile(r"!\[([^\]]*)\]\(([^)\s]+)(?:\s+\"[^\"]*\")?\)")
_ASSET_RE = re.compile(r"^assets/[A-Za-z0-9._-]+/[A-Za-z0-9._-]+\Z")
ID_RE = re.compile(r"^[0-9]{4}-[0-9]{2}-[0-9]{2}_[a-z0-9][a-z0-9-]{0,150}\Z")  # ASCII digits only
SLUG_RE = re.compile(r"^[a-z0-9][a-z0-9._-]{0,63}\Z")
_DAY_RE = re.compile(r"^([0-9]{4})-([0-9]{2})-([0-9]{2})\Z")
_KEY_RE = re.compile(r"^([A-Za-z_][A-Za-z0-9_-]*):(?:[ \t]+(.*))?$")
_HEADING_RE = re.compile(r"^##[ \t]+(.+?)[ \t#]*$")
_MARK_RE = re.compile(r"^(.*?)[ \t]*[(（][ \t]*(EN|ZH)[ \t]*[)）]$", re.I)
_FENCE_RE = re.compile(r"^[ \t]{0,3}(```|~~~)")
_CONTROL_RE = re.compile("[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")


class Skip(Exception):
    """An entry file that cannot be used; the message says why (never the file's text)."""


# ---- reading one entry ---------------------------------------------------------------------------------------------

def _scalar(text: str) -> str:
    """One front-matter value: "double quoted" (JSON's escapes), 'single quoted' ('' is one quote), or as written
    up to a comment (` #`)."""
    v = text.strip()
    if len(v) >= 2 and v[0] == '"':
        end = _closing(v, '"')
        if end > 0:
            try:
                got = json.loads(v[:end + 1])
                if isinstance(got, str):
                    return got
            except ValueError:
                pass
            return v[1:end]
    if len(v) >= 2 and v[0] == "'":
        end = _closing(v, "'")
        if end > 0:
            return v[1:end].replace("''", "'")
    cut = v.find(" #")
    return (v if cut < 0 else v[:cut]).strip()


def _closing(v: str, quote: str) -> int:
    """Where the quote opened at v[0] closes (-1 when it does not)."""
    i = 1
    while i < len(v):
        if quote == '"' and v[i] == "\\":
            i += 2
            continue
        if v[i] == quote:
            if quote == "'" and v[i + 1:i + 2] == "'":
                i += 2
                continue
            return i
        i += 1
    return -1


def _inline_list(text: str) -> Optional[List[str]]:
    """[a, "b, c", d] as its items; None when the value is not such a list."""
    v = text.strip()
    if not v.startswith("["):
        return None
    end = v.rfind("]")
    if end < 0:
        return None
    items, cur, quote, i, inner = [], "", "", 0, v[1:end]
    while i < len(inner):
        ch = inner[i]
        if quote:
            cur += ch
            if quote == '"' and ch == "\\" and i + 1 < len(inner):
                cur += inner[i + 1]
                i += 1
            elif ch == quote:
                quote = ""
        elif ch in "\"'" and not cur.strip():
            quote = ch
            cur += ch
        elif ch == ",":
            items.append(cur)
            cur = ""
        else:
            cur += ch
        i += 1
    items.append(cur)
    return [s for s in (_scalar(x) for x in items) if s]


def parse_front_matter(text: str) -> Tuple[Dict[str, Any], str]:
    """(the front matter's keys, the body under it). A value is text or a list of texts. Skip without one."""
    lines = text.split("\n")
    if not lines or lines[0].strip() != "---":
        raise Skip("no front matter")
    try:
        end = next(i for i in range(1, len(lines)) if lines[i].strip() in ("---", "..."))
    except StopIteration:
        raise Skip("the front matter does not end")
    out = {}  # type: Dict[str, Any]
    key = None  # type: Optional[str]
    for line in lines[1:end]:
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        m = _KEY_RE.match(line)
        if m is not None:
            key, value = m.group(1), (m.group(2) or "")
            listed = _inline_list(value)
            out[key] = listed if listed is not None else _scalar(value)
        elif key is not None and line[:1] in " \t":
            part = line.strip()
            if part.startswith("- ") or part == "-":  # a list written one item a line
                if not isinstance(out[key], list):
                    out[key] = [] if out[key] == "" else [out[key]]
                item = _scalar(part[1:])
                if item:
                    out[key].append(item)
            elif isinstance(out[key], str):  # a long value that goes on
                out[key] = (out[key] + " " + part).strip()
    return out, "\n".join(lines[end + 1:])


def split_bodies(body: str) -> Tuple[str, str]:
    """(body_en, body_zh): the level-two sections by the mark their heading ends with, the mark taken off; a section
    without a mark (and anything above the first heading) in both; an Images section in neither."""
    sections = []  # type: List[Tuple[str, List[str]]]  # (heading or "", lines)
    cur = ("", [])  # type: Tuple[str, List[str]]
    fenced = False
    for line in body.split("\n"):
        if _FENCE_RE.match(line):
            fenced = not fenced
        m = None if fenced else _HEADING_RE.match(line)
        if m is not None:
            sections.append(cur)
            cur = (m.group(1).strip(), [])
        else:
            cur[1].append(line)
    sections.append(cur)
    out = {"en": [], "zh": []}  # type: Dict[str, List[str]]
    for heading, lines in sections:
        text = "\n".join(lines).strip()
        mark = _MARK_RE.match(heading)
        name = (mark.group(1) if mark else heading).strip()
        if name.lower().startswith("images"):
            continue
        if not heading and not text:
            continue
        block = ("## %s\n\n%s" % (name, text)).strip() if heading else text
        for lang in ((mark.group(2).lower(),) if mark else ("en", "zh")):
            out[lang].append(block)
    return "\n\n".join(out["en"]), "\n\n".join(out["zh"])


def _line(v: Any, most: int) -> str:
    """A value as one line of at most `most` characters ("" for anything but text or a number)."""
    if isinstance(v, bool) or not isinstance(v, (str, int, float)):
        return ""
    return " ".join(_CONTROL_RE.sub(" ", str(v)).split())[:most].strip()


def _day(v: Any) -> str:
    """A day YYYY-MM-DD that exists, else ""."""
    text = _line(v, 40)
    m = _DAY_RE.match(text)
    if m is None:
        return ""
    try:
        date(int(m.group(1)), int(m.group(2)), int(m.group(3)))
    except ValueError:
        return ""
    return text


def _slug(v: Any) -> str:
    text = _line(v, 100).lower()
    return text if SLUG_RE.match(text) else ""


def id_of(text: str) -> str:
    """An entry's id as the feed writes it: the day, an underscore, then the slug in lower case with every run of
    other characters as one hyphen (the knowledge base has a few ids with a capital letter)."""
    day, mark, slug = text.partition("_")
    if not mark:
        return text
    return "%s_%s" % (day, re.sub(r"[^a-z0-9]+", "-", slug.lower()).strip("-"))


def _list(v: Any) -> List[Any]:
    if isinstance(v, list):
        return v
    return [] if v in (None, "") else [v]


def _url(v: Any) -> str:
    text = _line(v, MAX_URL + 1)
    if len(text) > MAX_URL or " " in text or not re.match(r"^https?://[^/\s]+", text, re.I):
        return ""
    return text


def quality_of(v: Any) -> Tuple[str, str]:
    """(source_quality, source_note) of the front matter's value: its first word, lower case, brought to one of
    QUALITIES ("abstract_only" and "abstract-plus-intro" are abstract); the rest of the value is the note, without
    the brackets around it, and a first word that says more than its quality ("abstract-plus-intro") opens it."""
    text = _line(v, 4000)
    if not text:
        return "other", ""
    word, _, rest = text.partition(" ")
    low = word.lower().strip(".,;:")
    head = re.match(r"[a-z]+", low)
    quality = head.group(0) if head and head.group(0) in QUALITIES else "other"
    rest = rest.strip()
    if rest.startswith("(") and rest.endswith(")") and rest.count("(") == 1:
        rest = rest[1:-1].strip()
    plain = (quality, quality + "_only", quality + "-only")
    note = rest if low in plain else ("%s %s" % (word, rest)).strip()
    return quality, note[:MAX_NOTE].strip()


def _body(text: str) -> str:
    text = _CONTROL_RE.sub("", text.replace("\r\n", "\n").replace("\r", "\n")).strip()
    raw = text.encode("utf-8")
    if len(raw) > MAX_BODY:
        text = raw[:MAX_BODY].decode("utf-8", "ignore").rstrip()
    return text


def _picture_url(v: Any) -> str:
    """A picture's address: http(s), or a site-root-relative asset path (assets/<id>/<file>); else ""."""
    text = _line(v, MAX_URL + 1).lstrip("./")
    if _ASSET_RE.match(text):
        return text
    return _url(text)


def images_of(body: str) -> List[Dict[str, str]]:
    """The Images section's pictures: `![<en> | <zh>](<url>)` one a line (an alt without `|` is both captions)."""
    m = re.search(r"^##[ \t]+Images[^\n]*\n(.+?)(?=\n##[ \t]|\Z)", body, flags=re.S | re.M)
    if not m:
        return []
    out = []  # type: List[Dict[str, str]]
    for alt, url in _IMAGE_RE.findall(m.group(1)):
        u = _picture_url(url)
        if not u or any(i["url"] == u for i in out):
            continue
        en, bar, zh = alt.partition("|")
        en, zh = _line(en, MAX_CAPTION), _line(zh if bar else en, MAX_CAPTION)
        out.append({"url": u, "caption_en": en, "caption_zh": zh})
        if len(out) >= MAX_IMAGES:
            break
    return out


def cover_of(fm: Dict[str, Any], images: List[Dict[str, str]]) -> Optional[Dict[str, str]]:
    """The front matter's cover (and its kind), else the first image as a figure, else None."""
    url = _picture_url(fm.get("cover"))
    if url:
        kind = _line(fm.get("cover_kind"), 20).lower()
        return {"url": url, "kind": kind if kind in COVER_KINDS else "figure"}
    if images:
        return {"url": images[0]["url"], "kind": "figure"}
    return None


def entry_of(name: str, raw: bytes, topic_technology: Optional[Dict[str, str]] = None) -> Dict[str, Any]:
    """The feed's entry of one entry file (name: the file's name, for its id when the front matter gives none).
    Skip when the file cannot be used."""
    text = raw.decode("utf-8-sig", "replace").replace("\r\n", "\n").replace("\r", "\n")
    fm, body = parse_front_matter(text)
    stem = name[:-3] if name.lower().endswith(".md") else name
    eid = id_of(_line(fm.get("id"), 200) or stem)
    if ID_RE.match(eid) is None:
        raise Skip("its id is not YYYY-MM-DD_slug")
    found = _day(fm.get("date_found")) or _day(eid[:10])
    if not found:
        raise Skip("no day it was found on")
    title_en, title_zh = _line(fm.get("title_en"), MAX_TITLE), _line(fm.get("title_zh"), MAX_TITLE)
    if not title_en and not title_zh:
        raise Skip("no title")
    primary = _slug(fm.get("topic_primary"))
    secondary = []  # type: List[str]
    for t in _list(fm.get("topics_secondary")):
        s = _slug(t)
        if s and s != primary and s not in secondary and len(secondary) < MAX_TOPICS:
            secondary.append(s)
    tags = []  # type: List[str]
    for t in _list(fm.get("topics")):
        s = _line(t, MAX_TAG)
        if s and s not in tags and len(tags) < MAX_TAGS:
            tags.append(s)
    technology = _slug(fm.get("technology")) or (topic_technology or {}).get(primary) or DEFAULT_TECHNOLOGY
    quality, note = quality_of(fm.get("source_quality"))
    try:
        novelty = int(_line(fm.get("novelty_score"), 10))
    except ValueError:
        novelty = 0
    body_en, body_zh = split_bodies(body)
    images = images_of(body)
    return {"images": images, "cover": cover_of(fm, images),"id": eid, "date_found": found, "date_published": _day(fm.get("date_published")),
            "type": _slug(fm.get("type")) or "other", "technology": technology,
            "title_en": title_en, "title_zh": title_zh, "url": _url(fm.get("url")),
            "source_quality": quality, "source_note": note, "tags": tags, "topic_primary": primary,
            "topics_secondary": secondary, "novelty_score": max(0, min(5, novelty)),
            "body_en": _body(body_en), "body_zh": _body(body_zh), "sha256": hashlib.sha256(raw).hexdigest()}


# ---- the taxonomy ----------------------------------------------------------------------------------------------------

def taxonomy_of(topics: Any, technologies: Any) -> Dict[str, Any]:
    """The taxonomy file from topics.json and technologies.json as read (either may be missing or of another shape:
    what cannot be used is left out). A topic's technology is its own `technology`, else the technology that lists
    it under `topic_ids`; its order is its place in that list, else its place in topics.json."""
    techs = []  # type: List[Dict[str, Any]]
    listed = {}  # type: Dict[str, Tuple[str, int]]  # topic id -> (technology, place)
    raw_techs = technologies.get("technologies") if isinstance(technologies, dict) else technologies
    for t in raw_techs if isinstance(raw_techs, list) else []:
        tid = _slug(t.get("id")) if isinstance(t, dict) else ""
        if not tid or any(x["id"] == tid for x in techs):
            continue
        techs.append({"id": tid, "label_en": _line(t.get("label_en"), MAX_LABEL) or tid,
                      "label_zh": _line(t.get("label_zh"), MAX_LABEL) or _line(t.get("label_en"), MAX_LABEL) or tid,
                      "order": len(techs)})
        for place, topic in enumerate(t.get("topic_ids") if isinstance(t.get("topic_ids"), list) else []):
            listed.setdefault(_slug(topic), (tid, place))
    out = []  # type: List[Dict[str, Any]]
    raw_topics = topics.get("topics") if isinstance(topics, dict) else topics
    for place, t in enumerate(raw_topics if isinstance(raw_topics, list) else []):
        tid = _slug(t.get("id")) if isinstance(t, dict) else ""
        if not tid or any(x["id"] == tid for x in out):
            continue
        tech, order = listed.get(tid, ("", 1000 + place))
        out.append({"id": tid, "technology": _slug(t.get("technology")) or tech,
                    "label_en": _line(t.get("label_en"), MAX_LABEL) or tid,
                    "label_zh": _line(t.get("label_zh"), MAX_LABEL) or _line(t.get("label_en"), MAX_LABEL) or tid,
                    "order": order})
    order_of = {t["id"]: t["order"] for t in techs}
    out.sort(key=lambda t: (order_of.get(t["technology"], len(techs)), t["order"], t["id"]))
    for n, t in enumerate(out):
        t["order"] = n
    return {"format": FORMAT_TAXONOMY, "technologies": techs, "topics": out}


# ---- the files -------------------------------------------------------------------------------------------------------

def _dump(obj: Any) -> bytes:
    """The bytes of one feed file: the same for the same content, wherever it is written."""
    return (json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(",", ":")) + "\n").encode("utf-8")


def _now() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def build(entries: Iterable[Tuple[str, bytes]], topics: Any = None, technologies: Any = None,
          generated: Optional[str] = None, days: int = DAYS) -> Tuple[Dict[str, bytes], List[Tuple[str, str]]]:
    """({file name: bytes} of the whole feed, [(entry file, why it was left out)]). entries: (file name, bytes) of
    each entry file. Two files of one id: the first by name is kept, the other left out."""
    taxonomy = taxonomy_of(topics, technologies)
    topic_technology = {t["id"]: t["technology"] for t in taxonomy["topics"] if t["technology"]}
    kept = {}  # type: Dict[str, Dict[str, Any]]
    skipped = []  # type: List[Tuple[str, str]]
    for name, raw in sorted(entries, key=lambda e: e[0]):
        try:
            e = entry_of(name, raw, topic_technology)
        except Skip as why:
            skipped.append((name, str(why)))
            continue
        if e["id"] in kept:
            skipped.append((name, "another file has its id"))
            continue
        kept[e["id"]] = e
    by_day = {}  # type: Dict[str, List[Dict[str, Any]]]
    for e in sorted(kept.values(), key=lambda e: e["id"]):
        by_day.setdefault(e["date_found"], []).append(e)
    by_month = {}  # type: Dict[str, List[Dict[str, Any]]]
    for day in sorted(by_day):
        by_month.setdefault(day[:7], []).extend(by_day[day])
    files = {"taxonomy.json": _dump(taxonomy)}
    index = {"format": FORMAT_INDEX, "generated": generated or _now(), "days": [], "months": [],
             "taxonomy": {"file": "taxonomy.json", "sha256": hashlib.sha256(files["taxonomy.json"]).hexdigest()}}
    for day in sorted(by_day)[-max(0, int(days)):] if days else []:
        name = "days/%s.json" % day
        files[name] = _dump({"format": FORMAT_FEED, "day": day, "entries": by_day[day]})
        index["days"].append({"day": day, "file": name, "sha256": hashlib.sha256(files[name]).hexdigest(),
                              "entries": len(by_day[day])})
    for month in sorted(by_month):
        listed = sorted(by_month[month], key=lambda e: e["id"])
        name = "months/%s.json" % month
        files[name] = _dump({"format": FORMAT_FEED, "month": month, "entries": listed})
        index["months"].append({"month": month, "file": name, "sha256": hashlib.sha256(files[name]).hexdigest(),
                                "entries": len(listed)})
    files["index.json"] = _dump(index)
    return files, skipped


def zip_bytes(files: Dict[str, bytes]) -> bytes:
    """The feed as one zip (for upload): every file under its name, the same bytes for the same files."""
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as z:
        for name in sorted(files):
            info = zipfile.ZipInfo(name, date_time=(1980, 1, 1, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            z.writestr(info, files[name])
    return buf.getvalue()


def read_checkout(root: Path) -> Tuple[List[Tuple[str, bytes]], Any, Any]:
    """(the entry files, topics.json, technologies.json) of a checkout; a JSON file that is missing or cannot be
    read is None."""
    folder = root / "entries"
    if not folder.is_dir():
        raise SystemExit("%s has no entries folder: give the knowledge base's checkout" % root)
    entries = [(p.name, p.read_bytes()) for p in sorted(folder.glob("*.md")) if p.is_file()]

    def read(name: str) -> Any:
        try:
            return json.loads((root / name).read_text(encoding="utf-8-sig"))
        except (OSError, ValueError):
            print("write_feed: %s could not be read; the taxonomy is written without it" % name, file=sys.stderr)
            return None
    return entries, read("topics.json"), read("technologies.json")


def _write_file(path: Path, data: bytes) -> bool:
    """Write one file through a temporary one beside it; False when it already holds these bytes."""
    try:
        if path.read_bytes() == data:
            return False
    except OSError:
        pass
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.name + ".tmp")
    tmp.write_bytes(data)
    os.replace(str(tmp), str(path))
    return True


def write(files: Dict[str, bytes], out: Path) -> int:
    """Write the feed into `out`; -> how many files changed. The index goes last, so a reader never finds an index
    naming a file that is not there yet; a day or month file no longer listed is removed after it."""
    changed = 0
    for name in sorted(files, key=lambda n: (n == "index.json", n)):
        changed += _write_file(out.joinpath(*name.split("/")), files[name])
    for folder in ("days", "months"):
        d = out / folder
        if d.is_dir():
            for p in sorted(d.glob("*.json")):
                if "%s/%s" % (folder, p.name) not in files and p.is_file():
                    p.unlink()
                    changed += 1
    return changed


def main(argv: Optional[List[str]] = None) -> int:
    p = argparse.ArgumentParser(description="Write the Insights feed from a checkout of the knowledge base.")
    p.add_argument("checkout", help="the knowledge base's folder (it holds entries/, topics.json, technologies.json)")
    p.add_argument("--out", required=True, help="the folder the feed is written into")
    p.add_argument("--zip", dest="zip", default=None, help="also write the whole feed as this one zip, for upload")
    p.add_argument("--days", type=int, default=DAYS,
                   help="how many of the last days get a day file (default %d)" % DAYS)
    p.add_argument("--strict", action="store_true", help="write nothing and end with status 1 when an entry file "
                                                         "cannot be used")
    args = p.parse_args(argv)
    if args.days < 0 or args.days > 400:
        p.error("--days is 0 to 400")
    entries, topics, technologies = read_checkout(Path(args.checkout))
    files, skipped = build(entries, topics, technologies, days=args.days)
    for name, why in skipped:
        print("write_feed: left out %s (%s)" % (name, why), file=sys.stderr)
    if skipped and args.strict:
        print("write_feed: nothing written (--strict)", file=sys.stderr)
        return 1
    changed = write(files, Path(args.out))
    if args.zip:
        _write_file(Path(args.zip), zip_bytes(files))
    index = json.loads(files["index.json"].decode("utf-8"))
    print("write_feed: %d entries in %d months, %d day files, %d left out; %d files changed in %s"
          % (sum(m["entries"] for m in index["months"]), len(index["months"]), len(index["days"]), len(skipped),
             changed, args.out))
    return 0


if __name__ == "__main__":
    sys.exit(main())
