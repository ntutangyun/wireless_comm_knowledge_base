---
id: 2026-12-17_nearlink-ace-short-range-phy-signal-processing-sle-ble-zigbee-uwb-nack-only
date_published: 2026-12-15
date_found: 2026-12-17
type: academic-paper
technology: nearlink
title_en: "Signal Processing in Low-Power Short-Range Physical Layers: Sequence Design, ToF/AoA Ranging and NACK-Only Multicast (Applied and Computational Engineering)"
title_zh: "低功耗短距物理层的信号处理：序列设计、ToF/AoA测距与仅NACK组播（Applied and Computational Engineering）"
url: "https://doi.org/10.54254/2755-2721/2027.40038"
source_quality: "abstract_only (closed access; abstract read from the OpenAlex record, publication date, venue, volume and author affiliation confirmed by Crossref; paper body not read)"
topics: [SparkLink Low Energy, BLE, ZigBee, UWB, physical layer, NACK-only multicast, ToF ranging, AoA]
topic_primary: nearlink-sle
topics_secondary: []
novelty_score: 2
---

## Summary (EN)

Chenxiang Zhao (Xi'an University of Posts and Telecommunications) published this paper on 15 December 2026 in Applied and Computational Engineering (EWA Publishing, vol. 296). The abstract compares the physical layer (PHY) of four low-power short-range radio families: Bluetooth Low Energy, ZigBee/IEEE 802.15.4, SparkLink Low Energy (SLE) and UWB, together with cross-layer arrangements built on top of them. It motivates the work with industrial closed-loop control, indoor navigation and follow-me smart-home services, which demand tighter latency, higher delivery reliability and range or angle information.

The abstract describes three parts: a band-by-band and code-by-code comparison of baseband parameters and standard evolution; a derivation of a NACK-only negative-feedback scheme for multicast reliability inside a single group, with the feedback count modelled in closed form and the retransmission window and timeout discussed under PHY slot constraints; and a measurement section that reuses the SHR and STS fields of existing UWB frames in a three-stage schedule, tracing the signal chain from m-sequence and ZC-sequence processing to time-of-flight (ToF) ranging and angle-of-arrival (AoA) estimation.

The stated findings are that SLE leads on occupied bandwidth, modulation order and use of Polar coding among the four families, and that NACK-only feedback costs p times that of ACK/NACK at a single-round loss rate p, a saving the author says is independent of group size, survives correlated fading, though it narrows. The abstract concludes that short-range PHYs are turning into combined transport, sensing and reliable-multicast substrates and calls for sensing-aware waveforms, joint PHY-access-layer optimisation and shared evaluation benchmarks. Only the abstract was available to this scout.

## Summary (ZH)

西安邮电大学的Chenxiang Zhao于2026年12月15日在《Applied and Computational Engineering》（EWA Publishing，第296卷）发表了这篇论文。摘要比较了四类低功耗短距无线电的物理层（PHY）：低功耗蓝牙、ZigBee/IEEE 802.15.4、星闪低功耗（SLE）和UWB，以及构建在其上的跨层机制。论文的动机是工业闭环控制、室内导航和跟随式智能家居服务，它们要求更低时延、更高送达可靠性，并且越来越多地需要距离或角度信息。

摘要描述了三个部分：逐频段、逐编码比较基带参数与标准演进；推导单一组内组播可靠性的仅NACK负反馈方案，以闭式给出反馈次数，并结合PHY时隙约束讨论重传窗口和超时；以及测量部分，在三阶段调度中复用现有UWB帧的SHR和STS字段，梳理从m序列、ZC序列处理到飞行时间（ToF）测距和到达角（AoA）估计的信号链。

摘要给出的结论是：在四类技术中，SLE在占用带宽、调制阶数和Polar编码的使用上领先；单轮丢包率为p时，仅NACK反馈的开销是ACK/NACK的p倍，作者称该节省与组规模无关，在相关衰落下依然成立，但幅度会缩小。摘要最后指出，短距PHY正从纯传输引擎转向传输、感知与可靠组播的复合基底，并呼吁感知型波形、PHY与接入层联合优化以及共用评测基准。本次仅获得摘要。

## Key technical points (EN)

- **Venue and date**: Applied and Computational Engineering, vol. 296, EWA Publishing; online 2026-12-15; DOI 10.54254/2755-2721/2027.40038 (Crossref and OpenAlex).
- **Scope**: PHY comparison of BLE, ZigBee/802.15.4, SLE and UWB, plus cross-layer schemes.
- **SLE claim**: leads the four on occupied bandwidth, modulation order and Polar-coding use (authors' abstract).
- **NACK-only multicast**: feedback cost is p times that of ACK/NACK at single-round loss rate p; saving independent of group size and surviving correlated fading, though narrowing.
- **Ranging**: reuses SHR and STS fields of existing UWB frames in a three-stage schedule; chain from m-sequence/ZC-sequence processing to ToF ranging and AoA estimation.
- **Not available**: the comparison tables, the numerical values behind the SLE-leads claim, and any simulation or measurement results.

## Key technical points (ZH)

- **刊物与日期**：Applied and Computational Engineering第296卷，EWA Publishing；2026-12-15在线发表；DOI 10.54254/2755-2721/2027.40038（Crossref与OpenAlex）。
- **范围**：BLE、ZigBee/802.15.4、SLE与UWB的PHY对比，以及跨层机制。
- **SLE结论**：在占用带宽、调制阶数和Polar编码使用上领先于其余三者（作者摘要）。
- **仅NACK组播**：单轮丢包率为p时反馈开销为ACK/NACK的p倍；节省与组规模无关，在相关衰落下依然成立，但幅度会缩小。
- **测距**：在三阶段调度中复用现有UWB帧的SHR与STS字段；信号链从m序列/ZC序列处理到ToF测距和AoA估计。
- **未获得**：对比表、支撑“SLE领先”结论的具体数值，以及任何仿真或测量结果。

## Why it matters / what's new (EN)

Most NearLink papers in this KB treat SLE in isolation or against BLE alone. This one places SLE beside ZigBee and UWB at the PHY level and adds a multicast-reliability and ranging discussion, which makes it a cross-technology reference for readers comparing short-range options. Since only the abstract is available, the quantitative basis of the SLE comparison cannot be assessed here.

## Why it matters / what's new (ZH)

本知识库中的多数星闪论文要么单独研究SLE，要么仅与BLE对比。本文在PHY层面把SLE与ZigBee、UWB并列比较，并加入组播可靠性与测距的讨论，对比较短距无线方案的读者具有跨技术参考价值。由于仅有摘要，SLE对比的定量依据无法在此评估。

## Images

None.
