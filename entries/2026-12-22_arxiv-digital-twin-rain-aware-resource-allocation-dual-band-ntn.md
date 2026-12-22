---
id: 2026-12-22_arxiv-digital-twin-rain-aware-resource-allocation-dual-band-ntn
date_published: 2026-12-18
date_found: 2026-12-22
type: academic-paper
technology: satellite
title_en: "Exploiting Digital Twins for Rain-Aware Resource Allocation in Multi-Band Non-Terrestrial Networks"
title_zh: "利用数字孪生实现多频段非地面网络的雨衰感知资源分配"
url: "https://arxiv.org/abs/2612.30447"
source_quality: full
topics: [LEO, VLEO, NTN, direct-to-device, K-band, S-band, rain attenuation, digital twin, resource allocation, pilot-based sensing]
topic_primary: leo-constellations
topics_secondary: [ntn, sat-direct-device]
novelty_score: 3
---

## Summary (EN)

This arXiv paper (submitted 18 December 2026; Aalborg University and the University of Málaga) studies a multi-layer, dual-band non-terrestrial network (NTN) providing direct-to-device downlink to ground users: VLEO satellites operating in K-band and LEO satellites operating in S-band, with users organised into quasi-Earth-fixed cells following the 3GPP definition. K-band links suffer rain attenuation while S-band links are treated as unaffected, so resource allocation (RA) has to cope with uncertainty about which cells are under rain. Pilot-based sensing reduces that uncertainty but, as the authors state, introduces service interruptions; the paper therefore asks whether a digital twin (DT) that predicts rain can reduce how often sensing is needed.

The physical twin (PT) is a discrete-time clustered rain model: storm centres follow a homogeneous Poisson point process, each storm has an exponentially distributed radius and intensity, and each storm switches on and off according to a two-state Markov chain while being advected by a global velocity vector. The DT is synchronised with the PT at time zero and then predicts storm activity without further access to the true state. Four DT variants are compared: Zero-order Hold (ZoH), Monte Carlo (MC), and Hard- and Soft- Maximum Likelihood Prediction (MLP). The RA problem is a proportional-fair allocation of OFDMA frames subject to a minimum per-user throughput, with at most one serving satellite per cell, solved by relaxation with the method of multipliers.

In simulation, Soft-MLP gives the most accurate rain prediction. The paper reports that minimum-throughput constraints are met for per-user requirements up to about 100 kbps, beyond which violations grow quickly regardless of rain knowledge. Within that regime, the violation excess of Soft-MLP over a perfect-knowledge PT stays below 2% within 5 minutes of staleness, and Soft-MLP has a lower violation excess than the sensing-without-prediction (SWP) baseline for staleness up to 6.5 minutes (256-symbol pilots) or 9.5 minutes (128-symbol pilots).

## Summary (ZH)

这篇 arXiv 论文（2026 年 12 月 18 日提交，奥尔堡大学与马拉加大学）研究一种为地面用户提供直连设备下行服务的多层双频段非地面网络（NTN）：VLEO 卫星工作在 K 频段，LEO 卫星工作在 S 频段，用户按 3GPP 定义划分为准地固小区。K 频段链路受雨衰影响，S 频段链路被视为不受影响，因此资源分配（RA）必须处理“哪些小区在下雨”的不确定性。基于导频的感知可以降低这种不确定性，但作者指出它会带来业务中断；论文因此探讨：能预测降雨的数字孪生（DT）能否降低感知频率。

物理孪生（PT）是一个离散时间的成簇降雨模型：风暴中心服从齐次泊松点过程，每个风暴的半径与强度服从指数分布，并按两状态马尔可夫链开/关，同时随全局速度矢量平移。DT 在时刻 0 与 PT 同步，之后不再获取真实状态而自行预测风暴活动。论文比较四种 DT：零阶保持（ZoH）、蒙特卡洛（MC），以及硬判决和软判决最大似然预测（Hard-/Soft-MLP）。RA 问题是在每用户最小吞吐量约束下的比例公平 OFDMA 帧分配，且每个小区至多由一颗卫星服务，采用松弛加乘子法求解。

仿真中 Soft-MLP 的降雨预测最准确。论文报告：每用户吞吐量需求不超过约 100 kbps 时最小吞吐量约束可被满足，超过后无论是否掌握降雨信息，违约都迅速增长。在该范围内，Soft-MLP 相对完全已知的 PT 的违约超出量在失同步 5 分钟内低于 2%；在失同步时间不超过 6.5 分钟（256 符号导频）或 9.5 分钟（128 符号导频）时，Soft-MLP 的违约超出量低于不带预测的感知（SWP）基线。

## Key technical points (EN)

