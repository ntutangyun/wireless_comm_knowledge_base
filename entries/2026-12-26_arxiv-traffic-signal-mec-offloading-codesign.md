---
id: 2026-12-26_arxiv-traffic-signal-mec-offloading-codesign
date_published: 2026-12-24
date_found: 2026-12-26
type: academic-paper
technology: edge-ai
title_en: "Traffic signals controlled together with vehicular edge offloading (simulated)"
title_zh: "交通信号控制与车载边缘计算卸载联合优化（仿真）"
url: "https://arxiv.org/abs/2612.40627"
source_quality: full
topics: [MEC, vehicular-offloading, traffic-signal-control, reinforcement-learning]
topic_primary: compute-offloading
topics_secondary: [edge-orchestration]
novelty_score: 2
cover: "https://arxiv.org/html/2612.40627v1/system_model.png"
cover_kind: figure
---

## Summary (EN)
Rui Wang, Chenhua Sun, Tong Li and co-authors (Hunan University and others, arXiv 24 Dec 2026) note that signal phases decide how long vehicles stay within range of a roadside edge server, and so which idle vehicle computers can take on tasks. Their framework, JO-LEHD, controls signals and task offloading together at two timescales.

A task can run at the local edge server, a neighbouring server, a nearby vehicle or the cloud. A vehicle that leaves coverage before finishing counts as a failure with a cloud recovery delay. A large language model estimates the free computing capacity of vehicles that do not report it.

The evaluation is a traffic and computing simulator. The link is modelled as an abstract wireless rate and a 100 m range; the parameter table does not give the rate.

## Summary (ZH)
Rui Wang、Chenhua Sun、Tong Li 及合作者（湖南大学等，arXiv 2026 年 12 月 24 日）指出，信号相位决定车辆在路侧边缘服务器覆盖范围内停留多久，从而决定哪些空闲车载算力可以承接任务。其框架 JO-LEHD 在两个时间尺度上联合控制信号灯和任务卸载。

任务可在本地边缘服务器、相邻服务器、附近车辆或云端执行。车辆若未完成就驶出覆盖范围，记为失败并产生云端恢复时延。对于不上报空闲算力的车辆，由大语言模型进行估计。

评估使用交通与计算联合仿真器。链路被建模为抽象的无线速率和 100 m 覆盖范围；参数表未给出速率值。

## Key technical points (EN)
- Offloading uses a diffusion-based reinforcement learning policy, signals use PPO.
- Setup: a 2x2 grid of intersections, vehicles at 15-20 m/s, tasks of 1-3 Mbit, 5 s cloud recovery delay.
- Reported: 7.89 s average vehicle waiting time and 7.71 s offloading latency, a composite score 49.44% above the reference baseline.
- That baseline (D2TD3 with fixed signals, 12 s green per phase) has 8.52 s waiting and 90.64 s latency.
- Removing the diffusion policy raises latency to 101.69 s.
- The article says it extends the authors' IWQoS 2026 conference paper to partially observed vehicle resources.

## Key technical points (ZH)
- 卸载使用基于扩散模型的强化学习策略，信号灯使用 PPO。
- 设置：2x2 路口网格、车速 15-20 m/s、任务 1-3 Mbit、云端恢复时延 5 s。
- 报告结果：平均车辆等待时间 7.89 s、卸载时延 7.71 s，综合得分比参考基线高 49.44%。
- 该基线（D2TD3 配固定信号，每相位绿灯 12 s）等待时间 8.52 s、时延 90.64 s。
- 去掉扩散策略后时延升至 101.69 s。
- 文章称其在作者的 IWQoS 2026 会议论文基础上扩展到车辆资源部分可观测的情形。

## Why it matters / what's new (EN)
It treats the time a vehicle stays connected as something the system can influence, not only observe. The very large latency differences come from the authors' own simulator and baselines, with no radio channel model described.

## Why it matters / what's new (ZH)
论文把车辆保持连接的时长视为系统可以影响、而不只是观测的量。时延上的巨大差异来自作者自建的仿真器和基线，文中未给出无线信道模型。

## Images
![Hierarchical edge computing model over a multi-intersection grid | 多路口网格的分层边缘计算模型](https://arxiv.org/html/2612.40627v1/system_model.png)
