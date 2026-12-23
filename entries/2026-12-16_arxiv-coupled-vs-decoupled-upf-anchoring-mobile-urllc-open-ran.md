---
id: 2026-12-16_arxiv-coupled-vs-decoupled-upf-anchoring-mobile-urllc-open-ran
date_published: 2026-12-14
date_found: 2026-12-16
technology: cellular
type: academic-paper
title_en: "Coupled versus Decoupled UPF Anchoring for Mobile URLLC Users in Open RAN"
title_zh: "Open RAN 中移动 URLLC 用户的耦合与解耦 UPF 锚定"
url: "https://arxiv.org/abs/2612.22506"
source_quality: full
topics: [UPF anchoring, URLLC, Open RAN, MILP, genetic algorithm, handover, RU-DU-CU chain, Near-RT RIC]
topic_primary: open-ran
topics_secondary: [5g-nr, mec]
novelty_score: 3
cover: "https://arxiv.org/html/2612.22506v1/figures/system_model.png"
cover_kind: figure
---

## Summary (EN)

This paper (arXiv 2612.22506, submitted 14 Dec 2026, Universidade Federal de Goias) compares two ways of assigning mobile URLLC users to a radio-access chain and a User Plane Function (UPF) site in a disaggregated Open RAN. In the coupled model the UPF follows the selected RU-DU-CU path. In the decoupled model the UPF can be re-anchored independently of the RAN chain. Both are formulated as mixed-integer linear programs under latency, computational-capacity and PRB constraints, and are also solved with capacity-unaware greedy policies and a Genetic Algorithm (GA) controller with capacity and temporal repair. The work is simulation-only; an xApp implementation is left as future work.

The simulation uses Pyomo and the HiGHS solver. UEs move at 10 m/s in a 1 km x 1 km site with four RUs (16 and 25 RU layouts are also evaluated), each carrying the TS 22.104 mobile-robot video-operated remote-control service (18.75 kB every 30 ms, 5 Mb/s). RUs use 3.5 GHz, 4 antennas, 2 MIMO layers, 20 MHz and 44 dBm; the cloud has edge, regional and core sites of 350, 1,000 and 2,000 GOPS.

With 20 UEs and a near-zero re-anchoring interruption of 0.01 ms, decoupled anchoring lowered the mean effective latency in all 20 paired scenarios, by 0.32 ms with MILP and 0.39 ms with the GA; with a 100 ms interruption the reduction rose to 2.91 ms (causal MILP) and 3.12 ms (GA). On the decoupled model the GA completed a sixty-step rollout in 2.23 s at 6.49 ms mean effective latency, versus 22.44 s and 7.53 ms for causal MILP.

## Summary (ZH)

本文（arXiv 2612.22506，2026 年 12 月 14 日提交，戈亚斯联邦大学）比较了在解耦的 Open RAN 中为移动 URLLC 用户分配无线接入链路和用户面功能（UPF）站点的两种方式。耦合模型中 UPF 跟随所选的 RU-DU-CU 路径；解耦模型中 UPF 可独立于 RAN 链路重新锚定。两者均被表述为带时延、计算容量和 PRB 约束的混合整数线性规划（MILP），并使用不感知容量的贪心策略以及带容量与时间修复的遗传算法（GA）控制器求解。该工作仅为仿真，xApp 实现留作后续工作。

仿真基于 Pyomo 和 HiGHS 求解器。UE 在 1 km x 1 km 站点内以 10 m/s 移动，主场景有 4 个 RU（另评估 16 和 25 个 RU 的布局），每个 UE 承载 TS 22.104 的移动机器人视频操作远程控制业务（每 30 ms 18.75 kB，5 Mb/s）。RU 采用 3.5 GHz、4 天线、2 个 MIMO 层、20 MHz、44 dBm；云端包括边缘、区域和核心站点，算力分别为 350、1,000 和 2,000 GOPS。

在 20 个 UE 且重锚定中断接近零（0.01 ms）时，解耦锚定在全部 20 个成对场景中降低了平均有效时延，MILP 降低 0.32 ms，GA 降低 0.39 ms；当中断为 100 ms 时，降幅增至 2.91 ms（因果 MILP）和 3.12 ms（GA）。在解耦模型上，GA 完成六十步滚动的时间为 2.23 s、平均有效时延 6.49 ms，而因果 MILP 为 22.44 s 和 7.53 ms。

