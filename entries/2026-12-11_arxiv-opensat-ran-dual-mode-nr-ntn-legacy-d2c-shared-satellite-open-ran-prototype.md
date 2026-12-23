---
id: 2026-12-11_arxiv-opensat-ran-dual-mode-nr-ntn-legacy-d2c-shared-satellite-open-ran-prototype
date_published: 2026-12-09
date_found: 2026-12-11
type: academic-paper
technology: satellite
title_en: "OpenSat-RAN: A Unified Dual-Mode Satellite Open RAN for NR-NTN and Legacy Direct-to-Cell Access"
title_zh: "OpenSat-RAN：同时支持 NR-NTN 与传统手机直连（D2C）接入的统一双模卫星开放 RAN"
url: "https://arxiv.org/abs/2612.14828"
source_quality: partial
topics: [direct-to-cell, NR-NTN, Open RAN, dual-mode, shared baseband, shared RF, random access, timing and frequency compensation, hardware prototype]
topic_primary: sat-direct-device
topics_secondary: [leo-constellations]
novelty_score: 4
cover: "https://arxiv.org/html/2612.14828v1/fg001_system_scenario_clean.png"
cover_kind: figure
---

## Summary (EN)

A paper posted to arXiv on 9 December 2026 (Liang, Wang, Fang, Wang, Xu, Xu, Ding, Sun, Chatzinotas, Ottersten) starts from the observation that handheld satellite access can currently be delivered by two routes, 5G New Radio non-terrestrial network (NR-NTN) access and legacy direct-to-cell (D2C) service built on unmodified terrestrial LTE/NR handset behaviour, and that each route brings its own protocol stack, timing assumptions and payload chain, so lower-layer resources end up duplicated. OpenSat-RAN is proposed to run both modes on one satellite platform: mode-specific upper-layer protocol and scheduling functions (separate O-CU and O-DU High instances for each mode) sit above a shared baseband (O-DU Low) and a shared radio unit, so processing and radio resources are pooled.

The authors analyse dual-mode transmission: how beam scaling depends on frequency across a shared antenna array, user-level synchronisation, the reference point of each mode (at the satellite payload for NR-NTN, on the ground-terminal side for legacy D2C, where a beam-level representative location replaces individual handset positions), the timing and frequency compensation each mode needs, and the conditions under which shared scheduling and dual-mode random access are feasible (for example, the Msg2 response window of up to 10 ms constrains the tolerable residual timing error). A hardware prototype (32 RF chains on RFSoC boards, two 4x16 patch-array panels, 4 spatial streams, FPGA-accelerated digital beamforming, a custom time-domain optical fronthaul) was built on a dual-mode testbed with emulated satellite delay (3.39 ms one way) and Doppler offsets of about 36 to 41 kHz. Reported results: reference-point timing, mode-specific frequency compensation, legacy D2C initial access and direct RF transmission were confirmed, and concurrent end-to-end data transfer was demonstrated, with uplink throughput of about 22 Mbit/s for NR-NTN (band n256, 51 RBs, 30 kHz) and about 18 Mbit/s for legacy D2C (band n1, 106 RBs, 15 kHz) running together. The shared compute pool is reported to track ideal sharing as load rises, and the authors estimate prototype hardware cost at 49% below a design with dedicated hardware per mode (cost is an estimate from public component prices, not a measured figure).

This entry is based on the abstract and the first ~85% of the HTML full text; the final part of the paper was not read.

## Summary (ZH)

2026 年 12 月 9 日发布于 arXiv 的论文（Liang、Wang、Fang、Wang、Xu、Xu、Ding、Sun、Chatzinotas、Ottersten）指出，手持终端的卫星接入目前有两条路线：5G NR 非地面网络（NR-NTN）接入，以及基于未改动地面 LTE/NR 手机行为的传统手机直连（D2C）业务；两者各有协议栈、定时假设和载荷链路，导致底层资源重复建设。OpenSat-RAN 提出在同一颗卫星平台上同时运行两种模式：模式相关的上层协议与调度功能（每种模式各有 O-CU 与 O-DU High 实例）位于共享基带（O-DU Low）和共享射频单元之上，从而汇聚处理与射频资源。

