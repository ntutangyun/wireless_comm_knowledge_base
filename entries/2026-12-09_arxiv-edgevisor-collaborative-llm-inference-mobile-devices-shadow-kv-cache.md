---
id: 2026-12-09_arxiv-edgevisor-collaborative-llm-inference-mobile-devices-shadow-kv-cache
date_published: 2026-12-05
date_found: 2026-12-09
technology: edge-ai
type: academic-paper
title_en: "EdgeVisor: Breaking the Optimization Deadlock in Collaborative LLM Inference across Mobile Devices"
title_zh: "EdgeVisor：打破移动设备间协同大模型推理的优化死锁"
url: "https://arxiv.org/abs/2612.08632"
source_quality: full
topics: [collaborative-inference, LLM, KV-cache, distributed-inference, Wi-Fi-6, network-volatility, edge-cluster]
topic_primary: compute-offloading
topics_secondary: [edge-orchestration]
novelty_score: 3
cover: "https://arxiv.org/html/2612.08632v1/Workflow.png"
cover_kind: figure
---

## Summary (EN)

A team from the University of Electronic Science and Technology of China (UESTC), with co-authors at MBZUAI, Beijing University of Posts and Telecommunications and Beijing Jiaotong University, presents EdgeVisor, a distributed LLM inference runtime for clusters of heterogeneous edge and mobile devices. The paper's starting point is that device capability (for example thermal throttling) and wireless connectivity both change during inference, which traps existing systems in what it calls an Optimization Deadlock: static partitioning leaves slow nodes as stragglers, while dynamic offloading triggers KV-cache migration storms over the links. EdgeVisor groups volatile physical devices into Virtual Groups (VG), uses a three-granularity just-in-time orchestrator (Task, Token, Layer) to recompile the execution plan, and keeps a Shadow KV-Cache in which devices hold the cache for more attention heads than they currently compute, so a rebalance inside a Virtual Group only swaps pointers and moves no cache over the network.

Link: a mix of one real Wi-Fi hop and emulated links. In the testbed, a Xiaomi 13 phone connects to a Wi-Fi 6 router on 2.4 GHz, while 2 Jetson Orin NX, 2 Jetson Orin Nano and 3 Raspberry Pi 4B nodes sit behind a Gigabit switch; the wired nodes' bandwidth and conditions are shaped with Linux tc to inject volatility. A motivating measurement on Llama-3.1-8B (distributed, in the paper's Table 1) shows latency rising as bandwidth falls from 20 to 5 Mbps, and rising sharply with packet loss (from 356 ms/token at 1% loss to about 63 s at 20%, attributed to TCP retransmission of KV-cache state), against 402.7 ms/token on a single device and 325.3 ms/token for an ideal distributed run at a stable 30 Mbps.

In the evaluation (ShareGPT, 8192-token prefill, 128-token decode, batch size 1, INT4 on a llama.cpp backend, compared with Prima.cpp, EXO, Dllama and LinguaLinked) EdgeVisor ranks second in steady-state throughput behind Prima.cpp, and the abstract reports a 1.65x improvement in overall inference throughput and 46% to 60% lower tail latency compared with state-of-the-art baselines. Under injected volatility, LinguaLinked stalls for about 224 s (8B model) and 158 s (3B) after an anomaly, while EdgeVisor needs about 2 s to detect and 4 s to switch strategy; the paper reports convergence up to 70 times faster than LinguaLinked. The Shadow KV-Cache costs 7.8% to 15.7% extra compute latency and 12.9% to 21.5% extra memory.

## Summary (ZH)

电子科技大学（UESTC）团队与 MBZUAI、北京邮电大学和北京交通大学的合作者提出 EdgeVisor，一个面向异构边缘/移动设备集群的分布式大模型推理运行时。论文的出发点是：推理过程中设备能力（如热降频）和无线连接都会变化，使现有系统陷入其所称的“优化死锁”：静态划分使慢节点成为拖尾者，而动态卸载则会在链路上引发 KV-Cache 迁移风暴。EdgeVisor 把易变的物理设备归并为虚拟组（VG），用任务、Token、层三级粒度的即时（JIT）编排器重新编译执行计划，并维护影子 KV-Cache——设备保存的注意力头缓存多于当前实际计算的头，因此在虚拟组内重新平衡时只需交换指针，无需在网络上搬移缓存。

