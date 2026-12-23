---
id: 2026-12-15_arxiv-load-aware-multiuser-beam-steering-follower-based-leo-clusters
date_published: 2026-12-11
date_found: 2026-12-15
type: academic-paper
technology: satellite
title_en: "Load-Aware Multiuser Beam Steering and Resource Allocation for Follower-Based Low Earth Orbit Satellite Networks"
title_zh: "面向跟随星式 LEO 卫星网络的负载感知多用户波束指向与资源分配"
url: "https://arxiv.org/abs/2612.18052"
source_quality: partial
topics: [LEO, leader-follower cluster, stochastic geometry, beam steering, proportional fairness, CVaR, OFDMA]
topic_primary: leo-constellations
topics_secondary: [ntn]
novelty_score: 3
cover: "https://arxiv.org/html/2612.18052v1/figures/RundongLi.jpg"
cover_kind: figure
---

## Summary (EN)

The paper (Rundong Li, Peng Wu, Lu Feng, Peidong Zhu; Changsha University; arXiv cs.IT, submitted 11 Dec 2026) analyses a LEO cluster in which a leader satellite is accompanied by nearby follower satellites that act as parallel transmission branches. Followers add serving capacity but divide the cluster's resources among more branches, need a decodable leader-follower link, and can add co-channel interference to other clusters.

Leader locations are modelled by a spherical binomial point process. The authors derive a joint interference transform for scheduled beams that keeps the common reuse state of every external cluster, and from it end-to-end coverage and long-term rate with leader-follower forwarding. On top of this they formulate a weighted proportional-fair problem under scheduled-user coverage and cluster resource constraints, solved by Hungarian matching of users to active branches, a conditional-value-at-risk (CVaR)-constrained convex program for bandwidth and power, and add/drop moves that update which followers are active.

Reported results: the algorithm reaches the exhaustive-search optimum in all tested small cases; adaptive steering preserves the gain of large arrays over a wide user region while narrow fixed beams lose heavily off-axis; at high load, proportional-fair scheduling more than triples the fifth-percentile rate with little reduction in mean rate; the useful follower population grows with load; and the interference reduction from a larger reuse factor may not offset the bandwidth loss. Orbital propagation is used to confirm that adaptive steering stays effective as visibility and association change.

## Summary (ZH)

论文（Rundong Li、Peng Wu、Lu Feng、Peidong Zhu；长沙学院；arXiv cs.IT，2026 年 12 月 11 日提交）分析了一种 LEO 集群：一颗领航星带有若干邻近跟随星，作为并行传输分支。跟随星增加服务容量，但会把集群资源分给更多分支，需要可解码的领航-跟随链路，并可能给其他集群带来同频干扰。

领航星位置用球面二项点过程建模。作者推导了调度波束的联合干扰变换（保留每个外部集群的公共复用状态），进而得到含领航-跟随转发的端到端覆盖率和长期速率。在此基础上，在调度用户覆盖和集群资源约束下建立加权比例公平问题，用匈牙利匹配把用户分配到活跃分支，用条件风险价值（CVaR）约束的凸规划分配带宽和功率，并通过增加/删除操作更新哪些跟随星处于活跃状态。

报告结果：算法在所有测试的小规模案例中达到穷举搜索最优；自适应波束指向在较宽用户区域内保持大阵列增益，而窄固定波束离轴损失严重；高负载下比例公平调度使第 5 百分位速率提高到三倍以上，平均速率几乎不降；有效跟随星数量随负载增加；更大复用因子带来的干扰下降未必能抵消带宽损失。论文用轨道传播验证了在可见性和关联变化时自适应指向依然有效。

## Key technical points (EN)

- **Model:** leader-follower LEO clusters, leaders on a spherical binomial point process, OFDMA with one scheduled user per branch and a user-directed uniform planar array beam; UE association by long-term RSRP.
- **Analysis:** joint interference transform for scheduled beams under cluster-level reuse; its derivatives give conditional interference moments, joint coverage and cross-resource-block covariance; the leader-follower forwarding bottleneck is retained in the rate analysis.
- **Algorithm:** weighted proportional-fair scheduling by Hungarian matching plus CVaR-constrained convex bandwidth/power allocation; follower activation accepted only when utility improves.
- **Results:** matches exhaustive-search optima in tested small cases; fifth-percentile rate more than tripled at high load.

## Key technical points (ZH)

- **模型：** 领航-跟随 LEO 集群，领航星服从球面二项点过程；OFDMA，每个分支每时隙调度一个用户，采用面向用户的均匀平面阵列波束；UE 按长期 RSRP 关联。
- **分析：** 集群级复用下调度波束的联合干扰变换；其导数给出条件干扰矩、联合覆盖率及跨资源块协方差；速率分析保留领航-跟随转发瓶颈。
- **算法：** 匈牙利匹配加 CVaR 约束的凸带宽/功率分配实现加权比例公平调度；仅当效用提高时才接受跟随星激活。
- **结果：** 在测试的小规模案例中与穷举搜索最优一致；高负载下第 5 百分位速率提高到三倍以上。

## Why it matters / what's new (EN)

Extends the follower-cluster geometry baseline (the single-user case, which the paper cites) to scheduled multiuser downlinks with correlated interference, and ties the useful number of active followers to user load. Evidence is analytical plus simulation; only the abstract, introduction and contribution list were read in full for this entry.

## Why it matters / what's new (ZH)

把跟随星集群的单用户几何基线（论文所引文献）扩展到存在相关干扰的多用户调度下行，并把有效活跃跟随星数量与用户负载联系起来。证据为解析加仿真；本条目仅完整阅读了摘要、引言和贡献列表。

## Images

None.
