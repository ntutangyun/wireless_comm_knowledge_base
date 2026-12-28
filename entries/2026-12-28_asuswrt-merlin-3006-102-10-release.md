---
id: 2026-12-28_asuswrt-merlin-3006-102-10-release
date_published: 2026-12-16
date_found: 2026-12-28
type: community-signal
technology: wifi
title_en: "Asuswrt-Merlin 3006.102.10: security fixes, PGP-signed releases, and a move to BCM SDK 6.2.0 for the RT-BE92U"
title_zh: "Asuswrt-Merlin 3006.102.10 发布：安全修复、固件 PGP 签名，RT-BE92U 升级到 BCM SDK 6.2.0"
url: "https://www.snbforums.com/threads/asuswrt-merlin-3006-102-10-is-now-available.98446/"
source_quality: full
topics: [WiFi-7, firmware, Asuswrt-Merlin, router, security]
topic_primary: wifi7-deployment
topics_secondary: [security-privacy]
novelty_score: 2
cover: "assets/2026-12-28_asuswrt-merlin-3006-102-10-release/cover.png"
cover_kind: screenshot
---

## Summary (EN)

Asuswrt-Merlin, a third-party firmware for ASUS routers, released version 3006.102.10, dated 16 December 2026 in the project's [changelog](https://www.asuswrt-merlin.net/changelog-3006). The changelog notes that the project and its related repositories, including Gnuton's, moved to a new GitHub organization called Asuswrt-Merlin, and that releases are now PGP-signed.

For Wi-Fi 7 hardware, the release merges vendor source drops: GPL 102_40563 for the RT-BE92U, which includes a move to BCM SDK 6.2.0 (a newer Linux kernel, and a switch from TrendMicro's BWDPI to GTBooster's Ark engine), GPL 102_40771 for the GT-BE19000AI, GPL 102_39302 for the RT-BE58_GO, and GPL 102_40585 for other Wi-Fi 7 models. A non-ROG build for the GT-BE19000AI is added as experimental.

The changelog also lists security fixes, among them script injection on the Wireless Log page of the web interface, web interface injection through a malicious DHCP hostname or UPnP comment, and CVE-numbered issues in miniupnpd, the kernel and wget. These are the project's own release notes; no independent confirmation was checked. The release thread on SNBForums showed 184 replies on 28 December.

## Summary (ZH)

面向华硕路由器的第三方固件 Asuswrt-Merlin 发布了 3006.102.10 版本，项目[更新日志](https://www.asuswrt-merlin.net/changelog-3006)标注日期为 2026 年 12 月 16 日。更新日志说明，该项目及其相关代码仓库（包括 Gnuton 的仓库）已迁移到名为 Asuswrt-Merlin 的新 GitHub 组织，并且发布的固件现在带有 PGP 签名。

在 Wi-Fi 7 硬件方面，本次版本合并了厂商源码：RT-BE92U 合并 GPL 102_40563，其中包括升级到 BCM SDK 6.2.0（更新的 Linux 内核，并从 TrendMicro 的 BWDPI 改为 GTBooster 的 Ark 引擎）；GT-BE19000AI 合并 GPL 102_40771；RT-BE58_GO 合并 GPL 102_39302；其他 Wi-Fi 7 机型合并 GPL 102_40585。另外新增了 GT-BE19000AI 的非 ROG 版本固件（实验性）。

更新日志还列出了多项安全修复，其中包括 Web 界面无线日志（Wireless Log）页面的脚本注入、经由恶意 DHCP 主机名或 UPnP 注释的 Web 界面注入，以及 miniupnpd、内核和 wget 中带 CVE 编号的问题。以上均来自项目自身的发布说明，本条目未核对独立验证。12 月 28 日时，SNBForums 上的发布帖显示有 184 条回复。

## Key technical points (EN)

- Version 3006.102.10, dated 16 December 2026; releases are now PGP-signed.
- RT-BE92U: GPL 102_40563, including BCM SDK 6.2.0, a newer Linux kernel, and GTBooster's Ark engine in place of TrendMicro's BWDPI.
- GT-BE19000AI: GPL 102_40771, plus an experimental non-ROG build; RT-BE58_GO: GPL 102_39302; other Wi-Fi 7 models: GPL 102_40585; Wi-Fi 6 models: GPL 102_37900.
- ACSD (Auto Channel Selection Daemon) activity is no longer logged to syslog by default.
- Fixes include CVE-2026-107159 (miniupnpd); CVE-2026-139281, CVE-2026-98432 and CVE-2026-99288 (kernel 4.19 and 5.15); and web interface injection issues.
- OpenSSL updated to 3.5.10 and OpenVPN to 2.7.10.

## Key technical points (ZH)

- 版本号 3006.102.10，日期为 2026 年 12 月 16 日；发布的固件现在带有 PGP 签名。
- RT-BE92U：合并 GPL 102_40563，包括 BCM SDK 6.2.0、更新的 Linux 内核，并以 GTBooster 的 Ark 引擎替换 TrendMicro 的 BWDPI。
- GT-BE19000AI：合并 GPL 102_40771，并新增实验性的非 ROG 版本固件；RT-BE58_GO：GPL 102_39302；其他 Wi-Fi 7 机型：GPL 102_40585；Wi-Fi 6 机型：GPL 102_37900。
- ACSD（自动信道选择守护进程）的活动默认不再写入 syslog。
- 修复包括 CVE-2026-107159（miniupnpd）；CVE-2026-139281、CVE-2026-98432 和 CVE-2026-99288（内核 4.19 与 5.15）；以及若干 Web 界面注入问题。
- OpenSSL 升级到 3.5.10，OpenVPN 升级到 2.7.10。

## Why it matters / what's new (EN)

This follows the earlier KB entry on the third-party firmware layer, 2026-08-13_asuswrt-merlin-august-2026-ecosystem-wave. It is a late pickup: the release is dated 16 December and reached this KB through the community forum. Owners of the affected ASUS Wi-Fi 7 routers who run this firmware get the listed vendor source updates and security fixes.

## Why it matters / what's new (ZH)

本条目接续知识库中此前关于第三方固件层的条目 2026-08-13_asuswrt-merlin-august-2026-ecosystem-wave。这是一条补录：该版本日期为 12 月 16 日，经由社区论坛进入本知识库。使用该固件的相关华硕 Wi-Fi 7 路由器用户，可获得所列的厂商源码更新与安全修复。

## Images

None.
