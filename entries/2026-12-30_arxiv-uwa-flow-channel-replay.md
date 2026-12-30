---
id: 2026-12-30_arxiv-uwa-flow-channel-replay
date_published: 2026-12-15
date_found: 2026-12-30
type: academic-paper
technology: underwater
title_en: "Delay-Doppler-Aware Latent Flow Matching for Time-Varying Underwater Acoustic Channel Generation and Replay"
title_zh: "面向时变水声信道生成与回放的时延—多普勒感知潜空间流匹配"
url: "https://arxiv.org/abs/2612.24006"
source_quality: full
topics: [underwater-acoustic, channel-modeling, generative-model, flow-matching, OFDM, Watermark]
topic_primary: uwa-channel
topics_secondary: [uwa-phy]
novelty_score: 3
cover: "https://arxiv.org/html/2612.24006v1/fig0_uwaflow_architecture_v2_refstyle.png"
cover_kind: figure
---

## Summary (EN)
Wenxu Bi, Peng Chen and Xin Hu (Chang'an University) propose UWA-Flow, a lightweight latent flow-matching model that generates and replays time-varying, doubly dispersive underwater acoustic channel impulse responses at native resolution, motivated by the cost and scarcity of sea-trial recordings.

A channel-folded autoencoder compresses the delay axis; a velocity network with flow-time-annealed delay conditioning generates samples with a second-order Heun solver; an offline calibration step corrects statistical drift. Evaluation uses record-level 5-fold cross-validation on the measured Watermark channels NCS1 (Norwegian continental shelf, 60 recordings) and NOF1 (Oslofjord, 10 m depth), with a time-varying OFDM replay receiver.

No new sea trial was run: the results are obtained on replayed measured channels. On NCS1 at 32 solver evaluations, the generated channels give 8.92% OFDM bit error rate at 25 dB SNR (8.87% at 16 evaluations) against 8.94% for the measured ones.

## Summary (ZH)
长安大学 Wenxu Bi、Peng Chen、Xin Hu 提出 UWA-Flow：一种轻量潜空间流匹配模型，以原始分辨率生成并回放时变双扩散水声信道冲激响应，动机是海试录制数据昂贵且稀缺。

信道折叠自编码器压缩时延轴；带流时间退火时延条件的速度网络用二阶 Heun 求解器生成样本；离线标定步骤校正统计漂移。评测在 Watermark 实测信道 NCS1（挪威大陆架，60 条记录）和 NOF1（奥斯陆峡湾，水深 10 m）上做记录级五折交叉验证，并使用时变 OFDM 回放接收机。

本文未开展新的海试，结果均来自实测信道回放。在 NCS1 上，求解器求值 32 次时，生成信道在信噪比 25 dB 下的 OFDM 误码率为 8.92%（求值 16 次时为 8.87%），实测信道为 8.94%。

## Key technical points (EN)
- Medium: acoustic; Watermark NCS1 replay at 16 kHz complex baseband sampling with 8 kHz active bandwidth; link range is not stated in the paper text used.
- Test environment: replayed measured sea channels, not a new trial.
- Model size: about 2.43 M training and 2.22 M inference parameters.
- The authors report consistent neural channel-estimation gains on unseen recordings when measured data are scarce.

## Key technical points (ZH)
- 介质：声学；Watermark NCS1 回放采用 16 kHz 复基带采样、8 kHz 有效带宽；所读正文未给出链路距离。
- 测试环境：实测海洋信道回放，非新海试。
- 模型规模：训练约 2.43 M、推理约 2.22 M 参数。
- 作者报告在实测数据稀缺时，未见过记录上的神经信道估计性能稳定提升。

## Why it matters / what's new (EN)
It targets a practical bottleneck for learned underwater receivers, the small number of measured channel recordings, and evaluates generated channels by communication metrics (OFDM bit error rate, downstream channel estimation) as well as channel statistics.

## Why it matters / what's new (ZH)
该工作针对学习型水声接收机的实际瓶颈——实测信道记录数量有限，并且除信道统计量外，还用通信指标（OFDM 误码率、下游信道估计）评价生成信道。

## Images
![UWA-Flow architecture and synthesis pipeline | UWA-Flow 架构与生成流程](https://arxiv.org/html/2612.24006v1/fig0_uwaflow_architecture_v2_refstyle.png)