## Key technical points (EN)

- Coupled model: choose one predefined RU-DU-CU-UPF path; the UPF is anchored at the core site of the selected path. Decoupled model: choose the RAN chain and the UPF separately, so the UPF can sit at any datacenter, including the regional site hosting the CU.
- Candidate paths follow TS 38.401 relations; 5, 28 and 44 candidate paths in the 4-, 16- and 25-RU layouts.
- Methods: offline MILP, causal MILP, greedy instant, greedy A3-inspired, and a causal GA controller tuned with Optuna targeting one decision per 0.5 s control step.
- At 0.01 ms interruption the latency gain is attributed by the authors to anchoring the UPF at the CU's regional site instead of a distant core site.
- At 100 ms interruption the GA, tuned at 0.01 ms, re-anchors too often and loses its latency advantage over causal MILP (authors' conclusion).
- Speed: with 20 UEs the GA took 2.23 s per rollout versus 22.44 s (causal MILP) and 15.51 s (offline MILP), i.e. 10.1 and 6.96 times faster; mean effective latency 6.49 ms for GA, 7.53 ms causal MILP, 6.29 ms offline MILP.
- On the 16-RU layout the GA decision time stayed below the 0.5 s step up to the largest load served within a 0.1% drop allowance; exact causal optimization exceeded it from 10 UEs. Greedy policies were fastest but often infeasible.

## Key technical points (ZH)

- 耦合模型：选择一条预定义的 RU-DU-CU-UPF 路径，UPF 锚定在所选路径的核心站点。解耦模型：分别选择 RAN 链路和 UPF，使 UPF 可位于任一数据中心，包括承载 CU 的区域站点。
- 候选路径遵循 TS 38.401 关系；4、16、25 个 RU 的布局分别有 5、28、44 条候选路径。
- 方法：离线 MILP、因果 MILP、贪心即时策略、受 A3 启发的贪心策略，以及用 Optuna 调参、目标为每个 0.5 s 控制步做一次决策的因果 GA 控制器。
- 在 0.01 ms 中断下，作者将时延收益归因于把 UPF 锚定在 CU 所在的区域站点而非远端核心站点。
- 在 100 ms 中断下，按 0.01 ms 调参的 GA 重锚定过于频繁，丧失相对因果 MILP 的时延优势（作者结论）。
- 速度：20 个 UE 时，GA 每次滚动耗时 2.23 s，而因果 MILP 为 22.44 s、离线 MILP 为 15.51 s，即分别快 10.1 倍和 6.96 倍；平均有效时延 GA 为 6.49 ms，因果 MILP 为 7.53 ms，离线 MILP 为 6.29 ms。
- 在 16 RU 布局中，GA 的决策时间在 0.1% 丢包容限内可服务的最大负载之内均低于 0.5 s 步长；精确因果优化从 10 个 UE 起即超出该步长。贪心策略最快但常不可行。

## Why it matters / what's new (EN)

The paper adds a concrete model for deciding UPF location together with RU-DU-CU assignment for mobile URLLC users, rather than treating UPF placement only from the core-network side as earlier work cited by the authors does. The evidence is simulation with a single-CPU solver setup and a random-direction mobility model, and the authors list the xApp implementation and AI/ML-based variants as future work. The decoupled gain is small at near-zero interruption (0.32 to 0.39 ms) and grows only when re-anchoring interruptions are large, so the result depends on the assumed interruption time.

## Why it matters / what's new (ZH)

与作者所引用的、多从核心网侧研究 UPF 放置的已有工作不同，本文给出了面向移动 URLLC 用户、将 UPF 位置与 RU-DU-CU 分配联合决策的具体模型。证据来自单 CPU 求解器环境下的仿真和随机方向移动模型，作者将 xApp 实现和基于 AI/ML 的变体列为后续工作。解耦收益在中断接近零时较小（0.32 至 0.39 ms），仅在重锚定中断较大时才增大，因此结论取决于所假设的中断时间。

## Images

None.
