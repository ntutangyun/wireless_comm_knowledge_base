---
id: 2026-12-14_arxiv-ssto-secure-stable-task-offloading-blockchain-vec
date_published: 2026-08-17
date_found: 2026-12-14
type: academic-paper
technology: edge-ai
title_en: "SSTO: Secure and Stable Task Offloading Scheme for Blockchain-Enabled Vehicular Edge Computing"
title_zh: "SSTO：面向区块链赋能车联网边缘计算的安全稳定任务卸载方案"
url: "https://arxiv.org/abs/2612.15500"
source_quality: full
topics: [task-offloading, vehicular-edge-computing, DRL, V2I, blockchain]
topic_primary: compute-offloading
topics_secondary: []
novelty_score: 3
---

## Summary (EN)
This paper targets vehicular edge computing (VEC), where vehicles offload computation tasks to roadside units (RSUs) over a wireless uplink, under two compounding problems: vehicle mobility and heterogeneous edge-node load make task offloading a complex mixed-integer nonlinear program, while malicious or compromised vehicles can inject false tasks or disrupt the blockchain-based coordination layer that the offloading scheme relies on for trust. Each vehicle holds a blockchain account and connects wirelessly to the RSU edge servers and the blockchain. The wireless uplink from vehicle to RSU is modeled explicitly with path loss, a fading channel gain, a 500 m RSU communication range, 20 MHz bandwidth, and AWGN at -90 dBm.

SSTO (Secure and Stable Task Offloading) combines a lightweight blockchain consensus mechanism with a malicious-vehicle filtering algorithm that uses indirect reputation (weighted trust from third-party vehicles) to reduce the verification delay and bandwidth consumption of standard DPoS consensus while filtering out adversarial nodes. On the offloading side, the paper formulates the per-slot task-offloading decision as an MINLP balancing latency and energy, and solves the long-term multi-slot scheduling problem using Lyapunov optimization combined with deep reinforcement learning (DRL — an actor-critic setup with explicit learning-rate and soft-update hyperparameters) to stabilize all system queues while meeting long-term constraints. Evaluation uses real-world Singapore Land Transport Authority (LTA) traffic-count data across multiple road-intersection scenarios; the paper reports that SSTO stabilizes all queues in the system while maintaining security guarantees and achieving optimal computing performance relative to baselines, with earlier security-aware offloading schemes criticized for treating security only as a "channel property" rather than a node-behavior property, and for not mitigating adversarial actions such as false task injection or reputation manipulation.

## Summary (ZH)
本文针对车联网边缘计算（VEC）场景——车辆通过无线上行链路向路侧单元（RSU）卸载计算任务——面临的两个叠加问题：车辆移动性与边缘节点负载的异构性使任务卸载成为复杂的混合整数非线性规划问题；同时恶意或被攻陷的车辆可能注入虚假任务，或破坏卸载方案所依赖的基于区块链的信任协调层。每辆车拥有区块链账户，并以无线方式连接 RSU 边缘服务器和区块链。车辆到 RSU 的无线上行链路被显式建模，包含路径损耗、衰落信道增益、500 米的 RSU 通信覆盖范围、20 MHz 带宽，以及 -90 dBm 的加性高斯白噪声。

SSTO（安全稳定任务卸载）方案结合了一种轻量级区块链共识机制与一种恶意车辆过滤算法：后者利用间接信誉（来自第三方车辆的加权信任）在过滤对抗节点的同时，降低标准 DPoS 共识的验证时延与带宽消耗。在卸载层面，论文将逐时隙的任务卸载决策建模为在时延与能耗之间权衡的混合整数非线性规划问题，并采用 Lyapunov 优化结合深度强化学习（DRL——一种具有明确学习率与软更新超参数的 Actor-Critic 结构）求解长期多时隙调度问题，在满足长期约束的同时稳定系统中所有队列。实验采用新加坡陆路交通管理局（LTA）真实交通流量数据，涵盖多个道路交叉口场景；论文报告 SSTO 在保持安全保障的同时稳定了系统中所有队列，相较基线方法取得了最优的计算性能，并指出此前的安全感知卸载方案存在不足——它们大多将安全仅视为一种"信道属性"而非"节点行为属性"，且未能缓解虚假任务注入或信誉操纵等对抗行为。

## Key technical points (EN)
- Vehicular edge computing (VEC): vehicles offload tasks to RSUs over a wireless V2I uplink, each vehicle holding a blockchain account and connecting wirelessly to the RSU edge servers and the blockchain.
- Wireless uplink modeled with path loss, fading channel gain, 500 m RSU communication range, 20 MHz bandwidth, AWGN at -90 dBm.
- Lightweight blockchain consensus with indirect-reputation-based malicious-vehicle filtering, reducing DPoS verification delay and bandwidth consumption.
- Per-slot offloading formulated as MINLP (latency + energy); long-term scheduling solved via Lyapunov optimization + actor-critic DRL.
- Evaluated on real-world Singapore LTA traffic-count data across multiple road-intersection scenarios.
- Reported result: SSTO stabilizes all system queues while preserving security guarantees, outperforming baselines on computing performance.
- arXiv v1 submitted 17 Aug 2026 (id announced Dec 2026) — recorded as a backfill per the arXiv date caveat.

## Key technical points (ZH)
- 车联网边缘计算（VEC）：车辆通过无线 V2I 上行链路向 RSU 卸载任务，每辆车持有区块链账户，并以无线方式连接 RSU 边缘服务器和区块链。
- 无线上行链路建模包含路径损耗、衰落信道增益、500 米 RSU 通信范围、20 MHz 带宽、-90 dBm 加性高斯白噪声。
- 轻量级区块链共识结合基于间接信誉的恶意车辆过滤，降低 DPoS 共识的验证时延与带宽消耗。
- 逐时隙卸载决策建模为混合整数非线性规划（时延+能耗）；长期调度采用 Lyapunov 优化结合 Actor-Critic 深度强化学习求解。
- 基于新加坡陆路交通管理局（LTA）真实交通流量数据，在多个道路交叉口场景下评测。
- 报告结果：SSTO 在保持安全保障的同时稳定了系统中所有队列，计算性能优于基线方法。
- arXiv v1 提交于 2026 年 8 月 17 日（id 于 2026 年 12 月发布）——按 arXiv 日期说明，记录为回填条目。

## Why it matters / what's new (EN)
Unlike earlier security-aware VEC offloading schemes, which the paper says treat security as a channel property rather than a node-behavior property and do not mitigate adversarial actions such as false task injection or reputation manipulation, SSTO adds a reputation-based malicious-vehicle filter and a lightweight consensus designed to reduce the bandwidth and verification-delay cost of consensus itself, not just add security on top of an unchanged offloading scheme.

## Why it matters / what's new (ZH)
与此前的安全感知 VEC 卸载方案不同——论文指出后者将安全视为信道属性而非节点行为属性，且未能缓解虚假任务注入或信誉操纵等对抗行为——SSTO 引入了基于信誉的恶意车辆过滤和轻量级共识，旨在降低共识本身的带宽与验证时延开销，而非仅在不变的卸载方案之上叠加安全措施。

## Images
![SSTO system architecture | SSTO 系统架构](https://arxiv.org/html/2612.15500v1/Fig_1.png)
