---
id: 2026-12-29_asus-gt-bn98-pro-npca-interference-test
date_published: 2026-12-14
date_found: 2026-12-29
type: industry-news
technology: wifi
title_en: "ASUS's own NPCA test on two GT-BN98 Pro Wi-Fi 8 routers: latency under neighbour interference returns from 12 ms to 2 ms"
title_zh: "华硕用两台 GT-BN98 Pro Wi-Fi 8 路由器自测 NPCA：邻居干扰下的时延从 12 ms 回到 2 ms"
url: "https://edgeup.asus.com/2026/we-tested-npca-in-wifi-8-heres-what-we-found/"
source_quality: full
topics: [Wi-Fi 8, 802.11bn, NPCA, MLO, OBSS, latency, mesh backhaul, ASUS]
topic_primary: wifi8-uhr
topics_secondary: [mlo]
novelty_score: 3
cover: "https://edgeup.asus.com/wp-content/uploads/2026/12/rog-rapture-gt-bn98-pro-4.jpg"
cover_kind: share
---

## Summary (EN)
ASUS's Edge Up blog (14 December 2026) reports the company's own measurements of Non-Primary Channel Access (NPCA), a Wi-Fi 8 feature that lets an access point move to an idle secondary sub-channel when the primary channel is blocked by interference. These are vendor tests of the vendor's own product.

Two ROG Rapture GT-BN98 Pro routers were set up one metre apart in media bridge mode, linked over MLO, with a PC on a 10G port of each. ASUS states that NPCA currently works strictly as an MLO feature. A third router about ten metres away injected overlapping-BSS interference on the primary channel at a known duty cycle; the post does not state the duty cycle, band or channel width.

According to ASUS, the interference cut average download throughput by about 65% and raised latency from 2 ms to 12 ms. With NPCA enabled, latency returned to 2 ms, and average download and upload speeds rose 71% and 75% respectively compared with the interfered case without NPCA. The post's headline figure is a latency reduction of up to 83%.

ASUS notes that the GT-BN98 Pro also has other upgrades over the previous model that helped in this scenario, and that client devices will take time. It says NPCA is enabled by default and is usable today in an MLO mesh system such as the one it built from two of these routers.

## Summary (ZH)
华硕 Edge Up 博客（2026 年 12 月 14 日）发布了公司自己对非主信道接入（NPCA）的测量。NPCA 是一项 Wi-Fi 8 特性：当主信道被干扰占用时，接入点可以转到空闲的次级子信道。以下是厂商对自家产品的测试。

两台 ROG Rapture GT-BN98 Pro 路由器相距一米，以媒体桥模式经 MLO 互联，各自的 10G 口接一台 PC。华硕称目前 NPCA 只作为 MLO 功能工作。约十米外的第三台路由器以已知占空比在主信道上注入重叠 BSS 干扰；文章未给出占空比、频段和信道带宽。

据华硕称，干扰使平均下载吞吐下降约 65%，时延从 2 ms 升到 12 ms。启用 NPCA 后时延回到 2 ms；与有干扰且不启用 NPCA 的情况相比，平均下载和上传速率分别提高 71% 和 75%。文章给出的标题数字是时延最多降低 83%。

华硕同时说明：GT-BN98 Pro 相对上一代还有其他升级在该场景中起了作用，终端设备还需要时间。公司称 NPCA 默认开启，在用两台该路由器组成的这类 MLO mesh 系统中现在即可使用。

## Key technical points (EN)
- Test topology: two GT-BN98 Pro routers as an MLO wireless fronthaul, one third router as the interferer.
- Interfered versus clean: download throughput about 65% lower, latency 2 ms to 12 ms.
- NPCA on versus off under interference: latency back to 2 ms, download +71%, upload +75%.
- The post contrasts NPCA with preamble puncturing, which cannot puncture the primary 20 MHz channel.
- ASUS points to the ZenWiFi BN12 two-pack as a mesh system that can use NPCA on its backhaul.

## Key technical points (ZH)
- 测试拓扑：两台 GT-BN98 Pro 构成 MLO 无线前传，第三台路由器作干扰源。
- 有干扰与无干扰对比：下载吞吐低约 65%，时延由 2 ms 升至 12 ms。
- 干扰下开启与关闭 NPCA 对比：时延回到 2 ms，下载 +71%，上传 +75%。
- 文章将 NPCA 与前导打孔作对比：后者无法打掉主 20 MHz 信道。
- 华硕指出 ZenWiFi BN12 两只装是可在回传链路上使用 NPCA 的 mesh 产品。

## Why it matters / what's new (EN)
Earlier entries record NPCA being named as a shipping feature (`2026-10-23_asus-zenwifi-bn12-wifi8-mesh-system-shipping`), demonstrated between Broadcom and Intel devices (`2026-11-19_wifinow-intel-broadcom-wifi8-interop-npca-demo-london`) and modelled analytically (`2026-05-04_arxiv-npca-802-11bn-modeling`). This post adds ASUS's on/off measurement on its own router, limited to a router-to-router link.

## Why it matters / what's new (ZH)
此前条目记录了 NPCA 作为出货特性被列出（`2026-10-23_asus-zenwifi-bn12-wifi8-mesh-system-shipping`）、在 Broadcom 与 Intel 设备间演示（`2026-11-19_wifinow-intel-broadcom-wifi8-interop-npca-demo-london`）以及解析建模（`2026-05-04_arxiv-npca-802-11bn-modeling`）。本文补充华硕在自家路由器上的开关对比测量，范围限于路由器到路由器的链路。

## Images
![ROG Rapture GT-BN98 Pro Wi-Fi 8 router | ROG Rapture GT-BN98 Pro Wi-Fi 8 路由器](https://edgeup.asus.com/wp-content/uploads/2026/12/rog-rapture-gt-bn98-pro-4.jpg)
