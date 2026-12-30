---
id: 2026-12-30_arxiv-aoi-fusionnet-uwb-imu-avalanche
date_published: 2026-03-13
date_found: 2026-12-30
type: academic-paper
technology: uwb
title_en: "AoI-FusionNet: Age-Aware Tightly Coupled Fusion of UWB-IMU under Sparse Ranging Conditions"
title_zh: "AoI-FusionNet：稀疏测距条件下感知信息年龄的 UWB-IMU 紧耦合融合"
url: "https://arxiv.org/abs/2603.12849"
source_quality: full
topics: [UWB, UWB-ranging, UWB-IMU-fusion, age-of-information, NLOS]
topic_primary: uwb-ranging
topics_secondary: []
novelty_score: 3
cover: "https://arxiv.org/html/2603.12849v1/new-model.png"
cover_kind: figure
---

## Summary (EN)
Tehmina Bibi and Falko Dressler (TU Berlin) and Anselm Köhler and Jan-Thomas Fischer (Austrian Research Centre for Forests) present AoI-FusionNet, a deep-learning model that fuses raw UWB time-of-flight ranges with IMU data to estimate a 3D trajectory. The application is tracking sensor nodes that stand in for snow particles in avalanches, where satellite navigation is unreliable and often fewer than four UWB anchors are visible. The arXiv version was submitted on 13 March 2026.

Rather than trilaterating first and fusing positions afterwards, the network takes the ranges directly. It tracks the age of information (AoI) of each anchor's last range, down-weights stale values with a learned per-anchor decay, and uses a learned attention gate to balance inertial and ranging features before an LSTM predicts incremental motion.

The data come from a field experiment in the Austrian Alps: a node with a Decawave DW1000 radio and an MPU9250 IMU rode the counterweight of a cable car on the Innsbruck Nordkettenbahn, with six static anchors and RTK GNSS as ground truth. In offline processing the authors report an RMSE of 0.136 m for AoI-FusionNet and 0.129 m with diffusion-based training augmentation, against 0.312 m for a loosely coupled Bi-LSTM, 1.701 m for a loosely coupled adaptive Kalman filter and 1.954 m for UWB-only multilateration.

## Summary (ZH)
Tehmina Bibi 与 Falko Dressler（柏林工业大学）以及 Anselm Köhler 与 Jan-Thomas Fischer（奥地利森林研究中心）提出 AoI-FusionNet：一个把 UWB 原始飞行时间测距与 IMU 数据融合、估计三维轨迹的深度学习模型。应用场景是跟踪雪崩中模拟雪粒的传感节点，那里卫星导航不可靠，可见的 UWB 锚节点经常少于四个。arXiv 版本提交于 2026 年 3 月 13 日。

该网络不先做三边定位再融合位置，而是直接输入测距值。它记录每个锚节点最近一次测距的信息年龄（AoI），用按锚节点学习的衰减降低陈旧数值的权重，再由学习得到的注意力门在惯性特征与测距特征之间取舍，最后由 LSTM 预测增量运动。

数据来自奥地利阿尔卑斯山的一次外场实验：搭载 Decawave DW1000 射频芯片和 MPU9250 IMU 的节点安装在 Innsbruck Nordkettenbahn 缆车的配重上，沿途布置六个静态锚节点，以 RTK GNSS 作为真值。作者在离线处理中报告：AoI-FusionNet 的 RMSE 为 0.136 m，加入基于扩散模型的训练增强后为 0.129 m；对比基线中松耦合 Bi-LSTM 为 0.312 m，松耦合自适应卡尔曼滤波为 1.701 m，纯 UWB 多边定位为 1.954 m。

## Key technical points (EN)
- UWB ranges use alternative double-sided two-way ranging (AltDS-TWR) at 20 Hz; the IMU samples at 400 Hz.
- Missing ranges are filled causally with the last valid observation; a mask, an age counter and a learned anchor embedding accompany each range.
- Reported P95 / P99 errors: 0.276 / 0.383 m (AoI-FusionNet), 0.259 / 0.355 m (with diffusion augmentation), 0.416 / 0.439 m (Bi-LSTM baseline).
- Ablation: with both modules the RMSE is 0.136 m; without the AoI decay 0.165 m; without the attention gate 0.223 m; without both 0.189 m.
- The diffusion model generates UWB range residuals used to perturb about 10% of valid points during training only.
- Authors' stated limitations: one fixed anchor deployment, so cross-environment generalization is untested, and LOS / NLOS is not modelled explicitly. They also note that the field campaign is limited to one trajectory.

## Key technical points (ZH)
- UWB 测距采用交替双边双向测距（AltDS-TWR），频率 20 Hz；IMU 采样率 400 Hz。
- 缺失的测距用最近一次有效观测做因果填补；每个测距值附带可用性掩码、年龄计数和学习得到的锚节点嵌入。
- 报告的 P95 / P99 误差：AoI-FusionNet 为 0.276 / 0.383 m，加扩散增强后 0.259 / 0.355 m，Bi-LSTM 基线 0.416 / 0.439 m。
- 消融：两个模块齐全时 RMSE 0.136 m；去掉 AoI 衰减 0.165 m；去掉注意力门 0.223 m；两者都去掉 0.189 m。
- 扩散模型生成 UWB 测距残差，仅在训练时扰动约 10% 的有效测点。
- 作者自述局限：只有一种固定的锚节点布局，跨环境泛化未经验证；未显式建模 LOS / NLOS。作者还指出外场实验只包含一条轨迹。

## Why it matters / what's new (EN)
The work treats the staleness of each range, not only its presence, as an input to fusion, and uses it in a setting where standalone trilateration is frequently infeasible. The results come from offline processing of a single field trajectory, so they show behaviour on that route and anchor layout.

## Why it matters / what's new (ZH)
该工作不仅把每个测距值是否存在、还把它有多陈旧作为融合输入，并用于单靠三边定位经常无法解算的场景。结果来自单条外场轨迹的离线处理，反映的是在这条路线和这种锚节点布局上的表现。

## Images
![System model and data flow for UWB-IMU fusion | UWB-IMU 融合的系统模型与数据流](https://arxiv.org/html/2603.12849v1/new-model.png)
![Tracking experiment at the Innsbruck Nordkettenbahn cable car | Innsbruck Nordkettenbahn 缆车跟踪实验](https://arxiv.org/html/2603.12849v1/cable_car_view.png)
