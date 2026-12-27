---
id: 2026-12-27_arxiv-conformal-packet-delay-budget-tsn-5g
date_published: 2026-12-22
date_found: 2026-12-27
type: academic-paper
technology: cellular
title_en: "Conformal Packet Delay Budget Estimation for TSN-5G Networks"
title_zh: "面向 TSN-5G 网络的保形预测分组时延预算估计"
url: "https://arxiv.org/abs/2612.37468"
source_quality: full
topics: [TSN, 5G, packet delay budget, conformal prediction, industrial IoT, HARQ]
topic_primary: 5g-nr
topics_secondary: [cellular-ai]
novelty_score: 3
cover: "assets/2026-12-27_arxiv-conformal-packet-delay-budget-tsn-5g/cover.png"
cover_kind: screenshot
---

## Summary (EN)

When a 5G system acts as a bridge in a Time-Sensitive Networking (TSN) network, it reports a packet delay budget (PDB) that the TSN controller uses for schedule computation. This paper (accepted at IEEE ANTS 2026) treats PDB estimation for a mobile endpoint as a quantile estimation problem updated once per epoch and applies conformal prediction. The author shows that an estimator calibrated on the most recent packets regardless of channel condition gives only marginal coverage and under-covers after the condition changes. A localised variant builds the calibration window per SINR bin, using the fact that the vehicle's patrol route, and hence the bins it will visit, is known in advance.

The evaluation is simulation only: Sionna RT ray tracing of an 80 x 60 x 8 m warehouse with one gNB, driving an ns-3 5G-LENA uplink at 3.5 GHz with 20 MHz bandwidth, giving 117,299 packets. The target is 99.9% coverage in every SINR bin.

In the lowest SINR bin (below 20 dB), coverage is 99.65% for a static PDB, 99.71% for the condition-agnostic conformal estimator and 99.96% for the localised one, which is the only method meeting the target in every bin and also has the lowest overall time-average PDB of the three.

## Summary (ZH)

当 5G 系统在时间敏感网络（TSN）中充当网桥时，需要向 TSN 控制器上报分组时延预算（PDB）用于计算调度。该论文（被 IEEE ANTS 2026 接收）把移动终端的 PDB 估计建模为按周期更新的分位数估计问题，并采用保形预测（conformal prediction）。作者表明，不区分信道状况、只用最近分组校准的估计器只能提供边际覆盖，在状况变化后覆盖不足。其局部化变体按 SINR 区间分别构建校准窗口，利用了车辆巡检路线（因而将经过的区间）事先已知这一点。

评估仅为仿真：对 80×60×8 m、单 gNB 的仓库做 Sionna RT 射线追踪，再驱动 3.5 GHz、20 MHz 带宽的 ns-3 5G-LENA 上行仿真，共 117299 个分组。目标是每个 SINR 区间都达到 99.9% 覆盖。

在最低 SINR 区间（低于 20 dB），静态 PDB 的覆盖率为 99.65%，不区分状况的保形估计为 99.71%，局部化估计为 99.96%；后者是唯一在每个区间都达标的方法，整体时间平均 PDB 也是三者中最低的。

## Key technical points (EN)

- Window of 999 packets, epochs of 2000 packets (20 s).
- The 99.9% delay quantile grows from 16 ms in high-SINR bins to 26 ms in the lowest bin, attributed to more HARQ retransmissions.
- The localised estimator's budget for the lowest bin is wider than the static one.
- The paper states that epoch-wise PDB updates are not defined in current 3GPP procedures and would need an extension to bridge-delay reporting.
- It assumes a pre-planned patrol; unknown routes and repeated runs are left to future work.

## Key technical points (ZH)

- 窗口 999 个分组，周期 2000 个分组（20 s）。
- 99.9% 时延分位数从高 SINR 区间的 16 ms 升至最低区间的 26 ms，作者归因于更多 HARQ 重传。
- 局部化估计在最低区间的预算比静态预算更宽。
- 论文指出，当前 3GPP 流程未定义按周期更新 PDB，需要扩展网桥时延上报。
- 方法假设巡检路线预先规划；未知路线和重复实验留待后续工作。

## Why it matters / what's new (EN)

It shows that adapting a delay budget over time is not enough for reliability when delay depends on where a moving device is: calibration has to be conditioned on the radio state. Evidence is a single simulated trace.

## Why it matters / what's new (ZH)

它表明当时延取决于移动设备所处位置时，仅按时间自适应时延预算不足以保证可靠性，校准需要以无线状态为条件。证据来自单条仿真轨迹。

## Images

None.
