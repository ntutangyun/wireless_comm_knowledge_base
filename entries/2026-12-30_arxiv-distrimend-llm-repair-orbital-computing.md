---
id: 2026-12-30_arxiv-distrimend-llm-repair-orbital-computing
technology: satellite
date_published: 2026-12-29
date_found: 2026-12-30
type: academic-paper
title_en: "DistriMend: LLM Agents for Runtime Repair of Distributed Computing Services in Orbit"
title_zh: "DistriMend：用大模型智能体在轨修复分布式计算服务"
url: "https://arxiv.org/abs/2612.46481"
source_quality: full
topics: [satellite-computing, inter-satellite-links, ground-contact, LLM-agent, fault-repair]
topic_primary: sat-ai
topics_secondary: [leo-constellations]
novelty_score: 3
cover: "https://arxiv.org/html/2612.46481v1/Fig/distrimend_framework.jpg"
cover_kind: figure
---

## Summary (EN)
Pengcheng Luo, Zenghui Zhang, Genke Yang and Jian Chu (Shanghai Jiao Tong University and the Ningbo Artificial Intelligence Institute) consider computing clusters whose processing stages and shared services are spread over several satellites. A software fault can then stall tasks on several spacecraft, while the ground can collect evidence and send repairs only during contact windows.

DistriMend places an LLM agent on the ground and executors on board, joined by one maintenance interface. Observations from different satellites are grouped by task pipeline according to dependencies, so the agent can choose which components to inspect and which repair to send within the remaining contact time. Executors apply a received action according to the target's current state, version and resources, and task progress at each ingress shows whether a follow-up repair is needed.

The evaluation is an emulator with 8, 16 and 32 logical satellites as Linux containers, contact windows computed for a 650 km orbit and six ESA ground stations, and a 10 Mb/s ground link. Over 54 configurations, DistriMend incurs 4.08% cumulative service loss and reaches stable recovery in 29.94 s on average, which the authors report as 66.6% and 73.3% lower than RepairAgent, the strongest of nine baselines. It recovers 53 configurations correctly, against 39 for RepairAgent.

The result is not uniform: fixed runbooks lose slightly less on some local-fault scenarios, and when ground contact closes 30 s after the fault, DistriMend's loss rises to 17.89%, still the lowest of the methods compared in that condition.

## Summary (ZH)
Pengcheng Luo、Zenghui Zhang、Genke Yang 与 Jian Chu（上海交通大学、宁波人工智能研究院）考虑处理阶段与共享服务分布在多颗卫星上的计算集群。一处软件故障可能让多颗卫星上的任务停滞，而地面只能在接触窗口内收集证据和下发修复动作。

DistriMend 把大模型智能体放在地面、执行器放在星上，二者通过统一的维护接口连接。来自不同卫星的观测按依赖关系归到各条任务流水线，使智能体能在剩余接触时间内决定检查哪些组件、下发哪项修复。执行器依据目标的当前状态、版本和资源执行收到的动作；各入口处的任务进度则表明是否还需要后续修复。

评估使用仿真平台：8、16、32 颗逻辑卫星以 Linux 容器实现，接触窗口按 650 km 轨道与 6 个 ESA 地面站计算，星地链路 10 Mb/s。在 54 种配置上，DistriMend 的累计服务损失为 4.08%，平均 29.94 s 达到稳定恢复；作者称相对九个基线中最强的 RepairAgent 分别低 66.6% 和 73.3%。它正确恢复了 53 种配置，RepairAgent 为 39 种。

优势并非处处成立：在部分本地故障场景中，固定运维手册的损失略低；当故障后 30 s 地面接触即关闭时，DistriMend 的损失升至 17.89%，但仍是该条件下所比较方法中最低的。

## Key technical points (EN)
- Ground decides, onboard executes: actions delivered before the window closes keep running after disconnection.
- Six fault scenarios cover local faults, shared queue and coordination faults, stale result state and checkpoint load failure.
- Inter-satellite links are 1 Gb/s per direction in the main setting and carry both workload and maintenance traffic.
- With 30 s waiting for the next window (contact gap), mean recovery time is 49.00 s and loss 7.79%.
- Removing dependency grouping raised mean recovery time from 47.83 s to 58.08 s and loss from 7.47% to 9.15% on 12 development configurations.
- Mean ground controller time is 39.58 s, of which 39.13 s is model session time.

## Key technical points (ZH)
- 地面决策、星上执行：窗口关闭前送达的动作在断连后继续运行。
- 六类故障场景涵盖本地故障、共享队列与协调服务故障、结果状态过期和检查点加载失败。
- 主实验中星间链路每方向 1 Gb/s，同时承载业务与维护流量。
- 需等待 30 s 到下一窗口（接触空档）时，平均恢复时间 49.00 s，损失 7.79%。
- 在 12 个开发配置上，去掉依赖分组后平均恢复时间从 47.83 s 升至 58.08 s，损失从 7.47% 升至 9.15%。
- 地面控制器平均耗时 39.58 s，其中模型会话时间 39.13 s。

## Why it matters / what's new (EN)
The work treats keeping in-orbit computing services running as a problem bounded by the satellite-to-ground link: what can be learned and repaired depends on when and how long contact lasts. The evidence comes from a container emulator, not from spacecraft.

## Why it matters / what's new (ZH)
本工作把在轨计算服务的持续运行视为受星地链路约束的问题：能了解什么、能修复什么，取决于何时接触以及接触多久。证据来自容器仿真平台，而非在轨卫星。

## Images
![DistriMend framework: ground diagnosis and onboard recovery under intermittent contact | DistriMend 框架：间歇接触下的地面诊断与星上恢复](https://arxiv.org/html/2612.46481v1/Fig/distrimend_framework.jpg)
