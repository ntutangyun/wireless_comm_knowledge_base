---
id: 2026-12-23_arxiv-walker-handover-process-sojourn-times
date_published: 2026-12-20
date_found: 2026-12-23
type: academic-paper
technology: satellite
title_en: "The Handover Process of Walker Satellite Networks: Intensity, Sojourn Times, and Effective Payload Rate"
title_zh: "Walker 卫星网络的切换过程：切换强度、驻留时间与有效载荷速率"
url: "https://arxiv.org/abs/2612.33241"
source_quality: full
topics: [LEO, Walker constellation, handover, stochastic geometry, constellation design]
topic_primary: leo-constellations
topics_secondary: [starlink]
novelty_score: 3
cover: "https://arxiv.org/html/2612.33241v1/fig1.png"
cover_kind: figure
---

## Summary (EN)

Chang-Sik Choi (KAIST) analyses how often a stationary user's nearest satellite changes in a Walker constellation with zero inter-plane phasing, and what that costs in delivered data. Instead of independent snapshots, the paper keeps the deterministic orbital motion as a linear flow on a two-dimensional torus, so that each handover is a crossing of the boundary where two satellites are equidistant.

This gives exact finite-constellation formulas for handover intensity, for the probabilities of orbit-aware handover classes, and a chord representation of the time between handovers. For irrational angular-speed ratios the paper derives the long-term effective payload rate when each handover causes a fixed interruption, keeping the dependence between link quality and time since the last handover. A high-density approximation separates the overall growth of handover intensity with densification from a geometric factor that oscillates between integer designs.

In spherical-orbit Monte Carlo checks (550 km altitude, 53° inclination, user latitude 25° by default), the exact and simulated intensities differ by at most 0.58%, and the high-density approximation errs by −1.75% to 2.08%. With Rayleigh fading and shared-band interference, eleven plane/slot allocations of 720 satellites give rates from 13.07 to 26.75 Mbit/s without interruption. A two-constellation experiment (a Starlink-like shell and a OneWeb-like constellation) shows that near 62.5° latitude, handovers between the constellations make up 45.4% of all handovers.

## Summary (ZH)

KAIST 的 Chang-Sik Choi 分析了在零面间相位差的 Walker 星座中，固定用户的最近卫星多久更换一次，以及这会使可交付数据损失多少。论文不使用相互独立的快照，而是把确定性的轨道运动保留为二维环面上的线性流，每次切换即越过两颗卫星距离相等的边界。

由此得到有限星座下切换强度的精确公式、按轨道关系划分的切换类别概率，以及切换间隔时间的弦长表示。对于角速度比为无理数的情形，论文推导了每次切换带来固定中断时的长期有效载荷速率，保留了链路质量与距上次切换时间之间的相关性。高密度近似将切换强度随星座加密的整体增长，与在整数设计之间振荡的几何因子分开。

在球面轨道蒙特卡洛验证中（高度 550 km、倾角 53°、用户纬度默认 25°），精确强度与仿真值相差至多 0.58%，高密度近似误差为 −1.75% 至 2.08%。在瑞利衰落和同频干扰下，720 颗卫星的十一种“轨道面/槽位”分配在无中断时速率为 13.07 至 26.75 Mbit/s。双星座实验（类 Starlink 壳层与类 OneWeb 星座）显示，在约 62.5° 纬度处，星座间切换占全部切换的 45.4%。

## Key technical points (EN)

- Model: nearest-satellite association; handovers as tie-set crossings of a flow on a torus.
- The high-density intensity scales with the norm of (M·in-plane rate, N·node drift rate), times a bounded design-dependent factor (N planes, M satellites per plane).
- With an 8 s interruption at 25° latitude, rate normalised to the no-interruption case is 0.984, 0.952 and 0.879 for (planes, per plane) = (18,20), (24,28), (36,44).
- At a 30 s interruption, the 720-satellite allocations retain 73.61%–86.56% of their uninterrupted rate.
- Scope limits stated: zero inter-plane phasing, stationary user, nearest-satellite rule.

## Key technical points (ZH)

- 模型：最近卫星接入；切换即环面上线性流穿越等距集合。
- 高密度下的切换强度与（M·面内角速率，N·升交点漂移速率）的范数成正比，再乘以一个有界的、依赖设计的因子（N 为轨道面数，M 为每面卫星数）。
- 纬度 25°、中断 8 秒时，按无中断归一化的速率在（面数，每面卫星数）=(18,20)、(24,28)、(36,44) 时分别为 0.984、0.952、0.879。
- 中断 30 秒时，720 颗卫星的各种分配保留无中断速率的 73.61%–86.56%。
- 作者给出的适用范围：零面间相位差、静止用户、最近卫星规则。

## Why it matters / what's new (EN)

The KB entry 2026-12-01_arxiv-cox-process-handover-intensity-leo-projection-space-analytical derives handover intensity for Poisson orbital planes and Poisson satellite phases. This paper instead treats the deterministic Walker geometry and also gives sojourn-time distributions and an interruption-aware rate. The author concludes that constellations with the same satellite count can impose different control loads and deliver different effective rates depending on how satellites are split across planes.

## Why it matters / what's new (ZH)

KB 条目 2026-12-01_arxiv-cox-process-handover-intensity-leo-projection-space-analytical 针对泊松轨道面和泊松卫星相位推导切换强度；本文处理确定性的 Walker 几何，并给出驻留时间分布和计入中断的速率。作者的结论是：卫星总数相同的星座，会因卫星在轨道面间的分配不同而带来不同的控制负荷和有效速率。

## Images
![Serving cells on the state torus for N=4, M=5 (Fig. 1) | N=4、M=5 时状态环面上的服务小区（图 1）](https://arxiv.org/html/2612.33241v1/fig1.png)
![Handover intensity versus satellites per plane, exact and simulated (Fig. 2) | 切换强度随每面卫星数变化，精确值与仿真（图 2）](https://arxiv.org/html/2612.33241v1/fig2.png)
