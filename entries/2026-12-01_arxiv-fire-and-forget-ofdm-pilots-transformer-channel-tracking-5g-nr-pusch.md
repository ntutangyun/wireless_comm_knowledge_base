---
id: 2026-12-01_arxiv-fire-and-forget-ofdm-pilots-transformer-channel-tracking-5g-nr-pusch
date_published: 2026-11-27
date_found: 2026-12-01
type: academic-paper
technology: cellular
title_en: "Fire and Forget OFDM Pilots: Transformer-Based Dynamic Wireless Channel Tracking for 5G NR"
title_zh: "“发射即忘”的 OFDM 导频：面向 5G NR 的基于 Transformer 的动态信道跟踪"
url: "https://arxiv.org/abs/2611.36959"
source_quality: full
topics: [5G-NR, PUSCH, channel-prediction, transformer, PatchTST, DMRS, LDPC, decision-directed, high-mobility, pilot-overhead]
topic_primary: cellular-ai
topics_secondary: [5g-nr]
novelty_score: 3
cover: "https://arxiv.org/html/2611.36959v1/SingleSubcarrier_Tracking.png"
cover_kind: figure
---

## Summary (EN)

Vignesh Natarajkumar and Lakshmi Narasimhan Theagarajan (Department of Electrical Engineering, IIT Madras) propose a data-driven receiver for the 5G NR Physical Uplink Shared Channel (PUSCH) in which the UE sends pilots only in an initial burst. After that burst the base station tracks the channel by predicting it with a transformer and refining the prediction with decoded data: symbols corrected by LDPC decoding and verified by CRC are fed back as extra pilots, a decision-directed idea the paper pushes further than earlier work. The motivation is that high-mobility channels (the paper cites V2X, drones and mobile robots) require frequent pilots, which cuts throughput, and that learned channel predictors in the literature still need periodic reference signals to refresh their context.

The work is developed in two steps. A Single-Subcarrier Predictor built on the PatchTST backbone is first studied on a flat-fading single-carrier link with interleaved LDPC frames. It is then extended to a wideband Multi-Subcarrier Predictor with frequency cross-attention across neighboring subcarriers, plus an auxiliary "Scaler" network that corrects the prediction when a slot is lost. If the block error rate of interleaved frames is nonzero for K consecutive frames (K=2 in the single-subcarrier BLER-based experiment), the receiver declares a tracking error and requests a new pilot burst. The 5G NR link uses PUSCH transport-block processing that follows the NR specifications (SISO, 3.5 GHz, 30 kHz subcarrier spacing, 20 MHz, 51 PRBs, TDL-A and TDL-D channels, MCS 13 with 16-QAM and MCS 7 with QPSK, UE speeds from 10 to 400 km/h) and is evaluated only in simulation. Baselines are NR DMRS positions 1 and 2, a learned CNN-ProbSparse time-frequency predictor and a pilot-to-prediction transformer.

## Summary (ZH)

Vignesh Natarajkumar 与 Lakshmi Narasimhan Theagarajan（印度理工学院马德拉斯分校电气工程系）提出一种面向 5G NR 物理上行共享信道（PUSCH）的数据驱动接收机，UE 仅在初始突发中发送导频。此后基站用 Transformer 预测信道，并以译码数据修正预测：经 LDPC 译码纠正并通过 CRC 校验的符号被回灌为额外导频，论文称这是在判决导向思路上比已有工作更进一步。其动机是：高移动性信道（论文提到 V2X、无人机与移动机器人）需要频繁发送导频，从而降低吞吐，而文献中的学习型信道预测器仍需周期性参考信号来刷新上下文。

工作分两步展开。先在带交织 LDPC 帧的平坦衰落单载波链路上研究基于 PatchTST 骨干的单子载波预测器；随后扩展为宽带多子载波预测器，在相邻子载波间使用频域交叉注意力，并增加一个辅助的“Scaler”网络，用于在时隙丢失时修正预测。若交织帧的误块率在连续 K 个帧内非零（单子载波基于 BLER 的实验中 K=2），接收机即判定为跟踪错误并请求新的导频突发。5G NR 链路采用遵循 NR 规范的 PUSCH 传输块处理（SISO、3.5 GHz、30 kHz 子载波间隔、20 MHz、51 个 PRB、TDL-A 与 TDL-D 信道、MCS 13 的 16-QAM 与 MCS 7 的 QPSK、UE 速度 10 至 400 km/h），仅在仿真中评估。基线包括 NR DMRS 位置 1 与位置 2、学习型的 CNN-ProbSparse 时频预测器以及导频到预测的 Transformer。

## Key technical points (EN)

