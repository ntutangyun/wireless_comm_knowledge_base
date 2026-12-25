---
id: 2026-12-25_arxiv-afdm-aircomp-doubly-selective-aggregation
date_published: 2026-12-23
date_found: 2026-12-25
type: academic-paper
technology: edge-ai
title_en: "AFDM-AirComp for Accurate Wireless Aggregation"
title_zh: "AFDM-AirComp：面向精确无线聚合的空中计算设计（仿真）"
url: "https://arxiv.org/abs/2612.39347"
source_quality: full
topics: [AirComp, AFDM, doubly-selective-channels, LMMSE]
topic_primary: over-the-air-computation
topics_secondary: []
novelty_score: 2
cover: "https://arxiv.org/html/2612.39347v1/H_eff.png"
cover_kind: figure
---

## Summary (EN)
Zeyang Li, Zeping Sui and Carlo Fischione (KTH Royal Institute of Technology and University of Essex, arXiv 23 Dec 2026; the arXiv comment states acceptance by IEEE Transactions on Wireless Communications) study over-the-air computation, where devices transmit at the same time so the receiver obtains their sum directly. In channels that vary in both time and frequency, delay-Doppler leakage couples the parallel data streams.

They use affine frequency division multiplexing (AFDM) and choose, for each channel, a chirp parameter and a set of active subcarrier-like columns that are common to all devices. The receiver estimates all sums with a linear MMSE filter over every received sample. A stopping rule shortens candidate evaluation without changing the selection.

The evaluation is simulation only, with 128-sample blocks. With accurate channel knowledge, at 35 devices and 20 dB reference SNR, joint selection lowers mean squared error by 47.5% relative to fixed AFDM, against 39.2% for adapting the chirp alone and 22.5% for adapting the layout alone.

## Summary (ZH)
Zeyang Li、Zeping Sui 与 Carlo Fischione（瑞典皇家理工学院与埃塞克斯大学，arXiv 2026 年 12 月 23 日；arXiv 备注称已被 IEEE Transactions on Wireless Communications 录用）研究空中计算：多个终端同时发射，接收端直接得到它们的和。在时间和频率上都变化的信道中，时延-多普勒泄漏会使并行数据流相互耦合。

作者采用仿射频分复用（AFDM），按信道为所有终端共同选择一个 chirp 参数和一组激活列（类似子载波）。接收端用作用于全部接收样点的线性 MMSE 滤波器估计所有和值，并用一个停止规则缩短候选评估而不改变选择结果。

评估仅为仿真，分组长度 128 个样点。在信道信息准确、35 个终端、参考 SNR 20 dB 时，联合选择相对固定 AFDM 使均方误差降低 47.5%，仅调 chirp 为 39.2%，仅调布局为 22.5%。

## Key technical points (EN)
- Candidate set: 24 combinations (four chirp settings, six layouts), signalled with five bits.
- At the reference point, using all received samples lowers error by 23.5% against a fixed local receive window.
- Over 5 to 85 devices, the full-observation AFDM receiver has 27.8-70.4% lower error than scalar OTFS aggregation, at 4.6-5.4 times its transceiver design time.
- The tested full-matrix OTFS design takes longer to reach error no larger than joint selection (1.83 and 3.36 times the design time at 35 and 85 devices); with longer runs it attains lower error.
- Raising the channel-estimate perturbation from 0 to 0.4 increases error from 1.09e-3 to 2.59e-2.

## Key technical points (ZH)
- 候选集：24 种组合（4 个 chirp 设置、6 种布局），用 5 比特指示。
- 在参考点上，使用全部接收样点相对固定局部接收窗误差降低 23.5%。
- 终端数 5 至 85 时，全观测 AFDM 接收机的误差比标量 OTFS 聚合低 27.8-70.4%，收发设计耗时为其 4.6-5.4 倍。
- 所测全矩阵 OTFS 设计要达到不高于联合选择的误差需要更长时间（35 和 85 终端时设计耗时为 1.83 倍和 3.36 倍）；运行更久时其误差更低。
- 信道估计扰动从 0 增至 0.4 时，误差由 1.09e-3 增至 2.59e-2。

## Why it matters / what's new (EN)
It treats the waveform parameters as something chosen for the accuracy of a computed sum under fast-varying channels. The task studied is sum estimation itself; the paper names federated learning and collaborative sensing as uses but the results reported here are aggregation error and design time.

## Why it matters / what's new (ZH)
论文把波形参数视为在快变信道下按求和结果精度来选择的对象。研究的任务就是求和估计本身；论文提到联邦学习和协同感知等用途，但此处报告的结果是聚合误差和设计耗时。

## Images
![Effective channel indexing under fractional Doppler | 分数多普勒下的等效信道索引](https://arxiv.org/html/2612.39347v1/H_eff.png)
