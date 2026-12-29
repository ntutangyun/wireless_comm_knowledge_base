---
id: 2026-12-29_arxiv-pcor-collective-routing-space-ai-clusters
date_published: 2026-12-26
date_found: 2026-12-29
type: academic-paper
technology: satellite
title_en: "PCOR: Predictive Collective-Aware Orbital Routing for Space-Based AI Compute Clusters"
title_zh: "PCOR：面向天基 AI 计算集群的预测式集合通信感知轨道路由"
url: "https://arxiv.org/abs/2612.42567"
source_quality: full
topics: [LEO, optical-ISL, routing, all-reduce, orbital-data-center]
topic_primary: sat-ai
topics_secondary: [leo-constellations]
novelty_score: 3
cover: "assets/2026-12-29_arxiv-pcor-collective-routing-space-ai-clusters/cover.png"
cover_kind: screenshot
---

## Summary (EN)
Gayan, Inaltekin, Luckshan, Mohan and Shin (arXiv 26 Dec 2026, submitted to IEEE) look at networking inside a cluster of LEO satellites that carry AI accelerators and are linked by free-space optical (FSO) inter-satellite links. Training traffic is dominated by synchronous all-reduce, link distances and capacities vary predictably with orbital motion, and a single radiation-induced satellite failure can interrupt the operation.

PCOR does all graph computation on the ground. It precomputes time-indexed unicast tables with node-disjoint backup paths, all-reduce rings built from edge-disjoint spanning trees, backup rings for up to two failed satellites, and a schedule of high-bandwidth periods. On board, every routing decision is a table lookup. The authors prove that a ring built from a maximum spanning tree has the largest bottleneck bandwidth of any ring.

The evaluation is a simulation of an 81-satellite cluster at 650 km training a 70-billion-parameter model. Splitting the gradient across two or three edge-disjoint trees makes all-reduce 1.95 times faster than a single per-snapshot ring. Recomputing a single ring at every snapshot cuts mean all-reduce time by 7.1% relative to the best fixed ring, and deferring all-reduce to high-bandwidth periods cuts it by a further 9.9%, excluding waiting time.

## Summary (ZH)
Gayan、Inaltekin、Luckshan、Mohan 与 Shin（arXiv 2026 年 12 月 26 日，已投稿 IEEE）研究搭载 AI 加速器、以自由空间光（FSO）星间链路互连的低轨卫星集群内部组网。训练流量以同步 all-reduce 为主，链路距离与容量随轨道运动做可预测的变化，而单颗卫星的辐射致故障就可能中断整个操作。

PCOR 把所有图计算放在地面完成：预先算好带节点不相交备份路径的时间索引单播路由表、由边不相交生成树构成的 all-reduce 环、应对至多两颗卫星失效的备份环，以及高带宽时段的调度表。星上每次路由决策只是一次查表。作者证明，由最大生成树构造的环具有所有环中最大的瓶颈带宽。

评估是对 650 公里高度、81 星集群训练 700 亿参数模型的仿真。把梯度分到两三棵边不相交的树上，all-reduce 速度是每个快照单一环的 1.95 倍。每个快照重算单一环使平均 all-reduce 时间比最佳固定环缩短 7.1%，再把 all-reduce 推迟到高带宽时段又缩短 9.9%（不计等待时间）。

## Key technical points (EN)
- The two orbit-aware gains (per-snapshot rings and deferral) vanish once the bottleneck links reach the transceiver rate limit.
- Backup rings take over within 0.4 s of a failure and raise seven-day training throughput by 5.2% over per-snapshot rings that wait for the reboot.
- With three node-disjoint paths, a route between source and destination remains if up to two intermediate satellites fail; unicast delivery is 99.93% at failure rates 35 times the nominal one.
- Rebuilding the ring on board performs within 0.03% if it takes at most 1 s; the authors say precomputation is mainly valuable because every route can be checked on the ground before upload.
- Stated limits: station-keeping is required, more than two simultaneous failures are possible during solar particle events, and the all-reduce model assumes ideal cut-through forwarding without queueing.

## Key technical points (ZH)
- 一旦瓶颈链路达到收发器速率上限，两项利用轨道信息的增益（逐快照成环与推迟发送）即消失。
- 备份环在故障后 0.4 秒内接管，使七天训练吞吐量比“逐快照成环、等待卫星重启”的方案高 5.2%。
- 采用三条节点不相交路径时，至多两颗中间卫星失效仍有源到目的的路径；在故障率为标称值 35 倍时单播投递率为 99.93%。
- 若星上重建环耗时不超过 1 秒，其性能与预计算相差在 0.03% 以内；作者认为预计算的主要价值在于每条路由上传前都可在地面检查。
- 作者列出的限制：需要轨道保持；太阳粒子事件期间可能出现两颗以上同时失效；all-reduce 模型假设无排队的理想直通转发。

## Why it matters / what's new (EN)
The work routes for a synchronous collective operation over optical links whose capacity changes with orbital phase, where the authors say existing satellite routing methods target unicast traffic.

## Why it matters / what's new (ZH)
本文为容量随轨道相位变化的光链路上的同步集合通信设计路由；作者指出现有卫星路由方法面向的是单播流量。

## Images
None.
