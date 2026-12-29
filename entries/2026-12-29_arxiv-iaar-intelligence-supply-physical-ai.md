---
id: 2026-12-29_arxiv-iaar-intelligence-supply-physical-ai
date_published: 2026-12-25
date_found: 2026-12-29
type: academic-paper
technology: edge-ai
title_en: "Toward Intelligence-as-a-Resource in Physical AI: Definition, Metrics, and Framework"
title_zh: "面向物理 AI 的“智能即资源”：定义、指标与框架（仿真无线链路）"
url: "https://arxiv.org/abs/2612.41705"
source_quality: full
topics: [physical-AI, local-edge-collaboration, runtime-state, offloading]
topic_primary: compute-offloading
topics_secondary: [edge-ai-networking]
novelty_score: 3
cover: "assets/2026-12-29_arxiv-iaar-intelligence-supply-physical-ai/cover.png"
cover_kind: screenshot
---

## Summary (EN)
Ning Li, Xin Yuan, Quan Chen, Wenchao Xu, Song Guo and Haijun Zhang propose Intelligence-as-a-Resource (IaaR), a system-level abstraction for physical AI (arXiv, 25 Dec 2026; the arXiv comment states acceptance by IEEE Communications Magazine).

For a given task, IaaR is the set of intelligence services the system can currently deliver through its available execution options, local or edge-assisted. Each is described by reliability, end-to-end latency and task-normalized cost, estimated from a joint state of sensing, compute, communication, energy and task demand. An edge option is removed from the set when connectivity is lost. The authors present IaaR as an interface that schedulers consume, not as a scheduling algorithm.

The test is a single-node, single-edge simulation of an image-driven mobile agent that chooses among Heavy, Balanced, Light and Edge-Assisted modes. The wireless process is simulated (simplified 3GPP TR 38.901 UMi street-canyon line-of-sight path loss at 3.5 GHz, with mobility, shadowing and a blockage interval); edge latency and energy are modelled, not measured. Over 12 evaluation seeds, the IaaR controller obtains an 89.5% valid-task ratio and 99.6% deadline satisfaction, against 80.8% and 88.3% when its communication observations are replaced by fixed nominal values.

## Summary (ZH)
Ning Li、Xin Yuan、Quan Chen、Wenchao Xu、Song Guo 与 Haijun Zhang 为物理 AI 提出系统级抽象“智能即资源”（IaaR）（arXiv，2026 年 12 月 25 日；arXiv 备注称已被 IEEE Communications Magazine 录用）。

对给定任务，IaaR 是系统当前通过可用执行方式（本地或边缘辅助）能够提供的智能服务集合。每个服务用可靠性、端到端时延和任务归一化成本描述，由感知、计算、通信、能量和任务需求的联合状态估计得出。连接丢失时，边缘选项会从集合中移除。作者把 IaaR 定位为供调度器使用的接口，而不是调度算法。

实验是单节点、单边缘的仿真：一个以图像驱动的移动智能体在 Heavy、Balanced、Light 和 Edge-Assisted 四种模式间选择。无线过程为仿真（3.5 GHz 简化 3GPP TR 38.901 UMi 街道峡谷视距路损模型，含移动性、阴影衰落和一段遮挡区间）；边缘时延和能耗为建模值而非实测。在 12 个评估随机种子上，IaaR 控制器的有效任务率为 89.5%、时限满足率 99.6%；把通信观测换成固定标称值后分别为 80.8% 和 88.3%。

## Key technical points (EN)
- The communication state lists path availability, achievable throughput, round-trip time, jitter, packet loss and network queueing as quantitative telemetry.
- Dangerous-event miss rate: 4.1% for IaaR, 16.5% with communication observations masked; the authors say this does not establish a general causal effect outside the simulated model.
- A threshold-based Network-Greedy policy stays close (88.6% valid-task ratio, 98.8% deadline satisfaction) at lower modelled energy (1.03 vs 1.14 J per valid task) but switches more often (10.92 vs 7.25 per mission).
- Framework time on the simulation host (Apple M4) averages 29.2 µs per step; the exposed state averages 1,028 bytes.

## Key technical points (ZH)
- 通信状态以量化遥测给出链路可用性、可达吞吐、往返时延、抖动、丢包和网络排队。
- 危险事件漏检率：IaaR 为 4.1%，屏蔽通信观测后为 16.5%；作者指出这不能证明仿真模型之外的普遍因果效应。
- 基于阈值的 Network-Greedy 策略结果接近（有效任务率 88.6%、时限满足率 98.8%），建模能耗更低（每个有效任务 1.03 J 对 1.14 J），但切换更频繁（每次任务 10.92 次对 7.25 次）。
- 在仿真主机（Apple M4）上框架耗时平均每步 29.2 µs；对外暴露的状态平均 1,028 字节。

## Why it matters / what's new (EN)
The paper puts link conditions inside the description of what a device can compute in time, so that a remote option appears or disappears with the channel. The evidence is a proof-of-concept simulation; the authors state it is not a physical-robot deployment, a measured wireless trial or a multi-node contention study.

## Why it matters / what's new (ZH)
论文把链路状况纳入“设备当前能按时算出什么”的描述中，使远端执行选项随信道变化而出现或消失。证据是概念验证仿真；作者明确指出它不是实体机器人部署、无线实测，也不是多节点竞争验证。

## Images
None.
