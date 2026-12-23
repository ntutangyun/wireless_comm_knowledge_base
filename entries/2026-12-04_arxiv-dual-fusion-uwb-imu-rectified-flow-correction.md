---
id: 2026-12-04_arxiv-dual-fusion-uwb-imu-rectified-flow-correction
date_published: 2026-12-01
date_found: 2026-12-04
type: academic-paper
technology: uwb
title_en: "DUAL-Fusion: A Deep UWB-IMU Adaptive Learning Framework for Robust Indoor Positioning"
title_zh: "DUAL-Fusion：面向鲁棒室内定位的深度 UWB-IMU 自适应学习框架"
url: "https://arxiv.org/abs/2612.01080"
source_quality: full
topics: [UWB, UWB-IMU-fusion, NLOS, multipath, rectified-flow, TDoA, invariant-EKF, localization]
topic_primary: uwb-ranging
topics_secondary: []
novelty_score: 2
cover: "https://arxiv.org/html/2612.01080v1/FIg.1_revised_conventional.png"
cover_kind: figure
---

## Summary (EN)

The paper (arXiv comments: 9 pages) targets UWB-IMU indoor localization in cluttered spaces where non-line-of-sight (NLOS) propagation and multipath corrupt UWB range or TDoA measurements. The authors describe the resulting errors as structured and non-Gaussian, and note that conventional estimators reject or downweight corrupted measurements while learning-based correction modules usually run open-loop, ignoring the posterior state used for fusion.

DUAL-Fusion (Deep UWB-IMU Adaptive Learning) closes that loop. RF-Plus, a rectified-flow model, corrects corrupted UWB measurements from state-conditioned geometric context and predicts an aleatoric uncertainty for each corrected value. A square-root invariant extended Kalman filter (SR-InEKF) with fixed-lag smoothing fuses the corrected measurements, and the smoothed trajectory is fed back to guide the next correction.

Experiments on two public quadrotor datasets (UTIL and MILUV) show the lowest trajectory error among the compared baselines in most cases under severe UWB measurement corruption, reducing it by 43.7% and 44.1% relative to the strongest uncorrected baseline. The authors report generalization to unseen static and dynamic obstacles and to unseen anchor constellations.

## Summary (ZH)

论文（arXiv 备注：9 页）针对杂乱环境中的 UWB-IMU 室内定位：非视距（NLOS）传播与多径会破坏 UWB 的距离或 TDoA 测量。作者认为由此产生的误差具有结构性且非高斯，传统估计器通常剔除或降权受损测量，而基于学习的修正模块多为开环，忽略了融合所用的后验状态。

DUAL-Fusion（Deep UWB-IMU Adaptive Learning）把这一环节闭合：整流流（rectified-flow）模型 RF-Plus 依据以状态为条件的几何上下文修正受损的 UWB 测量，并为每个修正值预测偶然不确定性；带固定滞后平滑的平方根不变扩展卡尔曼滤波器（SR-InEKF）融合修正后的测量，平滑后的轨迹再反馈用于指导下一次修正。

在两个公开的四旋翼数据集（UTIL 与 MILUV）上，严重 UWB 测量劣化条件下，该方法在多数情况下取得所比较基线中最低的轨迹误差，相对最强的未修正基线分别降低 43.7% 和 44.1%。作者报告其可泛化到未见过的静态与动态障碍物以及未见过的锚点布局。

## Key technical points (EN)

- Closed estimator-generator cycle: the smoothed state from the filter conditions RF-Plus, which lets it separate NLOS-induced bias from motion-induced residuals.
- RF-Plus casts correction as generative transport toward geometrically plausible measurements and jointly outputs per-value uncertainty used as fusion weights.
- Estimator: SR-InEKF with fixed-lag smoothing; the ablations in the paper report that smoothed-state conditioning and Student-t weighting stabilize the cycle.
- Data: UTIL (UWB TDoA indoor localization dataset) and MILUV test sets; assumptions in the conclusion are known, fixed anchors, with online anchor calibration and longer missions left as future work. The authors state code will be released.

## Key technical points (ZH)

- 估计器与生成器闭环：滤波器的平滑状态作为 RF-Plus 的条件，使其能区分 NLOS 引起的偏差与运动引起的残差。
- RF-Plus 把修正表述为向几何上合理测量的生成式传输，并同时输出每个值的不确定性，用作融合权重。
- 估计器：带固定滞后平滑的 SR-InEKF；论文消融报告，平滑状态条件化与 Student-t 加权可稳定该循环。
- 数据：UTIL（UWB TDoA 室内定位数据集）与 MILUV 测试集；结论中的前提是锚点已知且固定，在线锚点标定与更长任务留作后续工作。作者称将发布代码。

## Why it matters / what's new (EN)

The paper's stated gap is that learned UWB measurement correction is typically decoupled from the state estimator. It positions DUAL-Fusion as closing that loop through fixed-lag-smoothed state feedback. Evidence is on two public quadrotor datasets with UWB corruption; the paper does not report UWB radio-level (CIR) inputs or a hardware deployment.

## Why it matters / what's new (ZH)

论文指出的空白是：学习式 UWB 测量修正通常与状态估计器解耦，DUAL-Fusion 通过固定滞后平滑的状态反馈闭合这一环节。证据来自两个存在 UWB 劣化的公开四旋翼数据集；论文未报告 UWB 射频层（CIR）输入或硬件部署。
