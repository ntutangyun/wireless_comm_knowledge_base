---
id: 2026-12-24_arxiv-pacto-coded-task-offloading-d2d
date_published: 2026-12-22
date_found: 2026-12-24
type: academic-paper
technology: edge-ai
title_en: "PACTO: Scalable Learning-Based Coded Task Offloading in D2D-Assisted Edge Computing"
title_zh: "PACTO：D2D 辅助边缘计算中可扩展的学习型编码任务卸载（NR 直通链路与上行，仿真）"
url: "https://arxiv.org/abs/2612.36821"
source_quality: full
topics: [D2D, sidelink, coded-computing, computation-offloading, DRL]
topic_primary: compute-offloading
topics_secondary: [edge-orchestration]
novelty_score: 2
cover: "https://arxiv.org/html/2612.36821v1/system_model.png"
cover_kind: figure
---

## Summary (EN)
Cajaraville-Aboy, Fernández-Vilas, Díaz-Redondo and Fernández-Veiga (University of Vigo, arXiv 22 Dec 2026; submitted to an IEEE conference) consider devices that run linear computations over a finite field either locally or as coded shares on neighbouring devices and an edge server at the base station. The links are NR sidelink between devices and an NR uplink to the edge server, both on orthogonal resources, in a Python discrete-event simulator with random-waypoint mobility. The paper's parameter table lists no link rate or bandwidth values, and nothing is measured over the air.

With Lagrange coded computing, a task's output is recovered from a threshold number of completed shares, which limits the effect of slow helpers. PACTO is a PPO-trained policy with Transformer encoding that lets all pending tasks propose placements in parallel and then resolves conflicts over shared helpers. The cost combines completion delay, energy and a privacy-leakage penalty.

In the default 50-device setting PACTO's mean task cost is 0.872, against 0.865 for a model-based heuristic, 1.000 for a BDQN baseline and 1.175 for local execution. The authors report slightly lower cost than the heuristic at 75 and 100 devices, using the policy trained at 50 devices without retraining.

## Summary (ZH)
Cajaraville-Aboy、Fernández-Vilas、Díaz-Redondo 与 Fernández-Veiga（维戈大学，arXiv 2026 年 12 月 22 日；已投稿某 IEEE 会议）考虑终端把有限域上的线性计算在本地执行，或编码成分片交给邻近终端和基站侧边缘服务器执行。链路是终端间的 NR 直通链路（sidelink）和到边缘服务器的 NR 上行，均使用正交资源；评估用 Python 离散事件仿真器，终端按随机路点模型移动。论文参数表未给出任何链路速率或带宽数值，也没有空口实测。

采用拉格朗日编码计算后，只要完成的分片数达到门限即可恢复任务结果，从而削弱慢节点的影响。PACTO 是经 PPO 训练、用 Transformer 编码的策略：所有待处理任务并行提出放置方案，再解决对共享协作节点的冲突。代价函数综合完成时延、能耗和隐私泄露惩罚。

默认 50 终端场景下，PACTO 的平均任务代价为 0.872，基于模型的启发式为 0.865，BDQN 基线为 1.000，本地执行为 1.175。作者报告：在 75 和 100 终端时，用 50 终端训练出的策略无需重训即可取得略低于启发式的代价。

## Key technical points (EN)
- Against local execution: mean delay 28.9% lower and energy 21.7% lower.
- Against the heuristic at 50 devices: 8.5% less energy (0.283 J vs 0.309 J) with 8.8% more delay (1.030 s vs 0.947 s).
- Schedule construction with five or more pending tasks: 56.80 ms, against 129.39 ms for the sequential variant of the same policy.
- As the network grows from 25 to 100 devices the offloaded share of tasks rises from about 20% to 26%; at 100 devices D2D helpers execute about 88% of offloaded CPU cycles.
- The authors list joint computation and communication scheduling as future work.

## Key technical points (ZH)
- 相对本地执行：平均时延降低 28.9%，能耗降低 21.7%。
- 50 终端时相对启发式：能耗少 8.5%（0.283 J 对 0.309 J），时延多 8.8%（1.030 s 对 0.947 s）。
- 待处理任务不少于五个时的调度构造耗时：56.80 ms，同一策略的串行版本为 129.39 ms。
- 网络从 25 增至 100 终端时，被卸载任务占比由约 20% 升至 26%；100 终端时 D2D 协作节点承担约 88% 的卸载 CPU 周期。
- 作者把计算与通信联合调度列为后续工作。

## Why it matters / what's new (EN)
The entry records coded offloading to peer devices over sidelink, with the scheduler's own decision time reported alongside task delay and energy. The computation is general linear algebra rather than a specific AI model, and the radio side is not studied in detail.

## Why it matters / what's new (ZH)
本条目记录经直通链路向对等终端做编码卸载的方案，并在任务时延和能耗之外报告了调度器自身的决策耗时。所计算的是一般线性运算而非特定 AI 模型，无线侧也未做深入研究。

## Images
![D2D-assisted edge computing system model with offloading controller | 带卸载控制器的 D2D 辅助边缘计算系统模型](https://arxiv.org/html/2612.36821v1/system_model.png)
