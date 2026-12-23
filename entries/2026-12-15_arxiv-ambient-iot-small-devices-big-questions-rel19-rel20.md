---
id: 2026-12-15_arxiv-ambient-iot-small-devices-big-questions-rel19-rel20
date_published: 2026-12-07
date_found: 2026-12-15
technology: cellular
type: academic-paper
title_en: "Ambient IoT: Small Devices, Big Questions"
title_zh: "Ambient IoT：小设备，大问题"
url: "https://arxiv.org/abs/2612.10159"
source_quality: full
topics: [Ambient IoT, A-IoT, energy harvesting, backscatter, 3GPP Rel-19, 3GPP Rel-20, OOK, RedCap]
topic_primary: redcap-iot
topics_secondary: [6g-vision, 5g-nr]
novelty_score: 3
cover: "https://arxiv.org/html/2612.10159v1/topologies.png"
cover_kind: figure
---

## Summary (EN)

This overview article (arXiv 2612.10159, submitted 7 Dec 2026, by two authors at Nokia Standards) summarises 3GPP work on ambient IoT (A-IoT), meaning energy-harvesting devices, in Release 19 and the scope of the ongoing Release 20 work. The authors say the RAN working groups concluded A-IoT specifications with the normative phase in Release 19.

For the physical layer, two deployment scenarios were defined for study in Release 19: D1 (indoor devices, indoor base stations) and D2 (indoor devices, outdoor base station). Two topologies are used: the gNB talks to the device directly (topology 1), or through an intermediate node such as a UE (topology 2); the node that talks to the device is called the reader. Device types are separated by transmission technology (backscattering for type 1, comparable to an RFID tag; active internal transmission for type 2b). Two physical channels are named: PDRCH (device-to-reader, D2R) and PRDCH (reader-to-device, R2D). D2R uses OOK or BPSK modulation, Manchester line coding, the LTE convolutional code, and block-level repetition for coverage; TDM is the baseline multiplexing because of the devices' large sampling frequency offset. For R2D, CP-OFDM and DFT-s-OFDM waveforms are feasible; OOK-1 and OOK-4 were studied and only OOK-4 was introduced for R2D modulation.

At the MAC layer, a procedure starts when the reader receives a service request from the core network and sends an A-IoT paging message; triggered devices then use a random access procedure to send their IDs, with reader-triggered access, re-access and retransmission and an optional contention-free access mode. D2R segmentation is supported, with no sequence and segment numbers as in legacy NR. The Release 20 scope listed in the article adds outdoor scenarios, devices that generate D2R transmissions internally with peak power of 1-10 mW (device C), topology 2 and device-originated autonomous (DO-A) traffic. The evaluation items include reader-device distances of 50-500 m, with maximum transmit power of -3 to 5 dBm for device C and -20 to -10 dBm for device 2b. The article closes with open challenges beyond Release 20: device authentication and security versus cost, energy availability and network-controlled carrier-wave sources, interference to NR devices, and cost relative to RedCap and RFID.

## Summary (ZH)

这篇综述文章（arXiv 2612.10159，2026 年 12 月 7 日提交，两位作者来自 Nokia Standards）总结了 3GPP 在 Release 19 中关于 ambient IoT（A-IoT，即能量采集设备）的工作，以及正在进行的 Release 20 的范围。作者称 RAN 各工作组已在 Release 19 中完成 A-IoT 规范的规范化阶段。

物理层方面，Release 19 研究中定义了两种部署场景：D1（室内设备、室内基站）和 D2（室内设备、室外基站）。拓扑有两种：gNB 直接与设备通信（拓扑 1），或通过 UE 等中间节点通信（拓扑 2），直接与设备通信的节点称为 reader。设备类型按发射技术区分（类型 1 为反向散射，类似 RFID 标签；类型 2b 为主动内部发射）。文中命名了两个物理信道：PDRCH（设备到 reader，D2R）和 PRDCH（reader 到设备，R2D）。D2R 采用 OOK 或 BPSK 调制、Manchester 线路编码、LTE 卷积码，并用块级重复提升覆盖；由于设备采样频偏较大，TDM 为基线复用方式。R2D 方面，CP-OFDM 和 DFT-s-OFDM 波形可行；研究了 OOK-1 与 OOK-4，最终 R2D 调制仅引入 OOK-4。

