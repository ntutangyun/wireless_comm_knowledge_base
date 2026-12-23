---
id: 2026-12-01_arxiv-information-value-lyapunov-scheduler-remote-inference-uplink
date_published: 2026-11-26
date_found: 2026-12-01
technology: edge-ai
type: academic-paper
title_en: "Information Value-Based Communications for Remote Inference over Wireless Networks"
title_zh: "面向无线网络远程推理的基于信息价值的通信"
url: "https://arxiv.org/abs/2611.36456"
source_quality: full
topics: [task-oriented-communication, information-value, Shapley-value, remote-inference, uplink-scheduling, Lyapunov, BEVFusion, nuScenes, physical-AI]
topic_primary: task-oriented-communication
topics_secondary: [compute-offloading]
novelty_score: 3
cover: "https://arxiv.org/html/2611.36456v1/new_sys_model.png"
cover_kind: figure
---

## Summary (EN)

The paper (Nitisha Singh and Walid Saad, Virginia Tech, and Pascal Adjakple, InterDigital; supported by InterDigital; arXiv cs.NI, v1 26 November 2026) addresses remote inference for physical AI over a bandwidth-constrained uplink: distributed edge devices such as robots send sensor data to a base station (BS) that hosts the inference model. The authors argue that prior task-oriented communication work does not account for the information value (IV) of the data for network management and relies on age-of-information or utility proxies.

Link: simulated cellular uplink (resource blocks of 12 × 30 kHz, numerology μ = 1, 5 RBs shared by 7 robots; SNR swept from -5 dB to 20 dB; distance-based path loss with Rayleigh small-scale fading). They use the Shapley value to quantify each data stream's marginal contribution to the inference task, give an online algorithm that tracks it with O(N) complexity, and pose the resource-block allocation as a constrained Markov decision process reduced to a per-slot problem with the Lyapunov drift-plus-penalty approach (IV-LDPP scheduler).

Simulation uses the nuScenes v1.0-mini dataset with a pretrained BEVFusion model at the BS fusing camera and LiDAR features for 3D object detection. The IV-LDPP scheduler with a precomputed Shapley prior achieves 53% higher mean average precision than the value-of-information-update (VoIU) baseline while using 43.2% less bandwidth than the MaxRate baseline.

## Summary (ZH)

论文（Nitisha Singh、Walid Saad，来自弗吉尼亚理工大学；Pascal Adjakple，来自 InterDigital；研究获 InterDigital 资助；arXiv cs.NI，v1 2026 年 11 月 26 日）研究带宽受限上行链路上的物理 AI 远程推理：机器人等分布式边缘设备把传感器数据发送给托管推理模型的基站（BS）。作者认为，已有的面向任务的通信工作没有考虑数据对网络管理的信息价值（IV），而是依赖信息年龄或效用代理指标。

所经链路：仿真的蜂窝上行链路（资源块为 12 × 30 kHz，参数集 μ = 1，7 个机器人共享 5 个资源块；信噪比在 -5 dB 到 20 dB 间扫描；采用基于距离的路径损耗与瑞利小尺度衰落）。作者用 Shapley 值量化各数据流对推理任务的边际贡献，给出以 O(N) 复杂度跟踪该值的在线算法，并把资源块分配建模为约束马尔可夫决策过程，再用 Lyapunov 漂移加惩罚方法化为逐时隙问题（IV-LDPP 调度器）。

仿真使用 nuScenes v1.0-mini 数据集，基站端预训练的 BEVFusion 模型融合相机与 LiDAR 特征进行 3D 目标检测。采用预先计算 Shapley 先验的 IV-LDPP 调度器，其平均精度均值（mAP）比价值信息更新（VoIU）基线高 53%，同时带宽比 MaxRate 基线少 43.2%。

## Key technical points (EN)

- Baselines compared: MaxRate (best instantaneous channels), AoI (least fresh robot), TAoI (age counter resets only when downstream inference improves) and VoIU (marginal accuracy improvement).
- Two IV-LDPP variants: Shapley prior (precomputed offline on the dataset) and Uniform (equal initial Shapley values updated online); the online update lets Uniform converge to the same operating point as the prior variant, with a significant gap only at low SNR.
- The offline Shapley computation shows LiDAR and front-camera streams matter more than the other cameras, with LiDAR having significantly higher IV than the camera streams.
- The AoI scheduler uses the least bandwidth but gives low mAP, which the authors take as showing freshness alone is insufficient; MaxRate uses the most bandwidth.
- The evaluation is simulation only (nuScenes-mini validation set of 81 unique samples, as footnoted in the paper); nothing is measured over a real radio.

## Key technical points (ZH)

- 对比基线：MaxRate（瞬时信道最优）、AoI（最久未更新的机器人）、TAoI（仅当下游推理改善时才重置年龄计数）、VoIU（精度的边际提升）。
- IV-LDPP 的两种变体：Shapley 先验（在数据集上离线预先计算）与 Uniform（初始 Shapley 值相等并在线更新）；在线更新使 Uniform 收敛到与先验变体相同的工作点，只在低信噪比时差距显著。
- 离线 Shapley 计算显示 LiDAR 与前向相机数据流比其他相机更重要，LiDAR 的 IV 明显高于相机数据流。
- AoI 调度器带宽用量最少但 mAP 低，作者据此认为仅有新鲜度并不足够；MaxRate 带宽用量最大。
- 评估完全基于仿真（论文脚注称 nuScenes-mini 验证集有 81 个独立样本）；没有任何真实射频测量。

## Why it matters / what's new (EN)

The link is a simulated uplink, but it is the constrained resource: the scheduler decides which robots get resource blocks according to how much each stream contributes to a downstream detection task, instead of channel rate or freshness. The paper positions this as an application-agnostic IV metric beyond age-of-information and value-of-information; the reported gains are against the baselines listed above on one dataset and one model.

## Why it matters / what's new (ZH)

链路为仿真上行链路，但它是受限资源：调度器依据每个数据流对下游检测任务的贡献而非信道速率或新鲜度来决定哪些机器人获得资源块。论文将其定位为超越信息年龄与信息价值的、与应用无关的 IV 度量；所报告的增益是相对上述基线、在单一数据集和单一模型上得到的。