- Single subcarrier, 16-QAM: with oracle decisions on a -15 dB NMSE threshold the predictor needs an average pilot fraction of 0.0045 at UE speeds up to 386 km/h (the baseline DMRS pilot fraction on a DMRS subcarrier is 0.1429), a 15.60% throughput gain; with BLER-based decisions the gain is 14.56% at speeds up to 386 km/h.
- Multi-subcarrier NR PUSCH, received Eb/N0 of 15 dB: without the Scaler, the Multi-Subcarrier Predictor needs only the initial burst up to 200 km/h, but 2 to 3 extra bursts per test instance at 300 km/h and 9 to 12 at 400 km/h. With the Scaler it nearly always stays at the single-burst minimum (pilot fraction 0.0021); at 400 km/h the paper reports a pilot fraction 97.0% lower than DMRS pos1 and throughput 9.1% higher (MCS 13) and 6.2% higher (MCS 7).
- Over the speed sweep DMRS pos1 starts losing transport blocks at 350 km/h, while the learned baseline CNN-ProbSparse loses blocks from 100 km/h and its throughput falls below DMRS pos1 at 150 km/h.
- Slot loss and the Scaler: lost slots tend to coincide with lower-than-average received Eb/N0, indicating deep fades; the Scaler and soft re-estimation are what the paper uses to recover from them.
- The Single-Subcarrier Predictor was trained for UE speeds up to 432 km/h and the paper notes it struggles with faster fading. Assumptions include perfect synchronization, no hardware impairments, a single interference-free SISO link, no HARQ or link adaptation, and a new pilot burst that starts in the next slot after a request.

## Key technical points (ZH)

- 单子载波、16-QAM：在 -15 dB NMSE 阈值的理想判决下，预测器在 UE 速度至 386 km/h 时平均只需 0.0045 的导频占比（DMRS 子载波上的基线导频占比为 0.1429），吞吐提升 15.60%；采用基于 BLER 的判决时，在至 386 km/h 的速度下提升 14.56%。
- 多子载波 NR PUSCH、接收 Eb/N0 为 15 dB：不使用 Scaler 时，多子载波预测器在 200 km/h 以内只需初始突发，但在 300 km/h 时每个测试实例需额外 2 至 3 次突发，400 km/h 时需 9 至 12 次；配合 Scaler 后几乎始终保持在单次突发的最小导频占比（0.0021），论文报告在 400 km/h 时导频占比比 DMRS pos1 低 97.0%，吞吐在 MCS 13 下高 9.1%、MCS 7 下高 6.2%。
- 在速度扫描中，DMRS pos1 自 350 km/h 起开始丢失传输块；学习型基线 CNN-ProbSparse 自 100 km/h 起就丢块，其吞吐在 150 km/h 时降至 DMRS pos1 以下。
- 时隙丢失与 Scaler：丢失的时隙往往对应低于平均的接收 Eb/N0，表明处于深衰落；论文利用 Scaler 与软重估计从中恢复。
- 单子载波预测器的训练速度上限为 432 km/h，论文指出对更快的衰落表现不佳。假设包括完美同步、无硬件损伤、单条无干扰 SISO 链路、无 HARQ 与链路自适应，以及请求后下一时隙即开始新的导频突发。

## Why it matters / what's new (EN)

The KB has a related uplink entry on in-symbol pilots for high-mobility DFT-s-OFDM (2026-11-27_arxiv-interference-free-in-symbol-pilots-high-mobility-dft-s-ofdm-uplink) and an AI-channel-estimation entry for NTN payloads (2026-11-18_arxiv-anna-attention-free-channel-estimation-regenerative-ntn-payloads), both approaching pilot overhead differently. The stated difference here is the use of LDPC-corrected, CRC-verified data symbols to keep refreshing a transformer predictor's context so that pilots are not needed after the first burst. All results are from simulation under idealized assumptions and at one carrier and bandwidth configuration; the paper reports no over-the-air measurements.

## Why it matters / what's new (ZH)

KB 中已有一篇相关的上行条目，讨论高移动性 DFT-s-OFDM 的符号内导频（2026-11-27_arxiv-interference-free-in-symbol-pilots-high-mobility-dft-s-ofdm-uplink），以及一篇面向 NTN 载荷的 AI 信道估计条目（2026-11-18_arxiv-anna-attention-free-channel-estimation-regenerative-ntn-payloads），二者处理导频开销的方式各不相同。本文自述的区别在于：用经 LDPC 纠正、CRC 校验的数据符号持续刷新 Transformer 预测器的上下文，使首个突发之后无需再发导频。所有结果均来自理想化假设下的仿真，且仅涉及一种载频与带宽配置；论文未报告空口实测。

## Images

None.
