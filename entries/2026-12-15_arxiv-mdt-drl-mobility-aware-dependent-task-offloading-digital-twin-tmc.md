---
id: 2026-12-15_arxiv-mdt-drl-mobility-aware-dependent-task-offloading-digital-twin-tmc
date_published: 2026-12-11
date_found: 2026-12-15
type: academic-paper
technology: edge-ai
title_en: "Mobility-Aware Dependent Task Offloading in Edge Computing: A Digital Twin-Assisted Reinforcement Learning Approach"
title_zh: "边缘计算中面向移动性的依赖任务卸载：数字孪生辅助的强化学习方法"
url: "https://arxiv.org/abs/2612.18902"
source_quality: full
topics: [task offloading, collaborative edge computing, digital twin, deep reinforcement learning, mobility]
topic_primary: edge-orchestration
topics_secondary: [compute-offloading]
novelty_score: 3
---

## Summary (EN)
Link: modelled wireless links (path loss, SNR and Shannon-capacity data rate, with random-waypoint user mobility) in simulation, plus a small testbed where the edge devices and cameras connect through a router. The Comments field says the paper is accepted for publication in IEEE Transactions on Mobile Computing. Simulated workloads are generic dependent tasks; the testbed workload is a cooperative-lane-change pipeline that includes CNN-based vehicle and lane detection on Jetson Xavier NX. The learning component is the offloading controller.

The paper studies collaborative edge computing (CEC), where edge nodes cooperate to execute tasks from end devices. The authors argue that user mobility causes unstable connections, network failures and resource underutilisation, and that existing work has not jointly addressed mobility-aware dependent task offloading and network flow scheduling. They formulate an online joint problem of mobility-aware dependent task offloading and bandwidth allocation, aiming to reduce task completion time and energy consumption.

Their Mobility-aware Digital Twin-assisted Deep Reinforcement Learning (MDT-DRL) algorithm uses a digital-twin model that provides future states of mobile users to the reinforcement-learning process. In the link model, the distance between transmitting and receiving edge nodes sets the path loss and hence SNR and data rate, with a transmission-power budget per edge link.

On the testbed (four IP cameras, four edge devices built on NVIDIA Jetson Xavier NX, a router and a scheduler workstation, running a cooperative lane-change pipeline) the paper reports that MDT-DRL reduces average completion time by 36.3% versus local execution, 25.2% versus Greedy and 13.4% versus DDPG, and energy consumption by 32.4%, 26.1% and 12.9% respectively. Simulation results on real-world and synthetic datasets are reported as outperforming state-of-the-art baselines on both metrics.

## Summary (ZH)
链路：仿真中建模的无线链路（路径损耗、SNR 与香农容量数据率，用户按随机路点模型移动），另有一个小型测试床，边缘设备与摄像头通过路由器相连。Comments 字段注明论文已被 IEEE Transactions on Mobile Computing 接收。仿真负载为一般依赖任务；测试床负载为包含基于 CNN 的车辆与车道检测的协同换道流水线（Jetson Xavier NX）。学习部分是卸载决策控制器。

论文研究协同边缘计算（CEC），即边缘节点协作执行终端设备的任务。作者指出，用户移动性会造成连接不稳定、网络故障和资源利用不足，且已有工作没有联合处理面向移动性的依赖任务卸载与网络流调度。他们建立了一个在线的联合问题：面向移动性的依赖任务卸载与带宽分配，目标是降低任务完成时间和能耗。

其面向移动性的数字孪生辅助深度强化学习（MDT-DRL）算法利用数字孪生模型向强化学习过程提供移动用户的未来状态。在链路模型中，收发边缘节点之间的距离决定路径损耗，进而决定 SNR 与数据率，每条边缘链路有发射功率预算。

在测试床上（四个 IP 摄像头、四个基于 NVIDIA Jetson Xavier NX 的边缘设备、一个路由器和一台调度工作站，运行协同变道流水线），论文报告 MDT-DRL 的平均完成时间较本地执行降低 36.3%、较 Greedy 降低 25.2%、较 DDPG 降低 13.4%，能耗分别降低 32.4%、26.1% 和 12.9%。基于真实与合成数据集的仿真结果被报告为在两项指标上均优于现有最优基线。

## Key technical points (EN)
- Link: simulated path-loss/SNR/Shannon-rate model with random-waypoint mobility; testbed devices connected through a router (the paper's testbed description does not say which radio).
- Joint online decision: where each dependent task runs and how much bandwidth its flows get.
- A digital twin predicts future user states to feed the DRL policy.
- Testbed: average completion time -36.3% vs LE, -25.2% vs Greedy, -13.4% vs DDPG; energy -32.4%, -26.1%, -12.9%.
- Simulated tasks are generic dependent tasks over a modelled wireless link; the testbed pipeline includes CNN-based vehicle and lane detection.

## Key technical points (ZH)
- 链路：仿真的路径损耗/SNR/香农速率模型，配合随机路点移动；测试床设备经路由器连接（论文的测试床描述未说明所用无线制式）。
- 联合在线决策：每个依赖任务在哪里运行，以及其数据流获得多少带宽。
- 数字孪生预测用户未来状态，输入 DRL 策略。
- 测试床：平均完成时间较 LE 降低 36.3%、较 Greedy 降低 25.2%、较 DDPG 降低 13.4%；能耗分别降低 32.4%、26.1%、12.9%。
- 仿真任务为建模无线链路上的一般依赖任务；测试床流水线包含基于 CNN 的车辆与车道检测。

## Why it matters / what's new (EN)
The paper treats user mobility and per-flow bandwidth as part of the offloading decision rather than assuming a stable network. Its radio is modelled rather than measured.

## Why it matters / what's new (ZH)
论文把用户移动性与每条数据流的带宽纳入卸载决策，而不是假设网络稳定。其无线电为建模而非实测。

## Images
![MDT-DRL system architecture | MDT-DRL 系统架构](https://arxiv.org/html/2612.18902v1/architecture_v6.png)
