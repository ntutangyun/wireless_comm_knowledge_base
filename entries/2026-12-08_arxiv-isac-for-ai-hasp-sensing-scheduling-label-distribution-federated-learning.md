---
id: 2026-12-08_arxiv-isac-for-ai-hasp-sensing-scheduling-label-distribution-federated-learning
date_published: 2026-12-04
date_found: 2026-12-08
technology: edge-ai
type: academic-paper
title_en: "ISAC for AI: Sensing Scheduling for Training-Efficient Data Distributions in Federated Learning"
title_zh: "面向 AI 的 ISAC：为提升联邦学习训练效率而调度感知以塑造数据分布"
url: "https://arxiv.org/abs/2612.07672"
source_quality: full
topics: [federated-learning, ISAC, sensing-scheduling, label-heterogeneity, earth-movers-distance, beamforming, bandwidth-allocation]
topic_primary: edge-federated-learning
topics_secondary: []
novelty_score: 3
---

## Summary (EN)

Jiang (UCL), Meng (University of Manchester) and Masouros (UCL) study federated learning in which each device acquires its training samples by sensing targets with an integrated sensing and communication (ISAC) signal and uploads its model update to a base station over the wireless channel. The point they make is that which classes a device senses decides its local label distribution, so the sensing schedule is a lever on data heterogeneity rather than only on data volume or quality. They quantify each device's label deviation with an earth mover's distance (EMD) against a class-balanced reference, derive a convergence bound that depends on the data-weighted EMD and the volume of sensed data, and then optimize the per-round sensing schedule, beamforming and bandwidth allocation under physical-layer constraints. The proposal is HASP (heterogeneity-aware scheduling policy), solved with a penalty-based successive convex approximation combined with Dinkelbach's method.

Link: a simulated ISAC uplink between devices and a base station. The simulation uses K=5 devices with 3 transmit antennas each at 200 to 600 m from an 8-antenna base station, 10 target classes with one target per class in each device's field of view, and a sensing SNR threshold constraint. The link shapes the computation because sensing and model upload compete for the same transmit power and bandwidth: a device that spends power on a distant target has less for the upload and may need more bandwidth, and under round-robin scheduling some devices never sense the classes whose targets are infeasible for them. Learning is evaluated on FMNIST (MLP) and CIFAR-10 (CNN) as stand-ins for radar data, which the authors state is scarce; all results are simulated.

The baselines are round-robin, a data-volume-maximizing scheduler (MaxData) and a communication-oriented allocation (MaxComm). Against baselines that maximize data volume or prioritize communication, the abstract reports up to 6% higher test accuracy and up to 40% faster convergence; the results section does not show how the 40% figure is obtained. On FMNIST with 20 local steps, accuracy reaches 0.82 after ten rounds for HASP while baselines remain between 0.66 and 0.72; on CIFAR-10 HASP exceeds the best baseline by approximately 6%. On FMNIST, increasing local steps from 5 to 20 reduces the final training loss by about 30% for HASP and round-robin but only 22% for MaxData and 9% for MaxComm. The gain depends on the sensing constraint: at a sensing SNR threshold of 9 dB or lower, round-robin attains the accuracy of HASP.

## Summary (ZH)

Jiang（伦敦大学学院）、Meng（曼彻斯特大学）和 Masouros（伦敦大学学院）研究这样一种联邦学习：每个设备用集成感知与通信（ISAC）信号感知目标以获得训练样本，并经无线信道把模型更新上传到基站。他们的要点是：设备感知哪些类别决定了其本地标签分布，因此感知调度不仅影响数据量或质量，还是控制数据异质性的杠杆。他们用相对类别均衡参考分布的推土机距离（EMD）量化每个设备的标签偏差，推导出依赖于数据加权 EMD 和感知数据量的收敛界，然后在物理层约束下优化每轮的感知调度、波束成形和带宽分配。所提方案为 HASP（异质性感知调度策略），采用基于惩罚的逐次凸近似结合 Dinkelbach 方法求解。

