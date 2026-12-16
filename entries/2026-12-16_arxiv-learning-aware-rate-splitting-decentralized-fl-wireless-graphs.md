---
id: 2026-12-16_arxiv-learning-aware-rate-splitting-decentralized-fl-wireless-graphs
date_published: 2026-12-12
date_found: 2026-12-16
type: academic-paper
technology: edge-ai
title_en: "Learning-Aware Rate Splitting for Decentralized Federated Learning over Wireless Graphs"
title_zh: "无线图上去中心化联邦学习的学习感知速率分裂"
url: "https://arxiv.org/abs/2612.20297"
source_quality: full
topics: [decentralized federated learning, rate splitting, heterogeneous wireless links, consensus, block fading]
topic_primary: edge-federated-learning
novelty_score: 3
---

## Summary (EN)

The paper (arXiv cs.IT, submitted 12 Dec 2026; its comment field says it is accepted by IEEE INFOCOM 2027) studies decentralized federated learning (DFL) in which devices exchange model information over a wireless communication graph with heterogeneous links. The authors state two failure modes: multicast is throttled by the weakest receiver, while private-only transmission leaves weak neighbours with stale model coordinates and undermines consensus.

They propose a learning-aware rate splitting framework. Each device sends a common coordinate set to all scheduled neighbours and private refinements to selected receivers, with the common and private streams superposed over the same time-frequency resource; each receiver first decodes the common stream and then its private refinement. A rotating common-stream reservation guarantees bounded coordinate staleness under regular scheduling, link priorities are derived from the marginal reduction in communication error, and reversible mixing weights satisfy detailed balance with respect to the data weights so that the data-weighted network average is preserved. The convergence bound isolates optimisation, quantisation and staleness effects, and yields a stability condition coupling the residual missing fraction, the refresh interval and the graph spectral gap.

The link is simulated: each directed link follows a block-fading model with its own coherence time and bandwidth. In simulations on CIFAR-10 with ResNet-20 over a 20-device ring, the proposed scheme reaches the highest accuracy among the practical schemes and stays closest to ideal DFL, and needs 31.7% and 48.4% fewer channel uses than time-sharing to reach 65% accuracy under the 70/30 and 50/50 common/private coordinate splits respectively.

## Summary (ZH)

论文（arXiv cs.IT，2026 年 12 月 12 日提交；其评论栏注明已被 IEEE INFOCOM 2027 接收）研究去中心化联邦学习（DFL）：设备在存在异构链路的无线通信图上交换模型信息。作者指出两种失效模式：组播受最弱接收者限制，而仅私有传输会让弱邻居保留过时的模型坐标，破坏一致性。

作者提出学习感知的速率分裂框架。每个设备向所有被调度的邻居发送公共坐标集，向选定接收者发送私有细化部分，公共流与私有流在同一时频资源上叠加；接收端先译码公共流，再译码其私有细化。轮换的公共流预留在规则调度下保证坐标陈旧度有界；链路优先级由通信误差的边际降低量推导；可逆混合权重相对数据权重满足细致平衡，从而保持按数据加权的网络平均。收敛界将优化、量化和陈旧度的影响分开，并给出一个把残余缺失比例、刷新间隔和图谱隙联系起来的稳定性条件。

链路为仿真：每条有向链路遵循块衰落模型，各有自己的相干时间与带宽。在由 20 个设备组成的环形网络上用 ResNet-20 训练 CIFAR-10 的仿真中，所提方案在实用方案中精度最高，最接近理想 DFL；在 70/30 和 50/50 的公共/私有坐标划分下，达到 65% 精度所需的信道使用次数分别比时分方案少 31.7% 和 48.4%。

## Key technical points (EN)

- Link: simulated; directed wireless links with block fading, with different coherence times and bandwidths across links; weak and strong links have average SNRs of 5 and 20 dB. No over-the-air measurement.
- Setting: K=20 devices on a reciprocal ring, non-i.i.d. CIFAR-10 data, ResNet-20, 1000 rounds, 5 local steps, 16 bits per coordinate; common and private rates of 2 and 4 bits per channel use; common/private coordinate budgets of 70/30 and 50/50.
- Comparison set: ideal DFL, time-sharing (which also delivers both coordinate subsets), multicast-only and private-only. The paper reports multicast-only and private-only saturate at lower accuracy because fixed portions of the model stay stale, and time-sharing performs slightly worse than the proposed scheme.
- The paper notes that a rate-based physical layer and a per-coordinate SINR distortion cannot be used together, so the SINR enters through which coordinates are delivered, not through the accuracy of delivered ones.
- Reported efficiency: about 31.7% (70/30) and 48.4% (50/50) fewer channel uses than time-sharing at 65% accuracy.

## Key technical points (ZH)

- 链路：仿真；带块衰落的有向无线链路，各链路相干时间和带宽不同；弱链路和强链路的平均 SNR 分别为 5 dB 和 20 dB。没有空口实测。
- 设置：K=20 个设备组成互惠环、非独立同分布的 CIFAR-10 数据、ResNet-20、1000 轮、每轮 5 步本地更新、每个坐标 16 比特；公共和私有速率分别为每信道使用 2 比特和 4 比特；公共/私有坐标预算为 70/30 和 50/50。
- 对比集合：理想 DFL、时分方案（同样传递两部分坐标）、仅组播和仅私有。论文报告仅组播和仅私有因模型的固定部分保持陈旧而精度饱和在较低水平，时分方案略逊于所提方案。
- 论文指出基于速率的物理层与逐坐标 SINR 失真不能同时使用，因此 SINR 通过“哪些坐标被送达”起作用，而不是通过送达坐标的精度起作用。
- 报告的效率：在 65% 精度下，信道使用次数比时分方案少约 31.7%（70/30）和 48.4%（50/50）。

## Why it matters / what's new (EN)

The learning step and the radio scheme are designed together: which model coordinates go in the common stream and which in private streams is chosen from their effect on consensus and communication error, not from channel quality alone. The evidence is simulated links and a standard image-classification benchmark, so the numbers are channel-use savings in simulation rather than measured wireless results. The paper's own comment field records INFOCOM 2027 acceptance. The setting is serverless: devices aggregate by exchanging models with graph neighbours rather than through a parameter server.

## Why it matters / what's new (ZH)

学习步骤与无线传输方案是一起设计的：哪些模型坐标放入公共流、哪些放入私有流，依据的是它们对一致性和通信误差的影响，而不只是信道质量。证据为仿真链路和标准图像分类基准，因此数字是仿真中的信道使用节省，而不是无线实测结果。论文自己的评论栏记录了 INFOCOM 2027 接收。该设定无服务器：设备通过与图中邻居交换模型来聚合，而不经过参数服务器。

## Images

![Wireless DFL under heterogeneous link conditions: strong vs weak links and stale coordinates | 异构链路条件下的无线 DFL：强弱链路与过时坐标](https://arxiv.org/html/2612.20297v1/x1.png)
