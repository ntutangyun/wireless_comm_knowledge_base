---
id: 2026-12-16_arxiv-sempose-fi-semantic-csi-transmission-label-free-wifi-pose
date_published: 2026-12-14
date_found: 2026-12-16
technology: wifi
type: academic-paper
title_en: "SemPose-Fi: Label-Free Cross-Environment Wi-Fi Pose Estimation via Semantic CSI Transmission"
title_zh: "SemPose-Fi：基于语义 CSI 传输的无标签跨环境 Wi-Fi 姿态估计"
url: "https://arxiv.org/abs/2612.22460"
source_quality: full
topics: [Wi-Fi-sensing, CSI, pose-estimation, semantic-communication, split-inference, vector-quantization]
topic_primary: sensing-csi
topics_secondary: [wifi-for-ai, ai-for-wifi]
novelty_score: 3
---

## Summary (EN)
SemPose-Fi (accepted at IEEE INFOCOM 2027) treats cross-environment Wi-Fi human pose estimation as a semantic CSI transmission problem over an edge-server split. A shared encoder splits the CSI into a semantic part and an environment part, each quantised by its own vector-quantised (VQ) codebook. Only the semantic codeword indices are sent to the server, which decodes the pose; the environment code and the raw CSI stay on the edge device.

At an unseen site, Test-Time Vector-Quantization Co-Adaptation (TTVQ-A) adapts the edge encoder and the codebooks using only unlabelled target CSI, with the server-side pose decoder frozen. The paper adds a learned IndexCorrector to tolerate bit errors on the uplink, a swap-test diagnostic for the disentanglement, and a theoretical bound on cross-environment error.

On the MM-Fi dataset (train on E01-E03, test on unseen E04, three protocols) TTVQ-A reduces Protocol 1 MPJPE from 354.0 to 266.4 mm, using zero target-site pose labels and a 493K-parameter model. Averaged over four leave-one-environment-out splits, MPJPE falls from 256.0 to 225.0 mm. In a deployment between two sites 24.6 km apart, a Raspberry Pi 4 sends 193 bytes per frame over Wi-Fi 6 versus 41,059 bytes for raw CSI, the 213x reduction quoted in the abstract.

## Summary (ZH)
SemPose-Fi（已被 IEEE INFOCOM 2027 接收）把跨环境 Wi-Fi 人体姿态估计视为边缘-服务器切分下的语义 CSI 传输问题。共享编码器把 CSI 分为语义部分和环境部分，分别由各自的向量量化（VQ）码本量化。只有语义码字索引被发送到服务器进行姿态解码；环境码和原始 CSI 留在边缘设备上。

在未见过的站点，测试时向量量化协同适应（TTVQ-A）仅用无标签的目标 CSI 来适应边缘编码器和码本，服务器端的姿态解码器保持冻结。论文还加入了用于容忍上行误码的学习式 IndexCorrector、用于检验解耦效果的交换测试（swap test），以及跨环境误差的理论上界。

在 MM-Fi 数据集上（用 E01-E03 训练、在未见的 E04 上测试，三种协议），TTVQ-A 在协议 1 上把 MPJPE 从 354.0 mm 降到 266.4 mm，目标站点姿态标签为零，模型参数为 493K。在四种留一环境划分上取平均，MPJPE 从 256.0 mm 降到 225.0 mm。在相距 24.6 km 的两个站点之间部署时，Raspberry Pi 4 经 Wi-Fi 6 每帧发送 193 字节，而原始 CSI 为 41,059 字节，即摘要中所说的 213 倍压缩。

