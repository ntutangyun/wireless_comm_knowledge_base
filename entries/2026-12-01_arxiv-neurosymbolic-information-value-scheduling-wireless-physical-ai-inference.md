---
id: 2026-12-01_arxiv-neurosymbolic-information-value-scheduling-wireless-physical-ai-inference
date_published: 2026-11-26
date_found: 2026-12-01
technology: edge-ai
type: academic-paper
title_en: "Information Value-Driven Neurosymbolic Scheduling for Wireless Physical AI Inference"
title_zh: "面向无线物理 AI 推理的信息价值驱动神经符号调度"
url: "https://arxiv.org/abs/2611.35533"
source_quality: full
topics: [task-oriented-communication, information-value, Shapley-value, neurosymbolic, energy-based-model, cooperative-perception, CARLA, ray-tracing, uplink-scheduling]
topic_primary: task-oriented-communication
topics_secondary: [compute-offloading]
novelty_score: 3
cover: "https://arxiv.org/html/2611.35533v1/updatedsystemfigure.png"
cover_kind: figure
---

## Summary (EN)

The paper (Nitisha Singh and Walid Saad, Virginia Tech, and Pascal Adjakple, InterDigital; supported by InterDigital; arXiv cs.NI, v1 26 November 2026) targets remote inference for physical AI over a bandwidth-constrained uplink, where agents such as robots and connected vehicles send sensor observations to a base station (BS). It argues that existing schedulers allocate uplink resources by metrics such as channel rate or age of information and do not account for an agent's contribution to the inference task.

Link: simulated single-cell cellular uplink (orthogonal resource blocks), with ray-traced wireless channels in two CARLA towns. The proposed framework defines a local information-value (IV) metric estimated at each agent before transmission and a global IV metric at the BS based on the Shapley value, with an online stochastic approximation of O(N) complexity and finite-time convergence guarantees. Resource blocks are allocated by minimising a neurosymbolic energy function (NeSyEBM) in which the IV metrics are combined with channel and resource terms through logical rules; the scheduler is learned with unsupervised stochastic policy optimisation.

In a CARLA-based cooperative-perception simulation across two towns and diverse weather and lighting, the NeSyEBM scheduler achieves around 15% higher detection accuracy than a MaxRate scheduler while using 50% less bandwidth.

## Summary (ZH)

论文（Nitisha Singh、Walid Saad，来自弗吉尼亚理工大学；Pascal Adjakple，来自 InterDigital；研究获 InterDigital 资助；arXiv cs.NI，v1 2026 年 11 月 26 日）面向带宽受限上行链路上的物理 AI 远程推理：机器人、联网车辆等智能体把传感器观测发送到基站（BS）。论文指出，现有调度器按信道速率或信息年龄等指标分配上行资源，没有考虑智能体对推理任务的贡献。

所经链路：仿真的单小区蜂窝上行链路（正交资源块），在两个 CARLA 城镇中使用射线追踪的无线信道。所提框架定义了在每个智能体发送前估计的本地信息价值（IV）度量，以及基站端基于 Shapley 值的全局 IV 度量，并给出复杂度为 O(N) 的在线随机近似及有限时间收敛保证。资源块通过最小化神经符号能量函数（NeSyEBM）来分配，其中 IV 度量与信道和资源项通过逻辑规则结合；调度器采用无监督随机策略优化来学习。

在涵盖两个城镇及多种天气和光照的、基于 CARLA 的协同感知仿真中，NeSyEBM 调度器的检测精度比 MaxRate 调度器高约 15%，同时带宽少用 50%。

## Key technical points (EN)

- Local IV: estimated at the agent from its own observation, as the marginal utility the observation would contribute if transmitted without access to the global context; global IV at the BS captures an agent's importance relative to the other agents' observations.
- The paper states the NeSyEBM energy is a weighted sum of penalties for violating constraints, formulated as a convex relaxation of symbolic logical rules over global IV, channel state and application performance.
- Ablations (cooperative gain per MHz, D_max = 100 ms): removing the local IV term cuts it by 28.2% (Town05) and 34.4% (Town10), removing the global IV term by 16.9% and 12.5%, and removing the resource-efficiency rule by 49.3% and 50%, with larger cuts under tighter deadlines.
- Channel: a set of propagation paths with complex path coefficients, orthogonal RBs within the cell and a constant inter-cell interference term.
- Evidence is simulation (CARLA with ray-traced channels); nothing is measured over a real radio.

## Key technical points (ZH)

- 本地 IV：由智能体根据自身观测估计，即该观测在没有全局上下文时若被发送所能带来的边际效用；基站端的全局 IV 刻画某智能体相对于其他智能体观测的重要性。
- 论文指出 NeSyEBM 能量是违反约束惩罚的加权和，由针对全局 IV、信道状态与应用性能的符号逻辑规则经凸松弛构成。
- 消融（D_max = 100 ms 下每 MHz 的协同增益）：去除本地 IV 项分别下降 28.2%（Town05）与 34.4%（Town10），去除全局 IV 项下降 16.9% 与 12.5%，去除资源效率规则下降 49.3% 与 50%；时延约束更紧时降幅更大。
- 信道：由带复路径系数的一组传播路径构成，小区内资源块正交，并含恒定的小区间干扰项。
- 证据为仿真（CARLA 加射线追踪信道）；没有任何真实射频测量。

## Why it matters / what's new (EN)

The link is a simulated uplink and is the scarce resource being scheduled: the scheduler weighs a stream's task contribution together with channel state through logical rules rather than by channel rate alone. This is a sibling of the same authors' Lyapunov-based scheduler posted the same day; the headline numbers here (about 15% higher accuracy, 50% less bandwidth versus MaxRate) come from a CARLA cooperative-perception setup and are not comparable with that paper's nuScenes numbers.

## Why it matters / what's new (ZH)

链路为仿真上行链路，且是被调度的稀缺资源：调度器通过逻辑规则把数据流的任务贡献与信道状态一并考虑，而不是仅按信道速率。这是同一作者团队同日发布的、基于 Lyapunov 方法的调度器的姊妹篇；此处的主要数字（相对 MaxRate 精度高约 15%、带宽少 50%）来自 CARLA 协同感知场景，与那篇论文基于 nuScenes 的数字不可比。