- Constellation in the simulation (Table I): VLEO shell with 1584 satellites at 200 km, 20 GHz centre frequency, 500 MHz bandwidth, 38.5 dBi satellite antenna gain; LEO shell with 720 satellites at 570 km, 2 GHz, 30 MHz, 30 dBi; 19 beams per satellite, 75 W transmit power, 25 degree minimum elevation, 3154 cells over the evaluated area (the conclusion describes users within Europe), 30 s time slots, results averaged over 10 random seeds with 95% confidence intervals.
- Rain model: storm density 8.46e-4 storms per km^2, mean intensity 8.77 mm/h, mean storm radius 22.6 km, mean storm duration 0.333 h, mean period between rain episodes 5.376 h; attenuation follows ITU-R-style power-law coefficients.
- Soft-MLP scales each storm's rain rate by its predicted on-probability instead of thresholding it; the authors report its peak mean-squared error of the predicted state at about 0.25 versus at least 0.5 for the other variants. Hard-MLP collapses (predicts all storms inactive) at about 28 slots after synchronisation.
- In the RA results the four DT variants perform similarly in violation excess; the authors attribute this to storm rebirths in the PT that none of the DTs model, so all variants converge toward predicting little rain. At 10 kbps minimum throughput the excess over the perfect-knowledge PT levels off at about 5 to 6% (about 35 minutes after synchronisation at 70 slots).
- SWP uses 2 sensing frames per slot; its violation excess is about 2.9 percentage points (128-symbol pilots) and 2.2 percentage points (256-symbol pilots), independent of staleness.
- Stated limitations: the DT-versus-SWP comparison assumes perfect and cost-free DT synchronisation; future work includes nowcasting-based rain models, improved DT dynamics, and balancing prediction accuracy against the cost of DT creation and synchronisation.

## Key technical points (ZH)

- 仿真星座（表 I）：VLEO 层 1584 颗卫星、高度 200 km、中心频率 20 GHz、带宽 500 MHz、星上天线增益 38.5 dBi；LEO 层 720 颗卫星、高度 570 km、2 GHz、30 MHz、30 dBi；每星 19 个波束、发射功率 75 W、最小仰角 25 度、评估区域内 3154 个小区（结论中描述为欧洲范围内的用户）、时隙 30 s，结果取 10 个随机种子的平均并给出 95% 置信区间。
- 降雨模型：风暴密度 8.46e-4 个/km^2，平均强度 8.77 mm/h，平均风暴半径 22.6 km，平均风暴持续 0.333 h，两次降雨间平均间隔 5.376 h；衰减采用 ITU-R 风格的幂律系数。
- Soft-MLP 不做阈值判决，而是用预测的“开”概率缩放每个风暴的雨强；作者报告其预测状态均方误差峰值约为 0.25，其他变体至少为 0.5。Hard-MLP 在同步后约 28 个时隙时塌缩（预测所有风暴均为关闭）。
- 在 RA 结果中四种 DT 的违约超出量相近；作者将其归因于 PT 中存在风暴“再生”而所有 DT 均未建模，因此各变体都趋向于预测少雨。在最小吞吐量 10 kbps 时，相对完全已知 PT 的超出量趋于约 5% 至 6%（同步后 70 个时隙，约 35 分钟）。
- SWP 每个时隙使用 2 个感知帧；其违约超出量约为 2.9 个百分点（128 符号导频）和 2.2 个百分点（256 符号导频），与失同步时间无关。
- 作者声明的局限：DT 与 SWP 的比较假设 DT 同步完美且无代价；后续工作包括基于临近预报的降雨模型、改进 DT 动态，以及在预测精度与 DT 创建/同步代价之间取得平衡。

## Why it matters / what's new (EN)

Within this KB the paper adds a rain-attenuation angle to satellite resource allocation for a dual-band VLEO/LEO direct-to-device design: it frames the trade-off between pilot overhead (service interruptions) and prediction staleness, and gives concrete crossover times (6.5 and 9.5 minutes) at which sensing-without-prediction becomes better than a stale twin. The results are simulation-only on a synthetic clustered rain model, and the authors themselves flag the perfect-synchronisation assumption and unmodelled storm rebirths as limits, so the figures should be read as properties of that model rather than of a deployed system.

## Why it matters / what's new (ZH)

在本知识库中，这篇论文为双频段 VLEO/LEO 直连设备设计的卫星资源分配补充了雨衰视角：它刻画了导频开销（业务中断）与预测失同步之间的权衡，并给出具体的交叉时间（6.5 分钟与 9.5 分钟）——超过该时间，不带预测的感知优于过时的孪生。结果仅来自合成成簇降雨模型上的仿真，作者自己也指出同步完美假设和未建模的风暴再生是局限，因此这些数字应视为该模型的性质，而非已部署系统的性能。

## Images

None.
