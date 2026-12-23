---
id: 2026-12-01_arxiv-privacy-aware-5g-traffic-classification-few-shot-ran-telemetry-srsran
date_published: 2026-07-07
date_found: 2026-12-01
type: academic-paper
technology: cellular
title_en: "Privacy-Aware 5G Traffic Classification: A Few-Shot RAN Telemetry Framework"
title_zh: "隐私保护的 5G 流量分类：基于少样本 RAN 遥测的框架"
url: "https://arxiv.org/abs/2611.34947"
source_quality: full
topics: [traffic-classification, RAN-telemetry, srsRAN, Open5GS, few-shot, zero-shot, XGBoost, MLP, near-RT-RIC, 5G-SA]
topic_primary: cellular-ai
topics_secondary: [open-ran, 5g-nr]
novelty_score: 3
cover: "https://arxiv.org/html/2611.34947v1/figs/5g_arch.png"
cover_kind: figure
---

## Summary (EN)

Muhammad Enayetur Rahman, Sachin Shetty and Safdar Bouk (Old Dominion University) and Kimberly Gold (Naval Surface Warfare Center, Crane Division) classify the application type of 5G traffic using only Radio Access Network (RAN) metrics, with no payload inspection. The paper is marked as accepted for ICCCN 2026; the arXiv submission is dated 7 July 2026 and appeared in the listing on 30 November 2026. The motivation is that port-based analysis and deep packet inspection no longer work on encrypted traffic, and that earlier RAN-metric studies are often limited to one UE, one model or simulated data and often use randomized train/test splits that leak information between adjacent time steps.

The authors build an end-to-end 5G Standalone testbed: srsRAN Project 24.10.1 with a USRP B210 (FDD, band n28, 20 MHz, PCI 1, TAC 1), Open5GS v2.7.5 as the core, and two Google Pixel 6 Pro phones with programmable SIMs. Each UE generated one traffic type at a time for about 3 hours 20 minutes per scenario: 1080p video streaming, interactive gaming (PUBG Mobile, Roblox), video conferencing and VoIP (both Microsoft Teams). Metrics from the gNB were captured at 1 Hz, giving 47,175 balanced instances described by 13 PHY and MAC features such as MCS, PUCCH/PUSCH SINR, transport block size, buffer status report, latency, bitrate and packet counts. Evaluation uses contiguous session-based splits with unseen test sessions (zero-shot), followed by a few-shot calibration that adds 5% of target-session samples (fine-tuning for the MLP and LSTM, retraining on the augmented set for classical models).

## Summary (ZH)

Muhammad Enayetur Rahman、Sachin Shetty 与 Safdar Bouk（老道明大学）以及 Kimberly Gold（海军水面作战中心克兰分部）仅利用无线接入网（RAN）指标对 5G 流量的应用类型分类，不检查载荷。论文标注为已被 ICCCN 2026 接收；arXiv 提交日期为 2026 年 7 月 7 日，于 2026 年 11 月 30 日出现在列表中。其动机是：基于端口的分析与深度包检测在加密流量上已经失效，而此前基于 RAN 指标的研究往往局限于单个 UE、单个模型或仿真数据，并常采用随机训练/测试划分，使相邻时间步之间的信息泄漏。

作者搭建了端到端 5G 独立组网测试床：srsRAN Project 24.10.1 搭配 USRP B210（FDD、n28 频段、20 MHz、PCI 1、TAC 1），核心网为 Open5GS v2.7.5，并使用两部配可编程 SIM 的 Google Pixel 6 Pro。每个场景中 UE 一次只产生一种流量，持续约 3 小时 20 分钟：1080p 视频流、交互式游戏（PUBG Mobile、Roblox）、视频会议与 VoIP（均用 Microsoft Teams）。gNB 指标以 1 Hz 采集，得到 47,175 条类别均衡的样本，每条含 13 个 PHY 与 MAC 特征，如 MCS、PUCCH/PUSCH SINR、传输块大小、缓冲区状态报告、时延、比特率与包数。评估采用连续的、按会话划分的数据，测试集为未见过的会话（零样本），随后进行少样本校准，加入 5% 目标会话样本（MLP 与 LSTM 做微调，经典模型用扩充后的数据重新训练）。

