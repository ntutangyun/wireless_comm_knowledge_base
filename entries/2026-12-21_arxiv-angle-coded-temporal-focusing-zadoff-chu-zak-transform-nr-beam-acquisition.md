---
id: 2026-12-21_arxiv-angle-coded-temporal-focusing-zadoff-chu-zak-transform-nr-beam-acquisition
date_published: 2026-12-16
date_found: 2026-12-21
technology: cellular
type: academic-paper
title_en: "Angle-Coded Temporal Focusing: a cyclic-shift Zadoff-Chu pilot that sweeps a DFT beam per sample for one-symbol 5G NR beam acquisition"
title_zh: "角度编码时间聚焦（ACTF）：逐采样扫描 DFT 波束的循环移位 Zadoff-Chu 导频，实现单符号 5G NR 波束获取"
url: "https://arxiv.org/abs/2612.26454"
source_quality: full
topics: [beam-management, SSB-sweep, Zadoff-Chu, Zak-transform, digital-array, beamspace-channel-estimation, Doppler-CFO, ISAC]
topic_primary: 5g-nr
topics_secondary: [cellular-massive-mimo, 6g-vision]
novelty_score: 4
cover: "https://arxiv.org/html/2612.26454v1/system_model.png"
cover_kind: figure
---

## Summary (EN)

In 5G NR beam management the gNB sweeps synchronization signal blocks (SSBs) over a codebook and the UE feeds back only quantized received powers, so acquisition latency scales with the codebook size. This paper studies angle-coded temporal focusing (ACTF), a pilot for fully digital arrays in which every antenna transmits the same Zadoff-Chu sequence with an antenna-specific cyclic shift. When the sequence length is the square of the shift, the paper shows that this cyclic-shift training radiates a different DFT beam in every sample using constant-modulus antennas, so the departure angle is encoded in the arrival time of focused pulses.

At a single-antenna UE, a two-dimensional Zak transform followed by a fixed re-indexing turns one received block into the beamspace-delay channel, and the angle estimate reaches the Cramer-Rao bound above a threshold. Doppler and frequency offsets displace the beam and delay coordinates by the same integer; a pair of up-chirp and down-chirp blocks removes this, with a coherent or a non-coherent receiver, and an extension to monostatic sensing is derived. Against comb, cyclic-delay, circulating-code and rainbow-beam pilots of equal energy, ACTF is reported to be the only one that both provides the multipath channel and tolerates frequency offsets of several subcarriers without a frequency search. For the considered NR configuration, simulations indicate 16-fold and 108-fold shorter acquisition than symbol-level and SSB sweeps respectively, when the link budget is not the limiting factor. The results are simulations; no hardware measurement is reported.

## Summary (ZH)

在 5G NR 波束管理中，gNB 在码本上扫描同步信号块（SSB），UE 只反馈量化后的接收功率，因此获取时延随码本规模增长。本文研究角度编码时间聚焦（ACTF），这是一种面向全数字阵列的导频：每根天线发送同一条 Zadoff-Chu 序列，但使用各自不同的循环移位。当序列长度等于移位量的平方时，论文证明这种循环移位训练在每个采样点用恒模天线辐射出不同的 DFT 波束，从而把发射角编码在聚焦脉冲的到达时间中。

在单天线 UE 处，二维 Zak 变换加固定的重新索引，可把一个接收块转换为波束域-时延信道，角度估计在门限以上达到克拉美-罗界。多普勒和频偏会使波束和时延坐标同时平移同一个整数；一对上扫频和下扫频块（相干或非相干接收机）可消除该平移，并推导了向单站感知的扩展。与等能量的梳状、循环时延、循环码和彩虹波束导频相比，据报告 ACTF 是唯一既能提供多径信道、又能在无需频率搜索的情况下容忍数个子载波频偏的方案。对所考虑的 NR 配置，仿真表明在链路预算不构成限制时，获取时间分别比符号级扫描和 SSB 扫描缩短 16 倍和 108 倍。结果均来自仿真，未报告硬件测量。

