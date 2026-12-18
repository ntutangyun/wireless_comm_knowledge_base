---
id: 2026-12-18_arxiv-resource-aware-satellite-federated-learning-compressed-feature-delivery-storage
date_published: 2026-12-16
date_found: 2026-12-18
type: academic-paper
technology: satellite
title_en: "Resource-Aware Satellite Federated Learning with Compressed Feature Delivery and Storage"
title_zh: "面向卫星联邦学习的资源感知框架：压缩特征传输与混合精度存储"
url: "https://arxiv.org/abs/2612.25735"
source_quality: full
topics: [satellite federated learning, space computing networks, AirComp, task-oriented compression, feature storage]
topic_primary: sat-ai
topics_secondary: [leo-constellations]
novelty_score: 3
---

## Summary (EN)

The paper (Wang, Zhu, Guo, Wang; cs.NI, submitted 16 December 2026) addresses federated learning (FL) between satellites and ground stations when the links are intermittent and on-board memory is small. The framework keeps a frozen backbone and a feature compressor on the ground and gives each satellite a lightweight front end, feature storage, reconstruction and adaptation modules, and a trainable classification head. A satellite sends features to the ground, the ground station extracts and compresses them and sends them back, the satellite trains the head locally and returns head updates for aggregation, and the global head is broadcast back.

Three mechanisms handle the resource limits. A source-channel multi-rate feature compression sets the payload from the sample's task importance and channel state (an FP16 linear encoder keeps k_b = b/2 coefficients for payload budget b). Over-the-air computation (AirComp) is an optional way to aggregate head updates by wireless superposition, with an analysis of AirComp error and learning quality. A mixed-precision feature storage scheme keeps important samples at higher precision under the storage budget so that training can continue by replay while a satellite is out of contact with the ground.

The evaluation uses EuroSAT ten-class land-cover classification with 1,024-dimensional features, a frozen ViT-L/16 backbone (303.30 million parameters) and a two-layer head of 49,690 parameters. The simulated system has 80 satellites in four orbital planes and six ground stations with STK-derived contact windows over 24 hours and a 16 MB per-satellite budget covering model files, feature records and runtime. The proposed method reaches 81.685% average and 94.200% final macro accuracy, 2.746 and 0.200 percentage points above the Q8 baseline. Total traffic is 1.608730 GB, 0.35% more than Q8 and 4.17% less than the FP16 baseline. In ten matched four-client AirComp runs, radio occupancy averages 94.84% of the digital reference (a 5.16% reduction) while retaining 99.88% of its average accuracy.

## Summary (ZH)

论文（Wang、Zhu、Guo、Wang；cs.NI，2026 年 12 月 16 日提交）研究星地间链路断续、星上存储有限时的联邦学习（FL）。框架将冻结的主干网络与特征压缩器放在地面，每颗卫星保留轻量前端、特征存储、重建与适配模块以及可训练的分类头：卫星把特征发给地面，地面站提取并压缩特征后回传，卫星本地训练分类头并回传头部更新用于聚合，全局头再广播下发。

三项机制应对资源限制。源-信道多速率特征压缩依据样本任务重要性与信道状态确定载荷（FP16 线性编码器在载荷预算 b 下保留 k_b = b/2 个系数）。空中计算（AirComp）作为可选方式，通过无线叠加聚合头部更新，并给出 AirComp 误差与学习质量分析。混合精度特征存储在存储预算内对重要样本保持更高精度，使卫星与地面失联期间仍可通过回放继续训练。

评估使用 EuroSAT 十类土地覆盖分类（特征维度 1,024）、冻结的 ViT-L/16 主干（3.0330 亿参数）和参数量为 49,690 的两层分类头。仿真系统含四个轨道面共 80 颗卫星和 6 个地面站，基于 STK 的 24 小时接触窗口，单星 16 MB 预算（涵盖模型文件、特征记录与运行时）。所提方法达到 81.685% 平均宏精度和 94.200% 最终宏精度，分别比 Q8 基线高 2.746 和 0.200 个百分点；总流量 1.608730 GB，比 Q8 多 0.35%、比 FP16 基线少 4.17%。在 10 次匹配的四客户端 AirComp 实验中，无线电占用平均为数字聚合参考的 94.84%（减少 5.16%），同时保留其平均精度的 99.88%。

