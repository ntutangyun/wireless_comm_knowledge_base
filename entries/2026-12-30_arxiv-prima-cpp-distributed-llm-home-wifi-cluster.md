---
id: 2026-12-30_arxiv-prima-cpp-distributed-llm-home-wifi-cluster
date_published: 2025-04-07
date_found: 2026-12-30
type: academic-paper
title_en: "Prima.cpp: fast 30-70B LLM inference on heterogeneous, low-resource home clusters over Wi-Fi"
title_zh: "Prima.cpp：在 Wi-Fi 连接的异构低资源家庭设备集群上快速运行 30-70B 大模型"
url: "https://arxiv.org/abs/2504.08791"
source_quality: full
topics: [distributed-inference, Wi-Fi, llama.cpp, on-device, home-cluster]
topic_primary: distributed-inference
topics_secondary: [on-device-inference, offload-energy]
technology: edge-ai
novelty_score: 4
cover: "https://arxiv.org/html/2504.08791v3/prima-framework-overview.png"
cover_kind: figure
---

## Summary (EN)
Prima.cpp is a distributed on-device inference system, built on llama.cpp, for running 30-70B LLMs on home devices that have mixed CPUs and GPUs, too little RAM or VRAM, slow disks, Wi-Fi links and different operating systems. The paper was first submitted to arXiv on 7 April 2025; the version read here is v3 of 4 July 2026. Code is public.

The design has two parts. Pipelined-ring parallelism overlaps disk loading with computation and communication and addresses a conflict between prefetching and page release in memory-mapped (mmap) offloading. A heterogeneity-aware scheduler called Halda splits layers across devices under RAM and VRAM limits and also chooses which devices to use.

Measurements are on a real testbed connected through a local Wi-Fi router (320-610 Mbps between devices, 3-7 ms link latency): a Mac M1, two Linux machines with GPUs, a Huawei Mate40 Pro phone (HarmonyOS), an Honor Pad and a Mac Air, with four devices (37 GiB of combined RAM and VRAM) used by default, on Llama models of 8B to 70B with Q4K quantisation. The authors report 674 ms per output token for the 70B model with under 6% memory pressure, and 5-17 times lower time per token than llama.cpp, exo and dllama. On a separate appendix testbed of four Linux devices, two with a VRAM-limited RTX 4090, they report 26 tokens/s for Qwen 2.5-32B with speculative decoding.

In a separate appendix test with shaped bandwidth and latency on Wi-Fi-connected devices, the authors report that time per token is insensitive to bandwidth except below about 50 Mbps, and that latency matters more: raising round-trip time from 100 ms to 200 ms raises time per token by 68%.

## Summary (ZH)
Prima.cpp 是基于 llama.cpp 的分布式端侧推理系统，目标是在 CPU/GPU 混合、内存或显存不足、磁盘慢、经 Wi-Fi 连接、操作系统各异的家用设备上运行 30-70B 大模型。论文于 2025 年 4 月 7 日首次提交 arXiv，本条阅读的是 2026 年 7 月 4 日的 v3 版本，代码已公开。

设计分两部分。流水线环形并行（pipelined-ring parallelism）让磁盘加载与计算、通信重叠进行，并解决内存映射（mmap）卸载中预取与页面回收之间的冲突。异构感知调度器 Halda 在内存与显存限制下分配各设备的层数，同时决定使用哪些设备。

实测在经本地 Wi-Fi 路由器互联的真实测试床上完成（设备间带宽 320-610 Mbps，链路时延 3-7 ms）：包括一台 Mac M1、两台带 GPU 的 Linux 机器、一部华为 Mate40 Pro 手机（HarmonyOS）、一台荣耀平板和一台 Mac Air，默认使用四台设备（内存与显存合计 37 GiB），模型为 Q4K 量化的 Llama 8B 至 70B。作者报告：70B 模型每个输出 token 用时 674 ms，内存压力低于 6%；每 token 时间比 llama.cpp、exo 和 dllama 低 5-17 倍。在附录中另一套由四台 Linux 设备（其中两台带限制显存的 RTX 4090）组成的测试床上，Qwen 2.5-32B 配合推测解码达到 26 tokens/s。

附录中另一组在 Wi-Fi 设备上限制带宽与时延的测试显示：除带宽低于约 50 Mbps 外，每 token 时间对带宽不敏感；时延影响更大，往返时延从 100 ms 增至 200 ms 时每 token 时间上升 68%。

## Key technical points (EN)
- Model and devices: Llama 8B-70B (Q4K) on consumer laptops, desktops, a phone and a tablet; link: real Wi-Fi through a home-type router; numbers are measured.
- 70B: 674 ms/token and 1793 ms time to first token for prima.cpp, against 10120 ms/token for llama.cpp; exo and dllama ran out of memory.
- The paper reports that tensor parallelism suffers on Wi-Fi because every layer needs all-reduce exchanges; pipeline-style rings need less device-to-device communication.
- Energy test (Mac M1 Pro, Mac M3 Pro, a Linux laptop with an RTX 4090, Honor Pad): against single-device llama.cpp, total energy per 1K tokens falls by 57-90%.
- The bandwidth and latency sweep uses shaped links (Network Link Conditioner and tc), not natural Wi-Fi variation.

## Key technical points (ZH)
- 模型与设备：Llama 8B-70B（Q4K），运行于消费级笔记本、台式机、手机和平板；链路为经家用类路由器的真实 Wi-Fi；数据为实测。
- 70B 模型：prima.cpp 为 674 ms/token、首 token 时间 1793 ms，llama.cpp 为 10120 ms/token；exo 和 dllama 内存不足。
- 论文指出张量并行在 Wi-Fi 上代价高，因为每层都需要 all-reduce 交换；流水线环形结构的设备间通信更少。
- 能耗测试（Mac M1 Pro、Mac M3 Pro、带 RTX 4090 的 Linux 笔记本、荣耀平板）：与单机 llama.cpp 相比，每 1K token 总能耗下降 57-90%。
- 带宽与时延扫描使用人为整形的链路（Network Link Conditioner 和 tc），并非 Wi-Fi 的自然波动。

## Why it matters / what's new (EN)
The KB's entry 2026-12-09_arxiv-edgevisor-collaborative-llm-inference-mobile-devices-shadow-kv-cache covers collaborative inference with one Wi-Fi phone hop. This work adds measurements of a multi-device ring whose links are all Wi-Fi, with a scheduler that accounts for memory and disk limits. It is an earlier preprint recorded now as backfill.

## Why it matters / what's new (ZH)
知识库已有条目 2026-12-09_arxiv-edgevisor-collaborative-llm-inference-mobile-devices-shadow-kv-cache 涉及含一跳 Wi-Fi 手机链路的协同推理。本工作补充了全部链路均为 Wi-Fi 的多设备环形推理实测，调度器同时考虑内存与磁盘限制。它是较早的预印本，现作为补录收入。

## Images
![Prima.cpp framework overview | Prima.cpp 框架概览](https://arxiv.org/html/2504.08791v3/prima-framework-overview.png)
![Pipelined-ring parallelism across devices | 多设备流水线环形并行](https://arxiv.org/html/2504.08791v3/piped-ring-parallelism.png)
