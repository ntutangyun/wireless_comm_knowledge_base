---
id: 2026-12-28_arxiv-ir-uwb-implant-wearable-bci-layered-protocol
date_published: 2026-09-01
date_found: 2026-12-28
type: academic-paper
technology: uwb
title_en: "An Implant-to-Wearable IR-UWB Transmitter-Receiver Architecture and Layered Protocol for High-Density Brain-Computer Interfaces"
title_zh: "面向高密度脑机接口的植入端到可穿戴端 IR-UWB 收发架构与分层协议"
url: "https://arxiv.org/abs/2609.22207"
source_quality: full
topics: [UWB, IR-UWB, brain-computer-interface, implant-telemetry, layered-protocol, pulse-width-modulation, DBPSK]
topic_primary: uwb-ranging
topics_secondary: []
novelty_score: 2
cover: "assets/2026-12-28_arxiv-ir-uwb-implant-wearable-bci-layered-protocol/cover.png"
cover_kind: screenshot
---

## Summary (EN)
G. D. Su and Y. Mo specify a one-way impulse-radio UWB (IR-UWB) uplink that carries neural data from a brain implant to a wearable receiver. It is a data link, not a ranging system, and the study is pre-silicon simulation: no transmitter or receiver was fabricated and there is no measured, animal or human channel. The implant's ring-oscillator and edge-combining transmitter circuit is attributed by the authors to earlier work by Lei et al. (2024).

The protocol splits data into two independently coded and verified lanes. A Base lane is carried by pulse width (3 or 5 RF cycles in the baseline profile); an optional Enhancement lane adds differential BPSK polarity changes on the same bursts. If the Enhancement lane fails, verified Base data is still delivered and explicitly marked as missing its Enhancement part. The wearable receiver updates short- and long-pulse templates from a known training field in each packet and falls back conservatively when the training is unreliable.

A frozen campaign of 80,000 synthetic packet trials gives, at a nominal 18 dB in the same-distribution population, a strict complete-packet success rate of 88.1% for the Base-only mode (M0) and 75.8% for the layered mode (M1) with 3/5-cycle widths. Under the shifted stress population the figures fall to 66.1% and 41.6%. The authors state that neither result establishes product reliability.

## Summary (ZH)
G. D. Su 与 Y. Mo 给出一条单向脉冲无线电 UWB（IR-UWB）上行链路，将脑部植入体的神经数据传给可穿戴接收机。这是数据链路而非测距系统，研究为流片前仿真：没有制造任何发射机或接收机，也没有实测、动物或人体信道。作者说明植入端的环形振荡器与边沿合成发射电路来自 Lei 等人（2024）的前期工作。

协议将数据分为两条独立编码、独立校验的通道。Base 通道由脉冲宽度承载（基线配置为 3 或 5 个射频周期）；可选的 Enhancement 通道在同一批脉冲上叠加差分 BPSK 极性变化。若 Enhancement 通道失败，通过校验的 Base 数据仍会交付，并明确标记缺少 Enhancement 部分。可穿戴接收机利用每个数据包中的已知训练字段更新短、长脉冲模板，训练不可靠时保守回退。

一组冻结参数的 80,000 次合成数据包试验显示：在标称 18 dB、同分布样本集下，3/5 周期宽度时仅 Base 模式（M0）的严格完整包成功率为 88.1%，分层模式（M1）为 75.8%；在偏移压力样本集下分别降至 66.1% 与 41.6%。作者指出这两组结果都不能证明产品级可靠性。

## Key technical points (EN)
- Nominal 300 MHz symbol rate with a 4.2 GHz carrier; packet order is acquisition, width training, phase training, start-of-frame delimiter, robust header, then payload with pilots.
- One envelope branch handles acquisition, timing and pulse-width demapping; one time-shared burst I/Q branch serves the optional phase lane.
- Across the full sweep, online templates reach 24.4% macro-average strict complete success, against 21.7% for scalar-width detection and 16.2% for fixed templates.
- The quality gate accepts 70.9% of packets and its fallback lowers the macro-average from 24.4% to 21.6%; the authors describe it as a failure-semantics mechanism, not a reliability improvement.
- The online method is estimated at 320 operations per symbol and 1024 bytes of coefficient and state storage; these are algorithmic counts, not area or power.
- In a separate single-tap reference condition at 12 dB, two-copy soft combining with a repeated header and tail-biting payload code reaches 85.0% (M0) and 91.2% (M1), with all copies charged in energy and latency.

## Key technical points (ZH)
- 标称符号率 300 MHz、载波 4.2 GHz；数据包顺序为捕获、宽度训练、相位训练、帧起始定界符、鲁棒包头，然后是带导频的载荷。
- 一条包络支路负责捕获、定时与脉宽解映射；一条分时复用的突发 I/Q 支路服务于可选的相位通道。
- 在全部扫描条件上，在线模板的严格完整成功率宏平均为 24.4%，标量宽度检测为 21.7%，固定模板为 16.2%。
- 质量门限接受 70.9% 的数据包，其回退使宏平均从 24.4% 降至 21.6%；作者将其描述为失败语义机制，而非可靠性提升手段。
- 在线方法估计为每符号 320 次运算、1024 字节系数与状态存储；这些是算法层面的计数，不代表面积或功耗。
- 在单独的单径参考条件下（12 dB），重复包头加咬尾载荷码的两份软合并达到 85.0%（M0）与 91.2%（M1），所有副本均计入能耗与时延。

## Why it matters / what's new (EN)
The paper treats an IR-UWB implant link as a full system, from packet format and coding through receiver partition to what is reported to the host when part of a packet fails. Its limits are large and stated by the authors: synthetic tissue-proxy channels, a nominal SNR axis that cannot be converted to range or transmit power without measured, jointly calibrated hardware and channel data, sensitivity of the phase path to the simulation sampling rate, and code and raw traces that are not publicly released.

## Why it matters / what's new (ZH)
该文把 IR-UWB 植入链路作为完整系统处理：从数据包格式、编码到接收机划分，再到部分数据失败时向主机报告什么。其局限很大，且由作者自行说明：组织信道为合成代理模型；标称信噪比坐标在缺少经实测并联合校准的硬件与信道数据时，无法换算为距离或发射功率；相位通路对仿真采样率敏感；代码与原始记录未公开。

## Images
None.
