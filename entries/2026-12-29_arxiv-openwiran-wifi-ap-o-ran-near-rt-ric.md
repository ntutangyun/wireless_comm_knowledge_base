---
id: 2026-12-29_arxiv-openwiran-wifi-ap-o-ran-near-rt-ric
date_published: 2026-12-25
date_found: 2026-12-29
type: academic-paper
technology: wifi
title_en: "OpenWiRAN: Bringing Wi-Fi Access Points under the Control of a Standard O-RAN Near-RT RIC"
title_zh: "OpenWiRAN：让 Wi-Fi 接入点接受标准 O-RAN 近实时 RIC 的控制"
url: "https://arxiv.org/abs/2612.41804"
source_quality: full
topics: [O-RAN, Near-RT RIC, E2, xApp, OpenWrt, 802.11k, 802.11v, band steering, channel selection]
topic_primary: roaming-mobility
topics_secondary: [ai-for-wifi]
novelty_score: 3
cover: "assets/2026-12-29_arxiv-openwiran-wifi-ap-o-ran-near-rt-ric/cover.png"
cover_kind: screenshot
---

## Summary (EN)
Roberto Riggio (Università Politecnica delle Marche; arXiv cs.NI, submitted 25 Dec 2026) presents OpenWiRAN, a platform that exposes commodity Wi-Fi access points as E2 nodes of an unmodified O-RAN Near-Real-Time RAN Intelligent Controller (Near-RT RIC). The motivation given is that Wi-Fi is still managed by closed, vendor-specific controllers outside the O-RAN ecosystem, so operators of converged venues run two separate control stacks.

A lightweight agent on each AP collects state through nl80211 and hostapd and carries out control actions. A Wi-Fi service model maps per-station, per-radio and per-AP measurements onto E2SM-KPM and defines E2SM-RC-style actions: channel and width changes via Channel Switch Announcement, transmit power, 802.11v BSS Transition Management requests or disassociation, and association admission. Because a station can reject or ignore such requests, the model separates execution of an action on the AP from its effect at the station, which is reported later in an event-triggered indication.

The testbed is one OpenWrt One AP (Wi-Fi 6, OpenWrt 25.12), up to five laptop stations and the O-RAN Software Community Near-RT RIC. The agent uses at most 7.0% of AP CPU and 40.2 MB of memory, and the 95th-percentile execution latency is at most 30.6 ms for every action. The effect of a BSS transition request takes a median 174 ms (99th percentile 409 ms). A load-aware band-steering xApp raises Jain's fairness index from 0.77 (default association) to 0.97, and an interference-aware channel-selection xApp restores 93% of initial throughput after a co-channel interferer appears.

All measurements use a single AP; the author leaves multi-AP, larger-scale and Wi-Fi 7 / 802.11bn extensions to future work.

## Summary (ZH)
Roberto Riggio（马尔凯理工大学；arXiv cs.NI，2026 年 12 月 25 日提交）提出 OpenWiRAN：把商用 Wi-Fi 接入点作为 E2 节点接入未经修改的 O-RAN 近实时 RAN 智能控制器（Near-RT RIC）。作者给出的动机是：Wi-Fi 仍由 O-RAN 生态之外的封闭厂商控制器管理，融合场所的运营者因此要维护两套互不相通的控制栈。

每个 AP 上运行一个轻量代理，经 nl80211 和 hostapd 采集状态并执行控制动作。Wi-Fi 服务模型把终端级、射频级和 AP 级测量映射到 E2SM-KPM，并定义 E2SM-RC 风格的动作：通过信道切换公告更改信道与带宽、调整发射功率、发送 802.11v BSS 转换管理请求或解除关联、控制关联准入。由于终端可以拒绝或忽略这类请求，模型把“AP 上动作已执行”与“终端侧已生效”分开，后者通过事件触发的指示另行上报。

测试床为一台 OpenWrt One AP（Wi-Fi 6，OpenWrt 25.12）、最多五台笔记本终端以及 O-RAN Software Community 的 Near-RT RIC。代理最多占用 7.0% 的 AP CPU 和 40.2 MB 内存，各动作执行时延的 95 分位均不超过 30.6 ms。BSS 转换请求的生效时间中位数为 174 ms（99 分位 409 ms）。按负载做频段引导的 xApp 把 Jain 公平指数从 0.77（默认关联）提高到 0.97；干扰感知的选信道 xApp 在同信道干扰出现后把吞吐恢复到初始值的 93%。

所有测量只用了一台 AP；多 AP、更大规模以及 Wi-Fi 7 / 802.11bn 扩展被作者列为后续工作。

## Key technical points (EN)
- The RIC platform and the Wi-Fi stations are not modified; additions are the AP-side agent, the Wi-Fi service model and an xApp SDK.
- Telemetry error relative to on-AP and station logs is at most 6.5% for reporting periods up to 1 s; event-triggered reports arrive within the 100 ms sampling period.
- E2 traffic reaches 172 kb/s per AP in the worst case measured (100 ms reporting, five stations).
- Band steering: worst-served station throughput goes from 6.9 Mb/s (default) and 15.3 Mb/s (RSSI threshold) to 24.5 Mb/s.
- Interference case: detected after 1.0 s, channel switch 0.6 s later, about 100 ms service interruption.
- The author reports that telemetry granularity is bounded by the driver and that client support for 802.11k/v varies.

## Key technical points (ZH)
- RIC 平台与 Wi-Fi 终端均不修改；新增部分是 AP 侧代理、Wi-Fi 服务模型和 xApp SDK。
- 上报周期不超过 1 s 时，遥测相对 AP 与终端本地日志的误差不超过 6.5%；事件触发上报在 100 ms 采样周期内送达。
- 实测最坏情况（100 ms 上报、五台终端）下每台 AP 的 E2 流量为 172 kb/s。
- 频段引导：最差终端吞吐从 6.9 Mb/s（默认）和 15.3 Mb/s（RSSI 门限法）提高到 24.5 Mb/s。
- 干扰场景：1.0 s 后检出，再过 0.6 s 完成换信道，业务中断约 100 ms。
- 作者总结：遥测粒度受驱动限制，终端对 802.11k/v 的支持程度不一。

## Why it matters / what's new (EN)
The paper compares itself with Odin/OpenSDWN, EmPOWER and 5G-EmPOWER (own controllers and southbound protocols), with EasyMesh and TIP OpenWiFi (Wi-Fi-specific control planes) and with prior O-RAN work that only brings Wi-Fi measurements to the RIC. It states that OpenWiRAN offers both monitoring and control of commodity APs through an unmodified Near-RT RIC, and reports release under Apache 2.0.

## Why it matters / what's new (ZH)
论文对比了 Odin/OpenSDWN、EmPOWER 与 5G-EmPOWER（使用自有控制器和南向协议）、EasyMesh 与 TIP OpenWiFi（仅面向 Wi-Fi 的控制面），以及只把 Wi-Fi 测量引入 RIC 的既有 O-RAN 工作。作者称 OpenWiRAN 经未修改的 Near-RT RIC 同时提供对商用 AP 的监测与控制，并以 Apache 2.0 许可发布。

## Images
![OpenWiRAN architecture: AP-side E2 agents, unmodified Near-RT RIC and xApps (Fig. 1 of the paper) | OpenWiRAN 架构：AP 侧 E2 代理、未修改的 Near-RT RIC 与 xApp（论文图 1）](assets/2026-12-29_arxiv-openwiran-wifi-ap-o-ran-near-rt-ric/architecture.png)
