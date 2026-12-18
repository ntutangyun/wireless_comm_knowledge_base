---
id: 2026-12-18_arxiv-peak-aoi-aware-resource-allocation-multi-uav-cooperative-computing-networks
date_published: 2026-12-16
date_found: 2026-12-18
type: academic-paper
technology: edge-ai
title_en: "Peak AoI-Aware Resource Allocation for Non-Uniform Multi-UAV Cooperative Computing Networks"
title_zh: "面向非均匀多无人机协同计算网络的峰值信息年龄感知资源分配"
url: "https://arxiv.org/abs/2612.26360"
source_quality: full
topics: [UAV-edge-computing, peak-age-of-information, task-offloading, multi-agent-reinforcement-learning, spectrum-allocation]
topic_primary: edge-orchestration
topics_secondary: [compute-offloading]
novelty_score: 2
---

## Summary (EN)
Binghan Lei, Kui Xu, Tao Zhou, Xiaochen Xia, Yongming Huang and Shengheng Liu study low-altitude air-ground networks in which several UAVs serve ground devices whose service conditions differ because of limited resources, channel dynamics, mobility and stochastic task arrivals; the authors call these non-uniform low-altitude air-ground integrated networks (NU-LAGINs). Their objective is the system peak age of information (PAoI), the worst-case information freshness, which depends jointly on communication, computation, service association and UAV mobility. The paper states it was accepted for publication in IEEE Transactions on Mobile Computing on December 11, 2026.

The framework splits the problem into a communication block and a computation block that are solved alternately. For communication, BCD-ADPG is a block coordinate descent method with an AoI-driven power-control game that jointly optimises topology, spectrum allocation and transmit power while prioritising high-AoI bottleneck devices. For computation, MATSAC is a multi-agent twin soft actor-critic method with local observation inference, which reconstructs missing global states from historical observations under partial observability and supports task offloading and trajectory design. The tasks are generic (packets of 0.2 Mb, a 1 Mb buffer and Poisson arrival rate 1 in the parameter table); they are not AI workloads, and MATSAC is the learned controller rather than the offloaded computation.

The evaluation is simulated: a 500 x 500 x 80 m map, 2 UAVs, 20 ground devices (30 and 40 in scaling tests), 2 remote servers, 5 frequencies, 2 MHz total bandwidth, 200 m UAV communication range, a path-loss exponent of 2.7, device power of 0 to 0.5 W and computation capacities of 2 GHz (UAV) and 50 GHz (server). The authors report that the proposed framework outperforms the baselines in reducing system PAoI across diverse non-uniform settings, and that ADPG power adaptation raises total communication rate for every topology-spectrum strategy tested, with the largest gain for greedy allocation. After convergence MATSAC reaches a system PAoI of about 25 s, against about 28 s for MATD3, 40 s for MASAC and 75 s for ISAC (baselines also include MATSAC without the local observation inference module); average AoI stays below 10 s.

## Summary (ZH)
Binghan Lei、Kui Xu、Tao Zhou、Xiaochen Xia、Yongming Huang 和 Shengheng Liu 研究低空空地网络：多架无人机为地面设备提供服务，而由于资源有限、信道动态、移动性和随机任务到达，各设备的服务条件并不均匀，作者称之为非均匀低空空地一体化网络（NU-LAGIN）。其目标是系统峰值信息年龄（PAoI），即最坏情况下的信息新鲜度，它同时取决于通信、计算、服务关联和无人机移动。论文声明已于 2026 年 12 月 11 日被 IEEE Transactions on Mobile Computing 接受。

框架将问题拆分为通信块和计算块并交替求解。通信方面，BCD-ADPG 是带有 AoI 驱动功率控制博弈的块坐标下降方法，联合优化拓扑、频谱分配和发射功率，并优先照顾高 AoI 的瓶颈设备。计算方面，MATSAC 是带局部观测推断的多智能体双软演员-评论家方法，在部分可观测条件下由历史观测重建缺失的全局状态，支持任务卸载与轨迹设计。任务为通用任务（参数表中数据包大小 0.2 Mb、缓存容量 1 Mb、泊松到达率 1），并非 AI 负载；MATSAC 是学习型控制器，而不是被卸载的计算。

评估为仿真：500 x 500 x 80 m 地图、2 架无人机、20 个地面设备（扩展测试为 30 和 40 个）、2 个远端服务器、5 个频点、总带宽 2 MHz、无人机通信范围 200 m、路径损耗指数 2.7、设备功率 0 至 0.5 W，计算能力分别为 2 GHz（无人机）和 50 GHz（服务器）。作者报告：所提框架在多种非均匀设置下降低系统 PAoI 的效果优于基线；ADPG 功率自适应对所测试的每种拓扑-频谱策略都提高了总通信速率，其中贪心分配的增益最大。收敛后 MATSAC 的系统 PAoI 约为 25 s，MATD3 约 28 s、MASAC 约 40 s、ISAC 约 75 s（基线还包括去掉局部观测推断模块的 MATSAC）；平均 AoI 低于 10 s。

## Key technical points (EN)
- Link: UAV-to-ground-device wireless links with spectrum allocation and power control; simulated (2 MHz total bandwidth, 5 frequencies, path-loss exponent 2.7).
- Objective: system peak age of information, coupling communication, computation, service association and UAV trajectory.
- BCD-ADPG for topology / spectrum / power; MATSAC (multi-agent twin soft actor-critic) for offloading and trajectory under partial observability.
- Setup: 2 UAVs, 20 devices (30 and 40 in scaling tests), 2 remote servers, 80 s episodes.
- Non-AI generic tasks; reinforcement learning is used as the controller.

## Key technical points (ZH)
- 链路：无人机到地面设备的无线链路，含频谱分配与功率控制；仿真（总带宽 2 MHz、5 个频点、路径损耗指数 2.7）。
- 目标：系统峰值信息年龄，耦合通信、计算、服务关联与无人机轨迹。
- BCD-ADPG 负责拓扑 / 频谱 / 功率；MATSAC（多智能体双软演员-评论家）在部分可观测下负责卸载与轨迹。
- 设置：2 架无人机、20 个设备（扩展测试 30 和 40 个）、2 个远端服务器、80 s 回合。
- 任务为非 AI 的通用任务；强化学习用作控制器。

## Why it matters / what's new (EN)
The paper couples radio resources with computation offloading under a freshness metric rather than throughput or latency alone, in a UAV edge-computing setting. It is a non-AI computation case over a simulated link with gains reported in seconds of PAoI against four RL baselines, so it sits low on the domain's preference order.

## Why it matters / what's new (ZH)
论文在无人机边缘计算场景中，以信息新鲜度而非单纯的吞吐或时延为指标，将无线资源与计算卸载耦合起来。这是仿真链路上的非 AI 计算案例，且主要增益以相对四种强化学习基线的 PAoI 秒数给出，因此在本领域偏好顺序中排位较低。

## Images
![Non-uniform low-altitude air-ground integrated network assisted by multiple UAVs | 多无人机辅助的非均匀低空空地一体化网络](https://arxiv.org/html/2612.26360v1/fig01.png)
