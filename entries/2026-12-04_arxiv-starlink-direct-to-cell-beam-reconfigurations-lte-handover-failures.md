---
id: 2026-12-04_arxiv-starlink-direct-to-cell-beam-reconfigurations-lte-handover-failures
date_published: 2026-12-01
date_found: 2026-12-04
type: academic-paper
technology: satellite
title_en: "An In-Depth Look at Satellite Beam Reconfigurations: Insights from Starlink Direct-to-Cell Measurements"
title_zh: "深入剖析卫星波束重配置：来自 Starlink 直连手机的实测洞察"
url: "https://arxiv.org/abs/2612.00709"
source_quality: full
topics: [Starlink, direct-to-cell, beam reconfiguration, LTE handover, radio link failure, measurement study, T-Satellite]
topic_primary: sat-direct-device
topics_secondary: [sat-direct-device, leo-constellations]
novelty_score: 4
cover: "https://arxiv.org/html/2612.00709v1/ue-inter-satellite-beam-switch-no-time-legend.png"
cover_kind: figure
---

## Summary (EN)

Jack Baude, Faaiq Bilal, Rostand A. K. Fezeu, Eman Ramadan and Zhi-Li Zhang (University of Minnesota) measure how Starlink's direct-to-cell (DTC) service reconfigures its cells and what that does to LTE mobility on a phone. The stated question is whether 3GPP's measurement-driven handover is compatible with satellite-driven coverage changes. The measurements use T-Mobile's T-Satellite (Starlink DTC) on a 5 MHz LTE channel in Band 25, two Samsung smartphones and Accuver XCAL for signalling logs, with ICMP ping every 100 ms and a 7 Mbps UDP downlink iperf3 flow. Sites were stationary, outdoor, rural Midwestern US locations with open sky. Satellites are identified by mapping the 20-bit eNodeB ID inside the E-UTRAN cell identity to satellite numbers, validated against CelesTrak TLEs and SGP4 propagation at elevations above 20 degrees.

The campaign (28-29 March and 18-31 July 2026) covers 61.47 hours and 29.25 million diagnostic records, with 4,050 successful and 3,723 failed handovers, 2,702 radio link failures (RLFs), 504 distinct PCIs, 10,155 distinct ECIs and 626 unique serving satellites. A satellite stays visible for 2.2 minutes on average, but a PCI lasts only 14.3 seconds on average. Of the reconfigurations, 13.5% replace all serving and neighbouring cells and a further 58.0% remove at least one cell; about 44% occur without a serving-satellite change.

## Summary (ZH)

明尼苏达大学的 Jack Baude、Faaiq Bilal、Rostand A. K. Fezeu、Eman Ramadan 和 Zhi-Li Zhang 测量了 Starlink 直连手机（DTC）服务如何重配置小区，以及这对手机上的 LTE 移动性意味着什么。论文提出的问题是：3GPP 基于测量的切换是否与卫星驱动的覆盖变化相兼容。测量使用 T-Mobile 的 T-Satellite（Starlink DTC），LTE 频段为 Band 25 的 5 MHz 信道，两部三星手机，并用 Accuver XCAL 记录信令，同时每 100 ms 发一次 ICMP ping，并运行 7 Mbps 的 UDP 下行 iperf3 流。测点为美国中西部农村、视野开阔的静止室外位置。通过把 E-UTRAN 小区标识中的 20 位 eNodeB ID 映射到卫星编号来识别卫星，并用 CelesTrak TLE 与 SGP4 在仰角高于 20 度时进行验证。

测量活动（2026 年 3 月 28-29 日及 7 月 18-31 日）共 61.47 小时、2925 万条诊断记录，包含 4,050 次成功切换、3,723 次失败切换、2,702 次无线链路失败（RLF）、504 个不同 PCI、10,155 个不同 ECI 和 626 颗不同的服务卫星。卫星平均可见 2.2 分钟，但 PCI 平均仅持续 14.3 秒。在所有重配置中，13.5% 会替换全部服务小区与邻区，另有 58.0% 至少移除一个小区；约 44% 的重配置并不伴随服务卫星变化。

## Key technical points (EN)

- **Architecture as described in the paper:** the first-generation DTC constellation has about 640 satellites at roughly 360 km; spot beams are quasi-Earth-fixed; PHY, MAC and RLC run on the satellites while PDCP and RRC run in a terrestrial centralized unit.
- **Reconfiguration cadence:** the paper cites prior work reporting a globally synchronized 15-second cadence for Starlink broadband (seconds 12, 27, 42 and 57 of each minute) and notes it is not known whether DTC uses the same schedule; for DTC it reports reconfigurations at 15-second intervals.
- **RLF timing:** RSRP falls to about -135 dBm right after reconfigurations; 85% of RLFs occur within +/-1 second of a scheduled reconfiguration, and one in five reconfigurations causes an RLF. Satellites remained visible, so the authors rule out field-of-view exit as the cause.
- **Control-plane medians:** handover success 43 ms; handover failure 794 ms (18.5x); RLF 1.230 s (28.6x). Handover failure rate is 47.9% (3,723 failures out of 7,773 attempts; success rate 52.1%).
- **User-plane interruption medians:** handover success 389 ms; handover failure 1.168 s (3.0x); RLF 1.848 s (4.7x). The paper cites N310 = 6 and T310 = 200 ms for Starlink DTC against N310 = 10 and T310 = 2000 ms in terrestrial LTE.
- **Complete replacement:** in 13% of reconfigurations all PCIs change, leaving no measured target; 60% of those coincide with an RLF.
- **Missed opportunities:** 15% of reconfigurations replace the serving cell but keep neighbours; 64.6% of RLFs happen while neighbours remain detectable, and 36.3% of those were preceded by an A3 report for a surviving neighbour.
- **Short-lived targets:** 22% of RLFs follow handovers to cells removed at the next reconfiguration, while only 13% of completed handovers move the UE away from a cell scheduled for removal.
- **Discussion in the paper:** 3GPP Release 17 conditional handover (which would need to be synchronized with beam schedules) and Release 18 satellite switching with re-synchronization (which may be limited by frequent PCI changes); it calls for putting satellite beam schedules into mobility decisions and for NTN testbeds that capture both beams and mobility.
- **Scope and caveats in the text:** stationary UEs at rural sites, one operator, one 5 MHz Band 25 carrier, two phone models and 61.47 hours of data; the intra- versus inter-satellite switch detection method is claimed as novel but is not described in the body; Section 3.2 says "over 2 weeks" while Table 1 lists 61.47 hours, and the complete-replacement share appears as 13% in Section 4.2 and 13.5% in Section 4.1.

