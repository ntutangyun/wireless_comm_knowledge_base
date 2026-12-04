---
id: 2026-12-04_arxiv-llm-guided-sage-mappo-cpfl-v2i-digital-twin-latency
date_published: 2026-10-16
date_found: 2026-12-04
technology: edge-ai
type: academic-paper
title_en: "LLM-Guided Dual-Stage Latency Optimization for Closed-Loop 6G V2I Digital Twins"
title_zh: "面向闭环 6G V2I 数字孪生的 LLM 引导双阶段时延优化"
url: "https://arxiv.org/abs/2610.22848"
source_quality: full
topics: [federated-learning, digital-twin, V2I, parameter-exchange, MARL, LLM-guided, 6G]
topic_primary: edge-federated-learning
topics_secondary: [edge-orchestration]
novelty_score: 2
---

## Summary (EN)

Cao, Li, Yang, Liu, Zhang, Ren and Cui (arXiv comments: submitted to IEEE for possible publication, 15 pages) consider closed-loop wireless digital twins (DTs) for vehicle-to-infrastructure (V2I) systems, which face two communication bottlenecks: exchanging model parameters to reconstruct the DT, and delivering multi-service V2I traffic after each reconstruction. They propose a dual-stage end-to-end latency framework built on Compressed Personalized Federated Learning (CPFL), in which vehicles share a backbone and keep personal heads, and only the compressed backbone is transmitted (top-37% sparsification and 8-bit quantisation in the setup).

Link: simulated V2I cellular links. The model has vehicles, several macro base stations and an edge server, with SINR including co-channel interference, Shannon rates over per-link bandwidth, block fading, and uplink and downlink latency made of radio time plus backhaul time. The text read does not give bandwidth, power or network-size values, and no over-the-air measurement is involved.

Stage I minimises the worst vehicle's joint uplink and downlink latency for backbone exchange (decision variables: uplink split, uplink power, downlink split); Stage II minimises service-aware end-to-end latency for multi-service traffic. Both are solved by SAGE-MAPPO, a multi-agent PPO method in which a locally run LLM (Qwen3.5-9B, quantised) acts only as a training-time planner giving traffic-splitting and power guidance, so deployment makes no LLM calls. In the all-load scenario of Table IV, path-loss RMSE is 3.00 for the proposed DT against 3.85 for FedFly, 4.51 for FedGBDT and 5.21 for FedAvg-MTL.

## Summary (ZH)

Cao、Li、Yang、Liu、Zhang、Ren 和 Cui（arXiv 备注：已提交 IEEE 待发表，15 页）研究车路协同（V2I）系统中的闭环无线数字孪生（DT），其面临两个通信瓶颈：为重建 DT 而交换模型参数，以及每次重建后多业务 V2I 流量的传递。作者提出基于压缩个性化联邦学习（CPFL）的双阶段端到端时延框架：车辆共享骨干网络并保留各自的个性化头，只传输压缩后的骨干（设置中为 top-37% 稀疏化与 8 比特量化）。

所经链路：仿真的 V2I 蜂窝链路。模型包括车辆、多个宏基站和边缘服务器，SINR 含同信道干扰，速率为各链路带宽上的香农速率，采用块衰落，上下行时延由无线时间加回传时间构成。所读文本中未给出带宽、功率与网络规模数值，也不涉及空口实测。

阶段 I 最小化最差车辆在骨干交换中的上下行联合时延（决策变量：上行划分、上行功率、下行划分）；阶段 II 最小化多业务流量的业务感知端到端时延。二者均由 SAGE-MAPPO 求解：这是一种多智能体 PPO 方法，其中本地运行的 LLM（量化的 Qwen3.5-9B）仅在训练期担任规划器，给出流量拆分与功率指导，部署时不调用 LLM。在表 IV 全负载场景中，所提 DT 的路径损耗 RMSE 为 3.00，FedFly 为 3.85，FedGBDT 为 4.51，FedAvg-MTL 为 5.21。

## Key technical points (EN)

- DT tasks: a path-loss prediction head and a KPI prediction head (SINR, downlink rate, base-station load, M/M/1 queueing delay, Jain's fairness).
- A line-of-sight confidence score (Bresenham's line algorithm) is combined with a KPI-aware utility for DT-assisted base-station association; the first cycle uses highest-SINR association.
- CPFL setup: 1200 rounds, 3 local epochs; baselines FedAvg-MTL, FedFly and FedGBDT for reconstruction, Max-SINR and rate-proportional soft association for association.
- KPI RMSE (all-load): 0.0063 for the proposed DT against 0.0105, 0.0153 and 0.0192 for FedFly, FedGBDT and FedAvg-MTL.
- Latency results are shown as reward curves, end-to-end latency CDFs and convergence-versus-DT-index plots; the text read gives no explicit percentage latency reductions.
- The paper includes convergence lemmas and a theorem under smoothness, bounded-variance, heterogeneity and compression assumptions.
- Stated future work: online validation with real mobility traces, robustness to imperfect DT predictions and imperfect semantic guidance, adaptive DT-update scheduling. The text also has a minor inconsistency between its stated lowest alpha (0.1) and Table III (0.2).

## Key technical points (ZH)

- DT 任务：路径损耗预测头与 KPI 预测头（SINR、下行速率、基站负载、M/M/1 排队时延、Jain 公平性指数）。
- 视距置信度得分（Bresenham 直线算法）与 KPI 感知效用结合，用于 DT 辅助的基站关联；第一个周期采用最高 SINR 关联。
- CPFL 设置：1200 轮、3 个本地轮次；重建任务的基线为 FedAvg-MTL、FedFly 与 FedGBDT，关联任务的基线为最大 SINR 与按速率比例的软关联。
- KPI RMSE（全负载）：所提 DT 为 0.0063，FedFly、FedGBDT、FedAvg-MTL 分别为 0.0105、0.0153、0.0192。
- 时延结果以奖励曲线、端到端时延 CDF 和收敛性与 DT 索引关系图呈现；所读文本未给出具体的时延降低百分比。
- 论文含有在平滑、有界方差、异质性与压缩假设下的收敛引理与定理。
- 作者提出的未来工作：用真实移动轨迹做在线验证，对不完美 DT 预测与不完美语义指导的鲁棒性，自适应的 DT 更新调度。文本中所述最低 alpha（0.1）与表 III（0.2）存在细微不一致。

## Why it matters / what's new (EN)

The federated-learning payload (a compressed backbone) and the uplink/downlink resource split are optimised together, so the radio budget directly shapes how often and how well the DT is rebuilt. Evidence is simulation only, and latency gains are shown as CDF and convergence plots without headline percentages; the distinctive element is the LLM used only as a training-time planner, with no LLM calls at deployment.

## Why it matters / what's new (ZH)

联邦学习载荷（压缩骨干）与上下行资源划分被联合优化，使无线预算直接影响 DT 重建的频率与质量。证据仅来自仿真，时延增益以 CDF 与收敛曲线呈现、未给出具体百分比；其特点在于 LLM 仅在训练期担任规划器，部署时不调用 LLM。

## Images

![Figure 1: closed-loop V2I digital-twin framework | 图 1：闭环 V2I 数字孪生框架](https://arxiv.org/html/2610.22848v1/Fig1.png)
![Figure 2: SAGE-MAPPO overview | 图 2：SAGE-MAPPO 概览](https://arxiv.org/html/2610.22848v1/Fig2v1.png)
