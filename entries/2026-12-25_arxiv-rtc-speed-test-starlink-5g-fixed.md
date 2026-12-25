---
id: 2026-12-25_arxiv-rtc-speed-test-starlink-5g-fixed
date_published: 2026-12-23
date_found: 2026-12-25
type: academic-paper
technology: satellite
title_en: "What Speed Tests Miss: Measuring RTC Performance Across Global Access Networks"
title_zh: "测速工具看不到什么：跨全球接入网络测量实时通信性能（固网、蜂窝与 Starlink）"
url: "https://arxiv.org/abs/2612.38957"
source_quality: full
topics: [Starlink, LEO, WebRTC, GCC, measurement, 5G, QoE]
topic_primary: starlink
topics_secondary: []
novelty_score: 4
cover: "https://arxiv.org/html/2612.38957v1/Q8_delft_20261104_0301_zoomed_in.png"
cover_kind: figure
---

## Summary (EN)
Alharbi, Keller (University of Colorado Boulder), Jamieson and Michel (Princeton) (arXiv 23 Dec 2026) present RTC Speed Test, a tool that sends synthetic video traffic under WebRTC's GCC congestion controller and estimates resolution, delay and freezes from packet logs, without a browser or camera. They argue that bulk-transfer speed tests do not capture the short-term dynamics that affect real-time communication.

The tool ran on 55 nodes in 20 countries across fixed broadband, cellular and Starlink, with 45,993 usable sessions (about 2,300 hours) between 1 October and 9 November 2026. At least one sign of degradation appeared in 31.2% of Starlink calls and 46.5% of cellular calls, while only a few fibre and cable calls showed any.

The two degrade differently. Cellular often shows sustained rate reductions and elevated buffering delay. Starlink shows frequent overuse detections and freezes without lasting rate reductions, which the authors find consistent with short-lived disruptions, and they examine the link reconfigurations that occur every 15 seconds.

## Summary (ZH)
科罗拉多大学博尔德分校的 Alharbi、Keller 与普林斯顿大学的 Jamieson、Michel（arXiv 2026 年 12 月 23 日）提出 RTC Speed Test：在 WebRTC 的 GCC 拥塞控制下发送合成视频流量，从数据包日志估计分辨率、时延与卡顿，无需浏览器或摄像头。作者认为以批量传输为基础的测速工具无法捕捉影响实时通信的短时动态。

该工具部署在 20 个国家的 55 个节点上，覆盖固定宽带、蜂窝与 Starlink，2026 年 10 月 1 日至 11 月 9 日间获得 45,993 个可用会话（约 2,300 小时）。31.2% 的 Starlink 通话和 46.5% 的蜂窝通话出现至少一种劣化迹象，而光纤与有线电视接入仅有少数通话出现。

两者的劣化方式不同：蜂窝常见持续降速与缓冲时延升高；Starlink 则频繁出现过载检测和卡顿，但没有持续降速，作者认为这与短暂中断相符，并分析了每 15 秒一次的链路重配置。

## Key technical points (EN)
- Median per-call mean jitter-buffer delay is about 44-46 ms on cellular and Starlink, against 9.8 to 13.0 ms on fibre and cable; 2.1% of Starlink calls reach at least 100 ms, against 22.1% of cellular calls. Jitter-buffer figures cover only the 30,239 calls before 27 October, when a pacing change shifted the distribution.
- GCC's target rate falls below 3.4 Mbps (sending cap 4 Mbps) for 1.5% of Starlink call seconds and 25.9% of cellular call seconds.
- Among 120 Starlink uplink reconfigurations with both a freeze and GCC overuse, the freeze starts first in 91% of cases (median 106 ms against 561 ms after the reconfiguration).
- The Starlink share of the data is 5 nodes and 2,929 sessions; cellular is 4 nodes and 2,442.
- Stated limits: no FEC or audio, a 4 Mbps cap, and probes typically wired, so the Wi-Fi last hop is excluded.

## Key technical points (ZH)
- 每通话平均抖动缓冲时延的中位数：蜂窝与 Starlink 约 44-46 ms，光纤与有线电视为 9.8 至 13.0 ms；达到 100 ms 及以上的通话，Starlink 为 2.1%，蜂窝为 22.1%。抖动缓冲数据仅统计 10 月 27 日之前的 30,239 次通话，因当日调整发送节奏参数改变了其分布。
- GCC 目标速率低于 3.4 Mbps（发送上限 4 Mbps）的通话秒占比：Starlink 1.5%，蜂窝 25.9%。
- 在 120 次同时出现卡顿与 GCC 过载的 Starlink 上行重配置中，91% 是卡顿先出现（重配置后中位数 106 ms，过载为 561 ms）。
- 数据中 Starlink 为 5 个节点、2,929 个会话；蜂窝为 4 个节点、2,442 个会话。
- 作者说明的局限：无 FEC 和音频、速率上限 4 Mbps、探针通常为有线连接，因此不含 Wi-Fi 最后一跳。

## Why it matters / what's new (EN)
It estimates video-call quality on Starlink from synthetic traffic with the congestion controller in the loop, and shows that estimated playback can stall before the controller reacts to a reconfiguration delay spike.

## Why it matters / what's new (ZH)
该研究用合成流量、在拥塞控制闭环中估计 Starlink 上的视频通话质量，表明估计的播放卡顿可能早于控制器对重配置时延尖峰的反应。

## Images
![Uplink session over Starlink: two reconfigurations trigger delay spikes, rate cuts and video stalls | Starlink 上行会话：两次重配置引发时延尖峰、降速与视频卡顿](https://arxiv.org/html/2612.38957v1/Q8_delft_20261104_0301_zoomed_in.png)
