---
id: 2026-12-09_arxiv-fbl-urllc-beamforming-full-duplex-leo-non-reciprocal-bd-ris
date_published: 2026-11-17
date_found: 2026-12-09
type: academic-paper
technology: satellite
title_en: "Finite-Blocklength URLLC Beamforming for Full-Duplex LEO Satellite Systems with Non-Reciprocal BD-RIS"
title_zh: "含非互易 BD-RIS 的全双工低轨卫星系统有限码长 URLLC 波束赋形"
url: "https://arxiv.org/abs/2612.08085"
source_quality: full
topics: [LEO, in-band full-duplex, BD-RIS, non-reciprocal, URLLC, finite blocklength, self-interference, beamforming]
topic_primary: leo-constellations
topics_secondary: [ntn]
novelty_score: 2
---

## Summary (EN)

Muhammad Shoaib Ayub, Rehan Khan, Nouman Ijaz, Rana Muhammad Subhan, Muhammad Arslan, Insoo Koo (University of Ulsan) and Felipe Augusto Pereira de Figueiredo (INATEL) study ultra-reliable low-latency communication (URLLC) in an in-band full-duplex (FD) LEO satellite whose transmit and receive feeds illuminate an on-board non-reciprocal beyond-diagonal reconfigurable intelligent surface (NR-BD-RIS). The asymmetric unitary scattering matrix shapes the uplink and downlink cascaded channels independently, under residual self-interference (SI). The paper states that an earlier NR-BD-RIS FD satellite design maximizes the Shannon rate and omits the finite-blocklength (FBL) penalty of short packets.

For a given blocklength and block-error-rate (BLER) target, the authors maximize a weighted sum of the downlink and uplink minimum FBL rates over the satellite precoder, uplink powers, receive combiners and a block-unitary scattering matrix. The solver is an alternating projected-gradient algorithm with a Shannon-rate warm start, closed-form MMSE combiners, projected Adam updates, polar retraction and reciprocal-first continuation.

The comparison is a paired Monte-Carlo simulation over 50 channel realizations with equal iteration budgets for all schemes (published at the 11th Workshop on Communication Networks and Power Systems, WCNPS 2026). The default point is a 600 km, 10.5 GHz link with users in a 150 km-radius disk, a 33 dBm VSAT-class uplink terminal and 10 dB Rician fading. At that point FD with BD-RIS reaches 1.72-1.73 bpcu weighted rate, 84% above the SI-free half-duplex (HD) baseline; diagonal RIS loses 37% and has zero uplink rate; and evaluating the proposed design with Shannon rates instead of the FBL expression would report 2.11 bpcu, a 23% overestimate (14% on the downlink, 86% on the uplink). Across satellite power the FD gain over HD grows from 72% at 40 dBm to 93% at 56 dBm.

Non-reciprocal BD-RIS is only 0.45% below reciprocal BD-RIS at the default point (reciprocal is higher by 0.008 bpcu); its advantage is 2.3% at 40 dBm, and extra insertion loss of about 0.1 dB removes it (at 0.25 dB it becomes a 4.4% deficit at 40 dBm). The Shannon-objective design stays within 0.7% of the FBL-aware design at every power, and the authors conclude that FBL theory matters for dimensioning rather than beam design in this regime. FD operation needs four receive antennas for the rank-2 SI case studied, and the unknown SI power must stay about 10 dB or more below the noise.

## Summary (ZH)

蔚山大学的 Muhammad Shoaib Ayub、Rehan Khan、Nouman Ijaz、Rana Muhammad Subhan、Muhammad Arslan、Insoo Koo 与 INATEL 的 Felipe Augusto Pereira de Figueiredo 研究同频全双工（FD）低轨卫星中的超可靠低时延通信（URLLC）：其发射与接收馈源照射星上非互易超越对角可重构智能表面（NR-BD-RIS）。非对称酉散射矩阵可在残余自干扰（SI）下独立塑造上行与下行级联信道。论文指出，此前的 NR-BD-RIS 全双工卫星设计最大化香农速率，未考虑短包的有限码长（FBL）代价。

在给定码长与误块率（BLER）目标下，作者针对卫星预编码器、上行功率、接收合并器和分块酉散射矩阵，最大化下行与上行最小 FBL 速率的加权和。求解器为交替投影梯度算法，含香农速率热启动、闭式 MMSE 合并器、投影 Adam 更新、极分解回缩和“先互易”延拓。

