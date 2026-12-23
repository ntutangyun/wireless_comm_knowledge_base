---
id: 2026-12-01_arxiv-cgspec-multi-client-edge-cloud-speculative-decoding-4g-5g-profiles
date_published: 2026-11-23
date_found: 2026-12-01
technology: edge-ai
type: academic-paper
title_en: "CGSpec: Consistency-Guided Speculative Decoding with Overlap-Aware Verification Scheduling for Edge-Cloud Inference"
title_zh: "CGSpec：面向边云推理的一致性引导推测解码与重叠感知验证调度"
url: "https://arxiv.org/abs/2611.30455"
source_quality: full
topics: [speculative-decoding, edge-cloud-inference, LLM-inference, uplink-bandwidth, verification-scheduling, emulated-4G-5G-profiles]
topic_primary: compute-offloading
topics_secondary: [edge-orchestration]
novelty_score: 3
cover: "https://arxiv.org/html/2611.30455v1/newoverview.png"
cover_kind: figure
---

## Summary (EN)

The paper (Yuanbing Ouyang, Xiaoli Liu, Shirong Wei, Hao Wang and Xiang Su; arXiv cs.DC, v1 23 November 2026, 15 pages) studies collaborative speculative decoding in which edge clients draft tokens locally and a shared cloud model verifies them. Its stated problem is that draft-target disagreement wastes communication and verification resources, and that heterogeneous client return times complicate scheduling of the shared verifier. The authors note that drafts submitted to the cloud consume uplink bandwidth and part of the shared verification opportunity.

Link: emulated cellular-like network profiles, not a radio model. The testbed runs model forward passes on GPUs (verification servers on AMD Instinct MI250, clients on NVIDIA A40) and injects waiting time according to message size, uplink and downlink bandwidth, propagation delay and jitter. Three profiles are used: 4G-like (70 ms RTT, 10 ms jitter, 3/10 Mbps uplink/downlink), 5G-like (45 ms RTT, 3 ms jitter, 30/200 Mbps) and a weak 4G profile (100 ms RTT, 10 ms jitter, 2/10 Mbps), mixed across clients in the main experiments.

CGSpec uses draft-target distribution divergence to adapt the speculative budget, builds candidate trees through a nomination-and-competition mechanism, and uses an overlap-aware scheduler that estimates remaining verification work and client return times. Over four model pairs and three datasets, with 8 and 16 clients, the authors report 12.2% (8 clients) and 10.2% (16 clients) higher system throughput and 14.0% and 33.0% higher mean client throughput than SpecEdge, the main collaborative baseline.

## Summary (ZH)

论文（Yuanbing Ouyang、Xiaoli Liu、Shirong Wei、Hao Wang、Xiang Su；arXiv cs.DC，v1 2026 年 11 月 23 日，15 页）研究协同推测解码：边缘客户端在本地起草 token，由共享的云端模型验证。论文指出的问题是：草稿与目标分布不一致会浪费通信与验证资源，而客户端返回时间的异构性使共享验证器的调度变得复杂；作者同时指出，提交到云端的草稿会占用上行带宽和共享验证机会的一部分。

所经链路：仿真的类蜂窝网络配置，而非无线电模型。测试平台在 GPU 上运行模型前向计算（验证服务器为 AMD Instinct MI250，客户端为 NVIDIA A40），并按消息大小、上下行带宽、传播时延与抖动注入等待时间。使用三种配置：类 4G（RTT 70 ms、抖动 10 ms、上/下行 3/10 Mbps）、类 5G（RTT 45 ms、抖动 3 ms、30/200 Mbps）和弱 4G（RTT 100 ms、抖动 10 ms、2/10 Mbps），主实验中在客户端之间混合使用。

CGSpec 利用草稿与目标分布的散度调整推测预算，通过提名与竞争机制构建候选树，并采用重叠感知调度器估计剩余验证工作量和客户端返回时间。在四个模型对、三个数据集及 8 和 16 个客户端下，作者报告相比主要协同基线 SpecEdge，系统吞吐分别提高 12.2%（8 个客户端）和 10.2%（16 个客户端），平均客户端吞吐分别提高 14.0% 和 33.0%。

## Key technical points (EN)

- Model pairs (target/draft): Qwen3-14B/Qwen3-0.6B, Qwen3-14B/Qwen3-1.7B, Vicuna-7B-v1.3/Vicuna-160M and Qwen3-32B/Qwen3-1.7B; datasets C4, WikiText-2 and SpecBench.
- Baselines: target-only autoregressive generation, EAGLE-3 on the server, SLED (client chain drafting, FIFO dispatch) and SpecEdge (client tree generation, FIFO dispatch); the main collaborative reference is SpecEdge.
- Measurement window includes model execution, injected communication waiting and their overlap across clients; maximum server verification batch size is 1 for the collaborative methods in the main experiments.
- Temperature zero, a 128-token decode budget and 128 requests per measured run.
- The network is emulated by injected delays over SSH-based emulation; no real wireless link or channel model is involved, and the profiles are taken from prior research per the paper.

## Key technical points (ZH)

- 模型对（目标/草稿）：Qwen3-14B/Qwen3-0.6B、Qwen3-14B/Qwen3-1.7B、Vicuna-7B-v1.3/Vicuna-160M、Qwen3-32B/Qwen3-1.7B；数据集为 C4、WikiText-2 和 SpecBench。
- 基线：仅目标模型的自回归生成、服务器端 EAGLE-3、SLED（客户端链式起草、FIFO 调度）和 SpecEdge（客户端树生成、FIFO 调度）；主要协同对照为 SpecEdge。
- 测量窗口包含模型执行、注入的通信等待及其在客户端之间的重叠；主实验中协同方法的服务器最大验证批大小为 1。
- 温度为零，解码预算 128 个 token，每次测量运行 128 个请求。
- 网络通过基于 SSH 的仿真注入时延来模拟；不涉及真实无线链路或信道模型，论文称这些配置参考自已有研究。

## Why it matters / what's new (EN)

The link is an emulated 4G/5G-like path whose uplink bandwidth, RTT and jitter shape verification request arrivals and server queueing, which the overlap-aware scheduler accounts for through estimated client return times. Because the network is only a delay-and-bandwidth emulation, the results say nothing about radio behaviour; the throughput gains are those reported by the authors against SpecEdge.

## Why it matters / what's new (ZH)

链路为仿真的类 4G/5G 路径，其上行带宽、RTT 和抖动决定了验证请求的到达与服务器排队，重叠感知调度器通过估计客户端返回时间来应对。由于网络仅为时延与带宽的仿真，结果不能说明无线电行为；吞吐提升为作者相对 SpecEdge 报告的数值。
