---
id: 2026-12-22_arxiv-secure-hybrid-beamforming-cell-free-mmwave-massive-mimo-gevd
date_published: 2026-12-14
date_found: 2026-12-22
technology: cellular
type: academic-paper
title_en: "Hardware-Efficient Secure Hybrid Beamforming in Cell-Free mmWave Massive MIMO"
title_zh: "无小区毫米波大规模 MIMO 中的硬件高效安全混合波束成形"
url: "https://arxiv.org/abs/2612.21619"
source_quality: full
topics: [cell-free massive MIMO, hybrid beamforming, mmWave, physical layer security, artificial noise, GEVD, phase quantization, secrecy rate]
topic_primary: cellular-massive-mimo
topics_secondary: [cellular-security]
novelty_score: 2
cover: "https://arxiv.org/html/2612.21619v1/sm.png"
cover_kind: figure
---

## Summary (EN)

The paper (Abbas, Mahyuddin and Almamori; Universiti Sains Malaysia and University of Baghdad; arXiv v1 submitted 14 December 2026, eess.SP) proposes physical-layer security for cell-free millimeter-wave massive MIMO with practical hybrid beamforming hardware. The authors state that existing secure cell-free work assumes fully-digital precoding (one RF chain per antenna), while cellular secure hybrid beamforming lacks distributed cooperation. Their analog beamformer is built by generalized eigenvalue decomposition (GEVD) to maximise the user-to-eavesdropper channel power ratio in the RF domain; digital precoding, artificial noise (AN) allocation via a two-stage SVD, and secrecy-aware user-centric AP clustering complete the scheme.

Simulations use a 28 GHz Saleh-Valenzuela channel (5 clusters, 10 rays per cluster), a 200 x 200 m area, M = 16 APs with 64 antennas each, K = 4 users, E = 3 single-antenna passive eavesdroppers, SNR 20 dB and 3-bit phase shifters, averaged over 1000 channel realizations. Baselines are MRT without AN and fully-digital RZF with a fixed AN ratio. Perfect CSI of users and eavesdroppers at the central unit is assumed; the authors call the results a theoretical upper bound.

## Summary (ZH)

该论文（Abbas、Mahyuddin、Almamori；马来西亚理科大学和巴格达大学；arXiv v1 提交于 2026 年 12 月 14 日，eess.SP）针对采用实际混合波束成形硬件的无小区毫米波大规模 MIMO 提出物理层安全方案。作者称，现有安全无小区工作假设全数字预编码（每根天线一条射频链），而蜂窝场景的安全混合波束成形缺少分布式协作。其模拟波束成形器通过广义特征值分解（GEVD）在射频域最大化用户与窃听者信道功率比；再配合基于两阶段 SVD 的人工噪声（AN）分配以及考虑保密性的以用户为中心的 AP 分簇。

仿真采用 28 GHz Saleh-Valenzuela 信道（5 个簇、每簇 10 条射线）、200 x 200 m 区域、M = 16 个 AP（各 64 天线）、K = 4 个用户、E = 3 个单天线被动窃听者、SNR 20 dB、3 比特移相器，对 1000 次信道实现取平均。基线为无 AN 的 MRT 以及固定 AN 比例的全数字 RZF。仿真假设中央单元掌握用户与窃听者的理想 CSI，作者称结果为理论上界。

## Key technical points (EN)

- Hybrid architecture: analog constant-modulus precoder with N_b-bit phase shifters plus a baseband precoder with N_RF much smaller than N_t RF chains; threats modelled are independent and colluding MMSE eavesdroppers.
- Reported (abstract): with N_RF = K + 2 RF chains the hybrid design attains 95 to 99% of fully-digital security performance while reducing hardware by up to 90.6%; for K = 4 to 12 users with N_RF = K + 4, hardware reduction is 75 to 87.5%.
- AN allocation: negligible (up to 7%) against independent eavesdroppers; 15 to 20% against colluding MMSE-capable adversaries at medium-to-high SNR, suppressing eavesdropper rates by up to 50 to 70%. With N_RF = K there is no null space for AN, giving a 10 to 12% efficiency loss.
- Phase shifters: 3-bit shifters reach 95 to 98% of infinite-resolution performance; execution time reported as 8 to 12 ms.
- At K = 12 and SNR 20 dB, hybrid with 16 RF chains gives 131.3 bits/s/Hz versus 134.3 for RZF with 64 RF chains (97.8%).
- Stated limits: perfect eavesdropper CSI assumed; imperfect CSI, wideband beam squint and RIS integration are left as future work.

## Key technical points (ZH)

- 混合架构：带 N_b 比特移相器的恒模模拟预编码器加基带预编码器，射频链数 N_RF 远小于天线数 N_t；所考虑的威胁为独立窃听者和具备 MMSE 处理能力的合谋窃听者。
- 报告结果（摘要）：N_RF = K + 2 条射频链时，混合设计达到全数字安全性能的 95 至 99%，硬件最多减少 90.6%；K = 4 至 12 个用户、N_RF = K + 4 时硬件减少 75 至 87.5%。
- AN 分配：对独立窃听者可忽略（至多 7%）；对中高 SNR 下具备 MMSE 能力的合谋窃听者需 15 至 20%，可将窃听速率压低至多 50 至 70%。N_RF = K 时没有可放置 AN 的零空间，效率损失 10 至 12%。
- 移相器：3 比特移相器达到无限分辨率性能的 95 至 98%；报告的执行时间为 8 至 12 ms。
- K = 12、SNR 20 dB 时，16 条射频链的混合方案为 131.3 bits/s/Hz，64 条射频链的 RZF 为 134.3（97.8%）。
- 作者说明的局限：假设窃听者 CSI 理想；非理想 CSI、宽带波束偏斜和 RIS 集成留待后续。

## Why it matters / what's new (EN)

The paper reports that physical-layer secrecy in a cell-free mmWave setting can come close to fully-digital performance with far fewer RF chains, within a perfect-CSI simulation. The authors describe the combination of cell-free, mmWave hybrid hardware constraints and physical-layer security as an unexplored gap and call the framework the first to address it jointly; that claim is theirs and has not been checked here. The link to cellular is the authors' own statement that results suit 5G-Advanced and 6G; no 3GPP procedure is modelled.

## Why it matters / what's new (ZH)

该论文报告，在理想 CSI 的仿真中，无小区毫米波场景下的物理层保密性能可用少得多的射频链接近全数字方案。作者把无小区、毫米波混合硬件约束与物理层安全三者的结合称为尚未被探索的空白，并称该框架是首个联合处理这些方面的方案；这一说法出自作者，此处未做核实。其与蜂窝的联系是作者所述结果适用于 5G-Advanced 和 6G；文中未对任何 3GPP 流程建模。

## Images

None.
