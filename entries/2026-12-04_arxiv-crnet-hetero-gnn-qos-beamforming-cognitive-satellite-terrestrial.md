---
id: 2026-12-04_arxiv-crnet-hetero-gnn-qos-beamforming-cognitive-satellite-terrestrial
date_published: 2026-12-01
date_found: 2026-12-04
type: academic-paper
technology: satellite
title_en: "Heterogeneous GNN-Enabled QoS-Aware Transmit Design for Cognitive Satellite-Terrestrial Networks"
title_zh: "面向认知星地网络的异构图神经网络 QoS 感知发射设计"
url: "https://arxiv.org/abs/2612.00748"
source_quality: partial
topics: [cognitive satellite-terrestrial network, GEO, mmWave, beamforming, GNN, TransformerConv, QoS, spectrum sharing]
topic_primary: sat-ai
topics_secondary: [ngso-regulation]
novelty_score: 3
cover: "https://arxiv.org/html/2612.00748v1/graphconstruct.png"
cover_kind: figure
---

## Summary (EN)

Ruiyang Xiang, Yang Lu, Wei Chen (Beijing Jiaotong University) and Zhiguo Ding (Nanyang Technological University) study QoS-constrained sum-rate maximization for beamforming in a cognitive satellite-terrestrial network (CSTN). A GEO satellite with a multi-feed reflector generates N_P spot beams for M primary users (PUs), while an N_S-antenna terrestrial base station serves N secondary users (SUs) in the same mmWave band under a cognitive-radio framework. The satellite channel uses free-space path loss, rain attenuation and a Bessel-function beam gain; the terrestrial channel is a UPA multipath mmWave model. The problem maximizes the PU plus SU sum rate subject to per-user rate thresholds and power budgets.

The proposed CRNet represents PUs and SUs as a heterogeneous graph with two node types and four edge relations (P-to-S, S-to-P, P-to-P, S-to-S), using regularized zero-forcing (RZF)-based interference features on edges, node- and edge-aware TransformerConv layers, a structured beamforming generator that satisfies the power constraints by construction, adaptive-penalty unsupervised training, and a test-time power refinement that is selected when it is QoS-feasible and either the original output is infeasible or the refined sum rate is higher. Note: this entry was written from the paper's HTML up to its experimental section VII-C; the later ablations (loss function, refinement, scalability) and the conclusion were not read.

## Summary (ZH)

北京交通大学的 Ruiyang Xiang、Yang Lu、Wei Chen 与南洋理工大学的 Zhiguo Ding 研究认知星地网络（CSTN）中带 QoS 约束的和速率最大化波束赋形。GEO 卫星通过多馈源反射面为 M 个主用户（PU）生成 N_P 个点波束，同时配备 N_S 根天线的地面基站在同一毫米波频段按认知无线电框架服务 N 个次用户（SU）。卫星信道包含自由空间路径损耗、雨衰和基于贝塞尔函数的波束增益；地面信道为 UPA 多径毫米波模型。问题在每用户速率门限和功率预算下最大化 PU 与 SU 的和速率。

所提出的 CRNet 把 PU 和 SU 表示为含两类节点、四种边关系（P 到 S、S 到 P、P 到 P、S 到 S）的异构图，边上使用基于正则化迫零（RZF）的干扰特征，并采用节点与边感知的 TransformerConv、天然满足功率约束的结构化波束赋形生成器、自适应惩罚的无监督训练，以及测试阶段功率优化：当优化结果满足 QoS 且原输出不可行或优化后和速率更高时才被采用。说明：本条依据论文 HTML 读至实验部分 VII-C；后续的消融实验（损失函数、优化、可扩展性）和结论部分未读取。

## Key technical points (EN)

