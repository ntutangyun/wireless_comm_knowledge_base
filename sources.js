window.SOURCES_DATA = {
  "version": 1,
  "last_updated": "2026-05-28",
  "sources": [
    {
      "id": "arxiv-cs-ni",
      "name": "arxiv.org cs.NI listings",
      "url": "https://arxiv.org/list/cs.NI/current",
      "kind": "html",
      "category": "academia",
      "topics_hint": [],
      "notes": "Networking & Internet Architecture. Highest-yield single source for new WiFi research papers. Listing pages render server-side; HTML scraping works. 2026-07-07 (user-approved 11b): SKIP-EXEMPT — never auto-skip on cf>=3. The cf counter conflates 'source broken' with 'WiFi-dry'; this listing posts healthy fresh batches that feed all 6 scouts even on zero-WiFi days. Reset cf manually whenever it accumulates during WiFi lulls (same standing exemption as arxiv-search-security). 2026-12-21 (user-approved 11b): a listing that loads but holds no new Wi-Fi paper is NOT a failure; leave cf unchanged. Bump cf only for a fetch error or an empty / template-only page.",
      "technology": "wifi"
    },
    {
      "id": "arxiv-cross-archive-wifi",
      "name": "arxiv.org search listing — Wi-Fi across all archives (newest first)",
      "url": "https://arxiv.org/search/?query=Wi-Fi+OR+WiFi+OR+802.11+OR+WLAN&searchtype=all&order=-announced_date_first&size=50",
      "kind": "html",
      "category": "academia",
      "topics_hint": [
        "sensing-csi",
        "ai-for-wifi",
        "security-privacy"
      ],
      "notes": "Added 2026-09-23 (user-approved 11a). Catches Wi-Fi papers filed outside cs.NI (eess.SP, cs.CR, cs.LG) that the cs.NI listing never shows — e.g. WiNeRF (2609.22132, eess.SP) on 2026-09-23; the scout had been running this query ad hoc for many runs. Judge every id on the listing that was announced in the last 7 days and has not been judged yet, whether it sits above or below the high-water mark: keep in state.json the ids judged in the last 7 days (written, dropped or overflow) next to the mark, and skip only those and ids already in dedup_index. The mark alone is not a floor (changed 2026-12-23, user-approved: 2612.29951 sat below the previous day's mark and had never been judged). Dedupe against the cs.NI listing by arxiv id. Listing order is by announcement, so an id above the mark can still carry an older 'Submitted on' date — read it and apply the freshness/backfill guard. Fallback: export.arxiv.org/api/query?search_query=all:%22Wi-Fi%22&sortBy=submittedDate&sortOrder=descending via curl -L. 2026-12-30 (user-approved): the search listing lags a new daily announcement. For a same-day check read https://arxiv.org/list/<category>/new (it carries abstracts and kept answering when the search returned 429), or fetch the new ids with the API id_list parameter and filter the abstracts.",
      "technology": "wifi"
    },
    {
      "id": "arxiv-search-security",
      "name": "arxiv.org search — 802.11 security",
      "url": "",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [
        "security"
      ],
      "notes": "Lower cadence — security papers in this space are infrequent but high-impact. 2026-05-28: hit cf=3 (auto-skip threshold) but KEPT ENABLED on rare/high-impact grounds; the cs.NI listing catches most security papers but a dedicated query may still surface conference-track CVEs first. Reset the cf counter manually next time it produces a hit.",
      "technology": "wifi"
    },
    {
      "id": "sigcomm-papers",
      "name": "SIGCOMM accepted papers (current year)",
      "url": "",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [],
      "notes": "Conference is annual — usually August. Check around accept-notification time. 2026-07-28 (user-approved 11b): cf reset 3 -> 0 + SEASONAL WINDOW — SIGCOMM 2026 proceedings land Aug 17-21 (Concord camera-ready expected; upgrade 2026-07-08 entry to full). Contact this source on every run Aug 15-25 REGARDLESS of cf counter; if cf climbs back to 3 before then, reset it again when the window opens rather than skipping.",
      "technology": "wifi"
    },
    {
      "id": "mobicom-papers",
      "name": "MobiCom accepted papers (current year)",
      "url": "",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [],
      "notes": "Annual; usually November.",
      "technology": "wifi"
    },
    {
      "id": "nsdi-papers",
      "name": "USENIX NSDI accepted papers (current year)",
      "url": "",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [],
      "notes": "",
      "technology": "wifi"
    },
    {
      "id": "infocom-papers",
      "name": "IEEE INFOCOM accepted papers (current year)",
      "url": "",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [],
      "notes": "",
      "technology": "wifi"
    },
    {
      "id": "iso-iec-jtc1-search",
      "name": "ISO/IEC JTC1 SC6 search (rare but cited)",
      "url": "",
      "kind": "web-search",
      "category": "standards",
      "topics_hint": [],
      "notes": "",
      "technology": "wifi"
    },
    {
      "id": "wfa-news",
      "name": "Wi-Fi Alliance press releases",
      "url": "https://www.wi-fi.org/press-releases",
      "kind": "browser",
      "category": "standards",
      "topics_hint": [],
      "notes": "Certification announcements (e.g. Wi-Fi CERTIFIED 7 20 MHz IoT cert in Jan 2026). URL fixed 2026-07-10 (user-approved 11b): /news-events/press-releases now 404s; /press-releases is canonical (second drift since May 2026 — the /newsroom path 404'd 2026-05-04). First browser contact in weeks produced 2 entries (WFA x Bluetooth SIG 6 GHz coexistence, EU DNA open letter) — keep in the periodic browser sweep. 2026-07-26 (user-approved 11b): cf reset 3 -> 0, kept enabled — quiet, not broken. WFA publishes in bursts around certification launches (CES, plenary follow-ons); a summer gap is its normal cadence, and the 07-10 URL fix proved the path is live. Re-evaluate if still dry ~5 runs after the next certification event.",
      "technology": "wifi"
    },
    {
      "id": "wba-press",
      "name": "Wireless Broadband Alliance newsroom",
      "url": "https://wballiance.com/newsroom/",
      "kind": "html",
      "category": "standards",
      "topics_hint": [],
      "notes": "Industry-alliance announcements; deployment milestones, interoperability trials. URL updated 2026-05-04 (the /press-releases path now 404s; /newsroom is the canonical landing page; /category/wba-releases/ also works as a per-category archive). 2026-12-14 (user-approved): the WordPress RSS feed https://wballiance.com/feed/ is the cleanest path - dated items, no JS shell; try it before scraping /newsroom.",
      "technology": "wifi"
    },
    {
      "id": "qualcomm-press",
      "name": "Qualcomm news releases",
      "url": "https://www.qualcomm.com/news/releases",
      "kind": "browser",
      "category": "industry",
      "topics_hint": [
        "802.11bn",
        "products"
      ],
      "notes": "JS-rendered SPA; browser plugin required (the scout already learned this on the FastConnect 8800 entry).",
      "technology": "wifi"
    },
    {
      "id": "broadcom-press",
      "name": "Broadcom press releases",
      "url": "https://news.broadcom.com/releases",
      "kind": "browser",
      "category": "industry",
      "topics_hint": [
        "802.11bn",
        "products"
      ],
      "notes": "URL fixed 2026-05-25 — the legacy investors.broadcom.com/news-releases and broadcom.com/company/newsroom/press-releases paths both 404. Canonical press hub is now news.broadcom.com/releases (product-specific items also at /company/news/product-releases). Verified live via search 2026-05-25.",
      "technology": "wifi"
    },
    {
      "id": "mediatek-press",
      "name": "MediaTek press releases",
      "url": "https://corp.mediatek.com/news-events/press-releases",
      "kind": "browser",
      "category": "industry",
      "topics_hint": [
        "802.11bn",
        "products"
      ],
      "notes": "",
      "technology": "wifi"
    },
    {
      "id": "wifi-security-researcher-blogs",
      "name": "Independent Wi-Fi security research write-ups (researcher blogs, advisories)",
      "url": "",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [
        "security-privacy"
      ],
      "notes": "Added 2026-12-15 (user-approved 11a). Origin: the SAEnguine mt_wifi report (subjective.work, 2026-12-12) reached the KB only via a low-engagement HN thread; no named source covers researcher blogs or vendor driver advisories. Scope per Step 4a: vendor driver / firmware security reports are in scope. Summarise at claim level, attribute every claim to its author, state verification status, and never reproduce exploit steps or PoC detail. Cross-check against vendor PSIRT pages where possible. 2026-12-21 (user-approved 11b): query widened to CVE / advisory wording and hostapd / wpa_supplicant; the old wording returned only the already-covered mt_wifi report twice. Re-assess after 5 runs. 2026-12-22 (user-approved): vendor PSIRT / security-advisory pages (e.g. vigi.com / TP-Link advisories, which surfaced CVE-2026-79062 via web search) count as primary sources for this bin; when a search hit lands on one, read the advisory itself (affected models, fixed firmware versions, CVE id) and cross-check the CVE record. Promote to a named source if a second PSIRT hit arrives within 30 days. 2026-12-24 (user-approved): also query the NVD keyword API each time this source is due: GET https://services.nvd.nist.gov/rest/json/cves/2.0?keywordSearch=<term>&pubStartDate=<ISO>&pubEndDate=<ISO> for the terms hostapd, wpa_supplicant and WLAN (WLAN added 2026-12-29 (user-approved): chipset-driver records such as the MediaTek and Qualcomm WLAN CVEs use that word and neither daemon name; filter its results by title, it also matches unrelated products), window = the days since last_checked (NVD caps a window at 120 days), ~6 s between calls without an API key. Group records published on the same dates by the same assigner into one entry, and read each record (and the assigner advisory it links) before writing. Also read the oss-security list for the same window (https://www.openwall.com/lists/oss-security/YYYY/MM/DD/, one page per day) for Wi-Fi driver / hostapd / wpa_supplicant threads. Origin: web search did not surface the eight hostapd CVE records of 14 and 21 December as a batch; NVD did, and the mt_wifi re-test details were only on oss-security.",
      "technology": "wifi"
    },
    {
      "id": "openwrt-releases",
      "name": "OpenWrt releases (GitHub feed)",
      "url": "https://github.com/openwrt/openwrt/releases.atom",
      "kind": "rss",
      "category": "industry",
      "topics_hint": [
        "security-privacy"
      ],
      "notes": "Added 2026-12-27 (user-approved). Origin: OpenWrt 25.12.7 (2026-12-21, a PMF bypass with no CVE number) was found five days late, through a general search. Read the atom feed every run with curl; it holds the last 10 releases with their dates. Keep a release only when its notes carry Wi-Fi security fixes (hostapd, wpa_supplicant, iwinfo, mac80211, drivers) or notable Wi-Fi feature or hardware support; drop routine package bumps. Open the linked advisories before writing, and never reproduce exploit steps. Releases come weeks apart: a feed that was read and held nothing new is a quiet run, and only a fetch error increments consecutive_failures. SKIP-EXEMPT: never auto-skip on cf>=3.",
      "technology": "wifi"
    },
    {
      "id": "intel-newsroom",
      "name": "Intel newsroom — Wi-Fi & connectivity",
      "url": "https://www.intel.com/content/www/us/en/newsroom/news-by-topic.html",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "products"
      ],
      "notes": "Intel's connectivity announcements show up here (Wi-Fi 7 platforms, sensing demos). 2026-12-15 (user-approved 11b): switched from browser fetch to web-search: the newsroom page returns 403 to curl on every weekly probe. Verify each hit's own datestamp (news-freshness guard).",
      "technology": "wifi"
    },
    {
      "id": "nordic-semiconductor",
      "name": "Nordic Semiconductor — IoT Wi-Fi",
      "url": "https://www.nordicsemi.com/Nordic-news",
      "kind": "browser",
      "category": "industry",
      "topics_hint": [
        "IoT",
        "products"
      ],
      "notes": "Watch for Wi-Fi 7 / Wi-Fi 8 IoT MCU announcements (the 20 MHz cert market). URL fixed and switched to playwright 2026-05-04 (the /News path now 403s; /Nordic-news is the canonical path, JS-rendered).",
      "technology": "wifi"
    },
    {
      "id": "espressif",
      "name": "Espressif news (ESP32 family Wi-Fi)",
      "url": "https://www.espressif.com/en/company/newsroom/news",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "IoT",
        "products"
      ],
      "notes": "URL updated 2026-05-04 (the /en/news path now 404s). 2026-07-28 (user-approved 11b): SECOND cf reset 3 -> 0, kept enabled — dry spells track Espressif's release cadence (last hit: ESP32-E22 6E cert, Jun-12), not breakage. If a THIRD cf=3 accumulates with no intervening hit, accept the auto-skip until the next ESP32 release wave instead of resetting again.",
      "technology": "wifi"
    },
    {
      "id": "cisco-press",
      "name": "Cisco press releases",
      "url": "https://newsroom.cisco.com/pressreleases",
      "kind": "browser",
      "category": "industry",
      "topics_hint": [
        "products"
      ],
      "notes": "Catalyst / Meraki Wi-Fi 7 + AgenticOps announcements. URL updated 2026-05-04 (the /c/r/newsroom/en/us/index.html legacy path now 403s).",
      "technology": "wifi"
    },
    {
      "id": "hpe-aruba-press",
      "name": "HPE press release hub (Aruba Networking)",
      "url": "https://www.hpe.com/us/en/newsroom/press-hub.html",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "products"
      ],
      "notes": "Post-Juniper acquisition: track Aruba Central + Mist convergence. URL updated 2026-05-04 — the legacy arubanetworks.com/company/about-us/newsroom/news-releases/ path 403s; HPE press-hub is now the canonical Aruba release channel. 2026-12-15 (user-approved 11b): switched to web-search (press-hub connection fails to curl) and now also covers Juniper Mist, whose press page redirects into HPE after the acquisition.",
      "technology": "wifi"
    },
    {
      "id": "extreme-networks-press",
      "name": "Extreme Networks newsroom",
      "url": "https://www.extremenetworks.com/about-extreme-networks/company/newsroom",
      "kind": "browser",
      "category": "industry",
      "topics_hint": [
        "products"
      ],
      "notes": "URL fixed and switched to playwright 2026-05-04 (the /news path 404s; /company/newsroom is JS-rendered).",
      "technology": "wifi"
    },
    {
      "id": "ruckus-networks-press",
      "name": "Ruckus Networks press releases",
      "url": "https://www.ruckusnetworks.com/press-releases/",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "products"
      ],
      "notes": "Renamed and re-pointed 2026-05-04 — the parent commscope.com/press-releases/ path 404s; Ruckus is the Wi-Fi-relevant arm with its own active newsroom (Wi-Fi 7 stadium deployments, Nokia OLAN combo, etc.).",
      "technology": "wifi"
    },
    {
      "id": "tp-link-press",
      "name": "TP-Link press",
      "url": "https://www.tp-link.com/us/press/news/",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "products"
      ],
      "notes": "Consumer Wi-Fi 7 / Wi-Fi 8 router launches — useful for tracking when a chipset hits retail.",
      "technology": "wifi"
    },
    {
      "id": "netgear-press",
      "name": "Netgear pressroom",
      "url": "https://www.netgear.com/hub/pressroom/",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "products"
      ],
      "notes": "URL updated 2026-05-04 (the /about/press/ path 404s; /hub/pressroom/ is the current home).",
      "technology": "wifi"
    },
    {
      "id": "asus-networking",
      "name": "ASUS networking news",
      "url": "https://press.asus.com/news/",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "products"
      ],
      "notes": "",
      "technology": "wifi"
    },
    {
      "id": "wifi-now-global",
      "name": "Wi-Fi NOW Global",
      "url": "https://wifinowglobal.com/news-blog/",
      "kind": "browser",
      "category": "industry",
      "topics_hint": [],
      "notes": "Industry-focused publication; covers MWC / CES / IEEE plenary readouts. Flipped kind: html -> browser 2026-05-28 — WebFetch reliably 403s this domain; the only path that works is the browser plugin. Top WiFi-news performer in the rotation (Qualcomm/Synaptics/Intel/MediaTek WWC, FCC 6 GHz, UK/EU 6 GHz). 2026-12-14 (user-approved): the RSS feed https://wifinowglobal.com/feed/ answered via curl/WebFetch with dated items, and article pages were readable via r.jina.ai - try the feed first, browser only as fallback. 2026-12-30 (user-approved): SKIP-EXEMPT, never auto-skip on cf>=3. A feed that loads but holds no new Wi-Fi item is not a failure; bump cf only for a fetch error or an empty page.",
      "technology": "wifi"
    },
    {
      "id": "light-reading",
      "name": "Light Reading",
      "url": "https://www.lightreading.com/",
      "kind": "browser",
      "category": "industry",
      "topics_hint": [],
      "notes": "Carrier-side analysis; relevant for VoWiFi, FWA, ePDG topics.",
      "technology": "wifi"
    },
    {
      "id": "techtarget-networking",
      "name": "TechTarget Search Networking",
      "url": "https://www.techtarget.com/searchnetworking/",
      "kind": "html",
      "category": "industry",
      "topics_hint": [],
      "notes": "",
      "technology": "wifi"
    },
    {
      "id": "tom-hardware-networking",
      "name": "Tom's Hardware networking",
      "url": "https://www.tomshardware.com/networking",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "products"
      ],
      "notes": "Consumer-router reviews; sometimes catches early CES product announcements.",
      "technology": "wifi"
    },
    {
      "id": "siliconangle-networking",
      "name": "SiliconANGLE — networking",
      "url": "https://siliconangle.com/tag/networking/feed/",
      "kind": "rss",
      "category": "industry",
      "topics_hint": [],
      "notes": "Added 2026-05-04. Strong enterprise + agentic-networking coverage; surfaced HPE Discover Aruba/Mist convergence and the agentic-AI-at-edge piece (2026-04-10) during the 2026-05-04 scan. 2026-12-08 (user-approved): /category/networking/ is a 404; switched to the tag RSS feed, which is dated and returns 200 to curl. Read the feed, not the tag page: that page pads its list with unrelated sitewide stories. Most items are earnings and datacentre networking; take only Wi-Fi / WLAN / campus-wireless ones. 2026-12-21 (user-approved 11b): daily -> weekly; rolling_yield [0,0,0,0,0] and the feed rarely carries Wi-Fi items. The feed holds ~a week of items, so a weekly read misses nothing.",
      "technology": "wifi"
    },
    {
      "id": "techpowerup-networking",
      "name": "TechPowerUp news feed — Wi-Fi / networking items",
      "url": "https://www.techpowerup.com/rss/news",
      "kind": "curl",
      "category": "industry",
      "topics_hint": [
        "products",
        "802.11bn"
      ],
      "notes": "Added 2026-12-17 (user-approved 11a). Origin: the Compex Wi-Fi 8 module and AP-board release (2026-12-09) reached the KB only through a generic Wi-Fi 8 web search; TechPowerUp republishes OEM/ODM wireless press releases that no named source carries. The site returns 403 to WebFetch; curl with a Chrome User-Agent returns the feed and the article pages. Read the feed, keep only Wi-Fi / WLAN / router / module items (most items are PC hardware), and use each item's pubDate for the freshness guard. 2026-12-21: two dry runs only since it was added; kept unchanged, re-assess after 5 runs. 2026-12-23 (user-approved): moved to weekly after three more dry runs; the feed keeps about two weeks of items, so a weekly read loses nothing.",
      "technology": "wifi"
    },
    {
      "id": "phoronix-wireless-drivers",
      "name": "Phoronix and mirrors — Linux Wi-Fi driver news",
      "url": "",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "wifi7-deployment",
        "products"
      ],
      "notes": "Added 2026-12-21 (user-approved 11a). Origin: BRCMAX (a reverse-engineered SoftMAC driver for Broadcom BCM47622 Wi-Fi 6, posted as an RFC) reached the KB only through a zero-reply OpenWrt forum thread; no named source covered Linux driver news. phoronix.com returns 403 to WebFetch and curl, and lore.kernel.org / patchwork sit behind an Anubis challenge, so search for the story and read it on a mirror (FOSSWire, LXer) or via the browser tier; say in the entry which copy was read. Keep driver releases, new hardware support and upstream merges; drop routine point-release changelogs.",
      "technology": "wifi"
    },
    {
      "id": "the-mobile-network",
      "name": "The Mobile Network",
      "url": "https://the-mobile-network.com/",
      "kind": "html",
      "category": "industry",
      "topics_hint": [],
      "notes": "Added 2026-05-04. UK-based publication tracking 5G/6G + Wi-Fi convergence; surfaced the Huawei Agentic MBB at MWC Barcelona 2026 piece. Useful for stories the existing carrier outlets miss.",
      "technology": "wifi"
    },
    {
      "id": "nand-research",
      "name": "NAND Research — analyst publication",
      "url": "https://nand-research.com/",
      "kind": "html",
      "category": "industry",
      "topics_hint": [],
      "notes": "Added 2026-05-04. Independent analyst publication; broad-infrastructure focus (cloud / AI / storage) but produces deep technical Wi-Fi pieces e.g. the Qualcomm Dragonwing Wi-Fi 8 architecture analysis. Lower cadence than vendor newsrooms but higher analytical depth.",
      "technology": "wifi"
    },
    {
      "id": "edgeup-asus",
      "name": "EdgeUp by ASUS — technical blog",
      "url": "https://edgeup.asus.com/",
      "kind": "browser",
      "category": "industry",
      "topics_hint": [
        "products"
      ],
      "notes": "Added 2026-05-04. ASUS's own technical blog — generally yields more usable content than press.asus.com (which 403s on WebFetch). Source for the ROG NeoCore Wi-Fi 8 throughput-test report at CES 2026. Playwright (Adobe Edge / SPA shell).",
      "technology": "wifi"
    },
    {
      "id": "digitimes",
      "name": "Digitimes — Asia chipset & supply-chain",
      "url": "https://www.digitimes.com/",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "products"
      ],
      "notes": "Added 2026-05-04. Asia-side chipset competitive intelligence (MediaTek / Qualcomm / Broadcom Wi-Fi market dynamics). Surfaced the 2026-04-10 MediaTek end-to-end challenger piece during the 2026-05-04 scan.",
      "technology": "wifi"
    },
    {
      "id": "cnx-software",
      "name": "CNX Software — embedded & chipset deep-dive",
      "url": "https://www.cnx-software.com/",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "products"
      ],
      "notes": "Added 2026-05-14. Independent embedded / chipset publication; surfaced the Broadcom BCM67142/67192/68565 May 13 Wi-Fi 8 mass-market write-up with chip-level detail (block diagrams, PCIe lanes, spatial-stream config) that the official Broadcom IR press release didn't carry. Complementary to nand-research and digitimes — covers the bring-up / dev-kit / reference-design side.",
      "technology": "wifi"
    },
    {
      "id": "ces-wifi-coverage",
      "name": "CES — WiFi 8 / 802.11bn coverage (Jan)",
      "url": "",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "802.11bn",
        "products"
      ],
      "notes": "Run Jan 5–10 every year. Bumped to daily during CES week.",
      "technology": "wifi"
    },
    {
      "id": "mwc-wifi-coverage",
      "name": "MWC Barcelona — WiFi coverage (Mar)",
      "url": "",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "802.11bn",
        "products"
      ],
      "notes": "Run Feb 28 – Mar 4 every year. Bumped to daily during MWC week.",
      "technology": "wifi"
    },
    {
      "id": "computex-wifi-coverage",
      "name": "Computex Taipei — WiFi 7 / WiFi 8 router coverage (late May / early Jun)",
      "url": "",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "802.11bn",
        "products"
      ],
      "notes": "Added 2026-06-08. Computex Taipei (late May / early June) is a consistent consumer-WiFi product-launch window that the dedicated arxiv/standards sources miss. Caught the Asus ROG Rapture GT-BN98 Pro (world's first Wi-Fi 8 router, Best Choice award) on the 2026-06-08 run via the general WiFi-8 news sweep — this seasonal query makes that capture deliberate. Run late-May through mid-June; bump to daily during Computex week. Mirrors ces-wifi-coverage / mwc-wifi-coverage.",
      "technology": "wifi"
    },
    {
      "id": "hpe-discover-coverage",
      "name": "HPE Discover — WiFi / Aruba coverage (Jun, Dec)",
      "url": "",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "products"
      ],
      "notes": "",
      "technology": "wifi"
    },
    {
      "id": "cisco-live-coverage",
      "name": "Cisco Live — WiFi coverage (Jun)",
      "url": "",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "products"
      ],
      "notes": "",
      "technology": "wifi"
    },
    {
      "id": "regulatory-docket-backfill",
      "name": "Regulatory docket backfill sweep (FCC / Ofcom / ECC) — quarterly",
      "url": "",
      "kind": "web-search",
      "category": "standards",
      "topics_hint": [
        "spectrum-policy"
      ],
      "notes": "Added 2026-08-03 (user-approved 11a). QUARTERLY cadence, not daily: run on the first meta-run of each quarter (Jan/Apr/Jul/Oct) and additionally after any multi-day run gap. Origin: the FCC Covered-List foreign-router ban (order 2026-03-23, DOC-420034A1) went uncaptured for 4 months and only surfaced 2026-08-03 because a general news sweep re-ranked a March editorial — policy shocks must be captured deliberately, not by editorial re-surfacing luck. Sweep shape: one query per regulator (FCC covered list / equipment authorization; Ofcom statement Wi-Fi spectrum; ECC/CEPT decision RLAN 6 GHz), dedupe by event (order number / docket ID), ingest misses as dated backfills with rationale. Zero yield on most quarters is EXPECTED and is not a failure — do not bump consecutive_failures on off-quarter runs.",
      "technology": "wifi"
    },
    {
      "id": "chipset-security-bulletins",
      "name": "Chipset vendor monthly product security bulletins (MediaTek, Qualcomm)",
      "url": "https://www.mediatek.com/product-security-bulletin/{Month}-{year}",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "security-privacy"
      ],
      "notes": "Added 2026-12-29 (user-approved). Origin: the MediaTek December 2026 bulletin (WLAN driver and firmware CVEs) was found 22 days late through a general search; no named source read the chipset vendors' own monthly bulletins. Both vendors publish in the first days of each month: check once after the 5th, and re-check a week later if the month's page is not up yet. MediaTek: plain curl with a browser User-Agent on www.mediatek.com (verified 200 on 2026-12-29; corp.mediatek.com redirects), month capitalised as in December-2026. Qualcomm: the docs.qualcomm.com page is a JavaScript shell to curl (about 3 kB for any path), so read it with the Playwright venv (channel msedge) or fall back to the query_hint search plus the NVD records. Write only the WLAN / Wi-Fi rows; modem and Bluetooth rows are leads for the cellular and Bluetooth scouts, listed in the report. One entry per bulletin, not per CVE. Summarise at claim level from the bulletin's own table (CVE id, severity, affected chipsets, patch status) and never add exploit detail. Standardization scope rule of Step 4a applies. 2026-12-30 (user-approved): the Qualcomm bulletin page loads with Playwright (channel msedge); click the cookie button I Understand before reading or taking the screenshot.",
      "technology": "wifi"
    },
    {
      "id": "arxiv-uwa-comm",
      "name": "arxiv search listing — underwater acoustic communication (all categories)",
      "url": "https://export.arxiv.org/api/query?sortBy=submittedDate&sortOrder=descending&max_results=50&search_query=all:%22underwater+acoustic%22+AND+all:communication",
      "kind": "direct-api",
      "category": "academia",
      "topics_hint": [
        "uwa-phy",
        "uwa-channel",
        "uwa-networking"
      ],
      "notes": "200 to curl on 2026-12-30, 50 rows, about 5 ids per month. Papers land in eess.SP, cs.IT, cs.NI, cs.SD, eess.AS and physics.ao-ph, so read this listing and not one category. Judge every id above last_seen_id; skip ids already in dedup_index. Sonar and detection papers match the query: apply the communication-link gate. On the first runs, read at size=200 and backfill the in-window papers of the last 12 months, best first. 2026-12-30 (user-approved): moved to the arXiv API (Atom XML: id, title, summary, published); the search listing returned 429 repeatedly on the first run. Query string tested 2026-12-30 (50 ids, newest 2612.27137). Space calls at least 5 s apart. Fallback, the old listing: https://arxiv.org/search/?query=%22underwater+acoustic%22+communication&searchtype=all&order=-announced_date_first&size=50",
      "technology": "underwater"
    },
    {
      "id": "arxiv-uwa-network",
      "name": "arxiv search listing — underwater networks / Internet of Underwater Things",
      "url": "https://export.arxiv.org/api/query?sortBy=submittedDate&sortOrder=descending&max_results=50&search_query=all:underwater+AND+%28all:%22sensor+network%22+OR+all:%22acoustic+network%22+OR+all:%22Internet+of+Underwater+Things%22+OR+all:%22acoustic+modem%22%29",
      "kind": "direct-api",
      "category": "academia",
      "topics_hint": [
        "uwa-networking",
        "uwa-systems"
      ],
      "notes": "Catches MAC / routing / IoUT / modem papers whose abstract does not say 'acoustic communication'. Dedupe by id against arxiv-uwa-comm. 2026-12-30 (user-approved): moved to the arXiv API (Atom XML: id, title, summary, published); the search listing returned 429 repeatedly on the first run. This query string worked on 2026-12-30. Space calls at least 5 s apart. Fallback, the old listing: https://arxiv.org/search/?query=%22underwater%22+AND+%28%22sensor+network%22+OR+%22acoustic+network%22+OR+%22Internet+of+Underwater+Things%22+OR+%22acoustic+modem%22%29&searchtype=all&order=-announced_date_first&size=50",
      "technology": "underwater"
    },
    {
      "id": "arxiv-cross-medium",
      "name": "arxiv search listing — water–air cross-medium communication",
      "url": "https://export.arxiv.org/api/query?sortBy=submittedDate&sortOrder=descending&max_results=50&search_query=%28all:%22cross-medium%22+OR+all:%22water-air%22+OR+all:%22air-water%22+OR+all:%22water-to-air%22+OR+all:%22air-to-water%22+OR+all:%22underwater-to-air%22+OR+all:%22cross-boundary%22%29+AND+%28all:communication+OR+all:link%29+AND+%28all:underwater+OR+all:%22water+surface%22+OR+all:%22sea+surface%22%29",
      "kind": "direct-api",
      "category": "academia",
      "topics_hint": [
        "cross-medium-links",
        "underwater-nonacoustic"
      ],
      "notes": "The bare terms are very noisy (2026-12-30 probe: fluid dynamics, heat exchangers, cross-modal learning), hence the three AND groups. Still read every abstract. If the combined query errors or returns nothing, run the phrases one at a time. Known in-scope examples from the probe: 2605.22861 and 2603.23727 (water-to-air optical channels), 2611.04763 (air-ground-sea simulator). 2026-12-30 (user-approved): moved to the arXiv API (Atom XML: id, title, summary, published); the search listing returned 429 repeatedly on the first run. This query string worked on 2026-12-30. Space calls at least 5 s apart. Fallback, the old listing: https://arxiv.org/search/?query=%28%22cross-medium%22+OR+%22cross-boundary%22+OR+%22water-air%22+OR+%22air-water%22+OR+%22water-to-air%22+OR+%22air-to-water%22%29+AND+%28communication+OR+link+OR+downlink+OR+uplink%29+AND+%28underwater+OR+%22water+surface%22+OR+%22sea+surface%22%29&searchtype=all&order=-announced_date_first&size=50",
      "technology": "underwater"
    },
    {
      "id": "arxiv-uw-optical",
      "name": "arxiv search listing — underwater wireless optical communication",
      "url": "https://export.arxiv.org/api/query?sortBy=submittedDate&sortOrder=descending&max_results=50&search_query=all:underwater+AND+%28all:%22optical+wireless%22+OR+all:%22wireless+optical%22+OR+all:%22visible+light+communication%22%29",
      "kind": "direct-api",
      "category": "academia",
      "topics_hint": [
        "underwater-nonacoustic",
        "cross-medium-links"
      ],
      "notes": "200 to curl on 2026-12-30. Lower preference than acoustic and cross-medium at equal novelty, except when the optical link crosses the surface. 2026-12-30 (user-approved): moved to the arXiv API (Atom XML: id, title, summary, published); the search listing returned 429 repeatedly on the first run. Query string tested 2026-12-30 (50 ids, newest 2612.15502). Space calls at least 5 s apart. Fallback, the old listing: https://arxiv.org/search/?query=%22underwater+optical+wireless%22+OR+%22underwater+wireless+optical%22+OR+%22underwater+visible+light+communication%22&searchtype=all&order=-announced_date_first&size=50",
      "technology": "underwater"
    },
    {
      "id": "arxiv-uw-magnetic-induction",
      "name": "arxiv search listing — underwater magnetic-induction / RF links",
      "url": "https://export.arxiv.org/api/query?sortBy=submittedDate&sortOrder=descending&max_results=50&search_query=all:underwater+AND+all:%22magnetic+induction%22+AND+all:communication",
      "kind": "direct-api",
      "category": "academia",
      "topics_hint": [
        "underwater-nonacoustic",
        "cross-medium-links"
      ],
      "notes": "Small literature; weekly is enough. 2026-12-30 (user-approved): moved to the arXiv API (Atom XML: id, title, summary, published); the search listing returned 429 repeatedly on the first run. Query string NOT tested (API 429 while applying): check on the next run. Space calls at least 5 s apart. Fallback, the old listing: https://arxiv.org/search/?query=underwater+%22magnetic+induction%22+communication&searchtype=all&order=-announced_date_first&size=50",
      "technology": "underwater"
    },
    {
      "id": "uwa-journals-openalex",
      "name": "Underwater acoustic communication journal papers (OpenAlex probe)",
      "url": "https://api.openalex.org/works?search=%22underwater%20acoustic%20communication%22&filter=from_publication_date:{since}&sort=publication_date:desc&per-page=50",
      "kind": "direct-api",
      "category": "academia",
      "topics_hint": [
        "uwa-phy",
        "uwa-channel",
        "uwa-networking"
      ],
      "notes": "Much of this field never reaches arXiv (IEEE JOE, JASA, Applied Acoustics, IEEE TWC / IoT-J, Ocean Engineering, 声学学报, 哈尔滨工程大学学报). Plain curl GET, no key; set {since} to the last probe date minus 14 days. OpenAlex returns venue, publication_date and a reconstructable abstract (abstract_inverted_index); DOI goes in url. Write an entry only when the abstract or an open full text was read; a title alone is a lead. Fallback when OpenAlex search is paused: https://api.crossref.org/works?query=underwater+acoustic+communication&filter=from-pub-date:{since}&sort=issued&order=desc (200 on 2026-12-30). 2026-12-30 (user-approved): run ONE phrase per call; an OR of phrases returns noise. Drop Zenodo and other repository records.",
      "technology": "underwater"
    },
    {
      "id": "cross-medium-journals-openalex",
      "name": "Cross-medium (water–air) communication journal papers (OpenAlex probe)",
      "url": "https://api.openalex.org/works?search=%22cross-medium%20communication%22%20OR%20%22water-air%20communication%22%20OR%20%22air-water%20communication%22%20OR%20%22%E8%B7%A8%E4%BB%8B%E8%B4%A8%E9%80%9A%E4%BF%A1%22&filter=from_publication_date:{since}&sort=publication_date:desc&per-page=50",
      "kind": "direct-api",
      "category": "academia",
      "topics_hint": [
        "cross-medium-links"
      ],
      "notes": "Same recipe as uwa-journals-openalex. Run the phrases separately if the OR query returns noise. Optics Express, Optics Letters, IEEE Photonics Journal, IEEE JOE and Chinese journals carry most of it. 2026-12-30 (user-approved): run ONE phrase per call; an OR of phrases returns noise. Drop Zenodo and other repository records. 2026-12-30 (user-approved): drop the phrasing 'water-to-air' wireless communication (all noise on the first run); add 跨介质通信 and 激光致声 as separate queries.",
      "technology": "underwater"
    },
    {
      "id": "uw-venues",
      "name": "Venues — WUWNet, IEEE OCEANS, UComms, ICASSP / ICC underwater sessions",
      "url": "https://wuwnet.acm.org/",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [
        "uwa-networking",
        "uwa-phy",
        "cross-medium-links"
      ],
      "notes": "wuwnet.acm.org 200 on 2026-12-30; ucomms.net did not answer. Use for programme and proceedings dates and for accepted-paper leads; write entries from the papers themselves.",
      "technology": "underwater"
    },
    {
      "id": "uw-research-labs",
      "name": "Research groups and programmes (university / institute news)",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [
        "cross-medium-links",
        "uwa-phy",
        "uwa-systems"
      ],
      "notes": "University and institute news pages are where cross-medium demonstrations are announced (acoustic-to-radar, airborne sonar, underwater backscatter). Keep only items with their own dated page and a paper or technical description behind them. cmre.nato.int returned 403 to curl on 2026-12-30: use web search for JANUS / CMRE items.",
      "technology": "underwater"
    },
    {
      "id": "sonardyne-news",
      "name": "Sonardyne news",
      "url": "https://www.sonardyne.com/news/",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "uwa-systems",
        "underwater-nonacoustic"
      ],
      "notes": "200 to curl on 2026-12-30. Keep communication and telemetry items (acoustic modems, BlueComm optical); drop positioning-only and survey contract news. 2026-12-30 (user-approved): the HTML listing was not usable on the first run; use a site search (site:sonardyne.com) weekly, or the browser tier when one item needs reading.",
      "technology": "underwater"
    },
    {
      "id": "teledyne-marine-news",
      "name": "Teledyne Marine news (Benthos acoustic modems)",
      "url": "https://www.teledynemarine.com/en-us/news",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "uwa-systems"
      ],
      "notes": "200 to curl on 2026-12-30. Most items are vehicles and imaging: keep modem and acoustic-network items only. 2026-12-30 (user-approved): the HTML listing was not usable on the first run; use a site search (site:teledynemarine.com) weekly, or the browser tier when one item needs reading.",
      "technology": "underwater"
    },
    {
      "id": "uw-modem-vendors-weekly",
      "name": "Acoustic modem and subsea wireless vendors (one combined weekly query)",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "uwa-systems",
        "underwater-nonacoustic",
        "cross-medium-links"
      ],
      "notes": "One or two searches a week; keep only items with their own dated vendor or trade-press page. Probe 2026-12-30: hydromea.com/news and csignum.com/news answered 200 to curl; the guessed news URLs for EvoLogics, Kongsberg, Water Linked and Subnero returned 404 (find the real ones before adding a named source). If a vendor starts producing, split it out as its own source.",
      "technology": "underwater"
    },
    {
      "id": "marine-tech-trade-press",
      "name": "Marine technology trade press",
      "url": "https://www.oceannews.com/news",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "uwa-systems",
        "uwa-networking",
        "cross-medium-links"
      ],
      "notes": "200 to curl on 2026-12-30: oceannews.com/news, hydro-international.com/news, marinetechnologynews.com/news. marinelink.com and unmannedsystemstechnology.com returned 403 to curl. Read the listings by title for communication items; most news is survey, vehicles and offshore energy and is out of scope. Prefer the vendor's or programme's own page as the entry url when the trade item is a rewrite.",
      "technology": "underwater"
    },
    {
      "id": "uw-defense-programmes",
      "name": "Navy and defence programmes — public announcements",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "uwa-systems",
        "cross-medium-links",
        "uwa-networking"
      ],
      "notes": "Public sources only (press releases, navalnews.com, official programme pages). Report the source's claim as its claim, with no capability speculation. navalnews.com 200 to curl on 2026-12-30.",
      "technology": "underwater"
    },
    {
      "id": "cn-uwa-news",
      "name": "中文 — 水声通信 / 跨介质通信 新闻与成果",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "uwa-systems",
        "cross-medium-links",
        "uwa-phy"
      ],
      "notes": "Institute and university pages (中国科学院声学研究所, 哈尔滨工程大学, 西北工业大学, 厦门大学, 浙江大学, 中国海洋大学), 科技日报 / 中国科学报 and trade media. ioa.cas.cn did not answer curl on 2026-12-30. Keep only items with a dated page and technical content (rate, range, depth, band, trial site); a ceremony or a funding notice with no technical content is dropped.",
      "technology": "underwater"
    },
    {
      "id": "cn-uwa-journals",
      "name": "中文期刊 — 声学学报 / 应用声学 / 哈尔滨工程大学学报 / 水下无人系统学报",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [
        "uwa-phy",
        "uwa-channel",
        "cross-medium-links"
      ],
      "notes": "Write an entry only when the abstract page was read; CNKI pages are often gated, so prefer the journal's own site.",
      "technology": "underwater"
    },
    {
      "id": "eurekalert-underwater",
      "name": "EurekAlert — press releases on underwater and cross-medium communication",
      "url": "https://www.eurekalert.org/news-releases/browse?keyword=underwater+communication",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "uwa-phy",
        "uwa-systems",
        "cross-medium-links"
      ],
      "notes": "Added 2026-12-30 (user-approved). 200 to curl on 2026-12-30. Supplied the text for two entries on the first run. A release is a publisher's or society's account: attribute numbers to it and say so when the paper itself was not read. Prefer the paper DOI as the entry url when the paper was read.",
      "technology": "underwater"
    },
    {
      "id": "arxiv-cs-ni-cellular",
      "name": "arxiv.org cs.NI — cellular papers",
      "url": "https://arxiv.org/list/cs.NI/current",
      "kind": "html",
      "category": "academia",
      "topics_hint": [
        "5g-nr",
        "6g-vision",
        "cellular-ai"
      ],
      "notes": "The cs.NI listing is the primary source for cellular academic papers. Filter for 5G/6G/O-RAN/LTE/NTN-cellular-mode papers during Step 3 dedup.",
      "technology": "cellular"
    },
    {
      "id": "arxiv-5g-nr",
      "name": "arxiv — 5G NR",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [
        "5g-nr"
      ],
      "technology": "cellular"
    },
    {
      "id": "arxiv-6g",
      "name": "arxiv — 6G",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [
        "6g-vision"
      ],
      "technology": "cellular"
    },
    {
      "id": "arxiv-massive-mimo",
      "name": "arxiv — Massive MIMO",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [
        "cellular-massive-mimo"
      ],
      "technology": "cellular"
    },
    {
      "id": "arxiv-o-ran",
      "name": "arxiv — Open RAN",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [
        "open-ran"
      ],
      "technology": "cellular"
    },
    {
      "id": "arxiv-ntn",
      "name": "arxiv — NTN Satellite-Cellular",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [
        "ntn"
      ],
      "technology": "cellular"
    },
    {
      "id": "arxiv-network-slicing",
      "name": "arxiv — Network Slicing",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [
        "network-slicing"
      ],
      "technology": "cellular"
    },
    {
      "id": "arxiv-mec",
      "name": "arxiv — Edge Computing MEC",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [
        "mec"
      ],
      "technology": "cellular"
    },
    {
      "id": "arxiv-cellular-ai",
      "name": "arxiv — AI for Cellular",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [
        "cellular-ai"
      ],
      "technology": "cellular"
    },
    {
      "id": "arxiv-redcap",
      "name": "arxiv — RedCap IoT",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [
        "redcap-iot"
      ],
      "technology": "cellular"
    },
    {
      "id": "lightreading-wireless",
      "name": "Light Reading: 5G, Open RAN and 6G sections",
      "url": "https://www.lightreading.com/wireless/5g",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "5g-nr",
        "6g-vision"
      ],
      "notes": "Added 2026-12-27 (user-approved). Origin: three of the five cellular entries of 2026-12-26 came from Light Reading, found by general search, two of them more than 14 days late. Each run read three section pages with curl and a browser User-Agent: /wireless/5g, /wireless/open-ran and /wireless/6g (the short paths /5g, /open-ran and /6g return 404). The first links on every page are the same site-wide headlines, so read past them to the section list; stories repeat across the three pages, so dedupe by URL. https://www.lightreading.com/rss.xml (all sections, about 50 items, 12 days) gives titles with dates as a cross-check. Keep radio-network technology, spectrum and deployment stories that carry technical detail; drop finance, layoffs, cable and broadband. Use the article's own date. Attribute vendor and operator claims, and say when a story is a plan rather than a measured result. Wi-Fi and satellite stories route to those scouts.",
      "technology": "cellular"
    },
    {
      "id": "3gpp-news",
      "name": "3GPP News & Releases",
      "url": "https://www.3gpp.org/news-events/3gpp-news",
      "kind": "html",
      "category": "standards",
      "topics_hint": [
        "5g-nr",
        "4g-lte"
      ],
      "notes": "\"2026-12-23 (user-approved): read the news page directly each run (curl with a browser User-Agent returns it; article pages too) and keep the web search only as a fallback. Web search did not surface the 21 Dec RAN",
      "technology": "cellular"
    },
    {
      "id": "ericsson-blog",
      "name": "Ericsson Blog — 5G/6G",
      "url": "https://www.ericsson.com/en/newsroom/latest-news",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "5g-nr",
        "6g-vision"
      ],
      "notes": "2026-12-24 (user-approved): read the newsroom listing in url first, with WebFetch (ericsson.com returns 403 to curl and to r.jina.ai; Playwright can meet a Cloudflare check), then open each new release; the web-search query stays as the fallback. Origin: web search surfaced neither of the two 21 December releases (quantum-safe roaming, AIR 3267).",
      "technology": "cellular"
    },
    {
      "id": "nokia-blog",
      "name": "Nokia Blog — Mobile Networks",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "5g-nr",
        "open-ran"
      ],
      "notes": "2026-08-04 (user-approved 11b): cf hit 3 — ACCEPT the auto-skip, do not reset. Nokia's AI-RAN/6G announcements consistently reach the KB first via general news sweeps and cross-channels (AI-RAN platform arrived 07-19 via news, AI-in-RAN via ericsson-adjacent coverage); the dedicated query has been dupe-only since June. Kept enabled so a future manual reset can revive it if the general sweeps start missing Nokia items.",
      "technology": "cellular"
    },
    {
      "id": "huawei-cellular",
      "name": "Huawei — 5G/6G",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "5g-nr",
        "6g-vision"
      ],
      "technology": "cellular"
    },
    {
      "id": "samsung-networks",
      "name": "Samsung Networks",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "5g-nr"
      ],
      "technology": "cellular"
    },
    {
      "id": "fierce-network",
      "name": "Fierce Network (telecom)",
      "url": "https://www.fierce-network.com/wireless",
      "kind": "browser",
      "category": "industry",
      "topics_hint": [
        "5g-nr",
        "6g-vision",
        "open-ran"
      ],
      "notes": "Added 2026-05-30 during the Jan-2026 cellular backfill. Major US telecom-industry publication (formerly FierceWireless); strong MWC / 6G / AI-RAN / O-RAN coverage and 'takeaways' analysis pieces that the vendor-blog web-searches miss. 2026-07-03 (user-approved Step 11b): flipped kind html -> browser — WebFetch now 403s the landing page. The query_hint web-search tier still runs first per the cellular tiered strategy, so automated (browser-less) runs keep coverage via search.",
      "technology": "cellular"
    },
    {
      "id": "o-ran-alliance",
      "name": "O-RAN Alliance News",
      "kind": "web-search",
      "category": "standards",
      "topics_hint": [
        "open-ran"
      ],
      "technology": "cellular"
    },
    {
      "id": "gsma-news",
      "name": "GSMA News",
      "url": "https://www.gsma.com/newsroom/wp-json/wp/v2/posts?per_page=20",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "5g-nr",
        "cellular-spectrum"
      ],
      "notes": "2026-12-23 (user-approved): fetch the newsroom's WordPress JSON directly with curl (fields: date, link, title.rendered, excerpt.rendered) and use each post's date for the freshness guard; web search is the fallback. The source had reached 3 consecutive failures on search alone while this feed was returning dated posts, so the counter was reset the same day.",
      "technology": "cellular"
    },
    {
      "id": "bharat-6g-india",
      "name": "India — Bharat 6G programme (DoT / PIB / Bharat 6G Alliance / IIT testbeds)",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "6g-vision",
        "cellular-spectrum"
      ],
      "notes": "Added 2026-08-27 after the IIT Madras THz miss. Covers the Bharat 6G Alliance (~90 members), the Telecom Technology Development Fund (TTDF), SAMEER, C-DOT and the IIT testbeds. Primary releases live on pib.gov.in and the institutes' own pages, but neither is reliably indexed — Indian trade press (electronicsforu, ETTelecom, DD India) is usually the first reachable carrier, so keep the query outlet-agnostic.",
      "technology": "cellular"
    },
    {
      "id": "korea-6g-etri",
      "name": "Korea — ETRI / MSIT 6G programme",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "6g-vision",
        "cellular-spectrum"
      ],
      "notes": "Added 2026-08-27 alongside the India source — same blind spot. ETRI (Electronics and Telecommunications Research Institute) is one of the most prolific 6G/THz publishers globally and a heavy 3GPP contributor, yet had no source here; Samsung Networks coverage does not substitute for the national research programme.",
      "technology": "cellular"
    },
    {
      "id": "japan-6g-nict",
      "name": "Japan — NICT / Beyond 5G promotion programme",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "6g-vision",
        "cellular-spectrum"
      ],
      "notes": "Added 2026-08-27 alongside the India/Korea sources. NICT runs Japan's Beyond-5G programme and has produced several record THz link results (300 GHz band); DOCOMO/NTT vendor coverage does not reach the national-programme layer.",
      "technology": "cellular"
    },
    {
      "id": "fcc-cellular",
      "name": "FCC — Cellular Spectrum",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "cellular-spectrum"
      ],
      "technology": "cellular"
    },
    {
      "id": "ntia-spectrum",
      "name": "NTIA — spectrum pipeline / 6G bands (press releases)",
      "url": "",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "cellular-spectrum",
        "6g-vision"
      ],
      "notes": "Added 2026-08-15 (Step 11, user-approved): US federal-band pipeline items (1.6 / 2.7 / 4.4 / 7 GHz studies, 6G Call to Action) were landing under fcc-cellular with no key of their own. ntia.gov 403s WebFetch directly - use r.jina.ai. 2026-12-24 (user-approved): https://www.ntia.gov/press-releases returns 404, and /newsroom returns 403 to curl and shows no headlines through r.jina.ai, so the source runs on web search until a working listing page is found; open each hit on ntia.gov itself and check its own date. Put a working listing URL back in url when one is found.",
      "technology": "cellular"
    },
    {
      "id": "arxiv-cellular-security",
      "name": "arxiv — Cellular Security",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [
        "cellular-security"
      ],
      "technology": "cellular"
    },
    {
      "id": "qualcomm-5g",
      "name": "Qualcomm — 5G Modem",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "5g-nr",
        "redcap-iot"
      ],
      "technology": "cellular"
    },
    {
      "id": "mediatek-5g",
      "name": "MediaTek — 5G",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "5g-nr"
      ],
      "technology": "cellular"
    },
    {
      "id": "citizenlab-research",
      "name": "Citizen Lab — research reports (telecom signalling surveillance)",
      "url": "https://citizenlab.ca/feed/",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "cellular-security"
      ],
      "notes": "Added 2026-12-30 (user-approved). RSS feed, 200 to curl on 2026-12-30. Low volume: keep only reports about mobile-network signalling, interception or location tracking; write from the report itself and attribute operator responses to it. Origin: one such report reached the KB on 2026-12-30 only through a congress talk.",
      "technology": "cellular"
    },
    {
      "id": "arxiv-api-satellite",
      "name": "arxiv API — satellite/LEO/NTN across cs.NI + eess.SP + cs.IT + eess.SY",
      "url": "https://export.arxiv.org/api/query?search_query=%28abs%3Asatellite+OR+abs%3ALEO+OR+abs%3A%22non-terrestrial%22%29+AND+%28cat%3Acs.NI+OR+cat%3Aeess.SP+OR+cat%3Acs.IT+OR+cat%3Aeess.SY%29&sortBy=submittedDate&sortOrder=descending&max_results=40",
      "kind": "api",
      "category": "academia",
      "topics_hint": [
        "leo-constellations",
        "ntn",
        "sat-direct-device",
        "sat-iot"
      ],
      "notes": "Added 2026-08-15 (Step 11, user-approved): PRIMARY academic source. All three 08-15 satellite papers (2608.10270 SSB positioning, 2608.12265 Cox-Boolean sharing, 2608.07901 DVB beam hopping) sat in eess.SP / cs.IT and never surfaced in the cs.NI listing. Filter to arxiv ids above the previous run's max (track in state as last_arxiv_id_seen); the cs.NI HTML listing below is now secondary.",
      "technology": "satellite"
    },
    {
      "id": "arxiv-cs-ni-satellite",
      "name": "arxiv.org cs.NI — LEO/satellite papers",
      "url": "https://arxiv.org/list/cs.NI/current",
      "kind": "html",
      "category": "academia",
      "topics_hint": [
        "leo-constellations",
        "ntn",
        "sat-iot"
      ],
      "notes": "cs.NI listing filtered for LEO/NTN/satellite papers. Secondary since 2026-08-15 (arxiv-api-satellite is primary).",
      "technology": "satellite"
    },
    {
      "id": "starlink-news",
      "name": "Starlink News",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "starlink"
      ],
      "notes": "2026-05-28: hit cf=3 (auto-skip) but KEPT ENABLED on lower cadence. Query narrowed from generic 'constellation' to 'spectrum protocol announcement' to filter out market-data noise (subscriber counts, business deals) that previously dominated. Reset cf next time the narrowed query produces a hit.",
      "technology": "satellite"
    },
    {
      "id": "constellation-operators-weekly",
      "name": "Constellation operators — merged weekly sweep (Amazon Leo, AST SpaceMobile, OneWeb/Eutelsat, Telesat)",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "leo-constellations",
        "sat-direct-device"
      ],
      "notes": "Added 2026-12-15 (user-approved 11b), replacing four per-operator queries (oneweb-news, kuiper-news, telesat-news, ast-spacemobile) that sat at cf 10-15. Amazon renamed Project Kuiper to Amazon Leo, so the old Kuiper query matched stale coverage. Run once a week; split into per-operator queries only if the merged one returns noise. Apply the news-freshness guard to every hit.",
      "technology": "satellite"
    },
    {
      "id": "apple-satellite",
      "name": "Apple Globalstar Satellite",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "sat-direct-device"
      ],
      "technology": "satellite"
    },
    {
      "id": "spacenews",
      "name": "SpaceNews",
      "url": "https://spacenews.com/section/news-archive/",
      "kind": "browser",
      "category": "industry",
      "topics_hint": [
        "starlink",
        "leo-constellations",
        "sat-direct-device"
      ],
      "notes": "Major space industry publication; covers Starlink, Kuiper, OneWeb, Telesat. 2026-05-28: URL updated — /segment/satellite-telecom/ now 404s; /section/news-archive/ is the working archive index. Playwright works (no 429 when via real browser). Fallback chain if blocked again: web-search query_hint, then a spacenews RSS feed. 2026-12-30 (user-approved): the RSS feed was stale (newest 22 Dec) while the archive page showed 28 and 29 Dec items, so read the archive page, by curl with a browser User-Agent or Playwright, and treat the feed as a last resort.",
      "technology": "satellite"
    },
    {
      "id": "satnews",
      "name": "SatNews",
      "url": "https://satnews.com/",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "ntn",
        "sat-direct-device",
        "leo-constellations"
      ],
      "notes": "Added 2026-05-30 during the Jan-2026 backfill. PROMOTED TO EVERY-RUN COURTESY CHECK 2026-09-01 (user-approved): treat like arxiv-cs-ni-satellite and give the homepage one cheap fetch every run regardless of cadence timers — off-cadence checks produced real entries twice (08-14 Equatys, 09-01 SpaceX-Viasat FCC petition). Major satellite-industry publication; broader and more technical NTN/standards coverage than spacenews. html/WebFetch tier works.",
      "technology": "satellite"
    },
    {
      "id": "itu-ngso",
      "name": "ITU NGSO Regulation",
      "kind": "web-search",
      "category": "standards",
      "topics_hint": [
        "ngso-regulation"
      ],
      "technology": "satellite"
    },
    {
      "id": "fcc-satellite",
      "name": "FCC Satellite",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "ngso-regulation"
      ],
      "notes": "2026-12-21 (user-approved): docs.fcc.gov attachment PDFs (DA-*, FCC-*) return 200 to curl with a browser User-Agent. Read them with pdftotext -layout -enc UTF-8 when pdfplumber is unavailable under python -I. Search by docket or DA number to find Space Bureau orders. 2026-12-27 (user-approved): after each monthly FCC open meeting, also check the adopted items directly instead of waiting for search. Adopted texts are published as https://docs.fcc.gov/public/attachments/FCC-YY-NNA1.pdf with consecutive numbers: from the highest number already read (keep it in state.json as fcc_doc_high_water), probe upwards until two numbers in a row are missing (a missing number returns HTTP 200 with a small text/html not-found page, so check for content type application/pdf, not the status code), read page 1 of each new document, and keep satellite, NTN and shared-spectrum items. A missing number can also mean not yet released, so do not move the mark past a gap. fcc.gov event pages return 403 to curl; take the meeting date from web search. Route terrestrial items to the cellular, Wi-Fi or UWB scout. Origin: FCC 26-89 and 26-90 (2026-12-18) were found eight days late.",
      "technology": "satellite"
    },
    {
      "id": "ookla-satellite",
      "name": "Ookla — satellite articles",
      "url": "https://www.ookla.com/articles/tag/satellite",
      "kind": "curl",
      "category": "industry",
      "topics_hint": [
        "sat-direct-device",
        "starlink"
      ],
      "notes": "Added 2026-12-21 (user-approved 11a). Ookla publishes measured Starlink / D2C / LEO performance studies (2026-12-15 elevation-angle study of Starlink Mobile and AST SpaceMobile, novelty 4). WebFetch is blocked; curl with a Chrome User-Agent returns the tag page and the article pages. Use each article's own date for the freshness guard.",
      "technology": "satellite"
    },
    {
      "id": "arxiv-api-ble",
      "name": "arxiv API — BLE papers",
      "url": "https://export.arxiv.org/api/query?search_query=all:bluetooth+AND+all:low+energy&sortBy=submittedDate&sortOrder=descending&max_results=10",
      "kind": "html",
      "category": "academia",
      "topics_hint": [
        "bt-le",
        "bt-channel-sounding"
      ],
      "notes": "Arxiv API returns XML; parse for BLE papers. Primary academic source when WebSearch unavailable.",
      "technology": "bluetooth"
    },
    {
      "id": "nordic-devzone",
      "name": "Nordic Semiconductor DevZone Blog",
      "url": "https://devzone.nordicsemi.com/nordic/nordic-blog/b/blog",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "bt-le",
        "bt-location",
        "bt-channel-sounding"
      ],
      "notes": "Nordic's official engineering blog. nRF54L15/54L20 coverage expected. URL updated 2026-08-14 (user-approved 11b): /blogs/ now 404s; /nordic/nordic-blog/b/blog is the canonical Discourse-style listing.",
      "technology": "bluetooth"
    },
    {
      "id": "bluetooth-sig-news",
      "name": "Bluetooth SIG News (via /blog/)",
      "url": "https://www.bluetooth.com/blog/",
      "kind": "html",
      "category": "standards",
      "topics_hint": [
        "bt-le",
        "bt-channel-sounding",
        "bt-le-audio"
      ],
      "notes": "Official Bluetooth SIG announcements. Switched to /blog/ + html 2026-09-01 (user-approved after 3 runs on the workaround): /news/ is a JS-rendered shell that WebFetch can't read, while /blog/ renders server-side and is where every recent entry actually came from. Use web-search query_hint as fallback if /blog/ ever regresses.",
      "technology": "bluetooth"
    },
    {
      "id": "bluetooth-sig-specs-in-development",
      "name": "Bluetooth SIG — specifications in development",
      "url": "https://www.bluetooth.com/specifications/specifications-in-development/",
      "kind": "html",
      "category": "standards",
      "topics_hint": [
        "bt-le",
        "bt-le-audio",
        "bt-channel-sounding"
      ],
      "notes": "Added 2026-08-09 (user-approved 11a). Roadmap-grade page listing active SIG spec projects with status and target adoption windows — surfaced the IP Link (IPv6-over-BLE) project with a concrete fall-2026 adoption target that no press release carried; also tracks HDT and Higher Frequency Bands (5/6 GHz BLE). MONTHLY cadence, not daily: the page changes on project-milestone timescales. Check on the first meta-run of each month; off-month zero yield is EXPECTED and does not bump consecutive_failures. Plain WebFetch works (unlike the JS-gated /news/ page).",
      "technology": "bluetooth"
    },
    {
      "id": "arxiv-ble",
      "name": "arxiv search listing — Bluetooth (all categories, newest first)",
      "url": "https://arxiv.org/search/?query=bluetooth&searchtype=all&order=-announced_date_first&size=25",
      "kind": "html",
      "category": "academia",
      "topics_hint": [
        "bt-le"
      ],
      "notes": "Changed 2026-08-15 (Step 11, user-approved) from a site:arxiv.org WebSearch (cf 3, KRACK-era noise) to one WebFetch of the dated arxiv search listing, which fetched cleanly on 08-15 and gives a recency list in one call. Reset consecutive_failures on the next run.",
      "technology": "bluetooth"
    },
    {
      "id": "arxiv-bt-sensing",
      "name": "arxiv — Bluetooth Sensing/Location",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [
        "bt-channel-sounding",
        "bt-location"
      ],
      "technology": "bluetooth"
    },
    {
      "id": "arxiv-bt-security",
      "name": "arxiv — Bluetooth Security",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [
        "bt-security"
      ],
      "notes": "2026-05-28: hit cf=3 (auto-skip) but KEPT ENABLED on rare/high-impact grounds. BT-security papers are infrequent; the fresh CS-attack hit (2605.10632) came via arxiv-api-ble (the workhorse). This query is now mostly redundant with that workhorse, but a conference-track BT CVE may still surface here first. Reset cf next time it produces.",
      "technology": "bluetooth"
    },
    {
      "id": "arxiv-bt-audio",
      "name": "arxiv — Bluetooth Audio",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [
        "bt-le-audio"
      ],
      "technology": "bluetooth"
    },
    {
      "id": "bluetooth-sig",
      "name": "Bluetooth SIG Specifications",
      "kind": "web-search",
      "category": "standards",
      "topics_hint": [
        "bt-le",
        "bt-channel-sounding"
      ],
      "technology": "bluetooth"
    },
    {
      "id": "nordic-blog",
      "name": "Nordic Semiconductor Blog",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "bt-le",
        "bt-location"
      ],
      "technology": "bluetooth"
    },
    {
      "id": "ti-bluetooth",
      "name": "TI Bluetooth",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "bt-le"
      ],
      "technology": "bluetooth"
    },
    {
      "id": "siliconlabs-bt",
      "name": "Silicon Labs Bluetooth",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "bt-le",
        "bt-mesh"
      ],
      "technology": "bluetooth"
    },
    {
      "id": "bluetooth-news",
      "name": "Bluetooth Industry News",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "bt-le-audio",
        "bt-le"
      ],
      "notes": "2026-07-26 (user-approved 11b): cf reset 4 -> 0, kept enabled — quiet, not broken. The query keeps re-surfacing the Feb/Mar-2026 SIG blog posts (Auracast market outlook, 2025 year-in-review) because SIG's own publishing cadence is quarterly-ish; that is source rhythm, not source failure. Bluetooth's real discovery channel in this pipeline has become the arxiv security/sensing queries (see the 2026-07-26 Snatcher CCS'26 hit). Re-evaluate around the next Core-spec or Auracast certification milestone.",
      "technology": "bluetooth"
    },
    {
      "id": "arxiv-bt-mesh",
      "name": "arxiv — Bluetooth Mesh",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [
        "bt-mesh"
      ],
      "technology": "bluetooth"
    },
    {
      "id": "novelbits",
      "name": "Novel Bits — BLE technical blog",
      "url": "https://novelbits.io/",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "bt-le",
        "bt-channel-sounding",
        "bt-le-audio"
      ],
      "notes": "Added 2026-05-30 during the Jan-2026 backfill. Independent deep-dive BLE engineering blog; consistently the clearest technical explainers on Channel Sounding (nRF54L15 applications), LE Audio/Auracast profile stacks, and BLE security. Higher analytical depth than vendor PR. Surfaced repeatedly across the bluetooth backfill sweep.",
      "technology": "bluetooth"
    },
    {
      "id": "audioxpress",
      "name": "audioXpress — Bluetooth audio / SIG releases",
      "url": "https://audioxpress.com/",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "bt-le-audio"
      ],
      "notes": "Added 2026-05-30 during the Jan-2026 backfill. Pro-audio trade publication; authoritative, prompt coverage of Bluetooth SIG Core-spec releases (6.2, 6.3) and the LE Audio / Auracast roadmap with engineering detail. Complements bluetooth-sig-news (which is Playwright-gated).",
      "technology": "bluetooth"
    },
    {
      "id": "nvd-bluetooth",
      "name": "NVD CVE API — Bluetooth keyword sweep",
      "url": "https://services.nvd.nist.gov/rest/json/cves/2.0?keywordSearch=bluetooth&pubStartDate={ISO}&pubEndDate={ISO}",
      "kind": "direct-api",
      "category": "industry",
      "topics_hint": [
        "bt-security"
      ],
      "notes": "Added 2026-12-29 (user-approved). Origin: three Zephyr host-stack advisories of 2026-12-28 were found only because the agent ran an ad-hoc NVD keyword query; no listed source covers CVE records. Plain GET, no key (verified 200 on 2026-12-29); window = the days since last_checked (NVD caps a window at 120 days); about 6 s between calls without an API key. Terms: bluetooth, then BlueZ and Zephyr only if the first is thin. Read each record and the assigner advisory it links (GitHub advisories via gh api) before writing. Group records published on the same date by the same assigner into one entry. Short records with no advisory behind them go to overflow, not to an entry. Summarise at claim level and never reproduce exploit steps. A window with no stack or controller record is a quiet day, not a failure. 2026-12-30 (user-approved): Linux kernel records (assigner kernel.org) are written as ONE entry per publication date, from the NVD record text, since git.kernel.org returns 403 to curl; the short-record-goes-to-overflow rule does not apply to them.",
      "technology": "bluetooth"
    },
    {
      "id": "uwb-state-of-market-weekly",
      "name": "UWB regulatory and market overviews (weekly)",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "uwb-ranging",
        "uwb-fi-ra"
      ],
      "notes": "Added 2026-12-15 (user-approved 11a). Origin: the Pozyx 'State of UWB going into 2027' overview (2026-12-15) summarised EU / China / US rules and shipment figures that no named source tracked. Overviews are revised in place, so read the page's dateModified and treat an unchanged revision as a duplicate.",
      "technology": "uwb"
    },
    {
      "id": "fcc-uwb-docket-26-245",
      "name": "FCC ET Docket 26-245 (UWB proposed rulemaking) — comment watch",
      "url": "https://www.fcc.gov/ecfs/search/docket-detail/26-245",
      "kind": "web-search",
      "category": "standards",
      "topics_hint": [
        "uwb-ranging"
      ],
      "notes": "2026-12-17 (user-approved 11a): cadence raised to daily until reply comments close on 2027-01-04, weekly after that until expiry, and the fetch recipe above added. Origin: three 12-02 comments (Wi-Fi Alliance, Apple, Cisco) were found 15 days late, and the fact-check could not read them until the PDFs were fetched through the browser. Added 2026-12-15 (user-approved 11a). Temporary watch: reply comments are due 2027-01-04. Look for substantive filings (chipset vendors, FiRa, CCC, UWB Alliance, automakers, Wi-Fi / 6 GHz interests) and for the FCC's own follow-up. Spectrum regulation is in scope (Step 4a); the docket is FCC, not IEEE 802. Disable after 2027-01-18 unless the FCC acts on the record. 2026-12-21 (user-approved): read the overflow filings listed in state.json run_environment before new ones; next in line are CTA, Commercial Drone Alliance and AUVSI, then ACT, Reflex Technologies, VitalThings, Arctic Sensing, the IDS Georadar petition, AlphaTheta and the AERPAW reply. 2026-12-22 (user-approved): pull ECFS filings in batches of 6 or fewer per foreground command (longer loops get auto-backgrounded after ~180 s); keep the PDFs in the scratch folder until the fact-check has read them, because the API key and document pages can be exhausted or blocked by the time Pass 1 runs (5 entries were held on 12-22 for this reason). Once the overflow filings are cleared, watch only the reply-comment list until 2027-01-04.",
      "technology": "uwb"
    },
    {
      "id": "fira-news",
      "name": "FiRa Consortium News",
      "url": "https://www.firaconsortium.org/about/news-events/member-news",
      "kind": "html",
      "category": "standards",
      "topics_hint": [
        "uwb-fi-ra",
        "uwb-ranging"
      ],
      "notes": "Official FiRa Consortium news — UWB application-layer standards and certification. 2026-12-30 (user-approved): URL updated to the page the old one redirects to; on 2026-12-30 it showed only reposted media coverage.",
      "technology": "uwb"
    },
    {
      "id": "ces-2027-uwb",
      "name": "CES 2027 UWB coverage (seasonal)",
      "url": "",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "uwb-ranging",
        "uwb-fi-ra"
      ],
      "notes": "Added 2026-12-21 (user-approved 11a). Seasonal query, same pattern as fira-plugfest-coverage. Questyle previewed UWB audio products for CES 2027, and UWB launches (tags, digital keys, audio, chipsets) cluster around the show. Verify each item's own date and that the product was actually shown or announced, not only previewed. Disable after expiry.",
      "technology": "uwb"
    },
    {
      "id": "arxiv-uwb",
      "name": "arxiv search listing — UWB (all categories, newest first)",
      "url": "https://arxiv.org/search/?query=UWB&searchtype=all&order=-announced_date_first&size=25",
      "kind": "html",
      "category": "academia",
      "topics_hint": [
        "uwb-ranging",
        "uwb-radar"
      ],
      "notes": "Changed 2026-08-15 (Step 11, user-approved) from a site:arxiv.org WebSearch to one WebFetch of the dated arxiv search listing: 2026 UWB papers land in cs.RO / cs.LG / eess.SP, not cs.NI, and three ingest-worthy items (2607.05449, 2607.15807) had sat unseen 4-6 weeks. Skip ids already in dedup_index; the listing is dated so the postprint guard is one glance. 2026-12-30 (user-approved): once a week also read the size=200 listing and filter it against dedup_index: the 25-row view misses in-window papers.",
      "technology": "uwb"
    },
    {
      "id": "arxiv-uwb-security",
      "name": "arxiv — UWB Security",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [
        "uwb-security"
      ],
      "notes": "2026-05-28: hit cf=3 (auto-skip) but KEPT ENABLED on rare/high-impact grounds. UWB-security papers are rare but consequential when they land (PR-RTT, Ghost Peak). Reset cf next time it produces.",
      "technology": "uwb"
    },
    {
      "id": "fira-consortium",
      "name": "FiRa Consortium",
      "kind": "web-search",
      "category": "standards",
      "topics_hint": [
        "uwb-fi-ra"
      ],
      "technology": "uwb"
    },
    {
      "id": "stmicro-uwb",
      "name": "STMicroelectronics UWB",
      "url": "https://newsroom.st.com/all-news",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "uwb-ranging",
        "uwb-radar",
        "uwb-fi-ra"
      ],
      "notes": "Added 2026-05-25. ST is a first-mover on IEEE 802.15.4ab silicon (ST64UWB, the first 4ab SoC with narrowband-assist + multi-millisecond ranging, launched Embedded World 2026). Newsroom is newsroom.st.com/all-news (per-item pages at /media-center/press-item.html). Watch for 4ab part numbers, sampling timelines, and automotive digital-key design wins. Use web-search query_hint as fallback if the newsroom listing is JS-gated.",
      "technology": "uwb"
    },
    {
      "id": "samsung-uwb",
      "name": "Samsung UWB",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "uwb-ranging"
      ],
      "notes": "2026-09-23 (user-approved 11b): workhorse exemption revoked after 2 hits in 17 exempted runs (09-04 to 09-23). Now follows the standard cf>=3 auto-skip with the weekly re-probe gate, like qorvo-uwb / nxp-uwb. Re-grant only if Samsung UWB news picks up (e.g. a new digital-key OEM wave).",
      "technology": "uwb"
    },
    {
      "id": "uwb-vendor-weekly",
      "name": "UWB chipset and device vendors (one combined weekly query)",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "uwb-ranging",
        "uwb-security",
        "uwb-fi-ra"
      ],
      "notes": "Replaces the separate qorvo-uwb, nxp-uwb, apple-uwb and ee-news-europe-uwb queries, each dry for 8 to 14 runs. One or two searches a week; keep only items with their own dated vendor or trade-press page. If a vendor starts producing again, split its query back out.",
      "technology": "uwb"
    },
    {
      "id": "uwb-digital-home-key-weekly",
      "name": "Digital home keys: phone wallets and Aliro locks (weekly query)",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "uwb-ranging",
        "uwb-security"
      ],
      "notes": "Added 2026-12-25 (user-approved). Origin: Google Wallet home keys launched 2026-11-11 and reached the KB six weeks later. One or two searches a week for wallet, phone and lock launches. Keep only items that name UWB (hands-free unlock); NFC-only locks are out of scope.",
      "technology": "uwb"
    },
    {
      "id": "carconnectivity-org-press",
      "name": "Car Connectivity Consortium press releases",
      "url": "https://carconnectivity.org/news/",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "uwb-ranging",
        "uwb-security"
      ],
      "notes": "The scout has read this page since autumn 2026 and kept a state record for it, but it was missing from this file. Digital Key releases, plugfests and certification news; most items are not UWB, so keep only those that are. curl with a browser User-Agent returns the listing. 2026-12-30 (user-approved): URL updated, /press-releases/ now redirects to /news/.",
      "technology": "uwb"
    },
    {
      "id": "wifi-now-spark",
      "name": "Wi-Fi NOW news blog (UWB items)",
      "url": "https://wifinowglobal.com/news-blog/",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "uwb-ranging",
        "uwb-fi-ra"
      ],
      "notes": "Read by the scout since 2026-09 (it produced the 2026-09-16 UWB deployment-economics entry) with a state record but no entry in this file. The WiFi scout reads the same listing for Wi-Fi items; here keep only UWB items, and skip roundups whose UWB news is already in the KB. curl with a browser User-Agent returns the listing; WebFetch gets 403.",
      "technology": "uwb"
    },
    {
      "id": "sparklink-alliance-home",
      "name": "星闪联盟官网 (SparkLink Alliance)",
      "url": "https://admin.sparklink.org.cn/api/new/dynamics?navId=33",
      "kind": "direct-api",
      "category": "standards",
      "topics_hint": [
        "nearlink-slb",
        "nearlink-sle"
      ],
      "notes": "Official SparkLink Alliance site via its JSON API (user-approved 2026-09-01 after 8 runs of proposing; the API produced 5 of the bin's last 10 entries). Fetch navId=33 (dynamics/news) AND navId=34 with a plain GET — no browser needed. Old browser-tier landing page: https://www.sparklink.org.cn/. 2026-12-17 (user-approved 11a): the list endpoints lag the detail endpoint, so also probe https://admin.sparklink.org.cn/api/new/dynamics/detail?id=<n> for every id from (highest id in the KB or state, plus 1) up to that id plus 25, with ~2 s spacing; keep the highest id that returned an item as `max_detail_id` in state.json. An empty or error body for an id is normal (unpublished or deleted). 2026-12-21 (user-approved 11a): watch nav_id 45 (Testing and Certification Group) and nav_id 67 (Security Group) items found by the detail probe; their meeting notices never reach the navId=33 list. Also fetch the navId=67 and navId=45 lists each run. Meeting bodies are often one base64 PNG: decode and read it. 2026-12-24 (user-approved): also watch nav_id 44 (Requirements and Standards Group) in the detail probe and fetch the navId=44 list each run; that group's meeting agendas appear there (the 16 December agenda, id 1038, was found only by the detail probe).",
      "technology": "nearlink"
    },
    {
      "id": "huawei-nearlink-news",
      "name": "Huawei NearLink News",
      "url": "https://consumer.huawei.com/cn/press/",
      "kind": "browser",
      "category": "industry",
      "topics_hint": [
        "nearlink-slb",
        "nearlink-automotive"
      ],
      "notes": "Huawei is the primary driver of NearLink. Press page for product announcements (Kirin 星闪, digital car key, etc.). JS-rendered.",
      "technology": "nearlink"
    },
    {
      "id": "nearlink-academic",
      "name": "NearLink / SparkLink peer-reviewed papers (OpenAlex probe)",
      "url": "https://api.openalex.org/works?search=NearLink%20OR%20SparkLink%20OR%20%E6%98%9F%E9%97%AA&filter=from_publication_date:{since}&sort=publication_date:desc&per-page=50",
      "kind": "direct-api",
      "category": "academia",
      "topics_hint": [
        "nearlink-slb",
        "nearlink-sle",
        "nearlink-coexistence"
      ],
      "notes": "Named probe = OpenAlex (user-approved 2026-12-11): plain curl GET, no key; set {since} to the last probe date minus 14 days. Returns venue, publication_date and a reconstructable abstract (abstract_inverted_index), so date_published and venue are verifiable without opening gated IEEE/ACM pages; DOI goes in url. Run the three terms separately if the OR query returns noise. The query_hint web search stays as a secondary sweep. Replaces the structurally dead arxiv-nearlink channel. Source of most NearLink academic yield since 2026-08-19 (state.json history). FALLBACK (user-approved 2026-12-14): when OpenAlex anonymous search times out or reports 'search paused', query Crossref instead - https://api.crossref.org/works?query=SparkLink&filter=from-pub-date:{since}&sort=issued&order=desc (repeat for NearLink, 星闪); Crossref gives DOI, online date, venue and often the abstract.",
      "technology": "nearlink"
    },
    {
      "id": "huawei-security-bulletin",
      "name": "Huawei consumer security bulletins — NearLink / SparkLink rows (monthly)",
      "url": "https://consumer.huawei.com/en/support/bulletin/{yyyy}/{m}/",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "nearlink-sle",
        "nearlink-slb"
      ],
      "notes": "Added 2026-12-15 (user-approved 11a). Fetch the current and previous month's bulletin with curl and filter rows for NearLink / SparkLink / 星闪. Origin: the 2026-12-15 run found CVE-2025-54647/54648 (SSAP out-of-bounds read, Aug 2025 bulletin) 497 days late; no source watched the bulletins. Most months have no NearLink row; a dry month is expected and must not bump consecutive_failures. Cross-check scores against NVD.",
      "technology": "nearlink"
    },
    {
      "id": "nearlink-en-trade-press",
      "name": "English trade press on NearLink devices and audio (TechTimes, audioxpress, Notebookcheck, GSMArena)",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "nearlink-sle",
        "nearlink-slb"
      ],
      "notes": "Added 2026-12-15 (user-approved 11a). Both NearLink entries of 2026-12-15 (TechTimes 2026-11-22, audioxpress 2026-04-16) came from outlets no named source covered. English analyst pieces often tabulate the device matrix and codec numbers with links back to Huawei. Apply the news-freshness guard: these outlets resurface older pieces.",
      "technology": "nearlink"
    },
    {
      "id": "huawei-nearlink",
      "name": "Huawei NearLink",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "nearlink-slb",
        "nearlink-automotive"
      ],
      "technology": "nearlink"
    },
    {
      "id": "sparklink-alliance",
      "name": "星闪联盟 (SparkLink Alliance)",
      "kind": "web-search",
      "category": "standards",
      "topics_hint": [
        "nearlink-slb",
        "nearlink-sle"
      ],
      "technology": "nearlink"
    },
    {
      "id": "nearlink-automotive",
      "name": "NearLink Automotive",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "nearlink-automotive"
      ],
      "notes": "2026-05-28: hit cf=3 (auto-skip) but KEPT ENABLED on lower cadence. Car-key content is fully captured by the 2026-05-24 entry; post-rollout lull. Next genuine milestone expected when wireless BMS (无线电池管理) or a new vehicle brand launches a SparkLink key. Reset cf when that lands.",
      "technology": "nearlink"
    },
    {
      "id": "nearlink-coexistence",
      "name": "NearLink Coexistence",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [
        "nearlink-coexistence"
      ],
      "technology": "nearlink"
    },
    {
      "id": "huawei-kirin",
      "name": "Huawei Kirin NearLink",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "nearlink-slb"
      ],
      "technology": "nearlink"
    },
    {
      "id": "cn-tech-nearlink",
      "name": "Chinese Tech News — NearLink",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "nearlink-sle",
        "nearlink-automotive"
      ],
      "technology": "nearlink"
    },
    {
      "id": "ithome-huawei-nearlink-adaptation-lists",
      "name": "IT之家 — Huawei official NearLink compatibility / adaptation lists",
      "url": "https://www.ithome.com/",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "nearlink-sle"
      ],
      "notes": "Added 2026-12-22 (user-approved). Huawei publishes device-matrix lists (phones, tablets, routers, watches, peripherals) of which models support which NearLink features, and IT之家 reports each update; the phone list (05-03) and the tablet list (07-05) were missing from the KB for months. Search in ZH and EN, follow to Huawei's own page where linked. Tables use multi-row headers: curl the raw HTML and read colspan/rowspan before copying per-column support marks, because WebFetch summaries mis-assign sub-columns. If two secondary write-ups disagree on the model list, use neither and go to the primary page. 2026-12-30 (user-approved): also read Huawei's own phone NearLink list page https://consumer.huawei.com/cn/support/content/zh-cn16074557/ each week (plain curl works, header rows included) and compare its rows and columns with the latest list entry in the KB; the page shows no date, so state the day it was read.",
      "technology": "nearlink"
    },
    {
      "id": "comentropy-home",
      "name": "通信熵 comentropy.org.cn — home page (reposts of alliance recaps)",
      "url": "https://www.comentropy.org.cn/",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "nearlink-sle",
        "nearlink-slb"
      ],
      "notes": "Added 2026-12-29 (user-approved). Origin: the Dali embodied-agent conference recap (post 34808) appeared here and never reached the alliance site lists. Plain curl with a browser User-Agent (verified 200 on 2026-12-29). Read the home page list for 星闪 / SparkLink items newer than last_checked. Posts are reposts of alliance WeChat articles: attribute claims to the alliance or the speaker, and prefer the alliance page as url when one exists.",
      "technology": "nearlink"
    },
    {
      "id": "nearlink-news-tag-pages",
      "name": "MyDrivers and IT之家 — 星闪 tag pages",
      "url": "https://news.mydrivers.com/tag/xingshan.htm",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "nearlink-sle",
        "nearlink-slb"
      ],
      "notes": "Added 2026-12-29 (user-approved; proposed on 12-28 and again on 12-29). Origin: the MyDrivers tag page surfaced the 12-29 audio-chip item that the keyword searches missed. Plain curl with a browser User-Agent (both verified 200 on 2026-12-29; the IT之家 address redirects to its /tags/ form). Dated lists: read items newer than last_checked, then the article itself. These are secondary reports: go to the vendor or alliance page where one is linked, and when two write-ups disagree use neither. The weekly ithome-huawei-nearlink-adaptation-lists source keeps its own search.",
      "technology": "nearlink"
    },
    {
      "id": "arxiv-distributed-llm-inference",
      "name": "arxiv search listing — distributed / collaborative LLM inference across devices",
      "url": "https://arxiv.org/search/?query=%22LLM+inference%22+AND+%28distributed+OR+collaborative%29+AND+%28edge+OR+mobile+OR+devices%29&searchtype=all&abstracts=show&order=-announced_date_first&size=50",
      "kind": "html",
      "category": "academia",
      "topics_hint": [
        "distributed-inference",
        "compute-offloading"
      ],
      "notes": "Added 2026-12-30 (domain narrowed to AI inference offloading over WLAN / short-range links). Core listing: one model across several phones, laptops or edge boxes; sharding; layer placement under memory limits. Datacentre-only serving papers are drops. Tested 2026-12-30: 48 results, on target.",
      "technology": "edge-ai"
    },
    {
      "id": "arxiv-llm-over-wifi",
      "name": "arxiv search listing — LLM / VLM workloads over Wi-Fi",
      "url": "https://arxiv.org/search/?query=LLM+Wi-Fi+inference&searchtype=all&abstracts=show&order=-announced_date_first&size=50",
      "kind": "html",
      "category": "academia",
      "topics_hint": [
        "edge-ai-networking",
        "compute-offloading",
        "offload-energy"
      ],
      "notes": "Added 2026-12-30 (domain narrowed to AI inference offloading over WLAN / short-range links). Anything measuring or designing LLM / VLM inference over a WLAN. Papers that use an LLM to manage Wi-Fi route to the WiFi scout. Query form untested 2026-12-30 (bracketed forms returned nothing): tune on first run and record the working form here. 2026-12-30 (user-approved): works as written but returned only 4 results, so weekly. Also run the API query abs:'Wi-Fi' AND (abs:LLM OR abs:'language model') on export.arxiv.org/api/query.",
      "technology": "edge-ai"
    },
    {
      "id": "arxiv-kv-cache-transfer",
      "name": "arxiv search listing — KV-cache migration / transfer / handover",
      "url": "https://arxiv.org/search/?query=%22KV+cache%22+AND+%28migration+OR+handover+OR+transfer+OR+edge+OR+device%29&searchtype=all&abstracts=show&order=-announced_date_first&size=50",
      "kind": "html",
      "category": "academia",
      "topics_hint": [
        "session-continuity",
        "compute-offloading"
      ],
      "notes": "Added 2026-12-30 (domain narrowed to AI inference offloading over WLAN / short-range links). Session state across nodes: migration versus re-prefill, compression, handover. Single-machine cache-eviction papers are drops. Tested 2026-12-30: 55 results, on target.",
      "technology": "edge-ai"
    },
    {
      "id": "arxiv-speculative-decoding-edge",
      "name": "arxiv search listing — device-edge speculative decoding and model routing",
      "url": "https://arxiv.org/search/?query=%22speculative+decoding%22+AND+%28edge+OR+device+OR+cloud%29&searchtype=all&abstracts=show&order=-announced_date_first&size=50",
      "kind": "html",
      "category": "academia",
      "topics_hint": [
        "compute-offloading"
      ],
      "notes": "Added 2026-12-30 (domain narrowed to AI inference offloading over WLAN / short-range links). Collaboration modes between a small local model and a larger remote one, with the link in the evaluation. Tested 2026-12-30: 85 results, some single-machine papers to drop.",
      "technology": "edge-ai"
    },
    {
      "id": "arxiv-ai-traffic-qos",
      "name": "arxiv search listing — LLM / agent traffic characterisation and QoS",
      "url": "https://arxiv.org/search/?query=LLM+network+traffic+measurement&searchtype=all&abstracts=show&order=-announced_date_first&size=50",
      "kind": "html",
      "category": "academia",
      "topics_hint": [
        "edge-ai-networking"
      ],
      "notes": "Added 2026-12-30 (domain narrowed to AI inference offloading over WLAN / short-range links). Traffic models, traces, TTFT / per-token objectives, tail latency, QoE metrics for inference sessions. Query form untested 2026-12-30: tune on first run. arXiv simple search fails on quoted phrases inside brackets and on a leading bracket. 2026-12-30 (user-approved): query broadened from LLM traffic wireless measurement (2 results on the first run) to LLM network traffic measurement. Tested 2026-12-30 through Playwright: 34 results, mixed, so judge by abstract. API alternative: all:LLM AND (all:'network traffic' OR all:'traffic characterization' OR all:'traffic model').",
      "technology": "edge-ai"
    },
    {
      "id": "arxiv-on-device-llm-provider",
      "name": "arxiv search listing — on-device LLM runtime capacity on phones and laptops",
      "url": "https://arxiv.org/search/?query=%22on-device+LLM%22+AND+%28memory+OR+energy+OR+smartphone+OR+latency%29&searchtype=all&abstracts=show&order=-announced_date_first&size=50",
      "kind": "html",
      "category": "academia",
      "topics_hint": [
        "on-device-inference",
        "offload-energy"
      ],
      "notes": "Added 2026-12-30 (domain narrowed to AI inference offloading over WLAN / short-range links). Readmitted on-device material, only where it sets what a device can offer as a provider: memory mapping, storage paging, GPU / NPU offload limits, energy per token. New chips and compression methods alone are drops. Tested 2026-12-30: 47 results.",
      "technology": "edge-ai"
    },
    {
      "id": "arxiv-glasses-wearable-offload",
      "name": "arxiv search listing — smart glasses / wearable AI offload",
      "url": "https://arxiv.org/search/?query=%22smart+glasses%22+AND+%28offloading+OR+VLM+OR+LLM+OR+latency%29&searchtype=all&abstracts=show&order=-announced_date_first&size=50",
      "kind": "html",
      "category": "academia",
      "topics_hint": [
        "wearable-offload",
        "offload-energy"
      ],
      "notes": "Added 2026-12-30 (domain narrowed to AI inference offloading over WLAN / short-range links). End-to-end glasses and wearable systems that send AI work to a phone, host or cloud. Tested 2026-12-30: 7 results.",
      "technology": "edge-ai"
    },
    {
      "id": "arxiv-compute-discovery-agents",
      "name": "arxiv search listing — inference provider selection, routing and compute discovery",
      "url": "https://arxiv.org/search/?query=LLM+inference+provider+selection+edge&searchtype=all&abstracts=show&order=-announced_date_first&size=50",
      "kind": "html",
      "category": "academia",
      "topics_hint": [
        "compute-discovery",
        "edge-ai-networking"
      ],
      "notes": "Added 2026-12-30 (domain narrowed to AI inference offloading over WLAN / short-range links). How compute or agents are advertised and selected; MCP / A2A discovery cost on local networks; compute-aware routing. Tested 2026-12-30: 6 results, half off-topic. 2026-12-30 (user-approved): query changed from agent discovery (nothing useful) to inference provider selection. Tested 2026-12-30 through Playwright: 20 results, a few on model routing and KV-cache management; still noisy, keep tuning.",
      "technology": "edge-ai"
    },
    {
      "id": "arxiv-offload-security",
      "name": "arxiv search listing — security and privacy of offloaded inference",
      "url": "https://arxiv.org/search/?query=%22LLM+inference%22+AND+%28attestation+OR+verifiable%29&searchtype=all&abstracts=show&order=-announced_date_first&size=50",
      "kind": "html",
      "category": "academia",
      "topics_hint": [
        "offload-security"
      ],
      "notes": "Added 2026-12-30 (domain narrowed to AI inference offloading over WLAN / short-range links). Provider attestation, proof of execution, token-stream side channels. Keep only with a remote-execution setting. Query form untested 2026-12-30: tune on first run.",
      "technology": "edge-ai"
    },
    {
      "id": "arxiv-split-inference-wireless",
      "name": "arxiv search listing — split / collaborative inference over wireless",
      "url": "https://arxiv.org/search/?query=split+inference+wireless&searchtype=all&order=-announced_date_first&size=25",
      "kind": "html",
      "category": "academia",
      "topics_hint": [
        "compute-offloading",
        "distributed-inference"
      ],
      "notes": "Added 2026-11-05. Successor to the retired arxiv-on-device-llm as the highest-volume listing. Prefer papers measured over a real Wi-Fi/BT/5G link; simulated-link papers are fine but must be labelled as such in the entry.",
      "technology": "edge-ai"
    },
    {
      "id": "arxiv-edge-inference-systems",
      "name": "arxiv search listing — wireless edge inference systems",
      "url": "https://arxiv.org/search/?query=wireless+edge+inference&searchtype=all&order=-announced_date_first&size=25",
      "kind": "html",
      "category": "academia",
      "topics_hint": [
        "compute-offloading",
        "edge-ai-networking",
        "home-edge-ai"
      ],
      "notes": "2026-11-05: query narrowed from 'edge inference' to 'wireless edge inference' — the old query was dominated by on-device compute papers that now fail the gate.",
      "technology": "edge-ai"
    },
    {
      "id": "arxiv-cs-dc-recent",
      "name": "arxiv cs.DC /recent — distributed & edge computing",
      "url": "https://arxiv.org/list/cs.DC/recent?skip=0&show=2000",
      "kind": "html",
      "category": "academia",
      "topics_hint": [
        "distributed-inference",
        "compute-offloading",
        "on-device-inference"
      ],
      "notes": "2026-12-30: now a primary listing. Shortlist distributed / collaborative LLM inference on phones, laptops and edge boxes, model sharding, KV-cache transfer, heterogeneous device clusters, on-device runtime memory behaviour. cs.DC is dominated by HPC and datacentre work. 2026-11-05: ask the fetch only for papers whose title/abstract names a wireless link, mobile/MEC edge, or a bandwidth-constrained device–edge hop. 2026-12-07 (user-approved): part of the every-run /recent sweep (SKILL.md Workflow step 2a); SKIP-EXEMPT, never auto-skip on cf>=3.",
      "technology": "edge-ai"
    },
    {
      "id": "arxiv-cs-ni-recent",
      "name": "arxiv cs.NI /recent — networking & internet architecture",
      "url": "https://arxiv.org/list/cs.NI/recent?skip=0&show=2000",
      "kind": "html",
      "category": "academia",
      "topics_hint": [
        "edge-ai-networking",
        "compute-offloading",
        "compute-discovery",
        "session-continuity"
      ],
      "notes": "2026-12-30: shortlist titles pairing LLM / VLM / agent / inference / token with a network, WLAN, roaming, traffic or QoS term; skip vehicular / UAV / satellite / MEC task-offloading RL. Added 2026-12-07 (user-approved). Part of the every-run /recent sweep (SKILL.md Workflow step 2a). Offloading, MEC and edge-cloud scheduling papers are filed here without matching the search listings' phrases (AeroGLIDER 2611.36975). The WiFi scout reads the same listing for Wi-Fi; judge it here only for the wireless-link gate. SKIP-EXEMPT: never auto-skip on cf>=3.",
      "technology": "edge-ai"
    },
    {
      "id": "arxiv-cs-ai-recent",
      "name": "arxiv cs.AI /recent — artificial intelligence (keyword check)",
      "url": "https://arxiv.org/list/cs.AI/recent?skip=0&show=2000",
      "kind": "html",
      "category": "academia",
      "topics_hint": [
        "compute-offloading",
        "distributed-inference",
        "edge-ai-networking"
      ],
      "notes": "Added 2026-12-08 (user-approved). Part of the every-run /recent sweep (SKILL.md Workflow step 2a). KEYWORD CHECK ONLY: about 1,650 papers a week, so curl the page and filter titles with the pattern in step 2a; never read the whole listing into context. SKIP-EXEMPT: never auto-skip on cf>=3.",
      "technology": "edge-ai"
    },
    {
      "id": "arxiv-cs-cl-recent",
      "name": "arxiv cs.CL /recent — computation & language (keyword check)",
      "url": "https://arxiv.org/list/cs.CL/recent?skip=0&show=2000",
      "kind": "html",
      "category": "academia",
      "topics_hint": [
        "distributed-inference",
        "compute-offloading",
        "on-device-inference"
      ],
      "notes": "Added 2026-12-30. KEYWORD CHECK ONLY (large listing): curl and filter titles with the step 2a pattern. LLM-serving papers about device-edge collaboration, speculative decoding and KV-cache sharing are filed here without any networking word.",
      "technology": "edge-ai"
    },
    {
      "id": "arxiv-eess-sy-recent",
      "name": "arxiv eess.SY /recent — systems & control",
      "url": "https://arxiv.org/list/eess.SY/recent?skip=0&show=2000",
      "kind": "html",
      "category": "academia",
      "topics_hint": [
        "edge-ai-networking",
        "compute-offloading"
      ],
      "notes": "Added 2026-12-25 (user-approved). Part of the every-run /recent sweep (SKILL.md Workflow step 2a). Read by title (196 papers in the 21-25 December listing). Origin: WiFetch (2612.40395) is listed here and reached this scout only through the WiFi scout. Most of the listing is power systems and pure control theory: take only papers that compute over a wireless link. SKIP-EXEMPT: never auto-skip on cf>=3.",
      "technology": "edge-ai"
    },
    {
      "id": "arxiv-eess-iv-recent",
      "name": "arxiv eess.IV /recent — image & video processing",
      "url": "https://arxiv.org/list/eess.IV/recent?skip=0&show=2000",
      "kind": "html",
      "category": "academia",
      "topics_hint": [
        "compute-offloading",
        "wearable-offload"
      ],
      "notes": "2026-12-30: keep only device-edge video / VLM inference systems; drop semantic coding. Added 2026-12-07 (user-approved). Part of the every-run /recent sweep (SKILL.md Workflow step 2a). Device-edge-cloud video generation, streaming and analytics over constrained links. Most of the listing is medical imaging and codecs: take only titles naming edge, cloud, device, streaming, bandwidth, wireless or split. SKIP-EXEMPT: never auto-skip on cf>=3.",
      "technology": "edge-ai"
    },
    {
      "id": "arxiv-cs-ro-recent",
      "name": "arxiv cs.RO /recent — robotics (keyword check)",
      "url": "https://arxiv.org/list/cs.RO/recent?skip=0&show=2000",
      "kind": "html",
      "category": "academia",
      "topics_hint": [
        "compute-offloading"
      ],
      "notes": "2026-12-30: lower priority. Keep a robot paper only when the model is VLM / VLA class and the split or offload over Wi-Fi or a measured link is the contribution. Added 2026-12-08 (user-approved). Part of the every-run /recent sweep (SKILL.md Workflow step 2a). KEYWORD CHECK ONLY: about 700 papers a week, so curl and filter titles with the pattern in step 2a. Cloud- or edge-assisted robot policies whose design depends on link delay. SKIP-EXEMPT: never auto-skip on cf>=3.",
      "technology": "edge-ai"
    },
    {
      "id": "mobile-systems-venues",
      "name": "MobiSys / MobiCom / SenSys / INFOCOM / NSDI — wireless edge compute papers",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [
        "distributed-inference",
        "wearable-offload",
        "on-device-inference",
        "home-edge-ai"
      ],
      "notes": "Seasonal. Measurement-grade systems work over real links (phone ↔ glasses, AP-hosted compute) lands here. Camera-ready preprints appear 1-2 months before each conference — bump to daily around MobiSys (June), MobiCom (autumn), SenSys (November). 2026-11-05: on-device-only papers from these venues now fail the gate.",
      "technology": "edge-ai"
    },
    {
      "id": "ieee-comsoc-venues",
      "name": "IEEE ComSoc venues — JSAC / TWC / TMC / INFOCOM / ICC (integrated communication & computation)",
      "kind": "web-search",
      "category": "academia",
      "topics_hint": [
        "compute-offloading",
        "edge-ai-networking",
        "session-continuity"
      ],
      "notes": "Added 2026-11-05. The 通算一体 literature is published here first as special issues and calls (JSAC/TWC special issues on communication–computation integration, INFOCOM accepted papers). Many have arxiv versions — dedupe by title before writing; a special-issue call itself is not an entry.",
      "technology": "edge-ai"
    },
    {
      "id": "distributed-inference-projects",
      "name": "Open-source distributed / local-cluster inference projects (prima.cpp, exo, llama.cpp RPC, distributed-llama, Petals)",
      "url": "https://api.github.com/repos/{owner}/{repo}/releases?per_page=5",
      "kind": "direct-api",
      "category": "industry",
      "topics_hint": [
        "distributed-inference",
        "on-device-inference",
        "compute-discovery"
      ],
      "notes": "Added 2026-12-30, untested. Repos to poll: Lizonghang/prima.cpp, exo-explore/exo, b4rtaz/distributed-llama, bigscience-workshop/petals; for ggml-org/llama.cpp use web search (its releases are per-commit builds). Fall back to /commits or /tags when a repo publishes no releases. Ingest a release or write-up only when it changes what a multi-device ring can do (new device class, scheduler, memory handling, measured tokens per second across devices). Routine version bumps are drops. 2026-12-30 (user-approved): poll OpenCPIL/prima.cpp, not Lizonghang/prima.cpp (Not Found on 2026-12-30; the new repo answered 200).",
      "technology": "edge-ai"
    },
    {
      "id": "phone-llm-runtimes",
      "name": "Phone / laptop LLM runtimes as providers (MNN, MLC, ExecuTorch, LiteRT, HarmonyOS, Core ML)",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "on-device-inference",
        "offload-energy"
      ],
      "notes": "Added 2026-12-30. Provider-capacity angle only: how large a model a phone or laptop can host, memory and storage behaviour, OS limits on background compute, measured tokens per second and energy. Launch announcements with only TOPS figures are drops.",
      "technology": "edge-ai"
    },
    {
      "id": "wifi-vendor-ai-offload",
      "name": "Wi-Fi chip and AP vendors — AI offload and AI-traffic features in products",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "home-edge-ai",
        "edge-ai-networking",
        "compute-discovery"
      ],
      "notes": "Added 2026-12-30. Product and white-paper material on AP-side compute for client AI workloads and on handling AI traffic. A change to a Wi-Fi mechanism routes to the WiFi scout; standardization documents are out of scope.",
      "technology": "edge-ai"
    },
    {
      "id": "wearable-split-compute",
      "name": "Phone ↔ wearable split compute (smart glasses, earbuds, watches)",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "wearable-offload",
        "offload-energy"
      ],
      "notes": "Added 2026-11-05 — the most short-range-specific line in the domain: wearables that tether their AI compute to a phone over Wi-Fi / Bluetooth (or UWB/NearLink). Keep items that state what runs where and over which link; a feature-list refresh is a drop.",
      "technology": "edge-ai"
    },
    {
      "id": "home-gateway-edge-compute",
      "name": "Wi-Fi routers / mesh / FTTR / CPE gateways as compute nodes",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "home-edge-ai",
        "compute-discovery"
      ],
      "notes": "User-requested 2026-08-28 and now central to the domain: the wireless box as the compute node. Covers AI-capable CPE silicon (Qualcomm Dragonwing / Networking Pro, Broadcom, MediaTek Filogic with NPU), router vendors adding on-box inference, FTTR gateways. A finding about the Wi-Fi mechanism itself routes to wifi_research_scout — this source is for the compute story on the box.",
      "technology": "edge-ai"
    },
    {
      "id": "qualcomm-on-device-ai",
      "name": "Qualcomm — distributed AI across connected devices / Dragonwing gateways",
      "url": "https://www.qualcomm.com/news/releases",
      "kind": "html",
      "category": "industry",
      "topics_hint": [
        "wearable-offload",
        "home-edge-ai",
        "compute-offloading"
      ],
      "notes": "2026-11-05: re-targeted from NPU/AI-PC launches (now out of scope) to Qualcomm's cross-device AI (phone ↔ glasses/PC split over Wi-Fi/BT) and gateway compute. Snapdragon NPU launches are drops unless the announcement is about splitting work across a link.",
      "technology": "edge-ai"
    },
    {
      "id": "huawei-edge-ai",
      "name": "Huawei — 通算一体 / 星闪+AI / 端云协同",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "distributed-inference",
        "home-edge-ai",
        "compute-discovery"
      ],
      "notes": "2026-11-05: re-targeted from Ascend/端侧大模型 to Huawei's communication–computing integration material (通算一体 white papers, 星闪/Wi-Fi + AI cross-device collaboration, router/FTTR compute). Chinese first; cross-check HDC announcements against the landing-confirmation guard. 2026-12-15 (user-approved 11b review): cadence set to weekly. Dry since the 11-05 re-scope (cf 4); kept because Chinese 通算一体 and MEC material is published in bursts around white-paper and plenary dates. Disable if still dry at the 2027-01-15 review.",
      "technology": "edge-ai"
    },
    {
      "id": "cn-on-device-ai",
      "name": "中文 通算一体 / 无线边缘计算 产业动态",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "wearable-offload",
        "home-edge-ai",
        "distributed-inference"
      ],
      "notes": "2026-11-05: re-targeted from 端侧大模型 to Chinese communication–computing integration news (router/FTTR compute, phone ↔ wearable AI collaboration, 星闪 + AI). Apply the year-disambiguation clause rigorously — Chinese sources routinely write dates without a year. 2026-12-15 (user-approved 11b review): cadence set to weekly. Dry since the 11-05 re-scope (cf 4); kept because Chinese 通算一体 and MEC material is published in bursts around white-paper and plenary dates. Disable if still dry at the 2027-01-15 review.",
      "technology": "edge-ai"
    },
    {
      "id": "operator-computing-network",
      "name": "Operators & industry bodies — 算力网络 / 通算融合 (China Mobile, IMT-2030 推进组, CCSA)",
      "kind": "web-search",
      "category": "industry",
      "topics_hint": [
        "compute-discovery",
        "edge-ai-networking"
      ],
      "notes": "Added 2026-11-05. Where the 通算一体 term itself is defined and pushed (operator white papers, IMT-2030 推进组 reports, CCSA study items). Ingest documents with technical content; conference-keynote slogans are drops. Pure wide-area 算力网络 (datacentre interconnect) with no wireless access angle is a drop; RAN-side items route to cellular.",
      "technology": "edge-ai"
    },
    {
      "id": "sdo-neighbours",
      "name": "Neighbouring standards work outside IEEE 802 (3GPP split AI/ML, IETF CATS, Wi-Fi Alliance, WBA, CCSA)",
      "kind": "web-search",
      "category": "standards",
      "topics_hint": [
        "compute-discovery",
        "edge-ai-networking",
        "session-continuity"
      ],
      "notes": "Added 2026-12-30; replaces etsi-mec-ai. IEEE 802 documents stay out of scope (wifi_research_scout Step 4a) — never fetch or summarise them here. Ingest a published specification, report or adopted draft with technical content; meeting chatter is a drop.",
      "technology": "edge-ai"
    }
  ]
};
