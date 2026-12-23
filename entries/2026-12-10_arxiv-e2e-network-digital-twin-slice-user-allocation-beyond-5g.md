---
id: 2026-12-10_arxiv-e2e-network-digital-twin-slice-user-allocation-beyond-5g
date_published: 2026-12-06
date_found: 2026-12-10
technology: cellular
type: academic-paper
title_en: "End-to-End Network Digital Twin for Intelligent Slice User Allocation in Beyond 5G Dependable Networks"
title_zh: "面向超越 5G 可靠网络智能切片用户分配的端到端网络数字孪生"
url: "https://arxiv.org/abs/2612.09883"
source_quality: full
topics: [network-digital-twin, network-slicing, eMBB, URLLC, mMTC, GNN, RouteNet-Fermi]
topic_primary: network-slicing
topics_secondary: [5g-nr]
novelty_score: 3
cover: "https://arxiv.org/html/2612.09883v1/fig_1.png"
cover_kind: figure
---

## Summary (EN)

Cláudio Modesto and co-authors present an end-to-end (E2E) network digital twin (NDT) spanning the radio access network (RAN), transport network (TN) and core network (CN) of a 5G/beyond-5G (B5G) network, used to allocate users to eMBB, URLLC and mMTC slices (plus best effort) under per-slice reliability and bitrate constraints. The virtual twin is a graph neural network based on RouteNet-Fermi with attention, trained to predict per-flow delay and packet loss from input features including traffic rate, packet rate, path propagation delay, packet size, link capacity and link load; predicted loss and delay feed a reliability estimate R = (1-κ)·P(X<τ) following the 3GPP/ETSI definition of service reliability. The slice allocation problem is formulated as a binary integer linear program that maximizes the number of users successfully assigned to a slice subject to per-slice reliability, per-slice aggregate bitrate capacity, and single-slice-per-user constraints, solved with GLPK in under 3 ms on average. The testbed uses UERANSIM for the RAN, Mininet for TN switches, Free5GC for the core, and iPerf for UDP traffic generation, across three transport topologies (Germany, 50 nodes; PASSION, 128 nodes; Synthetic-250, 250 nodes) and three scales (small: 5 UEs/5 gNBs/5 UPFs; mid and large: 15/15/15, differing only in TN node count).

Allocation accuracy — the share of users correctly assigned across time — reaches above 90% at small scale, about 98% at mid scale (PASSION topology) and about 80% at large scale under the paper's baseline reliability requirements (URLLC R_min=0.99/800 Mbit/s/60ms; eMBB R_min=0.9/2000 Mbit/s/100ms; mMTC R_min=0.9/1000 Mbit/s/300ms). Under relaxed requirements accuracy reaches 99.67-100% across all three scales; under the paper's "very strict" requirements accuracy at large scale rises to 86.67%, but the authors caution this is partly misleading since most users become infeasible for any slice under those requirements, so "correct" allocations are often rejections rather than real matches — fewer users are actually served (as few as 2 of 5 at small scale under very strict requirements). The GNN virtual twin's delay-prediction mean absolute percentage error is 0.607%/0.706% (train/validation) at small scale, 3.207%/3.260% at mid scale, and 2.464%/2.446% at large scale, averaged over 10 realizations; packet-loss weighted MSE stays at or below 4×10⁻⁴ across all scales (down to 4.2×10⁻⁵ for large-scale validation). The authors note stricter reliability targets make small twin prediction errors more likely to flip a slice assignment, and flag UERANSIM's lack of real wireless-propagation modeling (versus e.g. OpenAirInterface) as a limitation for future work, alongside extending the GNN to output the predicted standard deviation of per-flow delay (not just the mean), to support non-exponential delay distributions.

## Summary (ZH)

Cláudio Modesto 及合作者提出了一个覆盖无线接入网（RAN）、传输网（TN）和核心网（CN）的端到端（E2E）5G/超越 5G（B5G）网络数字孪生，用于在满足各切片可靠性和带宽约束的前提下，将用户分配到 eMBB、URLLC、mMTC（及尽力而为）切片。虚拟孪生采用基于 RouteNet-Fermi 并加入注意力机制的图神经网络，以业务速率、分组速率、路径传播时延、分组大小、链路容量和链路负载等特征为输入，预测逐流时延和丢包率；预测的丢包和时延被用于计算遵循 3GPP/ETSI 服务可靠性定义的可靠性估计 R = (1-κ)·P(X<τ)。切片用户分配问题被建模为二元整数线性规划，目标是在满足各切片可靠性、各切片总带宽容量以及每用户仅可分配一个切片的约束下，最大化成功分配到切片的用户数，使用 GLPK 求解，平均耗时低于 3 毫秒。测试平台使用 UERANSIM 模拟 RAN、Mininet 模拟 TN 交换机、Free5GC 作为核心网、iPerf 生成 UDP 流量，覆盖三种传输网拓扑（Germany，50 节点；PASSION，128 节点；Synthetic-250，250 节点）和三种规模（小规模：5 个 UE/5 个 gNB/5 个 UPF；中、大规模均为 15/15/15，仅传输网节点数不同）。