- **Graph:** loop-free complete directed graph with K = N + M nodes; node features are a one-hot type plus real/imaginary parts of satellite and BS channel vectors; edge features are a 2-dimensional log-ratio of interference leakage to noise and to desired-signal power under RZF beamforming.
- **Architecture:** shared node encoder, L = 2 TransformerConv layers with H = 4 heads and width 64; beams split into a power term and a unit-norm direction term, with a softmax power-sharing term (T = 0.5) and a sigmoid budget-utilization term.
- **Training:** loss is sum rate minus adaptive linear penalties on worst-case and mean normalized rate deficits plus a quadratic penalty; AdamW, learning rate 1e-3, 200 epochs maximum, 20,000 generated samples per scenario (12,000 for training, 2,000 validation, 6,000 test) plus a 1,000-sample holdout.
- **Scenarios (rate threshold 1 bit/s/Hz):** four configurations from (N_P, N_S) = (2, 2) with 2 PUs and 1 SU, up to (8, 16) with 4 PUs and 4 SUs; PU power budgets 40-120 kW, SU budgets 1-4 W.
- **Results (CRNet / SCA / RZF):** feasibility 71.07 / 72.40 / 31.20% in scenario 1, 76.80 / 88.60 / 2.80% in scenario 2, and 100% for CRNet in scenarios 3 and 4. Sum rate in scenario 1 is 6.452 versus 7.097 for SCA (about 9% lower) and in scenario 4 32.369 versus 33.737 (about 4% lower). Inference takes about 8 ms against 2.0 s for SCA in scenario 1 and 26.4 s in scenario 2.
- **Ablations seen:** without structured beamforming feasibility falls to 8.30% (scenario 1) and 0.00% (scenarios 2 and 4); removing edge features drops feasibility by about 5.6 points (scenario 1) and 6.6 points (scenario 2); Het-GINE gives slightly higher feasible sum rate than CRNet (6.499 vs 6.474 in scenario 1) while CRNet has higher feasibility.
- **Observation in the text:** RZF's higher sum rates in scenarios 1 and 2 are averaged over far fewer feasible samples.

## Key technical points (ZH)

- **图结构：** 无自环的完全有向图，节点数 K = N + M；节点特征为类型独热编码加卫星与基站信道向量的实部/虚部；边特征为在 RZF 波束赋形下干扰泄漏相对噪声和相对期望信号功率的二维对数比。
- **架构：** 共享节点编码器，L = 2 层 TransformerConv、H = 4 个头、宽度 64；每个波束分解为功率项和单位范数方向项，并带有 softmax 功率分配项（T = 0.5）与 sigmoid 预算利用项。
- **训练：** 损失为和速率减去针对最差与平均归一化速率缺口的自适应线性惩罚，再减去二次惩罚；AdamW，学习率 1e-3，最多 200 轮，每个场景生成 20,000 个样本（12,000 训练、2,000 验证、6,000 测试），另有 1,000 个留出样本。
- **场景（速率门限 1 bit/s/Hz）：** 四种配置，从 (N_P, N_S) = (2, 2)、2 个 PU 和 1 个 SU，到 (8, 16)、4 个 PU 和 4 个 SU；PU 功率预算 40-120 kW，SU 预算 1-4 W。
- **结果（CRNet / SCA / RZF）：** 场景 1 可行率 71.07 / 72.40 / 31.20%，场景 2 为 76.80 / 88.60 / 2.80%，场景 3、4 中 CRNet 均为 100%。场景 1 的和速率为 6.452，SCA 为 7.097（低约 9%）；场景 4 为 32.369 对 33.737（低约 4%）。推理约 8 ms，而 SCA 在场景 1 为 2.0 s、场景 2 为 26.4 s。
- **已见消融：** 去掉结构化波束赋形后可行率降至 8.30%（场景 1）和 0.00%（场景 2、4）；去掉边特征使可行率在场景 1 下降约 5.6 个百分点、场景 2 下降约 6.6 个百分点；Het-GINE 的可行和速率略高于 CRNet（场景 1 为 6.499 对 6.474），而 CRNet 的可行率更高。
- **文中观察：** 场景 1、2 中 RZF 较高的和速率是在可行样本少得多的情况下取平均的结果。

## Why it matters / what's new (EN)

The KB's satellite beamforming and resource-allocation entries concentrate on LEO and NTN scheduling; this one is a GEO satellite sharing an mmWave band with a terrestrial base station, solved with a learned beamformer that trades some sum rate for a inference time about 250x (scenario 1) to 3,200x (scenario 2) shorter than SCA while mostly keeping QoS feasibility. The scenarios use PU power budgets of 40-120 kW and a single simulated channel model, and the paper reports CRNet below SCA in feasibility in scenarios 1 and 2, so the learned design does not match the iterative solver everywhere.

## Why it matters / what's new (ZH)

知识库中的卫星波束赋形与资源分配条目多集中于低轨与 NTN 调度；本条是 GEO 卫星与地面基站共享毫米波频段的场景，用学习型波束赋形器求解，在以部分和速率换取推理时间比 SCA 短约 250 倍（场景 1）至 3,200 倍（场景 2）的同时，大体保持 QoS 可行性。场景中 PU 功率预算为 40-120 kW，且仅有单一仿真信道模型；论文还报告在场景 1 和 2 中 CRNet 的可行率低于 SCA，因此学习型设计并非处处与迭代求解器持平。

## Images

None.
