---
id: 2026-12-14_bluetooth-sig-auracast-usa-pickleball-championships-live-commentary
date_published: 2026-12-11
date_found: 2026-12-14
type: industry-news
technology: bluetooth
title_en: "Bluetooth SIG blog: Auracast broadcast audio carries live TV commentary to spectators at the USA Pickleball National Championships"
title_zh: "蓝牙技术联盟博客：Auracast 广播音频在美国匹克球全国锦标赛现场向观众播送电视解说"
url: "https://www.bluetooth.com/blog/auracast-broadcast-audio-brings-live-commentary-to-the-usa-pickleball-national-championships/"
source_quality: full
topics: [Auracast, broadcast-audio, LE-Audio, hearing-aids, live-events, venue-deployment, public-venues]
topic_primary: bt-le-audio
topics_secondary: [bt-le]
novelty_score: 2
cover: "https://www.bluetooth.com/wp-content/uploads/2026/12/cropped-Inside-broadcast-booth-transmitter-upper-left-scaled-1.jpg"
cover_kind: share
---

## Summary (EN)

A Bluetooth SIG blog post (11 December 2026, by Jason Marcel) describes an Auracast deployment at the USA Pickleball National Championships at the Barnes Tennis Center in San Diego, which the post says drew athletes from 46 states and 11 countries. Hearing-aid maker Phonak, a key sponsor, used the event to show Auracast in its newest hearing aid model. Working with Listen Technologies equipment, Andrew Bellavia and Phonak placed an Auracast transmitter at the Championship Court. The outgoing audio feed from the broadcast booth, which carried the live commentary of the QVC+ and HSN+ television coverage, was the transmitter's source.

The problem the post describes is that spectators in the stands normally miss broadcast commentary, and streaming it online arrives noticeably behind the action because of transmission delay. Over Auracast, spectators with compatible devices could listen to the commentary while watching play, without the streaming delay the post describes. The farthest spectator was about 115 feet (35 meters) from the transmitter, and the team checked signal strength and quality across the stands before play using the built-in diagnostics of an Aurai receiver. Signs with the channel name and a QR code helped attendees find the broadcast. Visitors used borrowed receivers and headsets, or a demonstration station where hearing-aid audio could be heard through headphones. The post quotes Abigail Poyser of Phonak saying the demo worked perfectly.

## Summary (ZH)

蓝牙技术联盟（SIG）2026 年 12 月 11 日的博客文章（作者 Jason Marcel）介绍了 Auracast 在美国匹克球全国锦标赛上的一次部署。赛事在圣迭戈的 Barnes 网球中心举行，文章称参赛者来自 46 个州和 11 个国家。助听器厂商 Phonak 作为主要赞助商，借此展示其最新助听器型号的 Auracast 功能。Andrew Bellavia 与 Phonak 使用 Listen Technologies 设备，在冠军赛场地部署了一台 Auracast 发射端，信号源是转播席的输出音频，其中包含 QVC+ 与 HSN+ 电视转播的现场解说。

文章描述的问题是：现场观众通常听不到转播解说，而在线流媒体因传输延迟明显落后于场上动作。通过 Auracast，使用兼容设备的观众可以一边观看比赛一边收听解说，不受文章所述流媒体延迟的影响。最远的观众距发射端约 115 英尺（35 米），团队在开赛前使用 Aurai 接收器的内置诊断功能检查了看台各处的信号强度与质量。写有频道名称和二维码的标牌帮助观众找到广播。参观者可借用接收器和耳机，或在演示台通过耳机收听助听器音频。文章引述 Phonak 的 Abigail Poyser 称演示效果非常好。

## Key technical points (EN)

- Deployment: one Auracast transmitter (Listen Technologies equipment) at the Championship Court, fed from an outgoing audio feed in the elevated broadcast booth, which had a clear line of sight to the stands and the Phonak display.
- Range check: the farthest spectator was about 115 feet (35 meters) from the transmitter; signal strength and quality were tested throughout the stands before play with the built-in diagnostics of an Aurai receiver, with further checks at the Phonak display.
- Discovery: signs showing the Auracast channel name and a QR code were used to help attendees find the broadcast.
- Listening paths: borrowed receivers and headsets in the stands, and a demonstration station for listening through hearing-aid audio on headphones. Phonak's newest hearing aid model was the showcase device.
- Source-switching gap: the television audio feed stayed connected to the transmitter throughout, so spectators also heard television commercials between matches while the court's public address system carried the venue audio. The post suggests a future deployment could switch automatically between on-court audio during breaks and commentary during play, or replace TV ads with venue food and merchandise promotions.
- No quantitative latency, packet-loss or audio-quality measurements are given; the evidence is the deployment description and a single vendor quote.

## Key technical points (ZH)

- 部署：在冠军赛场地部署一台 Auracast 发射端（Listen Technologies 设备），信号取自位置较高的转播席的输出音频，该转播席对看台和 Phonak 展台视线通畅。
- 覆盖检查：最远观众距发射端约 115 英尺（35 米）；开赛前使用 Aurai 接收器的内置诊断功能测试了看台各处的信号强度与质量，并在 Phonak 展台处做了进一步检查。
- 发现方式：使用写有 Auracast 频道名称和二维码的标牌，帮助观众找到广播。
- 收听方式：看台上借用的接收器和耳机，以及通过耳机收听助听器音频的演示台；展示设备为 Phonak 最新型号助听器。
- 音源切换缺口：电视音频全程接在发射端上，因此比赛间隙观众也会通过 Auracast 听到电视广告，而场内扩音系统另行播放场馆音频。文章建议未来可在休息时自动切换到场内音频、比赛时切换到解说，或把电视广告替换为场馆餐饮与商品推广。
- 文章没有给出时延、丢包或音质的量化测量，依据仅为部署描述和一位厂商人员的引述。

## Why it matters / what's new (EN)

The KB already holds the SIG's October post on the five largest hearing-aid makers shipping Auracast hearing aids with venue deployments in New Zealand, Japan and Germany, plus the December Auracast handover paper and the Android 17 voice-broadcast item. This post adds a sports-venue example whose stated purpose is delivering live commentary to in-person spectators without the delay of streaming, with a concrete range figure (35 m, farthest listener) and the practical discovery method (channel-name signage with a QR code). It is a first-party SIG case study with a vendor quote, so it is evidence of deployment practice rather than a measured result; the post itself identifies the unsolved piece, which is switching the transmitter's source between commentary and venue audio.

## Why it matters / what's new (ZH)

知识库已收录 SIG 十月关于五大助听器厂商推出 Auracast 助听器并在新西兰、日本和德国部署场馆的文章，以及十二月的 Auracast 切换论文和 Android 17 语音广播条目。本文补充了一个体育场馆案例：其明确目的是在不受流媒体延迟影响的情况下，向现场观众提供实时解说，并给出具体的覆盖数据（最远听众 35 米）和实用的发现方式（带二维码的频道名称标牌）。它是 SIG 官方的案例文章并附厂商引述，属于部署实践的佐证而非实测结果；文章本身也指出了尚未解决的环节，即发射端音源在解说与场馆音频之间的切换。

## Images
No images embedded; see the linked SIG blog post.
