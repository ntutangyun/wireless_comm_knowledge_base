---
id: 2026-12-09_arxiv-federated-learning-distributed-beamforming-multi-leo-statistical-csi-vfl-hfl
date_published: 2026-12-07
date_found: 2026-12-09
type: academic-paper
technology: satellite
title_en: "Federated Learning Strategies for Scalable Distributed Beamforming in LEO Satellite Networks"
title_zh: "面向低轨卫星网络可扩展分布式波束赋形的联邦学习策略"
url: "https://arxiv.org/abs/2612.11023"
source_quality: full
topics: [LEO, hybrid beamforming, statistical CSI, federated learning, VFL, HFL, cooperative satellites, inter-satellite links, WMMSE]
topic_primary: sat-ai
topics_secondary: [leo-constellations]
novelty_score: 3
cover: "https://arxiv.org/html/2612.11023v1/SYSTEM_MODEL_FIGURE.png"
cover_kind: figure
---

## Summary (EN)

Ali Hanif, Nour Kouzayha, Hesham ElSawy and Tareq Y. Al-Naffouri (KAUST and Queen's University) study hybrid beamforming for cooperative multi-LEO satellite networks using statistical channel state information (sCSI) only. They argue that instantaneous CSI (iCSI) is hard to obtain in LEO links because of severe attenuation, long propagation delay and short coherence time, and that existing deep-learning LEO beamformers depend on iCSI prediction and centralized processing.

The first scheme is a centralized, CNN-based design. Analog beamformers are built locally from the satellite-user geometry, and a CNN directly outputs the digital beamformers from the analog beamformers and sCSI, so no iCSI acquisition, channel prediction or iterative online optimization is needed. The authors note that this moves the learned variables from the antenna domain to the RF-chain domain.

The centralized design is then extended in two federated ways. In vertical FL (VFL) each satellite trains its own CNN against a globally evaluated sum-rate objective computed by a central node during offline training, after which every satellite generates its beamformer by local inference. In horizontal FL (HFL) each satellite trains a local copy of a shared model with a locally computable loss, and only model parameters are aggregated at a central node with FedAvg. That loss adds an interference-leakage-to-noise regularizer (ILNR) that penalizes leakage toward non-served users, so no CSI or beamforming variables are exchanged.

Evaluation is by simulation: satellites and users are drawn from Poisson point processes on spherical surfaces; Table I gives 10 satellites with 16x16 arrays and 40 users (Fig. 7 sweeps 2 to 10 satellites), 500 km altitude, a 12.7 GHz Ku-band carrier and per-satellite power budgets of 45-60 dBm, with ITU-based atmospheric absorption and a tropospheric scintillation model. Each learned scheme uses 10,000 scenarios split 75/15/10% into training, validation and test. Benchmarks are centralized WMMSE, WMMSE-Ring and WMMSE-Star, an iCSI-prediction DL approach, MRT, ZF and single-satellite-service baselines. The results are shown as curves only, without tabulated sum-rate values. The paper reports that centralized DL reaches sum rate similar to centralized WMMSE; VFL and HFL come close to the centralized approaches and are comparable to WMMSE-Ring/Star; and all cooperative schemes beat single-satellite service. HFL keeps a small performance gap to centralized solutions.

## Summary (ZH)

KAUST 与女王大学的 Ali Hanif、Nour Kouzayha、Hesham ElSawy 和 Tareq Y. Al-Naffouri 研究仅依赖统计信道状态信息（sCSI）的多低轨卫星协作混合波束赋形。他们指出，低轨链路因严重衰减、长传播时延和短相干时间而难以获得瞬时 CSI（iCSI），而现有基于深度学习的低轨波束赋形方法依赖 iCSI 预测和集中式处理。

第一种方案是集中式 CNN 设计：模拟波束赋形器由卫星-用户几何关系在本地构造，CNN 由模拟波束赋形器和 sCSI 直接输出数字波束赋形器，无需 iCSI 获取、信道预测或迭代在线优化。作者指出，这使需学习的变量从天线域降到射频链域。

随后将集中式设计以两种联邦方式扩展。纵向联邦学习（VFL）中，每颗卫星训练自己的 CNN，离线训练时由中心节点计算全局和速率目标，训练完成后各卫星通过本地推理生成波束赋形器。横向联邦学习（HFL）中，各卫星以本地可计算的损失训练共享模型的本地副本，中心节点仅用 FedAvg 聚合模型参数；该损失加入干扰泄漏噪声比正则项（ILNR），惩罚对非服务用户的泄漏，因此无需交换 CSI 或波束赋形变量。

评估基于仿真：卫星与用户按球面泊松点过程生成；表 I 给出 10 颗卫星（16x16 阵列）、40 个用户（图 7 在 2 至 10 颗卫星间扫描）、500 km 轨道高度、12.7 GHz Ku 频段载波和每星 45-60 dBm 功率预算，并采用基于 ITU 的大气吸收与对流层闪烁模型。每个学习方案使用 10,000 个场景，按 75/15/10% 划分训练、验证和测试。基准包括集中式 WMMSE、WMMSE-Ring、WMMSE-Star、基于 iCSI 预测的深度学习方法、MRT、ZF 以及单星服务基线。结果仅以曲线给出，没有列表数值。论文报告：集中式深度学习的和速率与集中式 WMMSE 相近；VFL 和 HFL 接近集中式方法，与 WMMSE-Ring/Star 相当；所有协作方案均优于单星服务；HFL 与集中式方案之间保留小幅性能差距。

## Key technical points (EN)

- **Inputs:** sCSI plus geometry-built analog beamformers; the CNN learns only the digital beamformers (RF-chain dimension).
- **VFL:** per-satellite CNNs trained with a global sum-rate objective evaluated at a central node; fully local inference, no inter-satellite link (ISL) exchange during online beamforming. Offline training exchanges sample-level intermediate representations.
- **HFL:** FedAvg over model parameters only; local loss with the ILNR term. Ablation "HFL w/o ILNR" in an interference-dominated scenario shows the ILNR improves sum rate, more so at higher power.
- **Complexity:** the paper states the proposed learning schemes scale linearly in online complexity while the WMMSE benchmarks scale cubically; HFL has lower offline training communication overhead than VFL, and its overhead is independent of the number of antennas.
- **Requirements:** VFL needs the location of served users at each satellite; HFL with interference-aware training needs locations of served and non-served users.
- **Limits:** results are simulation-only; HFL retains a small gap to centralized designs.

## Key technical points (ZH)

- **输入：** sCSI 与由几何关系构造的模拟波束赋形器；CNN 只学习数字波束赋形器（射频链维度）。
- **VFL：** 各卫星 CNN 由中心节点评估的全局和速率目标训练；在线波束赋形完全本地推理，无星间链路（ISL）交换；离线训练交换样本级中间表示。
- **HFL：** 仅对模型参数做 FedAvg；本地损失含 ILNR 项。在干扰主导场景下去掉 ILNR 的消融（HFL w/o ILNR）表明 ILNR 提升和速率，功率越高越明显。
- **复杂度：** 论文称所提学习方案的在线复杂度随规模线性增长，而 WMMSE 基准为立方增长；HFL 的离线训练通信开销低于 VFL，且与天线数无关。
- **需求：** VFL 每星需要所服务用户的位置；带干扰感知训练的 HFL 需要服务与非服务用户的位置。
- **局限：** 结果仅来自仿真；HFL 与集中式设计之间保留小幅差距。

## Why it matters / what's new (EN)

The paper's argument is that cooperative multi-LEO beamforming can avoid both iCSI acquisition and a central optimizer by training small per-satellite models, with the federated variants trading a little performance for no online ISL signaling. In this KB it sits next to the on-board AI entries under sat-ai, as a beamforming-design (not on-board inference hardware) case.

## Why it matters / what's new (ZH)

论文的论点是：通过训练每星小模型，多低轨协作波束赋形既不需要 iCSI 获取，也不需要中心优化器；联邦变体以少量性能换取在线无需 ISL 信令。在本知识库中，它与 sat-ai 下的星上 AI 条目并列，属于波束赋形设计案例，而非星上推理硬件。
