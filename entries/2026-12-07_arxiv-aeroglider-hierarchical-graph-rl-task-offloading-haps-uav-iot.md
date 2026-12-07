---
id: 2026-12-07_arxiv-aeroglider-hierarchical-graph-rl-task-offloading-haps-uav-iot
date_published: 2026-11-27
date_found: 2026-12-07
technology: edge-ai
type: academic-paper
title_en: "AeroGLIDER: Hierarchical Graph Reinforcement Learning for Joint Task Offloading and Resource Allocation in HAPS-UAV-IoT Networks"
title_zh: "AeroGLIDER：面向 HAPS-无人机-物联网网络联合任务卸载与资源分配的分层图强化学习"
url: "https://arxiv.org/abs/2611.36975"
source_quality: full
topics: [HAPS, UAV, task-offloading, graph-reinforcement-learning, resource-allocation, aerial-edge-computing, deadline]
topic_primary: edge-orchestration
topics_secondary: [compute-offloading]
novelty_score: 3
---

## Summary (EN)

Cai, Lohan and Kantarci (University of Ottawa) study high-altitude platform station (HAPS)-assisted edge computing in which IoT tasks can run on three tiers: the local IoT device, a low-altitude UAV, or the HAPS. The goal is to maximise the fraction of tasks completed within their deadlines under an explicit energy budget. They propose AeroGLIDER, a hierarchical graph reinforcement learning framework that represents the system as a heterogeneous task-resource graph. A slow manager decides the offloading for each task, and a fast worker allocates communication and computation resources on the graph's task-resource edges, so the action space grows and shrinks with the number of active tasks and one trained policy works under varying task arrivals and network sizes.

Link: simulated aerial radio links. The simulation has an IoT-to-UAV link and a UAV-to-HAPS link with separate bandwidths, air-to-ground line-of-sight modelling and an air-to-air path-loss exponent; the authors say the physical-layer parameters follow commonly used 3GPP non-terrestrial and aerial-link settings. Tasks are generic computation tasks with small, medium and large classes and deadlines, not neural-network inference, and all results are simulated (one cluster of four UAV cells served by one HAPS, five placement configurations, ten test seeds).

At a task arrival rate of 240 tasks per minute AeroGLIDER's success rate is 87.7% against 86.5% for PPO, 84.5% for DDPG and 83.3% for SAC. At 600 tasks per minute it is 77.8% against 60.9% for PPO, 63.9% for DDPG and 59.4% for SAC, so the margin over the strongest baseline widens from 1.2 to 13.9 percentage points as congestion increases. The authors report zero-shot generalisation to arrival rates up to 50% beyond the training range and to network sizes from half to twice the training scale.

## Summary (ZH)

Cai、Lohan 和 Kantarci（渥太华大学）研究高空平台站（HAPS）辅助的边缘计算：物联网任务可在三层上执行，即本地物联网设备、低空无人机或 HAPS。目标是在明确的能量预算下，最大化在截止期内完成的任务比例。他们提出 AeroGLIDER，一个把系统表示为异构任务-资源图的分层图强化学习框架：慢时间尺度的管理器为每个任务决定卸载位置，快时间尺度的执行器在图的任务-资源边上分配通信与计算资源，因此动作空间随活跃任务数增减，同一个训练好的策略可适应不同的任务到达率和网络规模。

所经链路：仿真的空中无线链路。仿真包含物联网到无人机、无人机到 HAPS 两段链路（带宽各自独立），以及空地视距建模和空空路径损耗指数；作者表示物理层参数遵循常用的 3GPP 非地面网络和空中链路设置。任务为带有小、中、大类别和截止期的通用计算任务，并非神经网络推理；全部结果来自仿真（一个由一台 HAPS 服务的四个无人机小区的簇、五种部署配置、十个测试随机种子）。

在任务到达率为每分钟 240 个时，AeroGLIDER 的成功率为 87.7%，PPO 为 86.5%，DDPG 为 84.5%，SAC 为 83.3%；在每分钟 600 个时，AeroGLIDER 为 77.8%，PPO 为 60.9%，DDPG 为 63.9%，SAC 为 59.4%，相对最强基线的优势随拥塞加剧从 1.2 个百分点扩大到 13.9 个百分点。作者报告该策略可零样本泛化到训练范围之外最多 50% 的到达率，以及训练规模一半到两倍的网络规模。

## Key technical points (EN)

- Two timescales: the manager makes offloading decisions once per macro-slot and the worker allocates resources every micro-slot; the paper states the micro-slot accommodates the measured worker inference latency.
- Interface effect: the flat-vector baselines drop admissions as arrivals grow (admission drop rate from 0.1% at 240 per minute to 12.5% at 600 per minute), whereas AeroGLIDER admits every arrival; restricted to admitted tasks, the baselines' success rate at 600 per minute is 69.6% (PPO), 73.0% (DDPG) and 67.8% (SAC), so the gap narrows but remains.
- Workload split: the manager routes 45.0% to 48.9% of the workload to local execution, 19.0% to 20.7% to UAVs and 32.1% to 34.3% to the HAPS across the tested arrival rates, so no tier is abandoned.
- Energy: the authors report the lowest energy per delivered megabit at the three arrival rates evaluated and explicitly make no claim of an absolute energy advantage.
- Reference: AeroGLIDER stays within 4.6 to 5.1 percentage points of a receding-horizon linear programming reference, which the authors describe as achievable rather than optimal. Each method was trained once per deployment configuration.

## Key technical points (ZH)

- 双时间尺度：管理器按宏时隙做卸载决策，执行器按微时隙做资源分配；论文说明微时隙能容纳实测的执行器推理时延。
- 接口效应：扁平向量基线随到达率上升会丢弃准入（准入丢弃率从每分钟 240 个时的 0.1% 升至每分钟 600 个时的 12.5%），而 AeroGLIDER 接纳所有到达；仅统计被接纳任务时，基线在每分钟 600 个到达率下的成功率为 69.6%（PPO）、73.0%（DDPG）和 67.8%（SAC），差距缩小但仍然存在。
- 负载划分：在所测到达率下，管理器把 45.0% 至 48.9% 的负载交给本地执行，19.0% 至 20.7% 交给无人机，32.1% 至 34.3% 交给 HAPS，三层均未被放弃。
- 能耗：作者报告在所评估的三个到达率下，每交付一兆比特的能耗最低，并明确不主张绝对能耗优势。
- 参照：AeroGLIDER 与滚动时域线性规划参照方案相差 4.6 至 5.1 个百分点；作者称该参照为可实现的方案，而非最优解。每种方法在每个部署配置上只训练一次。

## Why it matters / what's new (EN)

The paper shows learned offloading across a UAV and HAPS hierarchy in which communication and computation resources are allocated together under deadline and energy limits. It is generic task offloading rather than AI-inference offloading, and the link and compute parameters are simulated, so the gains describe the authors' model. It is recorded as a simulated aerial-edge-compute data point alongside the satellite and cellular offloading entries in the KB.

## Why it matters / what's new (ZH)

论文展示了在无人机与 HAPS 分层结构中的学习式卸载，通信与计算资源在截止期和能量限制下被联合分配。它针对的是通用任务卸载而非 AI 推理卸载，链路与算力参数均为仿真，因此收益描述的是作者的模型。它作为一个仿真的空中边缘计算数据点，与 KB 中的卫星和蜂窝卸载条目并列记录。
