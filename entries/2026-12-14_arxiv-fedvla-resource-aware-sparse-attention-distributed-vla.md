---
id: 2026-12-14_arxiv-fedvla-resource-aware-sparse-attention-distributed-vla
date_published: 2026-12-10
date_found: 2026-12-14
type: academic-paper
technology: edge-ai
title_en: "FedVLA: Resource-Aware Sparse Attention for VLA Inference over Distributed Networks"
title_zh: "FedVLA：面向分布式网络的视觉-语言-动作推理资源感知稀疏注意力"
url: "https://arxiv.org/abs/2612.16070"
source_quality: full
topics: [split-inference, VLA, embodied-AI, KV-cache]
topic_primary: compute-offloading
topics_secondary: [edge-federated-learning]
novelty_score: 3
---

## Summary (EN)
This paper addresses distributed collaborative inference for vision-language-action (VLA) models — the embodied-intelligence models that map visual observations and language instructions to robot actions — across multiple networked clients with heterogeneous local observations (e.g. autonomous vehicles, robots, roadside units, each seeing a different part of the environment). Prior work exchanges intermediate key-value (KV) attention representations between clients so each can incorporate cross-client context without centralizing raw observations, but full cross-client KV exchange is communication-intensive (VLA models carry many visual tokens) and ignores that useful cross-client context is receiver-dependent: different clients need different subsets of another client's KV representations.

FedVLA replaces full KV exchange with receiver-specific sparse KV exchange, where each sender transmits only selected token-level KV representations to each receiver. The design derives an attention-approximation error bound to characterize output distortion from sparse exchange, builds receiver-specific KV relevance scores, folds them into a redundancy-aware submodular utility, and solves a heterogeneity-aware sparse KV projection problem to produce resource-feasible exchange decisions under per-client communication, computation, and memory budgets. The evaluation uses OpenVLA-7B on the LIBERO benchmark suites (Spatial, Object, Goal, Long) across 2–20 clients on NVIDIA RTX 4090 servers, with link bandwidth sampled from {5, 20, 80} Mbps per client link and total KV communication budget capped at 0.50× full exchange. At 20 clients, FedVLA reduces all-query attention output error by 13.7%–55.5% versus four baselines (Relevance Top-K, SAGE-KV, LaProx, Uniform Top-K) and action-query output error by 11.6%–50.4%, while using only 29.1% of the communication, 38.7% of the computation, and 55.9% of the peak memory of full KV exchange at the same client count, and having 5.6%–6.3% lower end-to-end latency than the compared sparse baselines.

## Summary (ZH)
本文研究面向视觉-语言-动作（VLA）模型的分布式协同推理问题——VLA 是将视觉观测与语言指令映射为机器人动作的具身智能模型——涉及多个具有异构本地观测的联网客户端（如自动驾驶车辆、机器人、路侧单元，各自观察环境的不同部分）。此前工作通过在客户端之间交换注意力机制的中间键值（KV）表示，使每个客户端无需集中原始观测即可融入跨客户端上下文，但完整的跨客户端 KV 交换通信开销巨大（VLA 模型包含大量视觉 token），且忽略了跨客户端上下文的有用性是"接收端相关"的：不同客户端需要另一客户端 KV 表示中的不同子集。

FedVLA 用接收端专属的稀疏 KV 交换取代完整 KV 交换：每个发送端仅向每个接收端发送经筛选的 token 级 KV 表示。该设计推导出注意力近似误差界以刻画稀疏交换导致的输出失真，构建接收端专属的 KV 相关性分数，将其纳入考虑冗余度的子模效用函数，并求解一个异构感知的稀疏 KV 投影问题，在各客户端通信、计算与内存预算约束下给出资源可行的交换决策。实验在 OpenVLA-7B 模型上基于 LIBERO 基准套件（Spatial、Object、Goal、Long）进行，客户端数量为 2 至 20，运行于 NVIDIA RTX 4090 服务器，每条客户端链路的带宽从 {5, 20, 80} Mbps 中采样，KV 通信总预算上限设为完整交换的 0.50 倍。在 20 个客户端时，相较四种基线方法（Relevance Top-K、SAGE-KV、LaProx、Uniform Top-K），FedVLA 将全查询注意力输出误差降低 13.7%–55.5%，动作查询输出误差降低 11.6%–50.4%，同等客户端数下通信量仅为完整 KV 交换的 29.1%，计算量 38.7%，峰值内存 55.9%，端到端时延比所对比的稀疏基线低 5.6%–6.3%。

