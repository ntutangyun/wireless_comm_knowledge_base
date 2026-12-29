---
id: 2026-12-29_arxiv-cayleytopo-deadline-aware-leo-isl-topology
date_published: 2026-12-28
date_found: 2026-12-29
type: academic-paper
technology: satellite
title_en: "CayleyTopo: Deadline-Aware Topology Design for LEO Satellite Networks"
title_zh: "CayleyTopo：面向截止时间的低轨卫星网络星间链路拓扑设计"
url: "https://arxiv.org/abs/2612.44460"
source_quality: full
topics: [LEO, ISL, topology-design, in-orbit-computing, OneWeb, Starlink]
topic_primary: leo-constellations
topics_secondary: [sat-ai]
novelty_score: 3
cover: "https://arxiv.org/html/2612.44460v1/figs/fig_polar_mechanism.png"
cover_kind: figure
---

## Summary (EN)
Luo, Zhang, Wang and Shao (arXiv 28 Dec 2026) study which inter-satellite links (ISLs) a LEO constellation should provision when the goal is a "gather": a group of satellites each sends data to one root satellite, and the task succeeds only if every payload arrives and is processed before a shared deadline.

Their method, CayleyTopo, describes the whole topology as a circulant Cayley graph: every satellite applies the same small set of index offsets (generators) to find its neighbors. An offline search picks the offsets that maximize the simulated probability of on-time gather completion, accounting for link outages and contention for communication terminals, and uses the completion time of the slowest cases to break ties. With six ISLs per satellite it selects {1,3,33} for a 648-satellite OneWeb-like polar shell and {1,21,22} for a 1,584-satellite Starlink-like shell at 53° inclination.

The evaluation is simulation only, with a 70° latitude cutoff for cross-plane links, 10 Gbit/s ISLs, 5% independent link outages, 64 participants and a 500 ms deadline that includes 50 ms of modeled computation. For gathers with dispersed participants on the polar shell, the authors report on-time completion gains of 38.7 and 64.7 percentage points over the Motif baseline and a delay-optimized circulant baseline (CircDelay). On the Starlink-like shell, which never reaches the cutoff, all four structured designs complete every default task on time.

## Summary (ZH)
Luo、Zhang、Wang 与 Shao（arXiv 2026 年 12 月 28 日）研究当目标是一次“汇聚”（gather）时，低轨星座应当配置哪些星间链路（ISL）：一组卫星各自把数据发给一颗根卫星，只有当所有负载都在共同的截止时间前到达并处理完毕，任务才算成功。

所提方法 CayleyTopo 用循环 Cayley 图描述整个拓扑：每颗卫星按同一组少量的编号偏移量（生成元）确定自己的邻居。离线搜索挑选使仿真中按时完成汇聚概率最大的偏移量，计及链路中断与通信终端争用，并以最慢一批任务的完成时间区分并列候选。在每星 6 条 ISL 的配置下，它为 648 星的类 OneWeb 极轨壳层选出 {1,3,33}，为 1,584 星、53° 倾角的类 Starlink 壳层选出 {1,21,22}。

评估全部基于仿真：跨轨道面链路的纬度截止为 70°，ISL 速率 10 Gbit/s，独立链路中断概率 5%，64 个参与者，500 毫秒截止时间（含 50 毫秒建模计算时间）。对极轨壳层上参与者分散的汇聚任务，作者报告按时完成率比 Motif 基线和时延优化的循环图基线（CircDelay）分别高 38.7 和 64.7 个百分点。在从不触及纬度截止的类 Starlink 壳层上，四种结构化设计在默认任务上全部按时完成。

## Key technical points (EN)
- Default comparison (localized participants, 256-byte payloads, 690 held-out scenarios, OneWeb): CayleyTopo completes all 690 tasks on time, CircDelay 561, Motif 91.9% and Walker-ext 91.6%.
- Trade-off reported by the authors: on OneWeb, CayleyTopo's orbit-mean pairwise propagation delay is 116.8 ms against 56.6 ms for CircDelay.
- At 5% outage, disabling the latitude restriction eliminates the observed completion gap on the polar shell.
- Limits with larger payloads: at 16 MiB per participant CayleyTopo still delivers every payload but only 2.0% of tasks finish within 500 ms.
- Limits with larger groups: at 256 participants on OneWeb, on-time completion is 19.9%; the authors suggest hierarchical gathering may be needed and did not test it.

## Key technical points (ZH)
- 默认对比（参与者集中、负载 256 字节、690 个留出场景、OneWeb）：CayleyTopo 690 个任务全部按时完成，CircDelay 为 561 个，Motif 为 91.9%，Walker-ext 为 91.6%。
- 作者报告的代价：OneWeb 上 CayleyTopo 的轨道平均两两传播时延为 116.8 毫秒，CircDelay 为 56.6 毫秒。
- 在 5% 中断概率下，取消纬度限制后，极轨壳层上观测到的完成率差距消失。
- 大负载下的边界：每参与者 16 MiB 时，CayleyTopo 仍能送达全部负载，但只有 2.0% 的任务在 500 毫秒内完成。
- 大群组下的边界：OneWeb 上 256 个参与者时按时完成率为 19.9%；作者认为可能需要分层汇聚，本文未做测试。

## Why it matters / what's new (EN)
The design objective here is completion of a whole collective task before a deadline, not pairwise delay, path stretch or capacity. The paper states it will be presented in part at IEEE INFOCOM 2027.

## Why it matters / what's new (ZH)
本文的拓扑设计目标是整个集合任务在截止时间前完成，而非两两时延、路径伸展或容量。论文注明部分内容将在 IEEE INFOCOM 2027 上发表。

## Images
![Cross-plane connectivity under the polar latitude restriction | 极区纬度限制下的跨轨道面连通性](https://arxiv.org/html/2612.44460v1/figs/fig_polar_mechanism.png)
![Readiness, on-time completion and tail time against payload size on OneWeb | OneWeb 上送达率、按时完成率与尾部时间随负载大小的变化](https://arxiv.org/html/2612.44460v1/figs/fig_ready_vs_timely.png)
