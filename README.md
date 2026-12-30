# Wi-Fi Knowledge Base

A community-curated, **bilingual** (English + 中文), machine-readable feed of new Wi-Fi research, products, IEEE 802.11 standards activity, and academic papers.

Each entry is a single Markdown file with YAML frontmatter, summarising one finding (a paper, a vendor announcement, an IEEE submission, a news item) with a short technical write-up of what's new — in **both languages**. Image links from the source (figures, diagrams, performance charts) are included where available so the viewer can show them inline.

The static viewer at the root of this repo (`index.html`) renders all entries with a EN / 中文 toggle, full-text search across both languages, and faceted filters. Open it directly in a browser, or browse the GitHub Pages mirror.

## Technology domains

Entries carry a `technology` field and the viewer groups them by domain:

| id | Domain |
|----|--------|
| `wifi` | Wi-Fi (802.11) |
| `cellular` | Cellular (4G/5G/6G) |
| `satellite` | Satellite / LEO |
| `bluetooth` | Bluetooth |
| `uwb` | Ultra-Wideband (UWB) |
| `nearlink` | NearLink / SparkLink |
| `edge-ai` | Communication–Computing Integration (通算一体) |
| `underwater` | Underwater Acoustic & Cross-Medium Communication (水声通信与跨介质通信) |

The first six are radio technologies. `edge-ai` (the id is kept for link
stability) covers AI inference shared across devices that are connected by
Wi-Fi or another short-range or home link, with large language, vision-language
and agent workloads first: one model split across several devices, device–edge
offloading and its collaboration modes, compute discovery and provider
selection, session continuity under roaming, AI traffic and quality of service,
power save and energy, access points and gateways as compute providers,
wearables that offload, and the security of offloaded inference. Over-the-air
computation, semantic communication and federated learning are out of scope
unless the work is about model inference over a local wireless link (the domain
was narrowed on 2026-12-30). Findings whose substance is a radio mechanism
belong in the radio domain that owns it, not here. `underwater` covers
underwater acoustic communication, links across the water–air boundary, and the
optical, magnetic-induction and radio links used under water.

The full domain and topic vocabularies live in `technologies.json` and
`topics.json`.

## Layout

```
wifi_knowledge_base/
├── index.html        ← static viewer (EN / 中文 toggle in the header)
├── kb.js             ← viewer payload (loaded directly when over file://)
├── kb.json           ← viewer payload (loaded via fetch when over http(s)://)
├── index.json        ← canonical manifest (entries summary, schema_version)
├── feed/             ← the daily feed for the WorkBench's Insights (derived; see below)
├── scripts/
│   ├── rebuild_index.py
│   └── write_feed.py
└── entries/          ← one Markdown file per finding
    └── YYYY-MM-DD_<source-slug>.md
```

`index.json`, `kb.json`, and `kb.js` are **all derived** from `entries/*.md`. Don't edit them by hand — run the rebuild script (see below).

## Entry format (schema v3 — bilingual + images)

```markdown
---
id: 2026-05-01_arxiv-mapc-llm-agents
date_found: 2026-05-01
type: academic-paper
title_en: "Learning Multi-Access Point Coordination in Agentic AI Wi-Fi …"
title_zh: "智能体 AI Wi-Fi 中的多接入点协调学习……"
url: "https://arxiv.org/abs/2511.20719"
source_quality: full
topics: [802.11bn, MAPC, MAC-layer]
novelty_score: 5
---

## Summary (EN)

English summary, 2-4 paragraphs.

## Summary (ZH)

中文摘要，2–4 段。

## Key technical points (EN)

- Bullet 1
- Bullet 2

## Key technical points (ZH)

- 要点 1
- 要点 2

## Why it matters / what's new (EN)

How this fits into the broader Wi-Fi landscape.

## Why it matters / what's new (ZH)

在更宏观的 Wi-Fi 研究图景中的意义。

## Images

![System architecture | 系统架构](https://arxiv.org/html/<paper-id>/x1.png)
![Performance comparison | 性能对比](https://arxiv.org/html/<paper-id>/x4.png)
```

### Field rules

