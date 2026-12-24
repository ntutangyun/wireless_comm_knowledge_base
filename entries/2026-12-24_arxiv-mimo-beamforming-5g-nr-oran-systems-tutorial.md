---
id: 2026-12-24_arxiv-mimo-beamforming-5g-nr-oran-systems-tutorial
date_published: 2026-12-18
date_found: 2026-12-24
type: academic-paper
technology: cellular
title_en: "MIMO and Beamforming in 5G NR: A Systems-Level Tutorial on 3GPP Procedures, O-RAN Interfaces, and DU/RU Design"
title_zh: "5G NR 中的 MIMO 与波束赋形：面向 3GPP 流程、O-RAN 接口与 DU/RU 设计的系统级教程"
url: "https://arxiv.org/abs/2612.31445"
source_quality: full
topics: [MIMO, beamforming, O-RAN, Split-7-2x, fronthaul, SRS, CSI-RS]
topic_primary: cellular-massive-mimo
topics_secondary: [open-ran, 5g-nr]
novelty_score: 3
cover: "assets/2026-12-24_arxiv-mimo-beamforming-5g-nr-oran-systems-tutorial/cover.png"
cover_kind: screenshot
---

## Summary (EN)
Gabriele Gemmi, Hithesh Shekar, Chris Wozny, Tommaso Melodia and Michele Polese (Northeastern University) write a tutorial that translates between the textbook MIMO model (channel matrix H, precoder W) and what deployed 5G uses: 3GPP reference signals, codebook indices, TCI states and RRC parameters, plus O-RAN radio categories, Open Fronthaul section extensions and beam tables. The baseline is 3GPP Release 17 and O-RAN WG4 specifications, with Release 18/19 relaxations noted.

It follows the precoder across a disaggregated base station: how the channel is partially observed through CSI-RS, SRS and DMRS, where precoding is computed and applied on either side of the Split 7-2x boundary, and what it costs in fronthaul bandwidth and timing. Two running examples are a 64T64R Category-B TDD cell and a 4T4R Category-A cell.

Among the figures given for a 100 MHz, 30 kHz carrier: uncompressed per-direction fronthaul is 188 Gbps for a 64T64R Category-A radio against 23.5 Gbps for Category B with 8 layers; raw 64-chain SRS forwarded in one symbol peaks at 106 Gbps with 9-bit block floating point. The paper closes with a constraints checklist, a table of what is standardized versus left to implementation, and open problems.

## Summary (ZH)
美国东北大学的 Gabriele Gemmi、Hithesh Shekar、Chris Wozny、Tommaso Melodia 与 Michele Polese 撰写了一篇教程，在教科书 MIMO 模型（信道矩阵 H、预编码器 W）与实网 5G 实际使用的机制之间做对照翻译：3GPP 参考信号、码本索引、TCI 状态与 RRC 参数，以及 O-RAN 射频单元类别、开放前传段扩展和波束表。基线为 3GPP Release 17 与 O-RAN WG4 规范，并注明 Release 18/19 的放宽项。

教程沿解耦基站追踪预编码器：信道如何经 CSI-RS、SRS、DMRS 被部分观测，预编码在 Split 7-2x 边界两侧何处计算与施加，以及在前传带宽与时序上的代价。两个贯穿示例是 64T64R Category-B TDD 小区与 4T4R Category-A 小区。

针对 100 MHz、30 kHz 载波给出的部分数字：64T64R Category-A 单方向未压缩前传为 188 Gbps，而 8 层的 Category B 为 23.5 Gbps；64 通道原始 SRS 在一个符号内转发时，9 位块浮点下峰值为 106 Gbps。文末给出约束清单、标准化与实现自定部分的对照表以及开放问题。

## Key technical points (EN)
- NR never delivers the full channel matrix to the gNB: it gives quantized recommendations, soundings of the sounded UE antennas and demodulation pilots.
- Declaring SRS streams non-delay-managed and spreading a symbol over four lowers the peak to 26.4 Gbps.
- Reciprocity needs O-RU calibration; the stated SIR caps are about 30.3 dB at 5 degrees and 20.7 dB at 15 degrees of phase error.
- With ageing channel estimates, at 30 km/h the mean-age SIR caps fall to 7.9 and 6.0 dB for the two timing loops analysed.
- Open problems include coherent joint transmission calibration, placement of AI/ML CSI models, energy saving, L1/L2-triggered mobility and 6G evolution.

## Key technical points (ZH)
- NR 从不向 gNB 提供完整信道矩阵：只有量化的推荐值、对已探测终端天线的探测以及解调导频。
- 将 SRS 流声明为非时延管理并把一个符号分摊到四个符号，峰值降至 26.4 Gbps。
- 互易性依赖 O-RU 校准；文中给出相位误差 5 度和 15 度时 SIR 上限约为 30.3 dB 与 20.7 dB。
- 考虑信道估计老化，30 km/h 时所分析的两种时序环路平均龄期 SIR 上限降至 7.9 与 6.0 dB。
- 开放问题包括相干联合传输校准、AI/ML CSI 模型的部署位置、节能、L1/L2 触发的移动性以及 6G 演进。

## Why it matters / what's new (EN)
A single reference connecting algorithm-level MIMO notation to 3GPP and O-RAN clauses and fronthaul budgets. It sits alongside implementation work such as the SORU open-source O-RU entry of 2026-12-09.

## Why it matters / what's new (ZH)
一份把算法层 MIMO 记号与 3GPP、O-RAN 条款及前传预算对应起来的参考资料，可与 2026-12-09 的开源 O-RU（SORU）条目等实现类工作对照阅读。

## Images
None.
