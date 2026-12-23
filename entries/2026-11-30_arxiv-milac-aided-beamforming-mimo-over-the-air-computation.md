---
id: 2026-11-30_arxiv-milac-aided-beamforming-mimo-over-the-air-computation
date_published: 2026-08-13
date_found: 2026-11-30
technology: edge-ai
type: academic-paper
title_en: "MiLAC-Aided Beamforming for MIMO Over-the-Air Computation"
title_zh: "面向 MIMO 空中计算的 MiLAC 辅助波束成形"
url: "https://arxiv.org/abs/2608.13353"
source_quality: full
topics: [AirComp, MiLAC, microwave-linear-analog-computer, MIMO, beamforming, RF-chains, analog-domain-computing, wireless-data-aggregation]
topic_primary: over-the-air-computation
topics_secondary: []
novelty_score: 2
cover: "https://arxiv.org/html/2608.13353v1/SystemModel.png"
cover_kind: figure
---

## Summary (EN)

The paper (Yaru Wang, Deyou Zhang, Qingchao Li, Jun Liu, Chuang Shi, Beihang University; arXiv cs.IT, 13 August 2026) studies over-the-air computation (AirComp) for wireless data aggregation with multi-antenna edge devices and a multi-antenna access point (AP). In AirComp the devices transmit simultaneously and the channel superposition performs the aggregation, so accuracy depends on signal alignment over fading channels and receiver noise. Fully digital beamforming at the AP needs one RF chain per antenna; phase-shifter hybrid beamforming saves RF chains but its constant-modulus constraint limits analog-domain flexibility.

Link: simulated MIMO fading channel with receiver AWGN, uplink from devices to an AP. The paper places a microwave linear analog computer (MiLAC), a reconfigurable microwave network that applies a linear transformation in the analog domain, at the AP, between the antennas and a smaller set of RF chains. The target function is the arithmetic mean of the devices' symbol vectors, and the aggregation matrix physically implemented by the MiLAC is jointly optimised with each device's digital precoding matrix to minimise mean squared error (MSE), under a lossless and reciprocal MiLAC model whose feasibility is expressed as a spectral-norm constraint.

The solution is an alternating optimisation: precoders are updated in closed form using the KKT conditions and a bisection on the power multiplier, and the convex aggregation-matrix subproblem is solved to global optimality with projected gradient descent (validated against a semidefinite-program formulation). Numerical results show that MiLAC-aided beamforming approaches the MSE of fully digital beamforming with substantially fewer RF chains and outperforms phase-shifter-based hybrid beamforming under the same RF-chain budget.

## Summary (ZH)

论文（北京航空航天大学 Yaru Wang、Deyou Zhang、Qingchao Li、Jun Liu、Chuang Shi；arXiv cs.IT，2026 年 8 月 13 日）研究面向无线数据聚合的空中计算（AirComp），场景为多天线边缘设备与多天线接入点（AP）。AirComp 中各设备同时发送，由信道叠加完成聚合，因此精度取决于衰落信道上的信号对齐和接收噪声。AP 端全数字波束成形每根天线需要一条射频链；移相器混合波束成形可节省射频链，但其恒模约束限制了模拟域的灵活性。

所经链路：仿真的 MIMO 衰落信道加接收端 AWGN，设备到 AP 的上行。论文在 AP 端、天线与数量更少的射频链之间放置微波线性模拟计算机（MiLAC）——一种在模拟域施加线性变换的可重构微波网络。目标函数是各设备符号向量的算术平均；在无损且互易的 MiLAC 模型下（其可行性表述为谱范数约束），由 MiLAC 物理实现的聚合矩阵与各设备的数字预编码矩阵被联合优化，以最小化均方误差（MSE）。

求解方法为交替优化：预编码在 KKT 条件下闭式更新并对功率乘子做二分；凸的聚合矩阵子问题用投影梯度下降求得全局最优（并与半定规划形式对照验证）。数值结果表明，MiLAC 辅助波束成形以少得多的射频链接近全数字波束成形的 MSE，并在相同射频链预算下优于基于移相器的混合波束成形。

## Key technical points (EN)

- Computation target: the mean of the devices' symbol vectors, computed by the channel plus the AP-side analog network rather than by decoding each device separately.
- The paper states that existing MiLAC beamforming designs target rate and capacity, whereas AirComp needs computation-oriented signal alignment, and that MiLAC-aided MIMO AirComp had not been explored to its knowledge.
- Evaluation is numerical only: per-stream MSE versus nominal source SNR and versus the number of AP antennas, with the MiLAC design keeping the RF-chain count fixed as the array grows.
- Limitation stated by the authors: the fully connected MiLAC needs a quadratic number of tunable admittances; reduced-connectivity architectures and practical component constraints are future work.
- This is non-AI computation (arithmetic mean aggregation); no learning task is evaluated in the paper.

## Key technical points (ZH)

- 计算目标：各设备符号向量的均值，由信道加 AP 端模拟网络完成，而非逐设备分别解码。
- 论文指出现有 MiLAC 波束成形设计面向速率与容量，而 AirComp 需要面向计算的信号对齐，并称据其所知 MiLAC 辅助的 MIMO AirComp 尚未被研究。
- 评估仅为数值仿真：每流 MSE 随标称信号信噪比以及 AP 天线数变化，MiLAC 设计在阵列扩大时射频链数保持不变。
- 作者说明的局限：全连接 MiLAC 需要平方数量的可调导纳；降低连接度的架构和实际器件约束留待未来工作。
- 这是非 AI 计算（算术平均聚合）；论文未评估任何学习任务。

## Why it matters / what's new (EN)

It is an RF-domain-computation item: part of the computation is moved into an analog microwave network at the AP, and the fading channel is the aggregation medium, so the radio hardware (RF-chain count) and the computation accuracy are designed together. The evidence is a simulation of a lossless, reciprocal idealised MiLAC with no hardware prototype, and the aggregation function is a plain mean, so it is incremental theory-side work for the over-the-air computation topic.

## Why it matters / what's new (ZH)

这是一个射频域计算条目：部分计算被移入 AP 端的模拟微波网络，衰落信道是聚合介质，因此射频硬件（射频链数量）与计算精度被一并设计。证据是对无损、互易的理想化 MiLAC 的仿真，没有硬件原型，且聚合函数仅为均值，因此属于空中计算主题下偏理论的增量工作。
