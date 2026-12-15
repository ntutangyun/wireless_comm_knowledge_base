---
id: 2026-12-15_arxiv-leakage-based-uplink-precoding-5g-nr-system-level
date_published: 2026-12-11
date_found: 2026-12-15
technology: cellular
type: academic-paper
title_en: "Revisiting Leakage-Based Uplink Precoding Under 5G NR Constraints"
title_zh: "重新审视 5G NR 约束下基于泄漏的上行预编码"
url: "https://arxiv.org/abs/2612.18056"
source_quality: full
topics: [uplink precoding, SLNR, generalized eigenvector, SRS, reciprocity, MU-MIMO, system-level simulation, TR 38.901]
topic_primary: 5g-nr
topics_secondary: [cellular-massive-mimo]
novelty_score: 3
---

## Summary (EN)

This paper (arXiv 2612.18056, submitted 11 Dec 2026 to IEEE; corresponding author with an Ericsson e-mail address) asks whether a leakage-based uplink precoder built from a signal-to-leakage-and-noise ratio (SLNR) and solved as a generalized eigenvector (GEVD) remains the better local choice once the NR uplink chain is modelled end to end. The chain includes reciprocity-based channel acquisition from CSI-RS, non-codebook SRS sounding, receiver-selected rank, SRI and MCS, practical channel estimation and aging, and MMSE reception.

The evaluation uses a 5G NR physical-layer-based system-level simulator with the TR 38.901 channel model, FTP Model 1 bursty traffic and a UE speed of 0.3 km/h. Six deployments are simulated: UMi at 100 m and 200 m inter-site distance, UMa at 200 m and 500 m, and two indoor-factory layouts. The outdoor scenarios use 7 sites with three sectors (21 cells) and 200 UEs; the indoor-factory scenarios use 100 UEs. The carrier is 3.5 GHz with 20 MHz bandwidth and 30 kHz subcarrier spacing; the gNB has 8 ports, each UE 8 antenna elements, up to four UEs are co-scheduled per cell, and results are averaged over 25 network drops per load point. The paper proposes an acquisition extension in which the UE also uses reference signals from selected neighbouring cells to estimate local leakage information, and compares serving-only SVD, native GEVD and two parameterised constructions (affine and whitened covariance) at fixed settings.

At 70% resource utilization both weighted constructions beat the GEVD reference in mean and fifth-percentile user throughput in all four outdoor scenarios; relative to serving-only SVD, outdoor gains reach 19% in mean and 51% in fifth-percentile throughput. In sparse macro conditions the GEVD reference instead loses 8% and 12% (mean and fifth-percentile, relative to SVD as stated in the abstract), while it is competitive or best under strong indoor interference. At moderate load the weighted constructions stay within about 2% of SVD where interference is weak. The authors present this as a counterexample to a fixed GEVD choice, not a claim that either family is globally optimal, and list parameter adaptation, causal separation of receiver effects, higher mobility and imperfect reciprocity calibration as open.

## Summary (ZH)

本文（arXiv 2612.18056，2026 年 12 月 11 日提交至 IEEE；通讯作者使用 Ericsson 邮箱）研究：在对 NR 上行链路进行端到端建模后，以信漏噪比（SLNR）为目标、用广义特征向量（GEVD）求解的泄漏型上行预编码，是否仍是更优的本地方案。所建模的链路包括基于 CSI-RS 的互易信道获取、非码本 SRS 探测、接收端选择的秩/SRI/MCS、实际信道估计与老化，以及 MMSE 接收。

评估采用基于 5G NR 物理层的系统级仿真器，信道为 TR 38.901 模型，业务为 FTP Model 1 突发流量，UE 速度 0.3 km/h。仿真六种部署：站间距 100 m 与 200 m 的 UMi、200 m 与 500 m 的 UMa，以及两种室内工厂布局。室外场景为 7 站三扇区（21 小区）、200 个 UE；室内工厂场景为 100 个 UE。载波 3.5 GHz，带宽 20 MHz，子载波间隔 30 kHz；gNB 8 端口，UE 8 个天线单元，每小区最多同时调度 4 个 UE，每个负载点对 25 次网络撒点取平均。论文提出一种获取扩展：UE 还利用所选邻区的参考信号估计本地泄漏信息，并在固定参数下比较仅服务小区 SVD、原生 GEVD 以及两种参数化构造（仿射与白化协方差）。