所经链路：设备与基站之间仿真的 ISAC 上行链路。仿真使用 K=5 个设备，每个 3 根发射天线，距 8 天线基站 200 至 600 m，10 个目标类别，每个设备视场内每类一个目标，并有感知信噪比门限约束。链路对计算的影响体现在：感知与模型上传争用同一发射功率和带宽——在远处目标上花费功率的设备留给上传的功率更少，可能需要更多带宽，在轮询调度下，部分设备始终感知不到对其不可行的类别目标。学习任务在 FMNIST（MLP）和 CIFAR-10（CNN）上评估，用作雷达数据的替代（作者称雷达数据稀缺）；所有结果均为仿真。

基线为轮询、数据量最大化调度（MaxData）和面向通信的资源分配（MaxComm）。摘要称，与最大化数据量或优先通信性能的基线相比，测试精度最多提高 6%，收敛最多加快 40%；结果部分未说明 40% 这一数字如何得出。在 FMNIST 上本地步数为 20 时，HASP 在十轮后精度达到 0.82，基线在 0.66 至 0.72 之间；在 CIFAR-10 上 HASP 比最佳基线高约 6%。在 FMNIST 上，本地步数从 5 增至 20 时，HASP 和轮询的最终训练损失约降低 30%，而 MaxData 仅降低 22%，MaxComm 仅降低 9%。增益取决于感知约束：感知信噪比门限为 9 dB 或更低时，轮询可达到 HASP 的精度。

## Key technical points (EN)

- Class-conditional loss keeps the global objective fixed while local datasets grow round by round; the convergence bound depends on the data-weighted EMD of label distributions and on the sensed data volume.
- Per-round problem: a binary sensing schedule per device and class, communication and sensing beamforming, and bandwidth allocation, with transmit power and sensing SNR constraints; a mixed-integer fractional program solved in polynomial time by penalty-based SCA with Dinkelbach's method.
- Label-deviation metric: HASP drives it below 10^-2 within ten rounds on FMNIST and to about 10^-3 on CIFAR-10, while round-robin settles near 0.15 and MaxData and MaxComm stay near 1.4 and 2.56.
- Class and direction of targets are assumed known beforehand (for example from a detection stage or an environment map) and the training phase is treated as supervised data collection.
- Limits of the evidence (this entry's reading; the authors state only the scarcity of radar data): image-classification datasets stand in for radar data, K=5 devices, simulation only.

## Key technical points (ZH)

- 类别条件损失使全局目标在本地数据集逐轮增长的情况下保持不变；收敛界取决于标签分布的数据加权 EMD 以及感知数据量。
- 每轮问题：每个设备与类别的二值感知调度、通信与感知波束成形以及带宽分配，约束包括发射功率和感知信噪比；这是一个混合整数分式规划，用基于惩罚的 SCA 结合 Dinkelbach 方法在多项式时间内求解。
- 标签偏差指标：HASP 在 FMNIST 上十轮内降至 10^-2 以下，在 CIFAR-10 上降至约 10^-3，而轮询稳定在约 0.15，MaxData 和 MaxComm 分别保持在约 1.4 和 2.56。
- 假设目标的类别与方向事先已知（例如来自检测阶段或环境地图），并把训练阶段视为有监督的数据采集。
- 证据的局限（本条目的归纳；作者仅说明雷达数据稀缺）：用图像分类数据集替代雷达数据，K=5 个设备，仅为仿真。

## Why it matters / what's new (EN)

The paper links what a device senses, how its radio resources are split between sensing and upload, and how fast a federated model converges. It adds an ISAC-enabled federated learning entry to the KB's wireless federated learning topic; the evidence is simulated and uses image datasets in place of radar data.

## Why it matters / what's new (ZH)

该文把设备感知什么、无线资源如何在感知与上传之间划分，以及联邦模型的收敛速度联系在一起。它为 KB 的无线联邦学习主题增加了一个 ISAC 联邦学习条目；证据来自仿真，并用图像数据集替代雷达数据。
