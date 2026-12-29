---
id: 2026-12-29_mediatek-dec-bulletin-wlan-cves-ap-chipsets
date_published: 2026-12-07
date_found: 2026-12-29
type: industry-news
technology: wifi
title_en: "MediaTek's December 2026 security bulletin, updated 28 December, lists 35 wlan vulnerabilities, 19 rated High"
title_zh: "联发科 2026 年 12 月安全公告（12 月 28 日更新）列出 35 个 wlan 漏洞，其中 19 个为高危"
url: "https://www.mediatek.com/product-security-bulletin/December-2026"
source_quality: full
topics: [MediaTek, CVE, router-security, wlan, security advisory, CVE-2027-20593, CVE-2027-20602]
topic_primary: security-privacy
topics_secondary: []
novelty_score: 3
cover: "assets/2026-12-29_mediatek-dec-bulletin-wlan-cves-ap-chipsets/cover.png"
cover_kind: screenshot
---

## Summary (EN)
MediaTek's December 2026 Product Security Bulletin was published on 7 December and updated twice: version 2.0 (18 December) added CVE-2027-20593 through CVE-2027-20601, and version 2.1 (28 December) added CVE-2027-20602 through CVE-2027-20604. The page as read on 29 December has 35 entries with subcomponent "wlan": 19 rated High and 16 Medium, all with report source "External".

All 12 of the later additions are wlan entries that name MT7981 and/or MT7986 among the affected chipsets. Two are High, CVE-2027-20593 and CVE-2027-20602, both classed CWE-288 (authentication bypass using an alternate path or channel) and described as possible permission bypasses. The other ten are Medium, with classes that include weak random number generation (CWE-338), nonce or key-pair reuse (CWE-323), missing authentication for a critical function (CWE-306), NULL pointer dereference (CWE-476) and incorrect authorization (CWE-863).

The NVD records for the three 28 December additions, published by MediaTek as assigner, say the issues could lead to proximal/adjacent escalation of privilege (CVE-2027-20602) or denial of service (CVE-2027-20603 and -20604), with no additional execution privileges and no user interaction needed.

MediaTek states that device makers were notified of all issues and patches at least two months before publication and that it is not aware of active exploitation. This entry reports the vendor's statements only; it has not been independently confirmed, and it does not say which shipping products carry the fixes.

## Summary (ZH)
联发科 2026 年 12 月产品安全公告于 12 月 7 日发布，之后更新两次：2.0 版（12 月 18 日）新增 CVE-2027-20593 至 CVE-2027-20601，2.1 版（12 月 28 日）新增 CVE-2027-20602 至 CVE-2027-20604。12 月 29 日读取的页面中，子组件为 “wlan” 的条目共 35 个：19 个高危、16 个中危，报告来源均为 “External”。

后续新增的 12 项全部是 wlan 条目，受影响芯片中包含 MT7981 和/或 MT7986。其中两项为高危：CVE-2027-20593 与 CVE-2027-20602，均归类为 CWE-288（经替代路径或通道绕过认证），描述为可能的权限绕过。其余十项为中危，类别包括弱随机数生成（CWE-338）、Nonce 或密钥对重用（CWE-323）、关键功能缺少认证（CWE-306）、空指针解引用（CWE-476）和授权不当（CWE-863）。

12 月 28 日新增的三项在 NVD 上的记录（由联发科作为编号机构发布）称：这些问题可能导致邻近/相邻网络范围内的权限提升（CVE-2027-20602）或拒绝服务（CVE-2027-20603、-20604），无需额外执行权限，也无需用户交互。

联发科表示，所有问题及补丁在公开前至少两个月已通知设备厂商，且目前未发现在野利用。本条目仅转述厂商说法，未经独立确认，也未说明哪些在售产品已包含修复。

## Key technical points (EN)
- 18 of the 35 wlan entries name MT7915, MT7916, MT7981 or MT7986 among the affected chipsets (8 High, 10 Medium).
- CVE-2027-20593 lists MT7613, MT7615, MT7629, MT7915, MT7916, MT7981, MT7986, MT7990, MT7992 and MT7996.
- CVE-2027-20602 lists MT7615, MT7915, MT7916, MT7981, MT7986, MT7990, MT7992 and MT7996.
- Other High wlan entries list MT7902, MT7920, MT7921, MT7922, MT7925 and MT7927; their classes include stack and heap buffer overflows and race conditions.
- The same bulletin lists CVE-2026-79062 (heap-based buffer overflow, High, wlan).

## Key technical points (ZH)
- 35 个 wlan 条目中，18 个的受影响芯片包含 MT7915、MT7916、MT7981 或 MT7986（8 个高危、10 个中危）。
- CVE-2027-20593 列出 MT7613、MT7615、MT7629、MT7915、MT7916、MT7981、MT7986、MT7990、MT7992、MT7996。
- CVE-2027-20602 列出 MT7615、MT7915、MT7916、MT7981、MT7986、MT7990、MT7992、MT7996。
- 另有高危 wlan 条目列出 MT7902、MT7920、MT7921、MT7922、MT7925、MT7927，类别包括栈/堆缓冲区溢出与竞争条件。
- 同一公告还列出 CVE-2026-79062（堆缓冲区溢出，高危，wlan）。

## Why it matters / what's new (EN)
The KB already covers CVE-2026-79062 through TP-Link's advisory (`2026-12-22_tplink-advisory-mediatek-wifi-ap-driver-fragment-reassembly-cve-2026-79062`) and independent reports on MediaTek's mt_wifi driver (`2026-12-15_saenguine-mediatek-mt-wifi-driver-wpa3-auth-bypass-report`, `2026-12-24_mt-wifi-followup-glinet-4-11-5-fix-residual-flaws`). This entry adds the chipset vendor's own bulletin, including the 18 and 28 December additions. The bulletin's wlan entries do not name mt_wifi, so no link to those reports is asserted.

## Why it matters / what's new (ZH)
知识库此前通过 TP-Link 公告收录了 CVE-2026-79062（`2026-12-22_tplink-advisory-mediatek-wifi-ap-driver-fragment-reassembly-cve-2026-79062`），并收录了针对联发科 mt_wifi 驱动的独立报告（`2026-12-15_saenguine-mediatek-mt-wifi-driver-wpa3-auth-bypass-report`、`2026-12-24_mt-wifi-followup-glinet-4-11-5-fix-residual-flaws`）。本条补充芯片厂商自身的公告，含 12 月 18 日与 28 日的新增项。公告的 wlan 条目未提及 mt_wifi，因此本条不认定两者有对应关系。

## Images
None.