## Key technical points (ZH)

- **论文描述的架构：** 第一代 DTC 星座约 640 颗卫星、轨道高度约 360 km；点波束为准地固定；PHY、MAC、RLC 运行在卫星上，PDCP 与 RRC 运行在地面集中单元中。
- **重配置周期：** 论文引用既有工作称 Starlink 宽带存在全球同步的 15 秒周期（每分钟第 12、27、42、57 秒），并指出尚不清楚 DTC 是否采用相同时间表；对 DTC，论文报告重配置间隔为 15 秒。
- **RLF 时序：** 重配置后 RSRP 降至约 -135 dBm；85% 的 RLF 发生在计划重配置的 +/-1 秒内，每五次重配置就有一次引发 RLF。卫星仍然可见，因此作者排除了离开视场这一原因。
- **控制面中位数：** 切换成功 43 ms；切换失败 794 ms（18.5 倍）；RLF 1.230 s（28.6 倍）。切换失败率为 47.9%（7,773 次尝试中失败 3,723 次；成功率 52.1%）。
- **用户面中断中位数：** 切换成功 389 ms；切换失败 1.168 s（3.0 倍）；RLF 1.848 s（4.7 倍）。论文引用 Starlink DTC 的 N310 = 6、T310 = 200 ms，而地面 LTE 为 N310 = 10、T310 = 2000 ms。
- **整体替换：** 13% 的重配置中所有 PCI 都发生变化，没有可测量的目标小区；其中 60% 同时出现 RLF。
- **错失机会：** 15% 的重配置替换了服务小区但保留了邻区；64.6% 的 RLF 发生时邻区仍可检测到，其中 36.3% 此前已上报过针对幸存邻区的 A3 事件。
- **短命目标：** 22% 的 RLF 出现在切换到下一次重配置即被移除的小区之后，而只有 13% 的已完成切换使 UE 离开了计划被移除的小区。
- **论文讨论：** 3GPP Release 17 条件切换（需要与波束时间表同步）和 Release 18 带重同步的卫星切换（可能受频繁 PCI 变化限制）；论文呼吁把卫星波束时间表纳入移动性决策，并建立同时涵盖波束与移动性的 NTN 测试床。
- **文中的范围与局限：** 静止 UE、农村站点、单一运营商、单个 5 MHz Band 25 载波、两款手机、共 61.47 小时数据；论文称其星内与星间切换区分方法为新方法，但正文未描述；第 3.2 节写“超过 2 周”而表 1 为 61.47 小时，整体替换比例在第 4.2 节为 13%、第 4.1 节为 13.5%。

## Why it matters / what's new (EN)

The KB's Starlink bin so far holds Starlink broadband measurements (queuing, RTT, BBR, MCS control messages in 2026-12-02_arxiv-starlink-ku-band-downlink-mcs5-broadcast-control-messages-decoded) and Starlink Mobile spectrum/regulatory news. This paper adds phone-side signalling measurements of the DTC service itself: how often cells change, how many handovers fail, and how long the resulting control- and user-plane interruptions last. It relates directly to the handover-design papers in the KB, such as 2026-12-02_arxiv-multi-criterion-handover-target-selection-leo-in-flight-connectivity, which model reactive 3GPP-style baselines in simulation. All numbers are one operator, one carrier and stationary rural sites, as the paper itself notes.

## Why it matters / what's new (ZH)

知识库的 Starlink 分类目前包含 Starlink 宽带测量（排队、RTT、BBR，以及 2026-12-02_arxiv-starlink-ku-band-downlink-mcs5-broadcast-control-messages-decoded 中的 MCS 控制消息）和 Starlink Mobile 频谱/监管新闻。本文补充了对 DTC 服务本身的手机侧信令测量：小区多久变化一次、多少切换失败，以及由此造成的控制面和用户面中断持续多久。它与知识库中的切换设计论文直接相关，例如 2026-12-02_arxiv-multi-criterion-handover-target-selection-leo-in-flight-connectivity，该文在仿真中把反应式 3GPP 风格方案作为基线。如论文自述，所有数字均来自单一运营商、单个载波和静止的农村站点。

## Images

None.
