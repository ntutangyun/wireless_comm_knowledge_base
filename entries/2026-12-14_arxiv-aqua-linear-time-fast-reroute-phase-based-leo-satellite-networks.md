---
id: 2026-12-14_arxiv-aqua-linear-time-fast-reroute-phase-based-leo-satellite-networks
date_published: 2026-12-10
date_found: 2026-12-14
type: academic-paper
technology: satellite
title_en: "Aqua: A Linear-Time Fast Reroute Framework for Satellite Networks"
title_zh: "Aqua：面向卫星网络的线性时间快速重路由框架"
url: "https://arxiv.org/abs/2612.16756"
source_quality: full
topics: [fast reroute, inter-satellite link failure, Walker-Delta constellation, phase-based routing, PB-FRR, recovery path computation]
topic_primary: leo-constellations
topics_secondary: []
novelty_score: 3
cover: "https://arxiv.org/html/2612.16756v1/figures/topo.png"
cover_kind: figure
---

## Summary (EN)

Aqua (Lin, Jin, Zou, Liu, Zhao, Gao, Qiu; arXiv 10 December 2026) targets recovery-path computation after inter-satellite link (ISL) failures in large LEO constellations. The authors report that plain Dijkstra takes over 168 ms for 1,600 satellites, a Yen-based backup method takes over 6 hours for 1,296 satellites, and Pruned Searching needs about 17,000 s of precomputation for 1,600 satellites, so existing options are either slow per query or expensive to initialise.

Aqua's Phase-Based Fast Rerouting (PB-FRR) algorithm exploits the regular structure of a Walker-Delta mesh with four ISLs per satellite. Shortest paths lie in a minimum-hop-path region, and minimising total inter-plane distance reduces to minimising the accumulated phase offset from link "valleys". A dynamic-programming recurrence precomputes, per source satellite, a reachable cost and predecessor for every satellite in O(N) time; a query backtracks from the destination along stored predecessors. Failed links are handled by marking unreachable nodes and using prefix max/min boundaries for intra-plane failures, with a Dijkstra fallback when PB-FRR finds no feasible path.

## Summary (ZH)

Aqua（Lin、Jin、Zou、Liu、Zhao、Gao、Qiu；2026 年 12 月 10 日发布于 arXiv）针对大型低轨星座中星间链路（ISL）失效后的恢复路径计算。作者报告：对 1,600 颗卫星，朴素 Dijkstra 需 168 ms 以上；对 1,296 颗卫星，基于 Yen 的备份方法需 6 小时以上；Pruned Searching 对 1,600 颗卫星约需 17,000 s 预计算。现有方案要么单次查询慢，要么初始化代价高。

Aqua 的基于相位的快速重路由（PB-FRR）算法利用每星四条 ISL 的 Walker-Delta 网格的规则结构。最短路径位于最小跳数路径区域内，最小化轨道面间总距离可归结为最小化由链路"谷底"累积的相位偏移。动态规划递推以 O(N) 时间为每个源卫星预计算到所有卫星的可达代价与前驱；查询时从目的卫星沿存储的前驱回溯。失效链路通过标记不可达节点、并对轨道面内故障使用前缀最大/最小边界来处理，若 PB-FRR 找不到可行路径则回退到 Dijkstra。

## Key technical points (EN)

- **Complexity:** O(N) recovery-path computation using satellite phase information; queries reconstruct paths from stored predecessors.
- **Evaluation:** seven real constellations (Galileo through Starlink-b), single-threaded Python, failure ratios 0, 0.01, 0.05 and 0.1.
- **Reported results:** precomputation below 0.02 s per satellite on average; mean precomputation below 15 ms and query below 2.31 ms per constellation; average query time about 79.3x lower than Dijkstra and about 26x lower than Pruned Searching.
- **Path quality:** mean relative error versus Dijkstra shortest paths 4.89% on average (some values near 14% at higher failure ratios); the authors note part of the error reduction may come from Dijkstra fallback.
- **Caveats:** query time rises with failure ratio as fallbacks increase; some baseline comparisons are missing because baselines exceeded 6 hours; extension to full traffic engineering with network-wide state synchronisation is left as future work.

## Key technical points (ZH)

- **复杂度：** 利用卫星相位信息，以 O(N) 计算恢复路径；查询时依据存储的前驱重建路径。
- **评估：** 七个真实星座（Galileo 至 Starlink-b），单线程 Python，故障比例 0、0.01、0.05、0.1。
- **报告结果：** 平均每颗卫星预计算低于 0.02 s；各星座平均预计算低于 15 ms、查询低于 2.31 ms；平均查询时间比 Dijkstra 低约 79.3 倍，比 Pruned Searching 低约 26 倍。
- **路径质量：** 相对 Dijkstra 最短路径的平均相对误差平均为 4.89%（高故障比例下部分值接近 14%）；作者指出部分误差下降可能来自 Dijkstra 回退。
- **局限：** 故障比例升高时回退增多，查询时间上升；部分基线超过 6 小时，对比缺失；扩展到带全网状态同步的完整流量工程留待后续。

## Why it matters / what's new (EN)

The paper trades a small path-length penalty for much cheaper precomputation and queries by using the constellation's regular phase structure instead of general shortest-path search. Results are from a single-machine simulation.

## Why it matters / what's new (ZH)

论文利用星座规则的相位结构而非通用最短路径搜索，以少量路径长度代价换取低得多的预计算与查询开销。结果来自单机仿真。

## Images

None.