## Key technical points (EN)
- Dual VQ codebooks: a shared semantic codebook carries pose information on the uplink; a local environment codebook captures site-specific propagation on-device. Each semantic index takes 9 bits in the default configuration.
- TTVQ-A: the encoder, the semantic codebook and the environment codebook are adapted jointly with unlabelled CSI. In the ablation, updating the codebook alone causes catastrophic semantic drift and encoder-only adaptation does not improve on the source model.
- Baselines compared: DT-Pose, GraphPose-Fi, MetaFi++, HPE-Li, AdaPose, plus TinySense and EfficientFi (CSI compression) and BN-Adapt. After adaptation the authors report MPJPE below DT-Pose by 66, 44 and 47 mm on Protocols 1-3 respectively.
- Robustness: the abstract reports robustness to channel errors up to a bit error rate (BER) of 0.2 and graceful degradation up to BER 0.5, with a learned IndexCorrector handling index errors.
- On-device: 6.85 ms per frame (146 fps) on a Raspberry Pi 4 with 4 cores.
- Wide-area test between two sites 24.6 km apart (Wi-Fi 6 access plus a WAN link): local-only 146 fps, split 10 fps, server-only 9 fps; network RTT 99.6 ms for split versus 106.6 ms for server-only. The authors state that compression does not substantially reduce single-client round-trip time on this latency-dominated link; the benefit is reduced uplink traffic (about 15 kbps versus 3 Mbps required bandwidth).
- Code and checkpoints are linked from the project page cited in the paper.

## Key technical points (ZH)
- 双 VQ 码本：共享的语义码本在上行链路承载姿态信息；本地的环境码本在设备端记录站点特有的传播特性。默认配置下每个语义索引占 9 比特。
- TTVQ-A：用无标签 CSI 联合适应编码器、语义码本和环境码本。消融实验中，仅更新码本会造成灾难性的语义漂移，仅适应编码器则相对源模型没有改善。
- 对比基线：DT-Pose、GraphPose-Fi、MetaFi++、HPE-Li、AdaPose，以及 TinySense、EfficientFi（CSI 压缩）和 BN-Adapt。适应后，作者报告在协议 1-3 上 MPJPE 分别比 DT-Pose 低 66、44、47 mm。
- 鲁棒性：摘要报告在误码率（BER）不超过 0.2 时对信道错误稳健，至 BER 0.5 时平缓退化，由学习式 IndexCorrector 处理索引错误。
- 设备端：Raspberry Pi 4（4 核）每帧 6.85 ms（146 fps）。
- 相距 24.6 km 的两站点间广域测试（Wi-Fi 6 接入加广域网链路）：本地 146 fps，切分 10 fps，纯服务器 9 fps；切分方案网络 RTT 为 99.6 ms，纯服务器为 106.6 ms。作者指出，在这条以时延为主的链路上压缩并未显著降低单客户端往返时间，收益在于减少上行流量（所需带宽约 15 kbps 对 3 Mbps）。
- 论文给出了代码与预训练检查点的项目主页。

## Why it matters / what's new (EN)
The paper frames Wi-Fi CSI sensing as a split-inference link problem: what crosses the uplink, and what stays on the device. Its own latency table shows the split is a payload and traffic reduction rather than a latency win on the tested link. The pose results are on one public dataset (MM-Fi) with a single held-out-environment protocol as the headline; the other three leave-one-out splits improve by smaller margins (for example E01 236.2 to 214.5 mm, E03 222.3 to 215.3 mm).

## Why it matters / what's new (ZH)
论文把 Wi-Fi CSI 感知看作切分推理的链路问题：哪些内容经上行传输，哪些留在设备上。其自身的时延表显示，在所测链路上切分带来的是载荷和流量的减少，而不是时延上的收益。姿态结果来自单一公开数据集（MM-Fi），以一种留出环境协议为主要结果；其余三个留一划分的提升幅度较小（例如 E01 从 236.2 降到 214.5 mm，E03 从 222.3 降到 215.3 mm）。

## Images
![SemPose-Fi architecture: dual VQ codebooks, TTVQ-A and deployment | SemPose-Fi 架构：双 VQ 码本、TTVQ-A 与部署](https://arxiv.org/html/2612.22460v1/figarch.png)
![The cross-environment Wi-Fi sensing problem (Fig. 1) | 跨环境 Wi-Fi 感知问题（图 1）](https://arxiv.org/html/2612.22460v1/fig_intro.png)
