---
id: 2026-12-14_arxiv-integrated-space-ground-computing-networks-capacity-region-phase-aware-max-weight
date_published: 2026-12-10
date_found: 2026-12-14
type: academic-paper
technology: satellite
title_en: "Integrated Space-Ground Computing Networks: Capacity Limits and Throughput-Optimal Scheduling"
title_zh: "空天地一体化计算网络：容量极限与吞吐最优调度"
url: "https://arxiv.org/abs/2612.15992"
source_quality: full
topics: [space-ground computing, capacity region, queue stability, Max-Weight scheduling, energy harvesting, time-expanded graph, LEO]
topic_primary: sat-ai
topics_secondary: [leo-constellations]
novelty_score: 3
cover: "https://arxiv.org/html/2612.15992v1/system.png"
cover_kind: figure
---

## Summary (EN)

This paper (He, Wang, You, Liu, Park; cs.NI, arXiv 10 December 2026) asks how much task traffic an integrated space-ground computing network (LEO satellites, ground stations and terrestrial data centres) can stably support, and which resource is the bottleneck. Each orbital period is divided into phases with configuration-dependent link capacity; tasks have a source, destination, input and output sizes and a workload, and run only on eligible nodes; satellites harvest solar energy into finite batteries. Mapping the orbital period onto a periodic time-expanded graph (transmission, computation and waiting arcs) turns the stability problem into an average-flow formulation, and the capacity region is characterised by a family of linear programs.

On top of that the authors propose Phase-Aware Max-Weight (PAM), an online scheduler that jointly decides transmission, computation and energy use each orbital period from observed queue backlogs and battery states, without knowing task arrival rates. Extensions handle forecast errors (RPAM, planning against conservative bounds), exponentially many link configurations (column generation) and latency from coarse phases (L-PAM, rolling horizon). The authors prove stability for arrival rates with a positive service margin, a backlog bound scaling as O(1/epsilon), and a bound on the throughput lost to conservative forecasts.

## Summary (ZH)

本文（He、Wang、You、Liu、Park；cs.NI，2026 年 12 月 10 日发布于 arXiv）研究空天地一体化计算网络（低轨卫星、地面站与地面数据中心）能稳定承载多少任务流量，以及瓶颈资源是什么。每个轨道周期被划分为若干相位，各相位链路容量取决于配置；任务具有源、目的、输入输出大小和计算量，且只能在符合条件的节点上运行；卫星将太阳能收集到容量有限的电池中。将轨道周期映射为周期性时间扩展图（传输、计算、等待弧），稳定性问题转化为平均流问题，容量区域由一族线性规划刻画。

在此基础上，作者提出相位感知最大权重（PAM），这是一种在线调度器，每个轨道周期依据观测到的队列积压和电池状态联合决定传输、计算和能量使用，无需知道任务到达率。扩展方案处理预测误差（RPAM，按保守界规划）、指数级链路配置（列生成）以及粗粒度相位引入的时延（L-PAM，滚动时域）。作者证明了在服务裕度为正时到达率可稳定、积压界按 O(1/epsilon) 增长，并给出保守预测造成吞吐损失的界。

## Key technical points (EN)

- **Capacity region:** a periodic time-expanded computing graph yields linear programs; the region can be expressed with a prescribed end-of-period battery reserve.
- **PAM:** Lyapunov function combining queue backlogs and battery deficits at period boundaries; solves a linear program per period.
- **Extensions:** RPAM (forecast-robust), CG-PAM (column generation, about 45.8x faster than full enumeration at N=16), L-PAM (lower weighted mean delay than benchmarks).
- **Simulation setup:** 48-satellite, four-plane Walker constellation at 550 km, 20 ground stations, 16 task classes, 96 phases of 60 s per orbit.
- **Reported results:** raising communication, computation or energy harvesting by 50% enlarges the capacity region by 11.0%, 14.6% and 15.9%, which the authors read as energy becoming a bottleneck when task classes compete for the shared battery budget; with up to 30% forecast error, action curtailment stays below 2% at the tested loads.
- **Caveats:** fluid (divisible) task model, periodic-resource assumption, bounded forecast errors; delay remains partly driven by waiting for feasible links.

## Key technical points (ZH)

- **容量区域：** 周期性时间扩展计算图可导出线性规划；容量区域可借助给定的周期末电池储备量表示。
- **PAM：** 李雅普诺夫函数结合周期边界的队列积压与电池亏空；每周期求解一个线性规划。
- **扩展：** RPAM（对预测误差鲁棒）、CG-PAM（列生成，N=16 时比全枚举快约 45.8 倍）、L-PAM（加权平均时延低于对比方案）。
- **仿真设置：** 550 km 高度、4 轨道面共 48 颗卫星的 Walker 星座，20 个地面站，16 类任务，每轨 96 个相位、每相位 60 s。
- **报告结果：** 将通信、计算或能量收集能力提升 50%，容量区域分别扩大 11.0%、14.6% 和 15.9%，作者据此认为当多类任务争用共享电池预算时能量会成为瓶颈；预测误差最高 30% 时，在测试负载下动作削减低于 2%。
- **局限：** 流体（可分割）任务模型、资源周期性假设、预测误差有界；时延仍部分受等待可用链路所限。

## Why it matters / what's new (EN)

The paper gives a capacity-region characterisation for LEO computing networks in which links, computation and battery state are scheduled together, and quantifies the cost of forecast conservatism. Results are numerical on a 48-satellite model, not a deployed system.

## Why it matters / what's new (ZH)

论文为链路、计算与电池状态联合调度的低轨计算网络给出了容量区域刻画，并量化了保守预测的代价。结果来自 48 颗卫星模型的数值仿真，而非实际部署系统。

## Images

None.
