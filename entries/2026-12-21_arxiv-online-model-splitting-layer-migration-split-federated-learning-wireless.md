---
id: 2026-12-21_arxiv-online-model-splitting-layer-migration-split-federated-learning-wireless
date_published: 2026-12-17
date_found: 2026-12-21
type: academic-paper
technology: edge-ai
title_en: "Online Model Splitting and Layer Migration for Split Federated Learning in Wireless Networks"
title_zh: "无线网络中拆分联邦学习的在线模型切分与层迁移"
url: "https://arxiv.org/abs/2612.27874"
source_quality: full
topics: [split-federated-learning, cut-layer-selection, layer-migration, lyapunov-control, wireless-federated-learning]
topic_primary: edge-federated-learning
topics_secondary: [compute-offloading]
novelty_score: 3
---

## Summary (EN)
The paper (arXiv 2612.27874; Zhuoyi Zhao, Yanan Ma, Tao Li and Xianhao Chen (corresponding); Zhao, Li and Chen are with The University of Hong Kong, Ma with City University of Hong Kong) studies split federated learning (SFL) over time-varying wireless links, where each client runs the first layers of a model and the server runs the rest. The cut layer is chosen per client at every local training step. Changing it moves layers between client and server (layer migration), which costs communication and leaves inconsistent copies of the shared server layers.

The authors derive a convergence bound that captures dynamic, client-specific cut-layer decisions through a layer-wise "age of disagreement", then design a Lyapunov drift-plus-penalty controller and a low-complexity grouped greedy solver under long-term per-client communication-computing budgets. They state sublinear convergence with vanishing constraint violation.

Link: simulated. Per-bit uplink/downlink costs are a client-specific scale (1,500 to 4,500) times a two-state Markov factor Z in {0.05, 4.8} (mean 1), standing in for time-varying channel-dependent cost; no real radio is used. Experiments use 10 clients with ResNet-50 and VGG-16 on CIFAR-10 and CIFAR-100, i.i.d. and Dirichlet(0.5) non-i.i.d. The paper reports test-accuracy gains of 1.18 to 5.64 percentage points over the strongest baseline over the final 10 evaluations in the non-i.i.d. case (0.84 to 2.51 in the i.i.d. case), and shallower average cut layers than the baselines.

## Summary (ZH)
论文（arXiv 2612.27874；作者 Zhuoyi Zhao、Yanan Ma、Tao Li 和 Xianhao Chen（通讯作者），其中 Zhao、Li、Chen 来自香港大学，Ma 来自香港城市大学）研究时变无线链路上的拆分联邦学习（SFL）：每个客户端运行模型前几层，服务器运行其余各层，切分层按客户端、在每个本地训练步选择。改变切分层会在客户端与服务器之间迁移层（层迁移），带来通信开销，并使共享服务器层出现不一致的副本。

作者通过逐层“分歧年龄”推导出可刻画动态、客户端特定切分决策的收敛界，并在长期的每客户端通信-计算预算下设计李雅普诺夫漂移加惩罚控制器与低复杂度的分组贪心求解器，称其具有次线性收敛且约束违反趋于零。

链路：仿真。每客户端上下行单比特代价为客户端特定尺度（1500 至 4500）乘以两状态马尔可夫因子 Z∈{0.05, 4.8}（均值为 1），用来代表随信道变化的代价，未使用真实无线电。实验为 10 个客户端，在 CIFAR-10 与 CIFAR-100 上训练 ResNet-50 和 VGG-16，数据为 i.i.d. 与 Dirichlet(0.5) 非 i.i.d.。论文报告：非 i.i.d. 情形下最后 10 次评测的测试准确率比最强基线高 1.18 至 5.64 个百分点（i.i.d. 情形为 0.84 至 2.51），平均切分层也比基线更浅。

## Key technical points (EN)
- Link: client-server wireless links, simulated as a per-bit uplink/downlink cost equal to a client-specific scale times a per-client two-state Markov factor.
- Decision: per-client cut layer at every local step; moved layers are uploaded or downloaded (layer migration).
- Analysis: convergence bound with layer-wise ages of disagreement.
- Controller: Lyapunov drift-plus-penalty plus grouped greedy solver, long-term per-client budgets.
- Setup: 10 clients, ResNet-50 / VGG-16, CIFAR-10 / CIFAR-100, i.i.d. and Dirichlet 0.5.
- Reported: up to 5.64 percentage points over the strongest baseline (non-i.i.d., ResNet-50, CIFAR-10); shallower mean cut layers (11.18 vs 22.77 to 43.00 for ResNet-50).

## Key technical points (ZH)
- 链路：客户端与服务器之间的无线链路，上下行单比特代价仿真为客户端特定尺度乘以每客户端两状态马尔可夫因子。
- 决策：每个本地步按客户端选择切分层；被移动的层需上传或下载（层迁移）。
- 分析：基于逐层分歧年龄的收敛界。
- 控制器：李雅普诺夫漂移加惩罚加分组贪心求解器，长期每客户端预算。
- 设置：10 个客户端，ResNet-50 / VGG-16，CIFAR-10 / CIFAR-100，i.i.d. 与 Dirichlet 0.5。
- 报告结果：比最强基线最高高 5.64 个百分点（非 i.i.d.、ResNet-50、CIFAR-10）；平均切分层更浅（ResNet-50 为 11.18，基线为 22.77 至 43.00）。

## Why it matters / what's new (EN)
The compute split itself (which layers run where) is chosen online in response to the cost of the wireless link, and the cost of moving layers when the split changes is part of the analysis. The authors say prior convergence analyses do not cover both heterogeneous and dynamically reconfigured cut layers; this is their own positioning. Results are simulated with an abstract two-state link cost, not a measured or protocol-level wireless model.

## Why it matters / what's new (ZH)
计算切分本身（哪些层在哪里运行）随无线链路代价在线选择，改变切分时迁移层的代价也纳入了分析。作者称此前的收敛分析未同时覆盖异构且动态重配置的切分层，这是其自身定位。结果为仿真，采用抽象的两状态链路代价，而非实测或协议级无线模型。

## Images
None.
