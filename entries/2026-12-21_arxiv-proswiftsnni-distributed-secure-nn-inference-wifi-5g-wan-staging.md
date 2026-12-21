---
id: 2026-12-21_arxiv-proswiftsnni-distributed-secure-nn-inference-wifi-5g-wan-staging
date_published: 2026-12-13
date_found: 2026-12-21
type: academic-paper
technology: edge-ai
title_en: "ProSwiftSNNI: Memory-Aware Scheduling for Distributed Secure Neural Network Inference Under Network Constraints"
title_zh: "ProSwiftSNNI：网络约束下分布式安全神经网络推理的内存感知调度"
url: "https://arxiv.org/abs/2612.20654"
source_quality: full
topics: [secure-inference, scheduling, cross-node-staging, bandwidth-constrained-delivery, function-secret-sharing]
topic_primary: edge-orchestration
topics_secondary: [compute-offloading]
novelty_score: 3
---

## Summary (EN)
The paper (arXiv 2612.20654; the authors state acceptance at ACM SAC 2027, Gwangju, 5-9 April 2027) targets secure neural-network inference (SNNI) built on function secret sharing, where a trusted Dealer pre-generates single-use cryptographic assets, a Server runs the model, and a Client holds a private input. In a distributed deployment the Dealer and Server are on different nodes, so each request needs cross-node delivery of the Client's key share, which the paper says is gigabyte-scale.

ProSwiftSNNI is a scheduler that treats this cross-node staging as a serving-scheduling problem. It serves requests from a reserve of pre-generated assets, coordinates asset generation, delivery and online inference under storage and memory limits, and runs the underlying SNNI protocol unmodified. The authors describe it as the first memory-aware scheduler for concurrent SNNI in distributed settings (their claim, not checked).

Link: emulated, not measured over a radio. The testbed is three separate nodes on a supercomputer; the Client link is emulated as four tiers: native LAN (2.5 to 3.2 Gbit/s), and caps of 500 Mbps labelled Wi-Fi, 250 Mbps labelled 5G and 100 Mbps labelled WAN, with measured rates at 92 to 93% of each cap. The paper treats 5G as an intermediate tier because commercial throughput varies widely.

Against the MS-SHARK baseline the paper reports up to 10.5x lower average turnaround time (4.9x geometric mean), up to 2.6x higher throughput, a reserve-hit rate of 45 to 67% and up to 28.5% lower peak memory. In the bandwidth study, key-share transfer time rises from 2.1 s on LAN to 60.8 s on WAN for the Light-Dominant workload, and waiting for network bandwidth reaches 76 to 82% of turnaround on 5G and WAN tiers.

## Summary (ZH)
论文（arXiv 2612.20654；作者称已被 ACM SAC 2027 接收，2027 年 4 月 5-9 日，光州）面向基于函数秘密共享的安全神经网络推理（SNNI）：可信 Dealer 预先生成一次性密码学资产，Server 运行模型，Client 持有私有输入。在分布式部署中 Dealer 与 Server 位于不同节点，每个请求都需要跨节点传送 Client 的密钥份额，论文称其为 GB 量级。

ProSwiftSNNI 是一个调度器，把跨节点暂存视为服务调度问题：用预生成资产的储备来服务请求，在存储与内存限制下协调资产生成、传送与在线推理，并且不修改底层 SNNI 协议。作者称其为分布式环境下首个面向并发 SNNI 的内存感知调度器（其自述，未核实）。

链路：仿真，并非无线电实测。测试平台是超算上的三个独立节点；Client 链路被模拟为四档：原生 LAN（2.5 至 3.2 Gbit/s），以及带宽上限 500 Mbps（标注为 Wi-Fi）、250 Mbps（标注为 5G）和 100 Mbps（标注为 WAN），实测速率达到各上限的 92% 至 93%。论文把 5G 视为中间档，因为商用吞吐差异很大。

相对 MS-SHARK 基线，论文报告平均周转时间最多降低 10.5 倍（几何平均 4.9 倍），吞吐最多提升 2.6 倍，储备命中率 45% 至 67%，峰值内存最多降低 28.5%。带宽研究中，Light-Dominant 负载的密钥份额传输时间从 LAN 的 2.1 s 增至 WAN 的 60.8 s，在 5G 与 WAN 档中等待网络带宽占周转时间的 76% 至 82%。

## Key technical points (EN)
- Link: Client-side delivery of a gigabyte-scale key share; four emulated tiers, bandwidth caps only (500 / 250 / 100 Mbps plus native LAN). No radio, loss or latency model beyond the cap.
- Computation: FSS-based secure NN inference with a separate Dealer, Server and Client (workloads from MNIST classifiers to larger CNNs, Poisson arrivals at 0.5 and 1.0 req/s, 200 requests).
- Mechanism: reserve of pre-generated assets (order-up-to inventory policy), SJF with aging, core pinning, joint generation/delivery/inference scheduling.
- Reported: up to 10.5x lower turnaround, up to 2.6x throughput, 45 to 67% reserve-hit rate, up to 28.5% lower peak memory.
- Bandwidth sensitivity: transfer time 2.1 s (LAN) to 60.8 s (WAN) on Light-Dominant; link becomes the throughput bottleneck on the Wi-Fi, 5G and WAN tiers.

## Key technical points (ZH)
- 链路：GB 量级密钥份额的 Client 侧传送；四档模拟（500 / 250 / 100 Mbps 加原生 LAN），仅带宽上限，无射频、丢包或超出上限的时延模型。
- 计算：基于 FSS 的安全神经网络推理，Dealer、Server、Client 分处不同节点（负载从 MNIST 分类器到更大的 CNN，泊松到达 0.5 与 1.0 req/s，200 个请求）。
- 机制：预生成资产储备（补货至目标水平的库存策略）、带老化的最短作业优先、核绑定、生成/传送/推理联合调度。
- 报告结果：周转时间最多降低 10.5 倍，吞吐最多提升 2.6 倍，储备命中率 45% 至 67%，峰值内存最多降低 28.5%。
- 带宽敏感性：Light-Dominant 的传输时间从 2.1 s（LAN）增至 60.8 s（WAN）；在 Wi-Fi、5G 与 WAN 档中链路成为吞吐瓶颈。

## Why it matters / what's new (EN)
The link cost is measured in the evaluation and drives the scheduling result: on the lower tiers the Client link, not asset generation, limits throughput. The "Wi-Fi" and "5G" labels are bandwidth caps on a wired datacentre testbed, so the entry says nothing about real Wi-Fi or 5G behaviour, and the secure-inference setting means the compute split is fixed by the cryptographic protocol rather than chosen for the link. It sits at the edge of the domain for that reason.

## Why it matters / what's new (ZH)
评估中链路代价被实测并决定调度结果：在较低档位，限制吞吐的是 Client 链路而非资产生成。“Wi-Fi”与“5G”标签只是有线数据中心测试平台上的带宽上限，因此本条并不说明真实 Wi-Fi 或 5G 的表现；且安全推理场景下计算切分由密码协议固定，而非为链路而选择，因此仅处于本领域边缘。

## Images
![ProSwiftSNNI overview | ProSwiftSNNI 总体示意](https://arxiv.org/html/2612.20654v1/Images/ProSwiftvf.png)