对比采用 50 个信道实现的配对蒙特卡洛仿真，所有方案迭代预算相同（发表于第 11 届通信网络与电力系统研讨会 WCNPS 2026）。默认点为 600 km、10.5 GHz 链路，用户分布在半径 150 km 的圆盘内，上行为 33 dBm 的 VSAT 级终端，莱斯因子 10 dB。在该点，带 BD-RIS 的 FD 加权速率为 1.72-1.73 bpcu，比无自干扰的半双工（HD）基线高 84%；对角 RIS 损失 37% 且上行速率为零；若用香农速率代替 FBL 表达式评估所提设计，将报告 2.11 bpcu，高估 23%（下行 14%，上行 86%）。随卫星功率变化，FD 相对 HD 的增益从 40 dBm 时的 72% 增至 56 dBm 时的 93%。

在默认点，非互易 BD-RIS 比互易 BD-RIS 低 0.45%（互易高 0.008 bpcu）；其优势在 40 dBm 时为 2.3%，约 0.1 dB 的额外插入损耗即可抵消（40 dBm 时 0.25 dB 损耗变为 4.4% 的劣势）。香农目标设计在各功率下与 FBL 感知设计相差不超过 0.7%，作者结论是：在该工作区间内，FBL 理论对系统定量设计而非波束设计有意义。所研究的秩 2 自干扰情形下，FD 运行需要四根接收天线，且未知的自干扰功率须比噪声低约 10 dB 或更多。

## Key technical points (EN)

- **System:** group-connected NR-BD-RIS mounted on the satellite; DL signals and UL signals traverse the surface in opposite directions with different responses; residual SI couples the transmit feed to the receive feed.
- **Baselines:** reciprocal BD-RIS, diagonal RIS, Shannon-objective and half-duplex designs on common channel realizations with equal iteration budgets.
- **Headline numbers (simulation, default point 600 km, 10.5 GHz, 50 realizations):** FD+BD-RIS 84% above SI-free HD at the default point and 72% (40 dBm) to 93% (56 dBm) across satellite power; Shannon evaluation overestimates the URLLC rate by 23% (14% DL, 86% UL); diagonal RIS 37% lower weighted rate with zero UL.
- **Non-reciprocity:** 0.45% below reciprocal at the default point, 2.3% above at 40 dBm; about 0.1 dB extra insertion loss offsets it. The authors say weighted differences of about 2% cannot be attributed to non-reciprocity alone (solver variability).
- **Limits stated:** perfect instantaneous CSI assumed outside the SI-CSI study; the 65-iteration solve takes about 1.7 s per realization in unoptimized PyTorch on one CPU core, so it is not meant to run per slot as implemented.
- **Sensitivities studied:** satellite power, blocklength and BLER target, RIS size and group size, residual SI, receive antennas, SI-CSI quality, insertion loss, smoothing and initialization.
- **Scope:** simulation only; no hardware measurement.

## Key technical points (ZH)

- **系统：** 星载分组连接 NR-BD-RIS；上下行信号沿相反方向穿过表面并具有不同响应；残余 SI 将发射馈源耦合到接收馈源。
- **基线：** 互易 BD-RIS、对角 RIS、香农目标设计和半双工设计，在相同信道实现和相同迭代预算下比较。
- **主要数字（仿真，默认点 600 km、10.5 GHz，50 个实现）：** 默认点 FD+BD-RIS 比无自干扰 HD 高 84%，随卫星功率为 72%（40 dBm）至 93%（56 dBm）；香农评估高估 URLLC 速率 23%（下行 14%，上行 86%）；对角 RIS 加权速率低 37%，上行为零。
- **非互易性：** 默认点比互易方案低 0.45%，40 dBm 时高 2.3%；约 0.1 dB 额外插入损耗即可抵消。作者称约 2% 的加权差异不能仅归因于非互易性（求解器波动）。
- **所述局限：** 除 SI-CSI 研究外假设理想瞬时 CSI；65 次迭代的求解在未优化的单核 CPU PyTorch 上每个实现约 1.7 s，因此按现有实现不适合逐时隙运行。
- **研究的敏感性：** 卫星功率、码长与 BLER 目标、RIS 规模与分组大小、残余 SI、接收天线数、SI-CSI 质量、插入损耗、平滑和初始化。
- **范围：** 仅为仿真，无硬件测量。

## Why it matters / what's new (EN)

The paper adds finite-blocklength analysis to an earlier NR-BD-RIS FD satellite design: short-packet reliability is better judged with FBL rates than Shannon rates, and the non-reciprocity benefit is small and sensitive to insertion loss.

## Why it matters / what's new (ZH)

论文在此前 NR-BD-RIS 全双工卫星设计的基础上加入有限码长分析：短包可靠性用 FBL 速率比香农速率更合适，非互易性的收益较小且对插入损耗敏感。