在论文的基线可靠性要求下（URLLC：R_min=0.99，800 Mbit/s，60 毫秒；eMBB：R_min=0.9，2000 Mbit/s，100 毫秒；mMTC：R_min=0.9，1000 Mbit/s，300 毫秒），分配准确率（随时间正确分配用户的比例）在小规模下超过 90%，中规模（PASSION 拓扑）约为 98%，大规模约为 80%。在宽松要求下，三种规模的准确率均达到 99.67%-100%；在"非常严格"要求下，大规模准确率反而升至 86.67%，但作者提醒这一结果具有一定误导性，因为在该要求下大多数用户对任何切片都不可行，因此"正确"分配往往只是拒绝分配而非真正匹配——实际服务的用户数明显减少（小规模下非常严格要求时仅 5 个用户中的 2 个获得服务）。GNN 虚拟孪生的时延预测平均绝对百分比误差在小规模下为 0.607%/0.706%（训练/验证，10 次重复的平均值），中规模为 3.207%/3.260%，大规模为 2.464%/2.446%；丢包率加权均方误差在各规模下均不超过 4×10⁻⁴（大规模验证集低至 4.2×10⁻⁵）。作者指出，可靠性要求越严格，孪生预测的微小误差越容易导致切片分配结果翻转，并指出 UERANSIM 缺乏真实无线传播建模（相对于例如 OpenAirInterface）是未来工作需要改进的局限，另需将 GNN 扩展为输出逐流时延的预测标准差（而非仅均值），以支持非指数型时延分布。

## Key technical points (EN)

- E2E NDT across RAN+TN+CN, virtual twin = RouteNet-Fermi-based GNN (delay and packet loss are predicted by two separate models with different hyperparameters).
- Slice allocation as a binary ILP (maximize assigned users, subject to per-slice reliability R≥R_min, per-slice bitrate capacity, one-slice-per-user), solved by GLPK in <3 ms average.
- Testbed: UERANSIM + Mininet + Free5GC + iPerf, three TN topologies (50/128/250 nodes), three scales (5 or 15 UEs/gNBs/UPFs).
- Accuracy under baseline requirements: ~90%+ (small), ~98% (mid), ~80% (large); under "very strict" requirements, high accuracy partly reflects correctly-rejected (infeasible) users rather than more users served.
- Delay-prediction MAPE: 0.6-0.7% (small), ~3.2-3.3% (mid), ~2.4-2.5% (large); packet-loss weighted MSE ≤4×10⁻⁴ across scales.
- Future work flagged by the authors: UERANSIM lacks real wireless-propagation modeling; the GNN currently predicts only mean delay, with delay assumed exponential; the authors plan to predict the standard deviation to support non-exponential delay distributions.

## Key technical points (ZH)

- 覆盖 RAN+TN+CN 的端到端网络数字孪生，虚拟孪生为基于 RouteNet-Fermi 的 GNN（时延与丢包分别由两个独立模型预测，超参数各不相同）。
- 切片分配建模为二元整数线性规划（在满足各切片可靠性 R≥R_min、各切片带宽容量及每用户单切片约束下最大化已分配用户数），GLPK 求解平均耗时低于 3 毫秒。
- 测试平台：UERANSIM + Mininet + Free5GC + iPerf，三种传输网拓扑（50/128/250 节点），三种规模（5 或 15 个 UE/gNB/UPF）。
- 基线要求下准确率：约 90% 以上（小规模）、约 98%（中规模）、约 80%（大规模）；"非常严格"要求下的高准确率部分反映的是被正确拒绝（不可行）的用户，而非服务到更多用户。
- 时延预测平均绝对百分比误差：小规模 0.6%-0.7%，中规模约 3.2%-3.3%，大规模约 2.4%-2.5%；丢包率加权均方误差在各规模下不超过 4×10⁻⁴。
- 作者指出的未来工作：UERANSIM 缺乏真实无线传播建模；GNN 目前仅预测时延均值并假定时延服从指数分布；作者计划预测标准差以支持非指数型时延分布。

## Why it matters / what's new (EN)

Table 1 compares 13 prior works (plus the authors' own); only two of them cover RAN, TN and CN together (one model-driven, one with no implementation). The paper's contribution is a data-driven, fully integrated twin for reliability-aware slice allocation, with an E2E traffic-trace dataset and the platform configurations and evaluation scripts that the authors say will be released. It gives this KB's network-slicing coverage a concrete example of how twin-prediction error interacts with allocation accuracy as reliability requirements tighten — including the caution that high accuracy under very strict requirements can mask fewer users actually being served.

## Why it matters / what's new (ZH)

表 1 对比了 13 项已有工作（及作者自身工作）；其中只有两项同时覆盖 RAN、TN 和 CN（一项为模型驱动，一项无实现）。本文的贡献是构建一个完全整合的数据驱动孪生，用于可靠性感知的切片用户分配决策，并提供端到端流量轨迹数据集；作者称平台配置与评估脚本将会发布。它为本知识库的网络切片条目提供了一个具体案例，说明随着可靠性要求趋严，孪生预测误差如何与分配准确率相互作用——包括提醒"非常严格"要求下的高准确率可能掩盖了实际服务用户数的减少。
