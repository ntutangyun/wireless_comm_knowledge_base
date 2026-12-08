---
id: 2026-12-08_arxiv-ssb-echo-sensing-temporal-beam-prediction-6g-isac-rel19-channel
date_published: 2026-12-04
date_found: 2026-12-08
type: academic-paper
technology: cellular
title_en: "SSB-Echo Sensing for Temporal Beam Prediction Toward 6G ISAC"
title_zh: "面向 6G ISAC 的 SSB 回波感知时域波束预测"
url: "https://arxiv.org/abs/2612.07581"
source_quality: full
topics: [SSB, beam management, temporal beam prediction, ISAC, monostatic sensing, Kalman filter, TR 38.901, Rel-19 ISAC channel, V2X, mmWave]
topic_primary: 5g-nr
topics_secondary: [6g-vision, cellular-ai]
novelty_score: 3
---

## Summary (EN)

This letter (Abdulkadir Kose, Abdullah Gul University, Kayseri, Turkiye; arXiv eess.SP, submitted 4 Dec 2026, 5 pages, submitted to the IEEE for possible publication) proposes using the monostatic echo of a gNB's own 5G NR synchronization signal block (SSB) beam sweep to sense a vehicle and use that information for temporal beam prediction, so that no extra sensing resources are needed. The setting is a millimeter-wave downlink in which a vehicle-mounted UE is also the sensing target. The author states that, to the best of his knowledge, SSB echoes have not been studied for beam prediction.

The scheme has two stages. First, each SSB is processed as one dwell of a beam-scanning sensor: range processing, a range-angle map, 2D cell-averaging CFAR detection and DBSCAN clustering give range and azimuth estimates; a constant-velocity Kalman filter tracks them and converts the predicted position and its uncertainty into a geometric prior probability for each beam. Second, a multilayer perceptron (two hidden layers of 256 units) fuses this prior with the RSRP history over 70 beam pairs and track features, and outputs beam probabilities; the gNB sweeps only the beams with the highest probabilities in the burst at the prediction horizon.

Evaluation uses the MATLAB 5G Toolbox implementation of the 3GPP TR 38.901 channel with the Release-19 ISAC extension (UMa, speeds of 30, 60 and 120 km/h, 600 line-of-sight and 600 mixed LOS/NLOS trajectories, split 420/60/120). In the LOS dataset the gNB detects an echo at 99.4% of 126,952 instants, with median (90th-percentile) errors of 0.60 (2.78) m in range and 0.78 (1.89) degrees in azimuth. The Kalman prior stays within 1.6 points of a perfect-position reference at all horizons, while the RSRP-based predictors degrade as the horizon grows: at the longest horizon (640 ms), over all speeds, the Kalman prior reaches 87.4% Top-1 accuracy and 0.31 dB mean RSRP loss, against 54.6% and 3.35 dB for keeping the last best beam and 64.1% and 1.99 dB for an RSRP-only MLP. In the mixed LOS/NLOS dataset (42.5% NLOS), also at 640 ms, the learned fusion gets 67.8% and 2.50 dB overall versus 53.8% and 3.38 dB for the RSRP-only MLP; in NLOS the echo is detected in only 13.4% of bursts and the fusion performs comparably to the RSRP-only MLP.

## Summary (ZH)

这篇快报（Abdulkadir Kose，土耳其开塞利阿卜杜拉·居尔大学；arXiv eess.SP，2026 年 12 月 4 日提交，共 5 页，已提交 IEEE 待发表）提出利用 gNB 自身 5G NR 同步信号块（SSB）波束扫描的单站回波来感知车辆，并将该信息用于时域波束预测，因此无需额外的感知资源。场景为毫米波下行链路，车载 UE 同时是感知目标。作者称，据其所知，SSB 回波用于波束预测尚未被研究过。

该方案分两个阶段。第一阶段，把每个 SSB 当作波束扫描传感器的一次驻留来处理：经距离处理、距离-角度图、二维单元平均 CFAR 检测和 DBSCAN 聚类得到距离和方位估计；恒速卡尔曼滤波器对其跟踪，并把预测位置及其不确定性转换为每个波束的几何先验概率。第二阶段，一个多层感知机（两个 256 单元的隐藏层）把该先验与 70 个波束对的 RSRP 历史和航迹特征融合，输出波束概率；gNB 在预测时域对应的突发中只扫描概率最高的波束。

评估使用 MATLAB 5G Toolbox 实现的 3GPP TR 38.901 信道及其 Release-19 ISAC 扩展（UMa、速度 30、60 和 120 km/h、600 条视距轨迹和 600 条混合 LOS/NLOS 轨迹，按 420/60/120 划分）。在 LOS 数据集中，gNB 在 126,952 个时刻中的 99.4% 检测到回波，距离的中位（第 90 百分位）误差为 0.60（2.78）m，方位为 0.78（1.89）度。在所有预测时域下，卡尔曼先验与完美位置参考的差距都在 1.6 个百分点以内，而基于 RSRP 的预测器随时域增大而退化：在最长时域（640 ms）下，对所有速度平均，卡尔曼先验的 Top-1 准确率为 87.4%，平均 RSRP 损失为 0.31 dB，而保持上一个最佳波束为 54.6% 和 3.35 dB，仅用 RSRP 的 MLP 为 64.1% 和 1.99 dB。在混合 LOS/NLOS 数据集中（42.5% 为 NLOS，同为 640 ms），学习式融合总体为 67.8% 和 2.50 dB，仅用 RSRP 的 MLP 为 53.8% 和 3.38 dB；在 NLOS 下回波仅在 13.4% 的突发中被检测到，融合的表现与仅用 RSRP 的 MLP 相当。