作者分析了双模传输：共享天线阵上波束尺度随频率的变化、用户级同步、各模式的参考点（NR-NTN 位于卫星载荷处，传统 D2C 位于地面终端侧，并以波束级代表位置取代单个手机位置）、各模式所需的定时与频率补偿，以及共享调度和双模随机接入可行的条件（例如 Msg2 响应窗口最长 10 ms，限制了可容忍的残余定时误差）。他们在双模测试床上搭建了硬件原型（RFSoC 板上 32 路射频链、两块 4x16 贴片阵列、4 路空间流、FPGA 加速数字波束成形、自定义时域光纤前传），并仿真了卫星时延（单向 3.39 ms）和约 36 至 41 kHz 的多普勒偏移。报告结果：确认了参考点定时、分模式频率补偿、传统 D2C 初始接入与直接射频传输，并演示了并发的端到端数据传输，两种模式同时运行时上行吞吐约为 NR-NTN 22 Mbit/s（n256 频段、51 个 RB、30 kHz）和传统 D2C 18 Mbit/s（n1 频段、106 个 RB、15 kHz）。共享算力池被报告为随负载增加接近理想共享，作者估计原型硬件成本比各模式专用硬件的设计低 49%（该数字为基于公开器件价格的估算，不是实测成本）。

本条目基于摘要和 HTML 全文前约 85% 的内容；论文最后部分未读。

## Key technical points (EN)

- **Architecture:** per-mode O-CU (control/user plane) and O-DU High; shared O-DU Low (task admission, compute units, IQ buffer, data mover) and shared O-RU (low-PHY, beamforming processor, direct-RF transceiver, dual-band FDD front end, array); a cross-mode beam coordination application in the near-real-time RIC using E2 load reports.
- **Reference points:** NR-NTN at the satellite payload (the handset pre-compensates uplink timing and frequency); legacy D2C on the ground-terminal side (the satellite pre-compensates downlink and aligns the uplink receive window), using a beam-level representative location.
- **Feasibility conditions:** representative location must be a minimum-delay reference; residual frequency error bounded by the DL sync, Msg1 and Msg3 tolerances; Msg2 response window up to 10 ms (Release-15, licensed spectrum) is the tighter constraint versus the 64 ms contention-resolution timer.
- **Prototype:** 32 RF chains, 2x(4x16) patch panels, 4 streams, DL 2110-2200 MHz / UL 1920-2010 MHz, duplexer isolation above 43 dB; custom time-domain IQ fronthaul at 30.72 MSps (not the standard Open Fronthaul 7.2x interface).
- **Results as reported:** uplink about 22 Mbit/s (NR-NTN) and about 18 Mbit/s (legacy D2C) concurrently; no noticeable D2C degradation while NR-NTN runs; worker-core CPU about 35% (D2C only) versus about 45% (concurrent); estimated cost 49% below dedicated-per-mode hardware.

## Key technical points (ZH)

- **架构：** 每种模式独立的 O-CU（控制面/用户面）和 O-DU High；共享 O-DU Low（任务准入、计算单元、IQ 缓冲、数据搬移）与共享 O-RU（低层 PHY、波束成形处理器、直接射频收发、双频 FDD 前端、天线阵）；近实时 RIC 中通过 E2 负载上报的跨模式波束协调应用。
- **参考点：** NR-NTN 位于卫星载荷（手机对上行定时与频率做预补偿）；传统 D2C 位于地面终端侧（卫星对下行预补偿并对齐上行接收窗），使用波束级代表位置。
- **可行性条件：** 代表位置须为最小时延参考；残余频率误差受下行同步、Msg1 和 Msg3 容限约束；相比 64 ms 的竞争解决定时器，最长 10 ms 的 Msg2 响应窗口（Release-15，授权频谱）是更紧的约束。
- **原型：** 32 路射频链，2 块 4x16 贴片阵列，4 路流，下行 2110-2200 MHz / 上行 1920-2010 MHz，双工器隔离度高于 43 dB；自定义 30.72 MSps 时域 IQ 前传（非标准 Open Fronthaul 7.2x 接口）。
- **报告结果：** 并发上行约 22 Mbit/s（NR-NTN）与约 18 Mbit/s（传统 D2C）；NR-NTN 运行时 D2C 无明显劣化；工作核 CPU 约 35%（仅 D2C）对约 45%（并发）；估算成本比各模式专用硬件低 49%。

## Why it matters / what's new (EN)

Direct-to-cell operators and NR-NTN payloads are usually discussed as separate tracks; this paper's stated contribution is a single shared baseband and RF design that serves both from one satellite, with a hardware prototype rather than simulation alone. Limits stated or evident in the paper: satellite delay and Doppler are emulated with static impairments, the cost figure is an estimate, the NR-NTN handset is a software implementation with an external RF module (not a commercial device), concurrent operation is reported for uplink only, and the fronthaul is a custom link.

## Why it matters / what's new (ZH)

手机直连运营和 NR-NTN 载荷通常被当作两条独立路线讨论；本文声称的贡献是用一套共享基带与射频设计从同一颗卫星同时服务两者，并给出硬件原型而非仅有仿真。论文中明示或可见的局限：卫星时延和多普勒为静态仿真，成本为估算值，NR-NTN 手机端为软件实现加外置射频模块（非商用终端），并发运行仅报告上行，前传为自定义链路。
