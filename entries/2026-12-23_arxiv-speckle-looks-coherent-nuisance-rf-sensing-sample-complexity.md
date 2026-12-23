---
id: 2026-12-23_arxiv-speckle-looks-coherent-nuisance-rf-sensing-sample-complexity
date_published: 2026-12-18
date_found: 2026-12-23
type: academic-paper
technology: wifi
title_en: "Speckle, Looks, and Coherent Nuisance: The Sample Complexity of Learning from Coherent Wireless Measurements"
title_zh: "散斑、视数与相干干扰：从相干无线测量中学习的样本复杂度"
url: "https://arxiv.org/abs/2612.29951"
source_quality: full
topics: [Wi-Fi sensing, mmWave radar, pose estimation, invariance, sample complexity, phase offset]
topic_primary: sensing-csi
topics_secondary: []
novelty_score: 3
cover: "assets/2026-12-23_arxiv-speckle-looks-coherent-nuisance-rf-sensing-sample-complexity/cover.png"
cover_kind: screenshot
---

## Summary (EN)
Shuntian Zheng (University of Warwick) asks, for RF human sensing with mmWave radar or Wi-Fi, which statistic of the raw measurements carries the information, how many labelled examples learners need, and which part of the signal transfers to new subjects. A window of frames is modelled as a superposition of echoes whose phases are re-drawn by sub-wavelength body motion (speckle), with temporal coherence separating a persistent component from fast-decorrelating fluctuations. The window then has an exact symmetry group, and its maximal invariant consists of one coherent look and T-1 incoherent looks.

The theory compares learners by how their invariance differs from that group. Less invariance costs samples: without the per-frame phase symmetry, on the order of T²M² samples are needed (T frames, M channels) instead of M². More invariance costs information: the common multi-frame heatmap, which pools per-frame powers, loses a fraction of Fisher information that tends to one as T grows. Constant environment- and subject-specific components are removed by incoherent looks but, when retained, are learned only at the rate of the number of training sessions.

Commodity Wi-Fi adds a hardware symmetry, a random common phase per packet from carrier-frequency offset. The paper states that the outer product (and hence conjugate multiplication with a reference antenna) loses no information, but conjugate multiplication is poorly aligned with the needed statistic for shallow readouts. Simulations agree with the predictions, and tests on four public radar and Wi-Fi datasets reflect them; the authors note the Wi-Fi capture fractions were confirmed only in simulation.

## Summary (ZH)
Shuntian Zheng（华威大学）针对毫米波雷达或 Wi-Fi 的人体感知提出三个问题：原始测量的哪种统计量携带信息、学习器需要多少标注样本、信号的哪一部分能迁移到新对象。论文把一个帧窗口建模为回波叠加，回波相位被亚波长量级的人体运动重新抽取（散斑），时间相干性把持续分量与快速去相关的起伏分开。该窗口具有精确的对称群，其极大不变量由 1 个相干视和 T-1 个非相干视组成。

理论按学习器的不变性与该对称群的偏差进行比较。不变性不足要付出样本代价：缺少逐帧相位对称性时，需要约 T²M² 个样本（T 帧、M 个通道），而非 M²。不变性过度要付出信息代价：常用的多帧热图对逐帧功率做池化，丢失的 Fisher 信息比例随 T 增大趋于 1。环境和个体特有的恒定分量可被非相干视消除；若保留，则只能按训练会话数的速率学到。

商用 Wi-Fi 还多一重硬件对称性：载波频偏使每个分组带有随机公共相位。论文指出外积（因而与参考天线的共轭相乘）不丢失信息，但对浅层读出而言，共轭相乘与所需统计量对齐较差。仿真与预测一致，四个公开雷达与 Wi-Fi 数据集上的实验也反映了这些预测；作者指出 Wi-Fi 捕获比例仅在仿真中得到确认。

## Key technical points (EN)
- For a linear predictor, i.i.d. complex Gaussian channels and a unitarily invariant traceless target, the captured variance fraction for M receive channels is 1/(M+1) for elementwise power, about 2/(M+1) for conjugate multiplication with one reference, and 1 for the full outer product (simulated at M=4: 0.22, 0.45, 1.00).
- On mmRadPose (60 GHz, optical motion capture, twelve subjects, 429 recordings), a look-aware statistic beats naive pooling within recordings (error ratio 0.945), and incoherent looks beat it across subjects (0.866).
- Removing the recording mean largely removes both gaps (ratios 1.011 and 0.971).
- On the Wi-Fi recordings (2.4 GHz, MMWiLoc), per-antenna phase is uniformly random between packets; aligning packets to the static path raises inter-packet coherence from about 0.05 to above 0.90.
- Stated limitations: constant scene within a window and Gaussian speckle assumed; label experiments use one motion-capture dataset and one control dataset, mostly with linear readouts.

## Key technical points (ZH)
- 对线性预测器、独立同分布复高斯通道和酉不变的无迹目标，M 个接收通道可捕获的方差比例：逐元素功率为 1/(M+1)，单参考共轭相乘约 2/(M+1)，完整外积为 1（M=4 仿真值：0.22、0.45、1.00）。
- 在 mmRadPose（60 GHz、光学动捕、12 名受试者、429 段记录）上，记录内"视感知"统计量优于朴素池化（误差比 0.945），跨受试者时非相干视优于朴素池化（0.866）。
- 去除记录均值后两项差距基本消失（比值 1.011 与 0.971）。
- 在 Wi-Fi 记录（2.4 GHz，MMWiLoc）上，各天线相位在分组间均匀随机；把分组对齐到静态路径后，分组间相干度从约 0.05 升至 0.90 以上。
- 论文列出的局限：假设窗口内场景恒定且散斑为高斯；标签实验只用一个动捕数据集和一个对照数据集，且以线性读出为主。

## Why it matters / what's new (EN)
The paper gives a learning-theoretic argument for how to aggregate frames and handle Wi-Fi phase offsets, choices it says are typically made empirically. It complements method papers in this KB that tackle cross-environment pose estimation, such as 2026-08-28_arxiv-physics-informed-wifi-3d-pose.

## Why it matters / what's new (ZH)
论文从学习理论角度论证帧如何聚合、Wi-Fi 相位偏移如何处理；作者称这些设计通常依靠经验决定。它与本知识库中处理跨环境姿态估计的方法类论文（如 2026-08-28_arxiv-physics-informed-wifi-3d-pose）互补。

## Images
None.
