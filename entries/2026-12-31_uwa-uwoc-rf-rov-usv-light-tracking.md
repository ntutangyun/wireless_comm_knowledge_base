---
id: 2026-12-31_uwa-uwoc-rf-rov-usv-light-tracking
date_published: 2026-10-23
date_found: 2026-12-31
type: academic-paper
technology: underwater
title_en: "Real-time UWOC-RF system with light source tracking"
title_zh: "带光源跟踪的实时水下光通信—射频系统"
url: "https://doi.org/10.1364/ol.611509"
source_quality: abstract_only
topics: [cross-medium, underwater-optical, ROV, USV, relay]
topic_primary: cross-medium-links
topics_secondary: [underwater-nonacoustic, uwa-systems]
novelty_score: 3
cover: "assets/2026-12-31_uwa-uwoc-rf-rov-usv-light-tracking/cover.png"
cover_kind: screenshot
---

## Summary (EN)
Zhuo Feng, Junjie Li, Wendong Liao, Xiong Qian and Jing Xu report in Optics Letters (vol. 51, issue 21) a relay link between water and air: underwater wireless optical communication (UWOC) from a remotely operated vehicle (ROV) to an unmanned surface vehicle (USV), and radio frequency (RF) from there. The authors give as motivation that point-to-point cross-medium optical links are susceptible to wave-induced disruption and suffer severe attenuation at the water-air interface.

The system combines vision-based tracking of the light source with FPGA-based signal processing, so that the surface vehicle follows the moving underwater vehicle.

According to the abstract, field experiments in water with an attenuation coefficient of 1.75 dB/m reached 20 Mbps. The bit error rate stayed below 10^-5 during most of the navigation, with continuous real-time video, and below 10^-3 over a 5.5 m transmission. Only the abstract was read for this entry.

## Summary (ZH)
Zhuo Feng、Junjie Li、Wendong Liao、Xiong Qian 和 Jing Xu 在 Optics Letters（第 51 卷第 21 期）报道了一种水—空中继链路：遥控水下机器人（ROV）经水下无线光通信（UWOC）把数据传给无人水面艇（USV），再由水面艇用射频（RF）转发。作者给出的动机是：点对点跨介质光链路易受波浪扰动，且在水—空界面衰减严重。

系统把基于视觉的光源跟踪与基于 FPGA 的信号处理结合起来，使水面艇跟随移动中的水下机器人。

据摘要，在衰减系数 1.75 dB/m 的水体中做外场试验，速率达 20 Mbps。航行的大部分时间误码率保持在 10^-5 以下并持续传输实时视频；5.5 m 传输距离上误码率低于 10^-3。本条目仅阅读了摘要。

## Key technical points (EN)
- Link: optical under water (ROV to USV), then radio above water; the abstract gives neither the optical wavelength nor the RF band.
- Range: bit error rate below 10^-3 over 5.5 m.
- Test environment: field experiments, attenuation coefficient 1.75 dB/m; the site is not named in the abstract.
- Rate: 20 Mbps.
- The surface vehicle tracks the light source and follows the ROV autonomously.

## Key technical points (ZH)
- 链路：水下为光链路（ROV 到 USV），水面以上为无线电；摘要未给出光波长和射频频段。
- 距离：5.5 m 上误码率低于 10^-3。
- 测试环境：外场试验，衰减系数 1.75 dB/m；摘要未写明地点。
- 速率：20 Mbps。
- 水面艇跟踪光源并自主跟随 ROV。

## Why it matters / what's new (EN)
The design keeps the light under water and crosses the surface by way of a surface platform, with tracking between two moving vehicles. It is therefore a relayed link, not a direct one through a wavy surface, and it needs a vehicle on the surface.

## Why it matters / what's new (ZH)
该设计让光只在水中传播，借水面平台完成跨界，并在两个移动平台之间做跟踪。因此它是中继链路，而非直接穿越起伏水面的链路，需要水面上有一艘平台。

## Images
None.
