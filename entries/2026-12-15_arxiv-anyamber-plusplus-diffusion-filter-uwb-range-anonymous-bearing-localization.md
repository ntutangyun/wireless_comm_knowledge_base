---
id: 2026-12-15_arxiv-anyamber-plusplus-diffusion-filter-uwb-range-anonymous-bearing-localization
date_published: 2026-12-04
date_found: 2026-12-15
type: academic-paper
technology: uwb
title_en: "AnyAmber++: Diffusion Filtering with Recurrent Conditioning for Versatile Anonymous Bearing and Range based Localization"
title_zh: "AnyAmber++：带循环条件的扩散滤波，用于通用的匿名方位与测距定位"
url: "https://arxiv.org/abs/2612.06974"
source_quality: full
topics: [UWB, localization, ranging, diffusion-model, Bayesian-filtering, multi-robot, anonymous-bearing, zero-shot]
topic_primary: uwb-ranging
topics_secondary: []
novelty_score: 3
---

## Summary (EN)

The paper (Zhejiang University; Si Wang, Yanjun Cao, Haojian Lu, Rong Xiong, Yue Wang; arXiv cs.RO) targets localization when robot poses must be found without a reliable initial estimate. The authors open with UWB ranges and visual bearings as a common combination in GPS-denied settings: UWB gives distance constraints, bearings give directional ones. Without an initial pose, ranges leave the geometry underdetermined and anonymous bearings carry unknown associations to robots, which the authors say makes the posterior strongly non-Gaussian.

AnyAmber++ is a diffusion filter for prior-free single-robot absolute and multi-robot relative localization from ranges, odometry and optional anonymous bearings. A conditional diffusion model represents the localization belief, and a recurrent context keeps evidence from beyond the current observation window to guide pose generation from noise. A typed temporal graph supports joint pre-training across configurations and couples pose estimation with anonymous bearing association; geometry-guided sampling is used for spatial and temporal consistency. The diffusion step always starts from Gaussian noise, so it needs no supplied initial pose.

Evaluation covers single- and multi-robot scenes, simulated and real, all unseen in pre-training. After fine-tuning on one trajectory per target scene, AnyAmber++ reports the lowest cross-task average position and rotation RMSE among the compared methods (EKF, annealed resample-move particle filter with 4,000 particles, pose-graph optimization, AnyAmber, DnDFilter-EGAT, DiffPF-EGAT), including baselines initialized at the ground-truth pose. In range-only multi-robot localization with one tag per robot it cuts position and rotation RMSE by about 85% and 86% relative to a randomly initialized AnyAmber; adding anonymous bearings cuts AnyAmber++'s own position and rotation RMSE by about 58% and 70% for multi-tag teams without an external pose prior. Against an SDP batch solver over 48 configurations (3 to 5 robots, 10 to 40 frames, 4 bearing-noise levels), AnyAmber++ keeps sub-meter position RMSE in all 48; the SDP meets both error thresholds (5 m and 90 degrees) in 4 cases, exceeds at least one in 36 and returns no estimate in 8. Mean latency per online update stays under one second across the tested team sizes and sequence lengths. Adapting a pretrained model with one trajectory gives 0.321 m against 1.022 m for training from scratch with five trajectories (no guidance), and four simulated closed-loop tasks use a frozen pretrained estimator for goal reaching and cooperative motion.

## Summary (ZH)

论文（浙江大学；Si Wang、Yanjun Cao、Haojian Lu、Rong Xiong、Yue Wang；arXiv cs.RO）针对没有可靠初始位姿时如何求解机器人位姿的定位问题。作者开篇指出，UWB 测距与视觉方位是 GPS 拒止环境中常见的组合：UWB 提供距离约束，方位提供方向约束。没有初始位姿时，测距使几何构型欠定，匿名方位则带有与机器人之间未知的关联，作者称这使后验分布强烈非高斯。

AnyAmber++ 是一个扩散滤波器，面向无先验的单机器人绝对定位与多机器人相对定位，输入为测距、里程计和可选的匿名方位。条件扩散模型表示定位置信分布，循环上下文保留当前观测窗口之外的证据，以引导从噪声生成位姿；类型化时序图支持跨配置联合预训练，并把位姿估计与匿名方位关联耦合起来；几何引导采样用于保证空间与时间一致性。扩散过程始终从高斯噪声出发，因此不需要给定初始位姿。