## Key technical points (EN)

- Beam management context from the letter: initial beam selection sweeps SSB beams (P-1) and is refined with CSI-RS at the gNB and UE (P-2, P-3); 3GPP Release 18 studied AI/ML beam management with spatial- and temporal-domain prediction, and the letter takes its non-AI baseline (keep the last best beam) from that study (TR 38.843); its RSRP-only predictor is the same MLP without the sensing inputs.
- Horizons tested are 160, 320 and 640 ms with a 20 ms SSB period, at 30 GHz with 10 gNB beams. At 120 km/h and 640 ms in the LOS dataset, the Kalman prior gives 85.9% and 0.33 dB, against 14.2% and 10.1 dB for keeping the last best beam.
- Sensing assumptions: the gNB receives while it transmits the SSB burst with ideal self-interference suppression (as in the TR 38.901 monostatic mode), and static background echo is removed by clutter suppression. The vehicle is modelled as a single scattering point with angle-dependent radar cross-section.
- In the LOS dataset the SSB with the strongest echo is also the best beam reported by the UE in 87.3% of instants; when the echo alone is used to select the current best beam it reaches 88.3% accuracy and 0.26 dB mean loss (reference 88.4%, 0.22 dB), so the author notes the gNB can select the SSB beam without the UE report.
- In NLOS, the author states that TR 38.901 beams arise from stochastic clusters the radar cannot observe, so the Kalman prior alone fails there (14.9% accuracy and 12.54 dB loss in the mixed dataset), and the learned fusion is needed to decide when to trust the prior.
- Stated future work: ray-traced environments, bistatic sensing of surrounding vehicles to predict blockages, and multi-user scenarios.

## Key technical points (ZH)

- 快报中的波束管理背景：初始波束选择通过扫描 SSB 波束（P-1），再由 gNB 和 UE 使用 CSI-RS 进行细化（P-2、P-3）；3GPP Release 18 研究了带空域和时域预测的 AI/ML 波束管理，快报的非 AI 基线（保持上一个最佳波束）取自该研究（TR 38.843）；其仅用 RSRP 的预测器是去掉感知输入的同一 MLP。
- 测试的预测时域为 160、320 和 640 ms，SSB 周期 20 ms，载频 30 GHz，gNB 有 10 个波束。在 LOS 数据集中，120 km/h、640 ms 时，卡尔曼先验为 85.9% 和 0.33 dB，保持上一个最佳波束为 14.2% 和 10.1 dB。
- 感知假设：gNB 在发射 SSB 突发的同时进行接收，并假设自干扰被理想抑制（如 TR 38.901 的单站模式），静态背景回波通过杂波抑制去除。车辆被建模为具有角度相关雷达截面的单个散射点。
- 在 LOS 数据集中，回波最强的 SSB 在 87.3% 的时刻同时也是 UE 上报的最佳波束；仅凭回波选择当前最佳波束时准确率为 88.3%，平均损失 0.26 dB（参考值 88.4%、0.22 dB），因此作者指出 gNB 无需 UE 上报即可选择 SSB 波束。
- 在 NLOS 下，作者指出 TR 38.901 的波束来自雷达无法观测的随机簇，所以单独的卡尔曼先验在此失效（混合数据集中准确率 14.9%，损失 12.54 dB），需要由学习式融合来判断何时信任该先验。
- 论文列出的后续工作：射线追踪环境、对周围车辆的双站感知以预测遮挡，以及多用户场景。

## Why it matters / what's new (EN)

The letter shows in simulation that the SSB burst the gNB already transmits can double as the sensing signal for temporal beam prediction, instead of using dedicated sensing signals or separate sensors. The results are simulation only, using TR 38.901 with the Release-19 ISAC extension on a single sector with one vehicle, ideal self-interference cancellation and an analytic target-channel computation (the author states the relative error of that approximation), and the benefit is concentrated in LOS: in NLOS sensing does not help, and a learned fusion is needed. Four training trajectories of the LOS dataset were discarded because of non-finite path gains in the reference channel model. The letter is a single-author proposal and is not 3GPP-adopted text.

## Why it matters / what's new (ZH)

这篇快报通过仿真表明，gNB 本来就在发射的 SSB 突发可以兼作时域波束预测所用的感知信号，而无需专用感知信号或独立传感器。结果仅来自仿真，使用带 Release-19 ISAC 扩展的 TR 38.901，场景为单扇区、单车辆，假设理想的自干扰消除，并以解析方式计算目标信道（作者给出了该近似的相对误差）；收益集中在 LOS：在 NLOS 下感知无助于预测，需要学习式融合。LOS 数据集中有四条训练轨迹因参考信道模型的路径增益非有限而被丢弃。该快报是单作者的提案，并非 3GPP 采纳的文本。

## Images

None.