MAC 层流程为：reader 收到核心网的业务请求后发送 A-IoT 寻呼消息；被触发的设备通过随机接入发送其 ID，接入、重接入和重传由 reader 触发，并支持可选的免竞争接入。D2R 支持分段，且与传统 NR 不同，不使用序列号和分段号。文中列出的 Release 20 范围新增了室外场景、可自行产生 D2R 传输且峰值功耗 1-10 mW 的设备（device C）、拓扑 2 以及设备自发（DO-A）业务。评估项包括 reader 与设备距离 50-500 m，device C 最大发射功率 -3 至 5 dBm，device 2b 为 -20 至 -10 dBm。文章最后列出 Release 20 之后的开放问题：设备认证与安全和成本的权衡、能量可用性与网络控制的载波源、对 NR 设备的干扰，以及相对 RedCap 和 RFID 的成本。

## Key technical points (EN)

- Scenarios and topologies: D1 indoor/indoor, D2 indoor device with outdoor base station; topology 1 gNB-to-device, topology 2 via an intermediate UE reader.
- D2R link: OOK or BPSK, Manchester coding, LTE convolutional code, block-level repetition; TDM baseline (FDM and code-division multiplexing studied to reduce collisions).
- R2D link: CP-OFDM / DFT-s-OFDM feasible; OOK-4 only was introduced (OOK-1 also studied); Manchester coding supports chip-level time tracking.
- MAC: reader-sent A-IoT paging, random access with access occasions and rounds, contention-free access option, D2R segmentation without sequence/segment numbers.
- Release 20 scope: outdoor use cases, device C (1-10 mW peak), topology 2, DO-A traffic, coexistence with NR/LTE UEs, reader distance 50-500 m.
- Open challenges listed: security versus cost, energy availability and carrier-wave control, interference to NR devices, cost versus RedCap and RFID.

## Key technical points (ZH)

- 场景与拓扑：D1 室内/室内，D2 室内设备配室外基站；拓扑 1 为 gNB 直连设备，拓扑 2 通过作为 reader 的中间 UE。
- D2R 链路：OOK 或 BPSK、Manchester 编码、LTE 卷积码、块级重复；TDM 为基线（研究了 FDM 和码分复用以减少碰撞）。
- R2D 链路：CP-OFDM / DFT-s-OFDM 可行；仅引入 OOK-4（也研究了 OOK-1）；Manchester 编码支持码片级时间跟踪。
- MAC：reader 发送 A-IoT 寻呼，随机接入含接入时机与接入轮次，可选免竞争接入，D2R 分段但无序列号/分段号。
- Release 20 范围：室外用例、device C（峰值 1-10 mW）、拓扑 2、DO-A 业务、与 NR/LTE UE 的共存、reader 距离 50-500 m。
- 列出的开放问题：安全与成本、能量可用性与载波源控制、对 NR 设备的干扰、相对 RedCap 与 RFID 的成本。

## Why it matters / what's new (EN)

The KB already holds several ambient-IoT items on specific techniques (for example 2026-10-26, "System-Level Evaluation of Uplink Access Schemes for Ambient IoT", and 2026-12-02, "Ambient Backscattering using Uplink Sounding Reference Signals of a Commercial 4G Smartphone"). This article is a single-source summary of how the 3GPP Release 19 air interface is organised (devices, topologies, channels, modulation, paging and random access) and what Release 20 adds, written by authors from a standards-side employer. It is an overview, so it contains no new measurements or simulations; the Release 20 parameter ranges are the article's description of the study scope rather than agreed values.

## Why it matters / what's new (ZH)

知识库已有若干关于具体技术的 ambient IoT 条目（例如 2026-10-26 的 “System-Level Evaluation of Uplink Access Schemes for Ambient IoT” 与 2026-12-02 的 “Ambient Backscattering using Uplink Sounding Reference Signals of a Commercial 4G Smartphone”）。本文是对 3GPP Release 19 空口组织方式（设备、拓扑、信道、调制、寻呼与随机接入）以及 Release 20 新增内容的整体综述，作者来自标准一线的雇主。作为综述，文中没有新的测量或仿真；Release 20 的参数范围是文章对研究范围的描述，而非已商定数值。

## Images

None.