## Key technical points (EN)

- Leakage finding: under standard randomized stratified splitting the models reached validation accuracy above 99%; under the session-based zero-shot protocol the best test accuracy was 72.87% (XGBoost), then Random Forest 69.17%, with the MLP at 59.72% and the LSTM at 59.08%. The paper notes severe class-level failures, such as missing Interactive Gaming traffic entirely, for the best tree model.
- Few-shot calibration with 5% target samples: MLP 59.72% to 86.25%, XGBoost 72.87% to 82.60%, Random Forest 69.17% to 79.90%, LSTM 59.08% to 77.59%. The abstract states the calibrated MLP fully recovers minority-class detection.
- Inference latency per sample: calibrated MLP 0.0006 ms, XGBoost 0.0017 ms, LSTM about 0.1 ms and KNN about 0.2 ms; few-shot calibration took 7.58 s for the MLP versus 72.23 s for the LSTM, on an NVIDIA V100 node.
- The authors suggest feed-forward models or tree ensembles for latency-critical MAC-layer scheduling and O-RAN near-real-time RIC loops and sequential models for non-real-time analytics. This is a recommendation based on measured latency; no RIC or scheduler integration is evaluated.
- Constant metrics (PCI, CQI, RNTI, RI) were dropped, and Timing Advance was excluded as uncorrelated with the application profile.

## Key technical points (ZH)

- 泄漏发现：在标准随机分层划分下，模型验证准确率超过 99%；在按会话划分的零样本协议下，最佳测试准确率为 72.87%（XGBoost），随机森林 69.17%，MLP 为 59.72%，LSTM 为 59.08%。论文指出最佳树模型存在严重的类别级失效，例如完全漏掉交互式游戏流量。
- 使用 5% 目标样本的少样本校准：MLP 由 59.72% 升至 86.25%，XGBoost 由 72.87% 升至 82.60%，随机森林由 69.17% 升至 79.90%，LSTM 由 59.08% 升至 77.59%。摘要称校准后的 MLP 完全恢复了少数类检测。
- 单样本推理时延：校准后的 MLP 为 0.0006 ms，XGBoost 为 0.0017 ms，LSTM 约 0.1 ms，KNN 约 0.2 ms；在 NVIDIA V100 节点上，少样本校准耗时 MLP 为 7.58 s，LSTM 为 72.23 s。
- 作者建议将前馈模型或树集成用于对时延敏感的 MAC 层调度与 O-RAN 近实时 RIC 环路，将序列模型用于非实时分析。这是基于所测时延的建议，并未评估与 RIC 或调度器的实际集成。
- 取值恒定的指标（PCI、CQI、RNTI、RI）被剔除；定时提前量因与应用特征无关而被排除。

## Why it matters / what's new (EN)

The KB has Wi-Fi flow-feature traffic-classification work (2026-10-29_arxiv-ethernet-to-wifi-flow-feature-selection-traffic-classification) but no cellular entry that classifies traffic from RAN telemetry. The paper's main message is methodological: a random split inflated accuracy to over 99% while session-based testing gave 57% to 73% across the nine models, and a small amount of target data narrowed the gap. Limits to keep in mind: one lab cell with two phones, four application classes, 1 Hz metrics, and results that come from the authors' own testbed rather than a commercial network.

## Why it matters / what's new (ZH)

KB 中有 Wi-Fi 流特征流量分类的工作（2026-10-29_arxiv-ethernet-to-wifi-flow-feature-selection-traffic-classification），但尚无利用 RAN 遥测对蜂窝流量分类的条目。论文的核心信息偏方法论：随机划分把准确率抬高到 99% 以上，而按会话测试在九种模型上只有 57% 至 73%，少量目标域数据即可缩小差距。需要注意的局限：仅一个实验室小区、两部手机、四类应用、1 Hz 指标，结果来自作者自建测试床而非商用网络。

## Images

None.
