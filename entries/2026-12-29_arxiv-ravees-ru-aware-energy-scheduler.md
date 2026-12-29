---
id: 2026-12-29_arxiv-ravees-ru-aware-energy-scheduler
date_published: 2026-12-27
date_found: 2026-12-29
type: academic-paper
technology: cellular
title_en: "RAvEES: RU-Aware Energy Efficient Scheduler"
title_zh: "RAvEES：感知射频单元功耗特性的节能调度器"
url: "https://arxiv.org/abs/2612.43934"
source_quality: full
topics: [O-RAN, dApp, energy-efficiency, 5G-NR, scheduling, OpenAirInterface]
topic_primary: open-ran
topics_secondary: [5g-nr]
novelty_score: 4
cover: "assets/2026-12-29_arxiv-ravees-ru-aware-energy-scheduler/cover.png"
cover_kind: screenshot
---

## Summary (EN)
Researchers at Northeastern University, with a co-author from ETRI, present RAvEES, a downlink/uplink scheduler that runs as an O-RAN dApp at the Distributed Unit and aims to reduce Radio Unit (RU) energy while preserving per-flow QoS. The paper says it has been accepted at IEEE INFOCOM 2027. Its starting point is a measurement: across three commercial RUs, the energy of activating a downlink slot relative to filling it with PRBs varies by more than 25 times, so the best scheduling decision depends on which radio is attached.

The authors fit a linear power model per RU (static power, a per-PRB cost and a per-active-slot cost) from power-meter sweeps on Foxconn, VVDN and Benetel radios, with R² above 0.96, and add an online profiler that learns the model while the RU serves traffic. They formulate joint downlink/uplink scheduling with per-flow deadlines, prove it NP-hard, and solve a relaxed version exactly in closed form within the slot.

The prototype restructures the OpenAirInterface scheduler, uses the three RUs, four smartphones and an Open5GS core. In over-the-air tests the authors report less than 130 µs per slot, up to 34% fewer active downlink slots than a baseline energy-efficient scheduler, and deadline violations held below 0.7%. In a replay of a 24-hour operator traffic trace, daily RU energy falls by 3% to 14% compared with proportional fair scheduling.

## Summary (ZH)
美国东北大学研究者（一位合作者来自韩国 ETRI）提出 RAvEES：一个以 O-RAN dApp 形式运行在分布单元上的上下行联合调度器，目标是在保证逐流 QoS 的同时降低射频单元（RU）能耗。论文注明已被 IEEE INFOCOM 2027 录用。其出发点是一项实测结论：在三款商用 RU 上，"激活一个下行时隙"与"用 PRB 填满该时隙"的能耗之比相差 25 倍以上，因此最优调度决策取决于所接的具体射频单元。

作者通过功率计扫描，为 Foxconn、VVDN 和 Benetel 三款射频单元分别拟合线性功耗模型（静态功耗、每 PRB 成本、每激活时隙成本），R² 高于 0.96，并增加了一个在 RU 承载业务时在线学习该模型的剖析器。他们把带逐流时限的上下行联合调度建模为优化问题，证明其为 NP 难，并在时隙时间内以闭式解精确求解其松弛形式。

原型改造了 OpenAirInterface 调度器，使用上述三款 RU、四部智能手机和 Open5GS 核心网。空口实验中，作者报告每时隙耗时低于 130 µs，激活下行时隙数相比一个节能基线调度器最多减少 34%，时限违约率保持在 0.7% 以下。回放运营商 24 小时业务轨迹时，RU 日能耗相比比例公平调度降低 3% 至 14%。

## Key technical points (EN)
- Per-RU linear power model P = β0 + β1·N_PRB + β2·N_DL, fitted from measurements on three commercial RUs (R² > 0.96).
- UL grants need DL transmissions, so downlink and uplink are scheduled jointly.
- Over-the-air, RTS (an energy-efficient baseline) shows 12 times more combined delay violations than RAvEES; active downlink slots are up to 60% fewer than with proportional fair.
- In a two-UE test, extending the horizon from one to four TDD patterns lowers the median share of active downlink slots from 88% to 38%, while 99th-percentile head-of-line delay grows from 2.6 to 6.0 ms.
- Daily savings in the trace replay are 3%, 10% and 14% for the Foxconn, VVDN and Benetel radios.

## Key technical points (ZH)
- 逐 RU 线性功耗模型 P = β0 + β1·N_PRB + β2·N_DL，由三款商用 RU 实测拟合（R² > 0.96）。
- 上行授权需要下行传输来通知，因此上下行联合调度。
- 空口实验中，节能基线 RTS 的合计时延违约是 RAvEES 的 12 倍；激活下行时隙数相比比例公平最多少 60%。
- 双 UE 实验中，把调度视野从 1 个 TDD 图样扩到 4 个，激活下行时隙占比中位数从 88% 降到 38%，队首时延 99 分位从 2.6 ms 增至 6.0 ms。
- 轨迹回放中 Foxconn、VVDN、Benetel 的日节能分别为 3%、10%、14%。

## Why it matters / what's new (EN)
The authors argue that existing sleep-mode controllers mostly run on slower RIC control loops and existing power models lack per-RU granularity; they state that, to their knowledge, RAvEES is the first real-time, QoS-preserving, energy-efficient scheduler to close this gap. The idle intervals it creates can be used by RU Advanced Sleep Modes.

## Why it matters / what's new (ZH)
作者认为现有休眠模式控制器多运行在较慢的 RIC 控制环上，现有功耗模型又缺少逐 RU 的颗粒度；他们称据其所知，RAvEES 是首个填补这一空白的实时、保 QoS 节能调度器。它制造出的空闲区间可供 RU 高级休眠模式（ASM）利用。

## Images
None.
