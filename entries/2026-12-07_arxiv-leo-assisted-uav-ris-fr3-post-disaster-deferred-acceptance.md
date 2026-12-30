---
id: 2026-12-07_arxiv-leo-assisted-uav-ris-fr3-post-disaster-deferred-acceptance
date_published: 2026-12-03
date_found: 2026-12-07
type: academic-paper
technology: satellite
title_en: "LEO-Assisted UAV-RIS Networks for Resilient Post-Disaster FR3 Communications"
title_zh: "面向灾后韧性 FR3 通信的低轨辅助无人机-RIS 网络"
url: "https://arxiv.org/abs/2612.06062"
source_quality: full
topics: [LEO, UAV, RIS, FR3, post-disaster, deferred acceptance, matching, NTN]
topic_primary: leo-constellations
topics_secondary: [leo-constellations]
novelty_score: 2
cover: "https://arxiv.org/html/2612.06062v1/model.png"
cover_kind: figure
---

## Summary (EN)

Rahim, Azam and Cherkaoui (Polytechnique Montreal) propose a LEO satellite network in the FR3 band (7-15 GHz) that uses UAV-mounted reconfigurable intelligent surfaces (RIS) to restore connectivity after a disaster destroys terrestrial base stations. The satellite reaches user equipment (UE) through L UAV-RISs, each with M = Mx x My passive elements. Each UE joins at most one RIS and each RIS serves at most a capacity of UEs, and the problem is to choose the UE-to-RIS association that maximizes network sum rate.

The authors solve it with a many-to-one deferred acceptance (matching) algorithm: UEs and RISs rank each other by achievable rate, and rejected UEs propose to their next choice until no proposals remain. Theorem 1 claims termination, stability and O(L x K) complexity, supported by a proof sketch.

## Summary (ZH)

蒙特利尔理工学院的 Rahim、Azam 和 Cherkaoui 提出一种工作于 FR3 频段（7-15 GHz）的低轨卫星网络，借助无人机搭载的可重构智能表面（RIS）在灾害摧毁地面基站后恢复连接。卫星通过 L 个无人机 RIS 到达用户设备（UE），每个 RIS 含 M = Mx x My 个无源单元。每个 UE 至多接入一个 RIS，每个 RIS 服务的 UE 数有容量上限，问题是选择使网络和速率最大的 UE-RIS 关联。

作者用多对一延迟接受（匹配）算法求解：UE 与 RIS 按可达速率互相排序，被拒绝的 UE 向下一个选择提出申请，直至无申请。定理 1 声称算法终止、稳定且复杂度为 O(L x K)，附证明梗概。

## Key technical points (EN)

- **Setup (Monte Carlo, MATLAB):** satellite with N = 64 antennas, K = 20 UEs in a 1000 x 1000 m area, 100 x 100 reflecting elements per RIS (element side half a wavelength), 15 GHz carrier, 400 MHz bandwidth, 45 dBm satellite power split equally among UEs, noise PSD -174 dBm/Hz, 10 dB noise figure, Rician factor 10 on satellite links. Default UAV altitude is 300 m in the parameter table; the sweep runs from 100 to 1000 m.
- **Baselines:** greedy association (highest-rate RIS with free capacity, in sequence) and random association.
- **Results:** four sweeps (altitude, number of RISs, number of reflecting elements, transmit power). Sum rate falls with altitude and rises with RIS count, element count and power; the proposed scheme is above greedy, which is above random, in each. The text gives no numerical gains; they appear only in figures.
- **Limits in the paper's own future-work list:** perfect CSI, static UEs and UAVs and ideal RIS phase shifts are assumed; power allocation, UAV trajectory and RIS beamforming are not optimized. Number of Monte Carlo trials is not reported.

## Key technical points (ZH)

- **设置（蒙特卡洛，MATLAB）：** 卫星 N = 64 根天线，K = 20 个 UE 位于 1000 x 1000 m 区域，每个 RIS 100 x 100 个反射单元（边长半波长），载频 15 GHz，带宽 400 MHz，卫星功率 45 dBm 在 UE 间平均分配，噪声功率谱密度 -174 dBm/Hz，噪声系数 10 dB，卫星链路莱斯因子 10。参数表中默认无人机高度为 300 m，扫描范围为 100 至 1000 m。
- **基线：** 贪心关联（依次选择有空余容量且速率最高的 RIS）与随机关联。
- **结果：** 四组扫描（高度、RIS 数量、反射单元数、发射功率）。和速率随高度升高而下降，随 RIS 数量、单元数和功率增加而上升；各组中所提方案均高于贪心，贪心高于随机。正文未给出数值增益，仅见于图中。
- **论文自身未来工作所揭示的局限：** 假设完美 CSI、静止的 UE 与无人机以及理想 RIS 相位；功率分配、无人机轨迹与 RIS 波束赋形未优化；未报告蒙特卡洛次数。

## Why it matters / what's new (EN)

This is a small system-level study of a disaster-recovery topology, LEO to UAV-RIS to ground, in FR3, and its contribution is the capacity-constrained matching formulation and the architecture rather than a new physical-layer technique. Evidence is simulation with 20 UEs and simple baselines, without quantified gains in the text, so it adds a use-case reference for LEO-NTN resilience more than a performance benchmark.

## Why it matters / what's new (ZH)

这是一项关于灾后恢复拓扑（低轨到无人机 RIS 再到地面，FR3 频段）的小型系统级研究，贡献在于容量受限匹配的建模和架构，而非新的物理层技术。证据为 20 个 UE 和简单基线的仿真，正文未量化增益，因此更适合作为低轨 NTN 韧性的用例参考，而非性能基准。

## Images

None.
