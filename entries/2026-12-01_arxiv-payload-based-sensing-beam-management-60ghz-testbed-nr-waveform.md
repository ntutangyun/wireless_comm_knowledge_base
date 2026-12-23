---
id: 2026-12-01_arxiv-payload-based-sensing-beam-management-60ghz-testbed-nr-waveform
date_published: 2026-11-26
date_found: 2026-12-01
type: academic-paper
technology: cellular
title_en: "Payload-Based Sensing for Beam Management: Experimental Validation on a mmWave Testbed"
title_zh: "基于业务载荷的感知用于波束管理：毫米波测试床上的实验验证"
url: "https://arxiv.org/abs/2611.35817"
source_quality: full
topics: [ISAC, 5G-NR, mmWave, 60GHz, beam-management, Kalman-filter, PDSCH, testbed, analog-beamforming]
topic_primary: 5g-nr
topics_secondary: [6g-vision]
novelty_score: 3
cover: "https://arxiv.org/html/2611.35817v1/fig1.png"
cover_kind: figure
---

## Summary (EN)

Yunxin Li, Fan Liu, Hany Assasa, Haoqiu Xiong, Raquel Marina Noguera Oishi and Sofie Pollin (KU Leuven ESAT and the National Mobile Communications Research Laboratory, Southeast University) report an experimental check of sensing-assisted beam management in which the 5G NR communication payload itself is used for sensing. The paper states that most existing integrated sensing and communication (ISAC) prototypes rely on dedicated sensing signals or specially designed pilots, which consume time-frequency resources, and that conventional beam tracking is reactive because beam updates follow link-quality degradation or an explicit beam sweep.

The testbed operates at 60 GHz with a Xilinx Zynq UltraScale+ RFSoC for baseband processing and acquisition and Pharrowtech 8x8 phased-array modules for analog beamforming. The gNB uses two co-located RF front-ends on a shared reference clock for monostatic sensing, and the UE at 1 m perpendicular distance acts as both communication user and radar target. The gNB sends a PDSCH-style NR OFDM payload (QPSK, 42 resource blocks, 504 active subcarriers of a 1024-point FFT, about 1.73 GHz occupied bandwidth, nominal range resolution 8.7 cm) with DMRS and PTRS but no dedicated sensing waveform. Range is read from the echo by IFFT of the estimated sensing channel, mapped to cross-range using a known roadside geometry, tracked with a Kalman filter, and used to predict the UE angle and switch among five codebook beams (-48 to 0 degrees in 12-degree steps) before link quality drops. The baseline is conventional SSB sweeping with SS-RSRP comparison.

## Summary (ZH)

Yunxin Li、Fan Liu、Hany Assasa、Haoqiu Xiong、Raquel Marina Noguera Oishi 与 Sofie Pollin（鲁汶大学 ESAT 与东南大学移动通信国家重点实验室）报告了一项感知辅助波束管理的实验验证，其中直接利用 5G NR 通信业务载荷做感知。论文指出，多数现有通感一体化（ISAC）原型依赖专用感知信号或专门设计的导频，占用时频资源；而传统波束跟踪是被动式的，因为波束更新发生在链路质量下降之后或显式波束扫描之后。

测试床工作在 60 GHz，使用 Xilinx Zynq UltraScale+ RFSoC 进行基带处理与采集，以 Pharrowtech 8x8 相控阵模块实现模拟波束赋形。gNB 使用共享参考时钟的两个共址射频前端做单站感知，位于垂直距离 1 m 处的 UE 同时充当通信用户与雷达目标。gNB 发送 PDSCH 式的 NR OFDM 载荷（QPSK、42 个资源块、1024 点 FFT 中的 504 个有效子载波、占用带宽约 1.73 GHz、标称距离分辨率 8.7 cm），含 DMRS 与 PTRS，但没有专用感知波形。通过对估计出的感知信道做 IFFT 从回波读出距离，借助已知的路侧几何关系换算为横向位置，用卡尔曼滤波跟踪，并据此预测 UE 角度，在链路质量下降之前于五个码本波束（-48 度至 0 度，间隔 12 度）之间切换。基线为传统的 SSB 扫描加 SS-RSRP 比较。