## Key technical points (EN)

- **Split placement:** frozen backbone and feature compressor on the ground; on each satellite a lightweight front end, feature storage, reconstruction/adaptation modules and a trainable head. Compression and adaptation are fitted offline; only the head is trained online.
- **Link model:** per-window data volume from the AWGN rate B·log2(1+SNR) integrated over line-of-sight windows; transmitted bytes cannot exceed the window volume.
- **Source-channel multi-rate compression:** task-supervised linear encoder/decoder with an auxiliary classifier and a sample-importance-weighted loss. At 128/256 B it reaches 94.483/95.283% macro accuracy (offline), 2.316/3.650 points above the strongest PCA/MSE configuration.
- **Format-conditioned adaptation:** a residual adapter with a bounded gate scores a mean 93.703% over 12 configurations versus 93.167% for a parameter-matched FiLM adapter (0.536-point gain).
- **AirComp setup in the experiment:** four clients to one receiver, unit channel gains, noise variance 0.001, 0.1 rad residual phase, no frequency or timing offset; 94.84% radio occupancy and 99.88% retained average accuracy at 128 B (average accuracy decrease 0.091 points).
- **Scale of the test:** 540 online training examples spread across satellites; results are simulation only.

## Key technical points (ZH)

- **拆分部署：**冻结主干与特征压缩器在地面；每颗卫星含轻量前端、特征存储、重建/适配模块与可训练头。压缩与适配离线拟合，在线仅训练头部。
- **链路模型：**按视距窗口对 AWGN 速率 B·log2(1+SNR) 积分得到每窗口数据量，传输字节数不得超过窗口数据量。
- **源-信道多速率压缩：**带辅助分类器和样本重要性加权损失的任务监督线性编解码器。在 128/256 B 载荷下离线宏精度为 94.483/95.283%，比最强的 PCA/MSE 配置高 2.316/3.650 个百分点。
- **格式条件适配：**带有界门控的残差适配器在 12 种配置上平均 93.703%，参数量匹配的 FiLM 适配器为 93.167%（高 0.536 个百分点）。
- **实验中的 AirComp 设置：**四个客户端到一个接收端，信道增益为 1，噪声方差 0.001，残余相位 0.1 rad，无频率与定时偏移；128 B 时无线电占用 94.84%，平均精度保留 99.88%（平均精度下降 0.091 个百分点）。
- **测试规模：**540 个在线训练样本分布在各卫星上；结果均为仿真。

## Why it matters / what's new (EN)

The paper splits satellite FL training into a ground-side feature extraction hop and an on-board head-training loop, and attaches the communication design (payload sizing, optional AirComp, storage precision) to that split. The authors position it against satellite federated fine-tuning and LEO-Split style work, which partition the model between satellites and ground; their stated gap is that offloading backbone computation alone does not remove the feature-delivery and storage demands of training. The KB already holds satellite VLM-inference scheduling work (see 2026-12-10_arxiv-orbit-battery-aware-scheduling-collaborative-vlm-inference-solar-powered-leo); this entry adds a training-side, link-and-memory-constrained view. All numbers are from simulation on a small EuroSAT task.

## Why it matters / what's new (ZH)

论文把卫星 FL 训练拆成地面侧特征提取一跳与星上头部训练回路，并将通信设计（载荷大小、可选 AirComp、存储精度）与这一拆分绑定。作者将其与在星地间划分模型的卫星联邦微调、LEO-Split 等工作对比，其所述缺口是：仅卸载主干计算并不能消除训练所需的特征传输与存储需求。KB 已有卫星 VLM 推理调度类工作（见 2026-12-10_arxiv-orbit-battery-aware-scheduling-collaborative-vlm-inference-solar-powered-leo）；本条目补充训练侧、受链路与存储约束的视角。所有数字均来自小规模 EuroSAT 任务上的仿真。

## Images

![Satellite-ground federated learning framework: ground-side compression, on-board feature storage and replay, digital or AirComp head aggregation | 星地联邦学习框架：地面侧压缩、星上特征存储与回放、数字或 AirComp 头部聚合](https://arxiv.org/html/2612.25735v1/fig1-architecture.png)
