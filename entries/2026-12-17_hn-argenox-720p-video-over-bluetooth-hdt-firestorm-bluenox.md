---
id: 2026-12-17_hn-argenox-720p-video-over-bluetooth-hdt-firestorm-bluenox
date_published: 2026-12-16
date_found: 2026-12-17
type: community-signal
technology: bluetooth
title_en: "Argenox demonstrates 720p video over Bluetooth High Data Throughput (HDT) on its own Firestorm radio and BlueNox stack"
title_zh: "Argenox 在自研 Firestorm 射频平台与 BlueNox 协议栈上演示基于蓝牙高数据吞吐量（HDT）的 720p 视频传输"
url: "https://news.ycombinator.com/item?id=50915908"
source_quality: partial
topics: [Bluetooth HDT, Core 7.0, video over Bluetooth, Argenox, Firestorm, BlueNox, smart glasses, Bluetooth Member Summit]
topic_primary: bt-le
topics_secondary: []
novelty_score: 2
---

## Summary (EN)

A Hacker News submission titled "Bluetooth 7.0 can do Video" (3 points, 1 comment when read) pointed to coverage of a press release that Argenox Technologies issued through Business Wire on 2026-12-16. The release, read via its FinancialContent syndication, says Argenox showed video transmission over Bluetooth High Data Throughput (HDT) at the Bluetooth Member Summit in London. The demonstration used Argenox's own multi-protocol Firestorm radio platform and its proprietary BlueNox Bluetooth protocol stack. Argenox describes it as "what is believed to be the world's first public demonstration" of video over HDT; that is the company's own claim.

The release places the demonstration "just weeks after" the Bluetooth SIG adopted HDT in the Core 7.0 specification, and restates HDT's maximum physical-layer bit rate as 7.5 Mbps, nearly four times the previous Bluetooth LE maximum. It says the demonstration ran at a baseline 720p and that Argenox's solution supports 1080p and higher resolutions. It names the engineering requirements of video over the link as throughput, latency, buffering, power consumption and interference, and says developing the radio and the stack together is what lets the company address them. The application areas it lists are connected cameras, smart glasses, AI-enabled wearables, mobile-to-display streaming, and industrial systems that exchange visual data alongside sensor and control data.

The release gives no measured throughput, frame rate, codec, latency, power figure or link configuration, and no third-party measurement. It states that BlueNox is still undergoing Bluetooth qualification; the stack supports Bluetooth Classic, Bluetooth LE and LE Audio. Argenox says it is seeking collaboration with device makers, semiconductor companies and other ecosystem partners.

## Summary (ZH)

Hacker News 上一条题为 "Bluetooth 7.0 can do Video" 的帖子（阅读时 3 分、1 条评论）指向了 Argenox Technologies 于 2026-12-16 通过 Business Wire 发布的新闻稿的相关报道。经 FinancialContent 转载版本阅读，该新闻稿称 Argenox 在伦敦的 Bluetooth Member Summit 上展示了基于蓝牙高数据吞吐量（HDT）的视频传输。演示使用的是 Argenox 自研的多协议 Firestorm 射频平台和其专有的 BlueNox 蓝牙协议栈。Argenox 称这是"据信全球首次公开演示"基于 HDT 的视频传输——这是该公司自己的说法。

新闻稿称演示发生在蓝牙技术联盟（SIG）于 Core 7.0 规范中采纳 HDT"仅数周之后"，并重申 HDT 的物理层最高比特率为 7.5 Mbps，约为此前低功耗蓝牙（LE）最高速率的四倍。新闻稿称演示以 720p 作为基线分辨率运行，并称 Argenox 的方案支持 1080p 及更高分辨率。它列出在该链路上传输视频的工程要求为吞吐量、时延、缓冲、功耗与干扰，并称正是射频与协议栈的协同开发使公司能够应对这些要求。新闻稿列出的应用方向包括联网摄像头、智能眼镜、AI 可穿戴设备、手机到显示屏的投屏，以及在传感与控制数据之外还需交换视觉信息的工业系统。

新闻稿未给出实测吞吐量、帧率、编解码器、时延、功耗或链路配置，也没有第三方测量。新闻稿说明 BlueNox 仍在进行蓝牙认证；该协议栈支持经典蓝牙、低功耗蓝牙与 LE Audio。Argenox 表示正在寻求与设备厂商、半导体公司及其他生态伙伴合作。

## Key technical points (EN)

- What was shown: video over Bluetooth HDT at a baseline 720p, at the Bluetooth Member Summit in London; the release does not give the demonstration's own date.
- Hardware and software: Argenox's custom multi-protocol Firestorm radio platform plus its proprietary BlueNox stack (supports Classic, LE and LE Audio; undergoing Bluetooth qualification).
- HDT context restated by the release: adopted in Bluetooth Core 7.0; 7.5 Mbps maximum PHY bit rate, nearly 4x the previous LE maximum.
- Claimed capability: 1080p and higher resolutions supported (not demonstrated, per the release's wording).
- Not disclosed: measured throughput, frame rate, codec, latency, power, link parameters, third-party verification.
- "First public demonstration" is Argenox's own "believed to be" claim.

## Key technical points (ZH)

- 演示内容：在伦敦 Bluetooth Member Summit 上以 720p 基线分辨率通过蓝牙 HDT 传输视频；新闻稿未给出演示本身的日期。
- 软硬件：Argenox 自研的多协议 Firestorm 射频平台，加上其专有的 BlueNox 协议栈（支持经典蓝牙、LE 与 LE Audio；正在进行蓝牙认证）。
- 新闻稿重述的 HDT 背景：在蓝牙 Core 7.0 中采纳；物理层最高比特率 7.5 Mbps，约为此前 LE 最高速率的 4 倍。
- 宣称能力：支持 1080p 及更高分辨率（按新闻稿措辞，并未演示）。
- 未披露：实测吞吐量、帧率、编解码器、时延、功耗、链路参数、第三方验证。
- "首次公开演示"是 Argenox 自己"据信"的说法。

## Why it matters / what's new (EN)

The knowledge base already covers HDT's adoption in Core 7.0 (2026-11-05) and a calculation of HDT application-layer throughput (2026-11-23). This entry adds a vendor demonstration of video, an application the release itself says Bluetooth has historically not served because of bandwidth. The evidence is a single press release with no performance figures, on a stack that is not yet qualified. Today's Bluetooth SIG / ABI Research HDT market note (also 2026-12-17) is a separate item. The demonstration reached the knowledge base through a Hacker News echo rather than a vendor press-wire source.

## Why it matters / what's new (ZH)

本知识库已收录 HDT 在 Core 7.0 中的采纳（2026-11-05）以及对 HDT 应用层吞吐量的计算（2026-11-23）。本条新增的是一项厂商的视频传输演示——新闻稿本身称，蓝牙此前因带宽限制而难以承载视频这类应用。证据仅为一份没有性能数据的新闻稿，且所用协议栈尚未完成认证。今天另有一条蓝牙 SIG / ABI Research 的 HDT 市场研究报告条目（同为 2026-12-17），与本条为不同内容。本次演示是经由 Hacker News 的转帖进入本知识库的，而非来自厂商新闻通稿类来源。

## Images

None.
