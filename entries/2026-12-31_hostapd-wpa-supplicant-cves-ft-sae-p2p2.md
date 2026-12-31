---
id: 2026-12-31_hostapd-wpa-supplicant-cves-ft-sae-p2p2
date_published: 2026-12-30
date_found: 2026-12-31
type: industry-news
technology: wifi
title_en: "Three more hostapd and wpa_supplicant CVEs on 30 December, including an FT-SAE authentication bypass"
title_zh: "12 月 30 日又公布三个 hostapd 与 wpa_supplicant CVE，其中一个为 FT-SAE 认证绕过"
url: "https://www.vulncheck.com/advisories/hostapd-2.7-through-2.12.2-authentication-bypass-via-spoofed-sae-commit-and-ft-sae"
source_quality: full
topics: [hostapd, wpa_supplicant, CVE, FT, SAE, P2P, vulnerability-report]
topic_primary: security-privacy
topics_secondary: [roaming-mobility]
novelty_score: 3
cover: "https://www.vulncheck.com/_og/d/c_Advisory,icon_i-mdi-comment-alert,title_hostapd+2.7+through+2.12.2+Authentication+Bypass+via+Spoofed+SAE+Commit+and+FT-SAE,date_2026-12-30,headline_Advisories,cves_CVE-2026-162448,props_eyJhZmZlY3RpbmciOlsiaG9zdGFwZCA-PSAyLjcsIDw9IDIuMTIuMiJdfQ,severity_HIGH,cvss_7.6,p_Ii9hZHZpc29yaWVzL2hvc3RhcGQtMi43LXRocm91Z2gtMi4xMi4yLWF1dGhlbnRpY2F0aW9uLWJ5cGFzcy12aWEtc3Bvb2ZlZC1zYWUtY29tbWl0LWFuZC1mdC1zYWUi,s_QbYXuWHtpXKSN7az.png"
cover_kind: share
---

## Summary (EN)
CVE records published on 30 December 2026 by VulnCheck describe three further flaws in the open-source access-point daemon hostapd and the client daemon wpa_supplicant. All three records credit Fatih Serdar Çakmak as finder and Jouni Malinen as remediation developer. The descriptions and scores below are VulnCheck's and have not been independently reproduced here.

CVE-2026-162448 is an authentication bypass in hostapd 2.7 through 2.12.2 when Fast BSS Transition (FT) is used with FT-SAE. The record says (Re)Association processing checks only one authentication flag, so that an attacker in radio range can impersonate a station. CVE-2026-162676 is a heap buffer overflow in hostapd through 2.12.2 with FT enabled: a station that holds a valid FT key can make the access point write past its (Re)Association Response buffer and crash hostapd. CVE-2026-162675 is a type-confusion flaw in wpa_supplicant 2.12 through 2.12.2 built with P2P2 pairing support, which an unauthenticated attacker in radio range can use to crash wpa_supplicant.

Each record references commits in the upstream hostap repository and names no fixed release. The commit pages could not be opened here. The w1.fi release directory, as read on 31 December, listed no release newer than 2.12.2.

## Summary (ZH)
VulnCheck 于 2026 年 12 月 30 日公布的 CVE 记录描述了开源接入点守护进程 hostapd 与客户端守护进程 wpa_supplicant 的另外三个缺陷。三条记录均将 Fatih Serdar Çakmak 列为发现者、Jouni Malinen 列为修复开发者。下述描述与评分均出自 VulnCheck，此处未做独立复现。

CVE-2026-162448 是 hostapd 2.7 至 2.12.2 在快速 BSS 切换（FT）配合 FT-SAE 使用时的认证绕过。记录称（重）关联处理只检查一个认证标志，因此处于无线范围内的攻击者可冒充某个终端。CVE-2026-162676 是启用 FT 的 hostapd（至 2.12.2）中的堆缓冲区溢出：持有有效 FT 密钥的终端可使接入点写出（重）关联响应缓冲区的边界，导致 hostapd 崩溃。CVE-2026-162675 是启用 P2P2 配对支持的 wpa_supplicant 2.12 至 2.12.2 中的类型混淆缺陷，处于无线范围内的未认证攻击者可借此使 wpa_supplicant 崩溃。

每条记录都引用了上游 hostap 仓库的提交，但未给出修复版本号。提交页面在此无法打开。12 月 31 日读到的 w1.fi 发布目录中，没有比 2.12.2 更新的版本。

## Key technical points (EN)
- VulnCheck CVSS v4 / v3.1 base scores: 162448, 7.6 / 6.8; 162676, 6.9 / 5.7; 162675, 6.0 / 5.3.
- All three have an adjacent attack vector; 162448 and 162675 need no privileges, 162676 is scored as needing low privileges (a valid FT key).
- Preconditions: FT with FT-SAE (162448), FT enabled (162676), a P2P2 pairing build (162675).
- At the time of reading, NVD had not completed its own analysis of the records.
- Exploit steps are not reproduced here.

## Key technical points (ZH)
- VulnCheck 的 CVSS v4 / v3.1 基础分：162448 为 7.6 / 6.8；162676 为 6.9 / 5.7；162675 为 6.0 / 5.3。
- 三者的攻击向量均为相邻网络；162448 与 162675 不需要任何权限，162676 的评分为需要低权限（有效的 FT 密钥）。
- 前提条件：FT 配合 FT-SAE（162448）、启用 FT（162676）、编译了 P2P2 配对支持（162675）。
- 读取时 NVD 尚未完成对这些记录的自行分析。
- 此处不复述利用步骤。

## Why it matters / what's new (EN)
These records follow the eight hostapd CVEs covered in 2026-12-24_hostapd-2-12-cve-batch-mlo-ft-owe-proofnet, which also included Fast BSS Transition flaws. The CVE identifiers here differ from those. Operators who use FT with SAE on hostapd-based access points may want to check their distribution's package notes against them.

## Why it matters / what's new (ZH)
这批记录出现在 2026-12-24_hostapd-2-12-cve-batch-mlo-ft-owe-proofnet 所收录的八个 hostapd CVE 之后，那一批同样包含快速 BSS 切换缺陷；本条的 CVE 编号与之不同。在基于 hostapd 的接入点上使用 FT 配合 SAE 的运维者，可按这些编号核对所用发行版的软件包说明。

## Images
None.