在 70% 资源利用率下，两种加权构造在全部四个室外场景中的平均与第 5 百分位用户吞吐量均优于 GEVD 基准；相对仅服务小区 SVD，室外平均吞吐量增益最高 19%，第 5 百分位增益最高 51%。在稀疏宏站条件下，GEVD 基准反而分别损失 8% 和 12%（摘要所述，相对 SVD），而在强干扰的室内场景中其表现具竞争力或最佳。在中等负载、干扰较弱的情形下，加权构造与 SVD 的差距约在 2% 以内。作者将其定位为固定 GEVD 选择的反例，而非任一类方法全局最优的结论，并将参数自适应、接收端效应的因果分离、更高移动性和不完美互易校准列为开放问题。

## Key technical points (EN)

- Setting: TDD reciprocity uplink; UE estimates downlink channel from CSI-RS, applies its precoder to a precoded SRS; gNB picks rank, SRI and MCS and detects PUSCH with an MMSE receiver using DMRS-estimated covariance.
- Candidates: serving-only SVD, leakage-based GEVD, affine and whitened covariance constructions, with local leakage information from selected neighbouring-cell reference signals.
- Scenarios: UMi-100, UMi-200, UMa-200, UMa-500, and two indoor-factory layouts; 3.5 GHz, 20 MHz, up to four co-scheduled UEs per cell, 25 drops.
- Outdoor result at 70% utilization: up to 19% mean and 51% fifth-percentile throughput over serving-only SVD; GEVD loses 8% and 12% in sparse macro conditions and is competitive or best under strong indoor interference.
- Conclusion as stated: GEVD is not uniformly best; the results motivate condition-dependent control of the signal-leakage tradeoff.

## Key technical points (ZH)

- 设置：TDD 互易上行；UE 由 CSI-RS 估计下行信道，将预编码器作用于预编码 SRS；gNB 选择秩、SRI 和 MCS，并用基于 DMRS 估计协方差的 MMSE 接收机检测 PUSCH。
- 候选方案：仅服务小区 SVD、泄漏型 GEVD、仿射与白化协方差构造，并利用所选邻区参考信号获得本地泄漏信息。
- 场景：UMi-100、UMi-200、UMa-200、UMa-500 及两种室内工厂布局；3.5 GHz、20 MHz、每小区最多 4 个同时调度 UE、25 次撒点。
- 70% 利用率下的室外结果：相对仅服务小区 SVD，平均吞吐量最高 +19%、第 5 百分位最高 +51%；稀疏宏站下 GEVD 损失 8% 和 12%，强干扰室内场景下具竞争力或最佳。
- 论文结论：GEVD 并非处处最优；结果支持对信号-泄漏折中进行随条件变化的控制。

## Why it matters / what's new (EN)

Within the KB's 5G NR bin this is a system-level result about UE-side uplink precoding rather than a new standard feature: it tests an existing closed-form rule through the NR sounding, rank and link-adaptation loop and reports where it stops being preferable. All figures come from the authors' simulator with the stated settings, at a UE speed of 0.3 km/h, so higher mobility and imperfect calibration are not covered, as the authors note.

## Why it matters / what's new (ZH)

在知识库的 5G NR 主题下，本文是一项关于 UE 侧上行预编码的系统级结果，而非新的标准特性：它让现有闭式准则经过 NR 探测、秩与链路自适应闭环，并报告其不再占优的条件。所有数据均来自作者在所述设置下的仿真器，UE 速度为 0.3 km/h，因此更高移动性与不完美校准未被覆盖，作者也作了说明。

## Images

None.