所经链路：一个真实 Wi-Fi 跳加若干仿真链路。测试平台中，一部小米 13 手机通过 2.4 GHz 的 Wi-Fi 6 路由器接入；2 台 Jetson Orin NX、2 台 Jetson Orin Nano 和 3 台树莓派 4B 经千兆交换机连接，有线节点的带宽等条件用 Linux tc 整形以注入波动。基于 Llama-3.1-8B 的动机测量（论文表 1，分布式运行）显示：带宽从 20 Mbps 降到 5 Mbps 时时延上升；丢包率上升时时延急剧增加（1% 丢包为 356 ms/token，20% 丢包约 63 s，论文归因于 KV-Cache 状态的 TCP 重传）；对照为单设备 402.7 ms/token，以及稳定 30 Mbps 下理想分布式的 325.3 ms/token。

评估使用 ShareGPT、8192 token 预填充、128 token 解码、批大小 1、llama.cpp 后端 INT4，对比 Prima.cpp、EXO、Dllama 和 LinguaLinked。EdgeVisor 的稳态吞吐排第二，仅次于 Prima.cpp；摘要报告其整体推理吞吐相对最先进基线的提升为 1.65×，尾部时延降低 46% 至 60%。在注入波动时，LinguaLinked 在异常后停滞约 224 s（8B 模型）和 158 s（3B），EdgeVisor 约需 2 s 检测、4 s 切换策略；论文报告其收敛速度最高比 LinguaLinked 快 70 倍。影子 KV-Cache 带来 7.8% 至 15.7% 的额外计算时延和 12.9% 至 21.5% 的额外内存。

## Key technical points (EN)

- Virtual Group abstraction decouples the logical execution pipeline from physical devices; groups combine tensor and pipeline parallelism, and the topology planner contracts links greedily by bandwidth.
- JIT orchestrator escalates Layer, then Token, then Task level (Sharding Controller, Pipeline Balancer, Topology Planner) so that local jitter is handled locally.
- Cache migration cost motivates the design: moving about 8 MB of KV-cache per layer for 6 layers (48 MB) at a throttled 3 MB/s takes about 16 s per reallocation, according to the paper.
- Only the phone is on a real Wi-Fi link in the testbed; the other nodes' volatility comes from tc shaping and cpulimit, so the Wi-Fi behaviour itself is not isolated or measured as a separate result.

## Key technical points (ZH)

- 虚拟组抽象把逻辑执行流水线与物理设备解耦；组内结合张量并行与流水线并行，拓扑规划器按带宽贪心收缩链路。
- JIT 编排器按层、Token、任务级逐级升级（分片控制器、流水线平衡器、拓扑规划器），使局部抖动在局部处理。
- 缓存迁移代价是设计动机：按论文，在限速到 3 MB/s 时，为 6 层各迁移约 8 MB KV-Cache（共 48 MB），每次重新分配约需 16 s。
- 测试平台中只有手机处于真实 Wi-Fi 链路，其余节点的波动来自 tc 整形和 cpulimit，因此 Wi-Fi 自身行为没有被单独隔离或作为独立结果测量。

## Why it matters / what's new (EN)

The work frames collaborative LLM inference across phones and edge boards as a joint problem of device volatility and link volatility, and reports measurements of how distributed inference latency rises as bandwidth falls and packet loss grows. It adds a runtime-level example to the KB's split-inference entries. Its link evidence is a single Wi-Fi 6 phone plus shaped wired links, so it reads as a systems result under emulated volatility rather than a Wi-Fi measurement study.

## Why it matters / what's new (ZH)

该工作把手机与边缘开发板之间的协同大模型推理表述为设备易变性与链路易变性的联合问题，并通过测量给出分布式推理时延如何随带宽下降和丢包增加而上升。它为 KB 的拆分推理条目增加了一个运行时层面的示例。其链路证据只有一部 Wi-Fi 6 手机加上整形的有线链路，因此属于仿真波动下的系统结果，而非 Wi-Fi 测量研究。
