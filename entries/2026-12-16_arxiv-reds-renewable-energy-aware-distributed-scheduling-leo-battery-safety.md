---
id: 2026-12-16_arxiv-reds-renewable-energy-aware-distributed-scheduling-leo-battery-safety
date_published: 2026-12-13
date_found: 2026-12-16
type: academic-paper
technology: satellite
title_en: "REDS: Renewable Energy-Aware Distributed Scheduling with Battery Safety in LEO Networks"
title_zh: "REDS：LEO 网络中带电池安全约束的可再生能源感知分布式调度"
url: "https://arxiv.org/abs/2612.20707"
source_quality: full
topics: [LEO satellite computing, task offloading, depth of discharge, safe multi-agent reinforcement learning, solar energy, inter-satellite offloading]
topic_primary: sat-ai
topics_secondary: [leo-constellations]
novelty_score: 3
---

## Summary (EN)

REDS (Li, He, Zhan, Chin and Luo; arXiv cs.NI, 13 Dec 2026) targets LEO satellites that provide computation as well as connectivity, with tasks arriving stochastically at each satellite. A satellite can run a task locally, offload it to a neighbouring satellite, or offload it to a ground server, while its battery depends on past solar harvesting and on the tasks it has executed. The concern the paper addresses is depth of discharge (DoD), the fraction of battery capacity discharged, which the authors say harms battery health and operational lifetime.

The paper formulates a constrained Markov game that maximizes the long-term average number of completed tasks subject to queue, communication, computing and battery constraints and a hard per-slot DoD limit, and solves it with a safe multi-agent reinforcement-learning scheme. REDS reserves battery energy for upcoming eclipse periods, then chooses the number of tasks to execute locally, offload between satellites and offload to the ground. It builds each satellite's decision sequentially from feasible and safe choices (autoregressive action generation) and is trained with centralized training and decentralized execution.

The evaluation uses real-world constellation orbits, with up to 10,000 satellites. REDS completes about as many tasks as a Lyapunov-optimization baseline (LY-GRE) while using only locally available information, and neither method has DoD violations when the conditions of the paper's Theorem 1 hold; the DoD violation ratios of the other benchmarks (SEDS, AR-MAPPO, CFEG) increase with baseline power. In a test where the eclipse lasts longer than predicted, REDS and LY-GRE keep DoD violation ratios low compared with those benchmarks. Generalization was checked on Iridium NEXT, Kuiper, OneWeb and Starlink satellite sets with the same hardware settings.

## Summary (ZH)

REDS（Li、He、Zhan、Chin、Luo；arXiv cs.NI，2026 年 12 月 13 日）面向既提供连接又提供计算的 LEO 卫星，每颗卫星上的任务随机到达。卫星可以在本地执行任务、卸载给相邻卫星或卸载给地面服务器，而其电池状态取决于过去的太阳能采集量和已执行的任务。论文关注放电深度（DoD），即电池容量被放出的比例，作者称 DoD 会损害电池健康和运行寿命。

论文建立了一个约束马尔可夫博弈：在队列、通信、计算、电池约束以及每时隙硬性 DoD 上限下，最大化长期平均完成任务数，并用安全多智能体强化学习求解。REDS 为即将到来的日蚀时段预留电池能量，再决定本地执行、星间卸载与地面卸载的任务数；它由可行且安全的选择依次构建每颗卫星的决策（自回归动作生成），并采用集中训练、分散执行。

评估使用真实星座轨道，规模最多 10,000 颗卫星。REDS 完成的任务数与基于 Lyapunov 优化的基线（LY-GRE）相当，而只使用本地可得信息；在论文定理 1 的条件成立时，两者都没有 DoD 违规，其他基准（SEDS、AR-MAPPO、CFEG）的 DoD 违规率随基线功率上升。在日蚀比预测更长的测试中，REDS 与 LY-GRE 的 DoD 违规率仍低于这些基准。泛化性在 Iridium NEXT、Kuiper、OneWeb 与 Starlink 卫星集合上检验，硬件设置保持不变。

## Key technical points (EN)

- Decision per satellite per slot: how many tasks to compute locally, offload to neighbouring satellites and offload to ground servers, with a time-varying neighbour set.
- Safety: a hard per-slot DoD constraint, met by reserving battery energy ahead of eclipse; the paper's Theorem 1 states the condition under which no violation occurs, and a longer-than-predicted eclipse breaks that condition.
- Algorithm: safe multi-agent RL with energy reservation, autoregressive action generation and centralized-training decentralized-execution (CTDE) policy learning.
- Compared with LY-GRE, a Lyapunov drift-plus-penalty method that needs synchronized, up-to-date queue states from neighbouring satellites; REDS acts on locally available information after centralized training.
- Baselines named in the paper: LY-GRE, SEDS, AR-MAPPO and CFEG.
- Scale and generalization: real constellation orbits with up to 10,000 satellites; Iridium NEXT, Kuiper (167 satellites in one shell), OneWeb and Starlink subsets with unchanged satellite hardware, communication and ground-server settings.
- The authors present their constrained Markov game formulation as the first of its kind for solar-powered LEO networks with these constraints; this is their own claim.

## Key technical points (ZH)

- 每颗卫星每个时隙的决策：本地计算、卸载给相邻卫星、卸载给地面服务器的任务数，且邻居集合随时间变化。
- 安全性：硬性的每时隙 DoD 约束，通过在日蚀前预留电池能量满足；论文定理 1 给出无违规的条件，而比预测更长的日蚀会破坏该条件。
- 算法：安全多智能体强化学习，包含能量预留、自回归动作生成与集中训练分散执行（CTDE）的策略学习。
- 对比 LY-GRE（Lyapunov 漂移加惩罚方法，需要相邻卫星同步且最新的队列状态）；REDS 在集中训练后仅使用本地可得信息决策。
- 论文中的基线：LY-GRE、SEDS、AR-MAPPO 与 CFEG。
- 规模与泛化：真实星座轨道，最多 10,000 颗卫星；Iridium NEXT、Kuiper（某一壳层 167 颗卫星）、OneWeb 与 Starlink 子集，卫星硬件、通信与地面服务器设置不变。
- 作者称其约束马尔可夫博弈建模是针对此类带约束的太阳能 LEO 网络的首个同类建模，这是作者自己的说法。

## Why it matters / what's new (EN)

The paper adds a battery-lifetime constraint to satellite-computing task scheduling and shows a decentralized policy that matches a Lyapunov baseline on completed tasks without exchanging queue states. All results come from simulation on real orbital data; no onboard hardware tests are reported, and the safety guarantee holds only under the conditions of the paper's Theorem 1.

## Why it matters / what's new (ZH)

论文在卫星计算任务调度中引入了电池寿命约束，并给出一种分散式策略：无需交换队列状态，完成任务数即可与 Lyapunov 基线相当。全部结果来自基于真实轨道数据的仿真，未报告星上硬件测试，且安全保证仅在论文定理 1 的条件下成立。

## Images

![An example LEO satellite computing system (Fig. 1) | LEO 卫星计算系统示例（图 1）](https://arxiv.org/html/2612.20707v1/PendingExample.png)