## Key technical points (EN)
- Distributed VLA inference across heterogeneous clients (vehicles, robots, roadside units) via receiver-specific sparse KV representation exchange instead of full exchange.
- Attention-approximation error bound drives receiver-specific KV relevance modeling and a redundancy-aware submodular selection utility.
- Heterogeneity-aware sparse KV projection algorithm yields resource-feasible exchange decisions under per-client communication/computation/memory budgets.
- Evaluation: OpenVLA-7B on LIBERO (Spatial/Object/Goal/Long), 2–20 clients, RTX 4090 servers.
- Link bandwidth explicitly sampled from {5, 20, 80} Mbps; KV communication budget capped at 0.50× full exchange.
- At 20 clients: 13.7%–55.5% lower all-query attention output error, 11.6%–50.4% lower action-query error vs. four baselines.
- Uses 29.1% communication / 38.7% computation / 55.9% peak memory of full exchange at 20 clients; end-to-end latency 5.6%–6.3% lower than the compared sparse baselines.

## Key technical points (ZH)
- 面向异构客户端（车辆、机器人、路侧单元）的分布式 VLA 推理，采用接收端专属的稀疏 KV 表示交换取代完整交换。
- 注意力近似误差界驱动接收端专属的 KV 相关性建模，并构建考虑冗余度的子模选择效用函数。
- 异构感知的稀疏 KV 投影算法在各客户端通信/计算/内存预算约束下给出资源可行的交换决策。
- 评测设置：在 LIBERO（Spatial/Object/Goal/Long）基准上使用 OpenVLA-7B，2–20 个客户端，运行于 RTX 4090 服务器。
- 链路带宽显式地从 {5, 20, 80} Mbps 中采样；KV 通信总预算上限为完整交换的 0.50 倍。
- 在 20 个客户端时，相较四种基线，全查询注意力输出误差降低 13.7%–55.5%，动作查询误差降低 11.6%–50.4%。
- 在 20 个客户端时通信量仅为完整交换的 29.1%、计算量 38.7%、峰值内存 55.9%；端到端时延比所对比的稀疏基线低 5.6%–6.3%。

## Why it matters / what's new (EN)
Existing split/collaborative-inference entries in this KB mostly cover single sender–receiver pairs or horizontal model partitioning. FedVLA extends the pattern to multi-client, receiver-specific KV exchange for embodied VLA models — a setting (robot fleets, roadside units) where link bandwidth is explicitly varied (5–80 Mbps) as a design constraint, and where the paper distinguishes "resource-aware" (what to send under a budget) from the purely accuracy-driven KV-compression baselines (SAGE-KV, LaProx) it benchmarks against.

## Why it matters / what's new (ZH)
知识库中现有的拆分/协同推理条目大多覆盖单一发送-接收对或横向模型划分场景。FedVLA 将该模式扩展到面向具身 VLA 模型的多客户端、接收端专属 KV 交换场景（如机器人集群、路侧单元），其中链路带宽（5–80 Mbps）被显式设为设计约束变量；论文还明确区分了"资源感知"（在预算约束下决定发送什么）与其所对比的纯精度驱动 KV 压缩基线方法（SAGE-KV、LaProx）。

## Images
![FedVLA frame and process overview | FedVLA 框架与流程概览](https://arxiv.org/html/2612.16070v1/frame.png)
