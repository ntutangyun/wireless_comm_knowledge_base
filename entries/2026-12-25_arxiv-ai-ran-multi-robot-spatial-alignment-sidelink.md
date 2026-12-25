---
id: 2026-12-25_arxiv-ai-ran-multi-robot-spatial-alignment-sidelink
date_published: 2026-12-23
date_found: 2026-12-25
type: academic-paper
technology: edge-ai
title_en: "Align to Cooperate: AI-RAN Coordination for Multi-Robot Spatial Alignment"
title_zh: "协同先对齐：面向多机器人空间对齐的 AI-RAN 协调（5G 直通链路外场实验与仿真）"
url: "https://arxiv.org/abs/2612.39240"
source_quality: full
topics: [AI-RAN, multi-robot, sidelink, edge-computing, spatial-alignment, LiDAR]
topic_primary: edge-orchestration
topics_secondary: [compute-offloading, edge-ai-networking]
novelty_score: 3
cover: "https://arxiv.org/html/2612.39240v1/Fig3.png"
cover_kind: figure
---

## Summary (EN)
Seung-Woo Ko and co-authors (Inha University and Singapore University of Technology and Design, arXiv 23 Dec 2026) study how robots with separate local maps can find their relative positions while sharing limited radio and computing resources. In a three-robot LiDAR mapping field experiment over 5G sidelink (PC5, 5.9 GHz), robots first exchange compact scan descriptors and send full feature point clouds only for promising matches. The authors take this experiment from their preceding work.

For larger fleets they propose a coordinator at an AI-RAN edge server. A small Transformer predicts from the descriptors which robot pairs overlap, and the edge requests point clouds only when a pair would connect two groups that are not yet aligned.

The scaling results are simulated with Isaac Sim for robots and Sionna RT for radio, using an uplink to a rooftop AI-RAN site rather than the sidelink of the field test. With 21 robots, mean end-to-end alignment latency is 169.3 s, 81% below uploading every point cloud and 68% below selecting by predicted likelihood alone, with comparable alignment accuracy.

## Summary (ZH)
Seung-Woo Ko 等（仁荷大学与新加坡科技设计大学，arXiv 2026 年 12 月 23 日）研究各自建立局部地图的机器人如何在共享有限无线与计算资源的条件下确定彼此相对位置。在一项经 5G 直通链路（PC5，5.9 GHz）的三机器人 LiDAR 建图外场实验中，机器人先交换紧凑的扫描描述子，只对有希望匹配的部分发送完整特征点云。作者说明该实验取自其此前工作。

针对更大规模机群，论文提出在 AI-RAN 边缘服务器上做协调：一个小型 Transformer 根据描述子预测哪些机器人对存在重叠，边缘端仅当某一对能连接两个尚未对齐的群组时才请求点云。

规模化结果来自仿真：机器人用 Isaac Sim，无线用 Sionna RT，链路是到楼顶 AI-RAN 站点的上行，而非外场实验所用的直通链路。21 台机器人时，平均端到端对齐时延为 169.3 s，比上传全部点云低 81%，比仅按预测似然选择低 68%，对齐精度相当。

## Key technical points (EN)
- Field experiment: an area of about 300 m x 200 m; a feature point cloud is up to about 114 kB per keyframe against 4.8 kB for its descriptor. After alignment, more than 98% of the point-cloud volume each robot received covered new ground (robot 1: 23.6% before, 99.0% after).
- The predictor has 9,125 parameters.
- Simulation: 3 to 21 robots, 5.9 GHz, 20 MHz, round-robin uplink scheduling with channel-dependent modulation and coding.
- At 21 robots, mean uplink payload is 184.9 MB, against 436.4 MB (upload everything) and 316.0 MB (likelihood only); candidate verifications fall by 91.5% and 84.5%.
- The evaluation assumes perfect local pose estimation and uses ground truth to decide whether a geometric verification succeeds.

## Key technical points (ZH)
- 外场实验：区域约 300 m x 200 m；每关键帧特征点云最大约 114 kB，其描述子仅 4.8 kB。对齐之后，各机器人收到的点云数据量中超过 98% 覆盖了新区域（机器人 1：对齐前 23.6%，对齐后 99.0%）。
- 预测模型共 9,125 个参数。
- 仿真：3 至 21 台机器人，5.9 GHz、20 MHz，上行轮询调度，调制编码方式随信道选择。
- 21 台机器人时平均上行负载为 184.9 MB，全部上传为 436.4 MB，仅按似然为 316.0 MB；候选验证次数分别减少 91.5% 和 84.5%。
- 评估假设本地位姿估计完全准确，并以真值判定几何验证是否成功。

## Why it matters / what's new (EN)
Communication and computation are scheduled from the same evolving alignment graph: once two groups are linked, further uploads and verifications between them are skipped. The paper shows that reducing uploads alone did not shorten latency at 9 robots, because verification work at the edge remained the delay.

## Why it matters / what's new (ZH)
通信与计算依据同一张不断演化的对齐图来调度：两个群组一旦连通，它们之间的后续上传和验证即被跳过。论文显示，在 9 台机器人时仅减少上传并未缩短时延，因为边缘端的验证计算仍是瓶颈。

## Images
![AI-RAN coordination framework for multi-robot spatial alignment | 多机器人空间对齐的 AI-RAN 协调框架](https://arxiv.org/html/2612.39240v1/Fig3.png)