评估涵盖单机器人与多机器人、仿真与真实场景，且全部为预训练中未见过的场景。每个目标场景只用一条轨迹微调后，AnyAmber++ 在所比较方法（EKF、使用 4,000 个粒子的退火 resample-move 粒子滤波、位姿图优化、AnyAmber、DnDFilter-EGAT、DiffPF-EGAT）中取得跨任务平均位置与旋转 RMSE 最低，其中包括以真值位姿初始化的基线。在每个机器人一个标签的纯测距多机器人定位中，相对随机初始化的 AnyAmber，位置与旋转 RMSE 分别降低约 85% 和 86%；在没有外部位姿先验的多标签团队中，加入匿名方位使 AnyAmber++ 自身的位置与旋转 RMSE 分别降低约 58% 和 70%。与 SDP 批处理求解器在 48 种配置（3 到 5 个机器人、10 到 40 帧、4 种方位噪声水平）上比较，AnyAmber++ 在全部 48 种配置中保持亚米级位置 RMSE；SDP 仅在 4 种配置中同时满足两个误差阈值（5 m 和 90 度），在 36 种中至少一项超限，8 种无估计结果。在所测团队规模与序列长度下，每次在线更新的平均延迟不到一秒。用一条轨迹适配预训练模型得到 0.321 m，而从零开始用五条轨迹训练为 1.022 m（均无引导）；另有四个仿真闭环任务使用冻结的预训练估计器完成目标到达与协同运动。

## Key technical points (EN)

- Inputs: UWB-style range measurements, odometry and optional anonymous visual bearings; output: absolute (single robot) or relative (multi-robot) pose without a supplied initial pose.
- Conditional diffusion belief started from Gaussian noise; recurrent context carries evidence beyond the observation window; typed temporal graph; graph-conditioned bearing association; geometry-guided DDIM sampling.
- Memory effect (simulated two-robot range-only scene): at frame 30, enabling recurrent memory in the windowed setting reduces sample spread and mean sample error by about 66% and 56%.
- Under random initialization, baseline position RMSEs reach about 5 to 12 m, against a sub-meter AnyAmber++ reference.
- Zero-shot: the unguided pretrained model reaches sub-meter position accuracy on an independent simulated multi-robot trajectory with anonymous bearings.
- Project page: https://hiones.github.io/papers/anyamber-plusplus/. The predecessor AnyAmber is in the KB as 2026-12-02_arxiv-anyamber-generalist-uwb-bearing-range-tracking.

## Key technical points (ZH)

- 输入：UWB 类测距、里程计及可选的匿名视觉方位；输出：无需给定初始位姿的绝对位姿（单机器人）或相对位姿（多机器人）。
- 从高斯噪声出发的条件扩散置信分布；循环上下文保留观测窗口之外的证据；类型化时序图；图条件的方位关联；几何引导 DDIM 采样。
- 记忆的作用（仿真双机器人纯测距场景）：在第 30 帧，窗口观测下启用循环记忆，使样本离散度和平均样本误差分别降低约 66% 和 56%。
- 随机初始化下，基线的位置 RMSE 约为 5 到 12 米，而 AnyAmber++ 参考结果为亚米级。
- 零样本：未经引导的预训练模型在独立的带匿名方位的仿真多机器人轨迹上达到亚米级位置精度。
- 项目页：https://hiones.github.io/papers/anyamber-plusplus/。前作 AnyAmber 已收录为 2026-12-02_arxiv-anyamber-generalist-uwb-bearing-range-tracking。

## Why it matters / what's new (EN)

This extends the predecessor AnyAmber (KB entry 2026-12-02_arxiv-anyamber-generalist-uwb-bearing-range-tracking, arXiv 2611.41250) from a learned ranging correction plus differentiable pose-graph optimization to a recurrent diffusion filter that needs no initial pose. The abstract itself speaks of "ranges"; the UWB framing comes from the paper's introduction, where UWB ranges and anonymous visual bearings are the measurement pair, so the work is robotics-side use of UWB ranging rather than a UWB radio contribution.

## Why it matters / what's new (ZH)

本文把前作 AnyAmber（知识库条目 2026-12-02_arxiv-anyamber-generalist-uwb-bearing-range-tracking，arXiv 2611.41250）的"学习式测距修正加可微位姿图优化"扩展为无需初始位姿的循环扩散滤波器。摘要本身只写"测距"；UWB 的表述来自论文引言，其中测量对为 UWB 测距与匿名视觉方位，因此这是机器人侧对 UWB 测距的应用，而非 UWB 射频层面的贡献。

## Images

![AnyAmber++ architecture overview | AnyAmber++ 架构概览](https://arxiv.org/html/2612.06974v1/overview.png)
