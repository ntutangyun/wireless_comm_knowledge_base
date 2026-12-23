---
id: 2026-12-02_arxiv-open-ran-mixed-timescale-robust-task-offloading-vehicular-edge
date_published: 2026-07-19
date_found: 2026-12-02
technology: edge-ai
type: academic-paper
title_en: "Open RAN-Based Mixed-Timescale and Robust Task Offloading in Vehicular Edge Computing"
title_zh: "车载边缘计算中基于 Open RAN 的混合时间尺度鲁棒任务卸载"
url: "https://arxiv.org/abs/2611.34953"
source_quality: full
topics: [vehicular-edge-computing, task-offloading, O-RAN, robust-optimization, OFDMA-uplink, mixed-timescale]
topic_primary: compute-offloading
topics_secondary: [edge-orchestration]
novelty_score: 3
cover: "https://arxiv.org/html/2611.34953v1/x1.png"
cover_kind: figure
---

## Summary (EN)

The paper (Mohsen Tajallifar, Nizar Zorba, Nader Mokari and Hamid Saeedi; arXiv cs.NI, v1 stamped 19 July 2026, 18 pages, journal paper; a preliminary version was presented at IEEE GLOBECOM, December 2025) proposes a robust task offloading scheme for vehicular edge computing inside the O-RAN architecture. Vehicles offload tasks to roadside units or base-station edge servers, and the task data size is uncertain.

Link: simulated cellular uplink. The model is an OFDMA uplink from vehicles to RSUs with large-scale path loss, small-scale fading and inter-cell interference from vehicles on the same sub-carrier in neighbouring cells; the rate follows a Shannon-type expression per sub-carrier. No over-the-air measurement is involved. The computation is generic task processing, not AI inference.

The scheme splits decisions over three timescales using O-RAN's hierarchical control: large-timescale computational resource allocation, solved robustly against demand uncertainty with the cutting-set method; moderate-timescale task partitioning, for which the authors derive a closed form; and small-timescale radio resource (sub-carrier) allocation, solved with Lyapunov optimisation or a proposed heuristic using the concave-convex procedure. The authors report that the small-timescale radio allocation counteracts the demand uncertainty faced by the large-timescale allocation, so no outage occurs when demands lie in the assumed uncertainty set, whereas a non-robust scheme shows as much as 50% outage probability; the heuristic is less conservative than the Lyapunov approach and uses about 40% less bandwidth than a conventional non-slotted robust solution.

## Summary (ZH)

论文（Mohsen Tajallifar、Nizar Zorba、Nader Mokari、Hamid Saeedi；arXiv cs.NI，v1 标注 2026 年 7 月 19 日，18 页，期刊论文；初步版本曾发表于 2025 年 12 月的 IEEE GLOBECOM）在 O-RAN 架构内为车载边缘计算提出一种鲁棒任务卸载方案。车辆把任务卸载到路侧单元或基站边缘服务器，任务数据量存在不确定性。

所经链路：仿真的蜂窝上行。模型为车辆到 RSU 的 OFDMA 上行，含大尺度路径损耗、小尺度衰落，以及相邻小区使用同一子载波的车辆造成的小区间干扰；每个子载波的速率采用香农型表达式。不涉及空口实测。所计算的是通用任务处理，而非 AI 推理。

方案借助 O-RAN 的分层控制，在三个时间尺度上分解决策：大时间尺度的计算资源分配，用割集法对需求不确定性做鲁棒求解；中时间尺度的任务划分，作者推导出闭式解；小时间尺度的无线资源（子载波）分配，采用 Lyapunov 优化或使用凹凸过程的启发式方法。作者报告，小时间尺度的无线资源分配能抵消大时间尺度分配所面对的需求不确定性：需求落在假设的不确定集内时不发生中断，而非鲁棒方案的中断概率高达 50%；启发式方法比 Lyapunov 方法更不保守，比传统的非分时隙鲁棒方案少用约 40% 的带宽。

## Key technical points (EN)

- Three timescales map to O-RAN's hierarchical control: computational resource allocation (large), task partitioning (moderate), sub-carrier allocation (small); the signalling flow between them is described in the paper.
- Demand uncertainty is modelled on task data sizes with box and polyhedral uncertainty sets; the tasks' latency deadline is 0.2 s in the large-timescale experiment.
- Latency model combines queuing, uplink transmission and edge computation; the optimal partitioning ratio is obtained in closed form because the latency constraints are active at the optimum.
- Mobility: constant velocity per period with Gaussian velocity perturbations; results are Monte Carlo averages.
- Baselines: non-robust solutions, non-slotted solutions allocating all resources at one timescale, and Lyapunov-based sub-carrier allocation. The authors note reinforcement-learning approaches as future work.
- The authors also report a trade-off between radio and computational resources, so a shortage in one can be offset by the other.

## Key technical points (ZH)

- 三个时间尺度对应 O-RAN 的分层控制：计算资源分配（大）、任务划分（中）、子载波分配（小）；论文给出了它们之间的信令流程。
- 需求不确定性建模在任务数据量上，采用箱型与多面体不确定集；大时间尺度实验中任务时延期限为 0.2 s。
- 时延模型包含排队、上行传输和边缘计算；由于最优解处时延约束取等号，最优任务划分比例有闭式解。
- 移动性：每个周期内匀速、速度带高斯扰动；结果为蒙特卡洛平均。
- 对比基线：非鲁棒方案、在同一时间尺度分配全部资源的非分时隙方案，以及基于 Lyapunov 的子载波分配。作者将强化学习方法列为未来工作。
- 作者还报告了无线资源与计算资源之间的折中：一种资源不足时可由另一种补偿。

## Why it matters / what's new (EN)

The radio resource decision is part of the offloading design: sub-carrier rates set whether each task meets its deadline, and the hierarchy separates what is decided slowly (compute) from what is decided per slot (radio). The evidence is simulation only and the workload is generic rather than AI; the outage and bandwidth figures are the authors' own comparisons against their listed baselines.

## Why it matters / what's new (ZH)

无线资源决策是卸载设计的一部分：子载波速率决定每个任务能否满足期限，分层结构把慢速决策（计算）与逐时隙决策（无线）分开。证据仅来自仿真，负载为通用任务而非 AI；中断与带宽数字是作者与其所列基线的对比结果。
