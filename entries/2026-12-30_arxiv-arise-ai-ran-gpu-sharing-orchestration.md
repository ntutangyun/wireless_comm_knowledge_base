---
id: 2026-12-30_arxiv-arise-ai-ran-gpu-sharing-orchestration
date_published: 2026-12-29
date_found: 2026-12-30
type: academic-paper
technology: cellular
title_en: "ARISE: AI-RAN Infrastructure Sharing and Elastic Orchestration"
title_zh: "ARISE：AI-RAN 基础设施共享与弹性编排"
url: "https://arxiv.org/abs/2612.47152"
source_quality: full
topics: [AI-RAN, GPU-sharing, MIG, O-RAN, Kubernetes, energy-efficiency]
topic_primary: cellular-ai
topics_secondary: [open-ran]
novelty_score: 4
cover: "https://arxiv.org/html/2612.47152v1/arise_architecture9.png"
cover_kind: figure
---

## Summary (EN)
Niloofar Mohamadi, Reshma Prasad, Alessandro Vacca, Stefano Maxenti, Salvatore D'Oro, Leonardo Bonati, Antonio Capone, Michele Polese and Tommaso Melodia (zTouch Networks, Northeastern University and Politecnico di Milano) address how a base-station GPU can be shared between RAN processing and AI workloads. In their testbed example, launching an LLM on the same GPU partition as a GPU-accelerated gNB crashes the RAN, while placing it in a separate hardware partition keeps the two apart but leaves much of the RAN partition's memory unused.

ARISE works at three layers. An orchestrator manages the lifecycle of RAN and AI workloads across edge clusters. A sharing mechanism creates NVIDIA MIG Compute Instances dynamically (through an extension of NVIDIA's Kubernetes DRA plugin), so that workloads get isolated compute units while selected instances share the memory of one GPU partition. A placement algorithm, a hybrid solver that the authors compare with an exact Gurobi optimum, places workloads to minimize energy by keeping fewer servers active.

The prototype is a multi-node GPU cluster integrated with a private 5G testbed that has commercial radio units and smartphones. The GPU-sharing tests ran on a single GH200 server with RAN load from 16 emulated UEs: the authors report that a co-located LLM gets a 6.3 times larger KV cache and sustains 64 concurrent inference users where baseline MIG sharing saturates beyond 16, with a 4 times larger context window and no degradation of RAN performance. In a separate three-scenario test on the prototype, power consumption falls by 28-44% relative to the Kubernetes MostAllocated scheduler. In simulation, the number of active servers drops by 13-76% relative to an always-on deployment, depending on the load.

## Summary (ZH)
Niloofar Mohamadi、Reshma Prasad、Alessandro Vacca、Stefano Maxenti、Salvatore D'Oro、Leonardo Bonati、Antonio Capone、Michele Polese 与 Tommaso Melodia（zTouch Networks、美国东北大学、米兰理工大学）研究如何让基站 GPU 同时承载 RAN 处理与 AI 业务。在他们的测试台示例中，把 LLM 启动在 GPU 加速 gNB 所在的同一分区上会导致 RAN 崩溃；放到另一个硬件分区虽然实现了隔离，但 RAN 分区的大量显存闲置。

ARISE 覆盖三个层次。编排器管理跨边缘集群的 RAN 与 AI 负载全生命周期；共享机制通过扩展 NVIDIA 的 Kubernetes DRA 插件动态创建 MIG Compute Instance，使各负载获得隔离的计算单元，同时让指定实例共享同一 GPU 分区的显存；放置算法是一个混合求解器（作者将其与 Gurobi 最优解比较），通过减少活跃服务器数量来降低能耗。

原型为多节点 GPU 集群，并接入带商用射频单元与智能手机的私有 5G 测试网。GPU 共享实验在单台 GH200 服务器上进行，RAN 负载由 16 个仿真 UE 产生：作者报告，同机部署的 LLM 获得 6.3 倍的 KV 缓存，可支撑 64 个并发推理用户（基线 MIG 共享超过 16 个即饱和），上下文窗口扩大 4 倍且 RAN 性能不下降。在原型上另做的三个场景测试中，相对 Kubernetes 的 MostAllocated 调度器，功耗降低 28–44%。仿真中，相对常开部署，活跃服务器数量按负载高低减少 13–76%。

## Key technical points (EN)
- GPU sharing uses MIG Compute Instances: dedicated streaming multiprocessors per instance, shared memory within one GPU Instance.
- Testbed motivation: an OpenAirInterface / NVIDIA Aerial gNB on a 3g.48gb partition uses 15 GiB of the 48 GiB to deliver 1.2 Gbps end-to-end throughput.
- Context window: 32K tokens against 8K with classic MIG sharing.
- The hybrid placement solver averages an optimality gap of about 5.3% (worst case 10.67%) where Gurobi reaches optimality, and in the densest scenario cuts solve time from over 300 s to about 14 s.
- Server-reduction results come from simulation; the power and LLM results come from the prototype.

## Key technical points (ZH)
- GPU 共享基于 MIG Compute Instance：每个实例独占流处理器，同一 GPU Instance 内共享显存。
- 测试台动机实验：运行在 3g.48gb 分区上的 OpenAirInterface / NVIDIA Aerial gNB 仅用 48 GiB 中的 15 GiB 即可达到 1.2 Gbps 端到端吞吐。
- 上下文窗口：32K token，对比传统 MIG 共享的 8K。
- 在 Gurobi 可求得最优解的场景中，混合放置求解器的平均最优性差距约 5.3%（最差 10.67%）；在最密集场景中求解时间由 300 s 以上降至约 14 s。
- 服务器缩减数据来自仿真；功耗与 LLM 数据来自原型系统。

## Why it matters / what's new (EN)
An earlier KB entry measured how much GPU capacity is left spare at AI-RAN cell sites (2026-10-12_arxiv-weaver-ai-ran-gpu-sharing-fm-training). ARISE addresses a different question: how to hand part of that capacity to inference workloads while keeping compute isolation for the RAN, and how to place both kinds of workload across a cluster.

## Why it matters / what's new (ZH)
本库此前有条目测量过 AI-RAN 站点的 GPU 闲置容量（2026-10-12_arxiv-weaver-ai-ran-gpu-sharing-fm-training）。ARISE 回答的是另一个问题：如何在保持 RAN 计算隔离的前提下把部分容量交给推理业务，以及如何在集群中放置两类负载。

## Images
![ARISE architecture (from the paper) | ARISE 架构（取自论文）](https://arxiv.org/html/2612.47152v1/arise_architecture9.png)