- **`title_en` and `title_zh`** are both required. The viewer uses whichever matches the user's selected language.
- **Section headings** must be exactly `## Summary (EN)`, `## Summary (ZH)`, `## Key technical points (EN)`, etc. The rebuild script picks them out by name.
- **Topics** stay as canonical English / standards-spec abbreviations (`802.11bn`, `MAPC`, `MLO`, `R-TWT`, etc.). They display the same way in both languages.
- **`type`** is one of: `academic-paper`, `ieee-document`, `proposal`, `vendor-news`, `product`, `industry-news`, `news`, `tutorial`.
- **`novelty_score`** is 1–5: 1 = incremental tweak, 5 = potentially category-defining.
- **`source_quality`** is `full` (page successfully fetched) or `snippet_only` (only the search-snippet was available — flag for re-fetching later).

### `## Images` section format

A single shared section that lists images relevant to the finding, in markdown image syntax. The alt text holds **both captions separated by `|`**:

```
![<English caption> | <中文说明>](<image-url>)
```

If you only have one caption, omit the `|` and the rebuilder will use the same string for both languages. If you have no relevant images, omit the section entirely.

Image URLs may be either:

- **Hotlinks** (preferred for arxiv and most CDN-hosted images) — e.g. `https://arxiv.org/html/<id>/x<N>.png`. Stable, costs no repo space.
- **Locally hosted** under `assets/<entry-id>/<filename>` (use this when the source server blocks hotlinking, e.g. some IEEE Word-saved HTML pages and a few enterprise CDNs). Reference as a relative URL: `assets/2026-05-01_foo/diagram.png`. The viewer resolves it relative to `index.html`, so it works under both `file://` and the GitHub Pages mirror.

Test the URL in a private-browser window before committing — if it 404s when opened directly (i.e. the source enforces a Referer or User-Agent), fall back to local hosting.

## Contributing

1. Fork this repo.
2. Add a new file under `entries/` named `YYYY-MM-DD_<source-slug>.md`. Follow the schema above — write **both** the EN and ZH versions.
3. Run the rebuild script to refresh `index.json`, `kb.json`, and `kb.js`:
   ```
   python scripts/rebuild_index.py
   ```
   (Stock Python 3.10+; no third-party dependencies.)
4. Open a pull request.

The rebuilder normalises topic spellings (e.g. `wifi 7` → `802.11be`, `multi-link` → `MLO`) so don't worry too much about getting tags exactly right.

## The daily feed (`feed/`)

`python scripts/rebuild_index.py` also writes `feed/`, by `scripts/write_feed.py`: the same entries, split by the day and the month they were found, for the Short-Range Wireless WorkBench's Insights, which fetches it on a schedule from where GitHub Pages publishes it (`<site>/feed/index.json`). `feed/` is derived too; commit it with the rest. The same entries always give the same bytes, so a day's commit changes only the files of the days and the month that gained entries. To make an uploadable zip instead (for a server that cannot reach this site):

```
python scripts/write_feed.py . --out feed --zip kb-feed.zip
```

The rebuild also writes `feed/sota/index.json`, the list of the state-of-the-art pages (`sota/<topic-id>.json`, served as they are): `{"format": "kb-sota-index/1", "generated", "topics": [{"id", "last_reviewed", "threads", "records", "moves", "sha256", "path"}]}`, `path` relative to the site root and `sha256` of the page file's bytes with LF line ends. The WorkBench reads it after the feed's index and fetches the pages it does not hold. A thread's `moves` (the results that moved the frontier as the page records it: what moved, what was there before, what is there now, in both languages) are checked by the rebuild like the rest of a page; the rebuild's warnings must be empty before a push. The feed's own index, day and month files are not changed by any of this.

## Viewing locally

Just double-click `index.html`. The viewer prefers `kb.js` (works under `file://`) and falls back to `kb.json` over fetch (works under `http(s)://`).

The EN / 中文 toggle is in the top right; your choice is remembered in `localStorage`.

## GitHub Pages

This repo is structured to be served as-is from GitHub Pages: **Settings → Pages → Source: Deploy from a branch → Branch: main / (root)**. After enabling, the viewer lives at `https://<your-username>.github.io/wifi_knowledge_base/`.

## License

MIT — see [LICENSE](LICENSE). The summaries are original prose; the underlying papers / standards / news items remain owned by their respective authors and publishers, and only their titles, URLs, short technical descriptions, and (where applicable) figure thumbnails are reproduced here under fair-use / academic-citation conventions.