## Key technical points (EN)

- Pilot: all antennas send the same Zadoff-Chu sequence of length P^2 with cyclic shifts that are multiples of P; each sample radiates a different DFT beam, an exact beam sweep at the sampling rate.
- Receiver: Zak transform of one received block gives the beam-delay map; the optimal least-squares estimate is obtained at FFT complexity; per-tap channel and delay profile are obtained along with the angle.
- Doppler/CFO: both coordinates shift by the same integer; an up/down-chirp pair removes the shift (coherent) or a non-coherent receiver immune to a common CFO is used. Also usable with RSRP-type magnitude-only measurements for the angle estimator.
- NR fit: one ACTF block fits in one OFDM symbol; in the 120 kHz numerology the block takes 8.9 microseconds, versus 143 microseconds for the symbol-level sweep (16x) and 0.96 ms for the SSB sweep (108x); the authors note these factors depend on the assumed burst configuration and that another single-symbol orthogonal pilot such as the comb pilot would reach a comparable time.
- Low-SNR caveat: in the energy-limited regime ACTF needs 1.2-1.4x more time than the symbol-level sweep because of a 1.5 dB threshold penalty; the gain appears only above about -30 dB, where sweeps become dwell-limited.
- Limits stated: fully digital arrays, single cell; multi-cell operation, hybrid architectures, feedback of the beam-delay map, and near-field and beam-squint regimes are left as future work.

## Key technical points (ZH)

- 导频：所有天线发送同一条长度为 P^2 的 Zadoff-Chu 序列，循环移位为 P 的整数倍；每个采样点辐射不同的 DFT 波束，即以采样率进行精确的波束扫描。
- 接收机：对一个接收块做 Zak 变换得到波束-时延图；最优最小二乘估计以 FFT 复杂度获得；除角度外还可得到逐径信道和时延谱。
- 多普勒/频偏：两个坐标平移相同整数；用上/下扫频对消除平移（相干），或采用对公共频偏免疫的非相干接收机。角度估计器也可用于仅含幅度的 RSRP 类测量。
- 与 NR 的契合：一个 ACTF 块占一个 OFDM 符号；在 120 kHz 参数集下该块耗时 8.9 微秒，符号级扫描为 143 微秒（16 倍），SSB 扫描为 0.96 ms（108 倍）；作者指出这些倍数取决于所假设的突发配置，梳状导频等其他单符号正交导频可达到相当的时间。
- 低信噪比的代价：在能量受限区间，由于 1.5 dB 的门限惩罚，ACTF 比符号级扫描多用 1.2-1.4 倍的时间；约在 -30 dB 以上扫描变为受驻留时间限制时才显出优势。
- 作者说明的局限：全数字阵列、单小区；多小区运行、混合架构、波束-时延图的反馈以及近场和波束偏斜情形留待未来工作。

## Why it matters / what's new (EN)

NR's SSB-based beam acquisition is a known latency and overhead cost at mmWave. This paper studies a pilot that probes all DFT beams within one block, and ties it to NR numerology and procedures (SSB, 120 kHz symbols). The headline speed-ups are simulation results for one configuration and depend on the link budget. The paper targets fully digital arrays; it notes a hybrid array could apply it across its RF chains but leaves hybrid architectures to future work.

## Why it matters / what's new (ZH)

NR 基于 SSB 的波束获取在毫米波下是已知的时延和开销来源。本文研究一种在一个块内探测全部 DFT 波束的导频，并将其与 NR 参数集和流程（SSB、120 kHz 符号）联系起来。文中的加速倍数是针对某一配置的仿真结果，且取决于链路预算。论文面向全数字阵列；文中指出混合阵列可在其射频链上应用，但混合架构留待未来工作。

## Images

None.