## Key technical points (EN)

- Setup limits stated in the paper: single-RF-chain analog arrays prevent direct angle estimation, so the scheme relies on range plus known geometry; it suits locally straight road segments where the perpendicular distance stays roughly constant, and turns or large lateral deviations would degrade prediction. No explicit angle or velocity measurement is made.
- Measurement protocol: 25 discrete UE positions at 5 cm spacing, treated as snapshots 20 ms apart, equivalent to an along-track speed of 2.5 m/s.
- Accuracy: about 90% of the Kalman-filter cross-range estimates have absolute error below 3 cm, against about 30 cm for inferring position from the selected beam's center angle in the communication-only codebook approach.
- Communication quality: BER is nearly identical to the baseline over most of the track (the same beams are chosen at the first two switches); the sensing-assisted scheme gives comparable or slightly better BER at the last switch. No FEC is applied in the testbed, so BER is uncoded.
- Throughput: assuming 5 ms of each 20 ms SS burst period is reserved for beam sweeping in the baseline (25% overhead), effective throughput rises from about 1.05 Gbps to 1.40 Gbps for the proposed scheme, which avoids periodic sweeping (under the paper's overhead assumptions and when BER is sufficiently low).
- Future work named by the authors: general mobility and multi-UE scenarios with angle and Doppler measurements, hybrid or digital beamforming, and learning-based beam-quality prediction.

## Key technical points (ZH)

- 论文说明的配置限制：单射频链模拟阵列无法直接估计角度，因此方案依赖距离加已知几何关系；它适用于垂直距离大致不变的局部直线路段，转弯或较大横向偏移会降低预测精度。实验中没有显式的角度或速度测量。
- 测量方案：UE 的 25 个离散位置，间隔 5 cm，视为相隔 20 ms 的快照，相当于沿轨速度 2.5 m/s。
- 精度：约 90% 的卡尔曼滤波横向位置估计绝对误差低于 3 cm，而仅通信的码本方式（由所选波束中心角推断位置）约为 30 cm。
- 通信质量：沿轨迹大部分区段的误码率与基线几乎相同（前两次切换选择的波束一致）；在最后一次切换处，感知辅助方案的误码率相当或略优。测试床未使用前向纠错，因此误码率为未编码结果。
- 吞吐：假设基线在每 20 ms SS 突发周期中预留 5 ms 做波束扫描（25% 开销），则所提方案因无需周期性扫描，有效吞吐由约 1.05 Gbps 提升至 1.40 Gbps（在论文的开销假设下、且误码率足够低时）。
- 作者列出的后续工作：结合角度与多普勒测量的更一般移动模式与多用户场景、混合或数字波束赋形，以及基于学习的波束质量预测。

## Why it matters / what's new (EN)

The KB has ISAC and beam-management entries (for example 2026-11-30_arxiv-5g-nr-prs-monostatic-sensing-robotic-arm-indoor-factory on NR PRS monostatic sensing and 2026-09-17_arxiv-fr3-beam-management-effort-6g). This paper's own point of difference is that sensing reuses the data payload rather than a dedicated sensing waveform or extra pilots, and the result is a hardware measurement at 60 GHz rather than a simulation. The evidence is narrow: one UE on a fixed track, five beams, 25 positions, uncoded BER, and a throughput gain that depends on the assumed 25% sweep overhead of the baseline.

## Why it matters / what's new (ZH)

KB 中已有 ISAC 与波束管理方面的条目（如关于 NR PRS 单站感知的 2026-11-30_arxiv-5g-nr-prs-monostatic-sensing-robotic-arm-indoor-factory，以及 2026-09-17_arxiv-fr3-beam-management-effort-6g）。本文自述的区别在于：感知复用数据载荷，而非专用感知波形或额外导频；结果是 60 GHz 的硬件实测而非仿真。证据范围较窄：固定轨迹上的单个 UE、五个波束、25 个位置、未编码误码率，且吞吐增益取决于对基线 25% 扫描开销的假设。

## Images

None.
