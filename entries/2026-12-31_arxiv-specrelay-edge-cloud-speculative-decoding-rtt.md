---
id: 2026-12-31_arxiv-specrelay-edge-cloud-speculative-decoding-rtt
date_published: 2026-11-13
date_found: 2026-12-31
type: academic-paper
title_en: "SpecRelay: Amortize or Avoid the Round Trip in Edge-Cloud Speculative Decoding"
title_zh: "SpecRelay：在端云推测解码中分摊或避开往返时延"
url: "https://arxiv.org/abs/2611.18963"
source_quality: full
topics: [speculative-decoding, edge-cloud, routing, round-trip-time, LLM]
topic_primary: compute-offloading
topics_secondary: [edge-ai-networking]
technology: edge-ai
novelty_score: 3
cover: "https://arxiv.org/html/2611.18963v1/figures/overview_v7.png"
cover_kind: figure
---

## Summary (EN)
In edge-cloud speculative decoding a small model on the edge device drafts tokens and a larger remote model verifies them. Under a synchronous schedule the next verification request leaves only after the previous reply arrives, so each round waits a full round trip. SpecRelay, from authors at Georgia Tech and Apple, works at two levels. An asynchronous verification pipeline keeps fixed-budget draft trees in flight while earlier replies are outstanding, with the server rejecting stale requests before running the target model. A per-query router estimates quality and completion time for three on-device modes (direct generation, Chain-of-Draft, full reasoning) and for cloud speculative decoding, using a round-trip-time estimate.

The setup is an RTX 4090 as edge device drafting with Qwen3-1.7B and an A100-40GB server running Qwen3-14B, connected by gRPC with a base round trip of about 12.5 ms; 0 to 500 ms of extra round-trip delay is injected in software. The model execution is real and the network delay is emulated; no radio link is involved.

The authors report that the asynchronous schedule alone raises decoding throughput by up to 50% over their reproduction of the synchronous SpecEdge baseline. At 250 ms of added delay and matched target-model accuracy, the full system with the router reaches 1.95 times the throughput of that baseline on the SPROUT benchmark and 1.55 times on OlympiadBench, sending 47% and 39% of queries to the cloud. On SPROUT the share of queries sent to the cloud falls from 68.2% with no added delay to 43.3% at 500 ms.

## Summary (ZH)
端云推测解码中，端侧设备上的小模型起草 token，远端大模型验证。同步调度下，下一次验证请求要等上一次回复到达后才能发出，因此每一轮都要等一个完整的往返时延。SpecRelay（作者来自佐治亚理工学院和苹果公司）从两个层面处理：异步验证流水线在早先回复尚未返回时让固定预算的草稿树持续在途，服务器在运行目标模型之前就拒绝过期请求；按查询的路由器根据往返时延估计值，预测三种端侧模式（直接生成、Chain-of-Draft、完整推理）和云端推测解码的质量与完成时间。

实验中端侧设备为 RTX 4090，用 Qwen3-1.7B 起草；服务器为 A100-40GB，运行 Qwen3-14B；两者经 gRPC 连接，基线往返时延约 12.5 ms，再由软件注入 0 至 500 ms 的额外往返时延。模型执行是真实的，网络时延是仿真的，不涉及无线链路。

作者报告：仅异步调度就使解码吞吐比其复现的同步 SpecEdge 基线最多高 50%；在增加 250 ms 时延且目标模型准确率持平时，带路由器的完整系统在 SPROUT 上的吞吐为该基线的 1.95 倍，在 OlympiadBench 上为 1.55 倍，分别有 47% 和 39% 的查询发往云端。在 SPROUT 上，发往云端的查询比例从无额外时延时的 68.2% 降到 500 ms 时的 43.3%。

## Key technical points (EN)
- Model class and devices: 1.7B draft on an RTX 4090 (an RTX 3090 repeat is in the appendix), 14B target on an A100.
- Link: network round trip emulated on top of a 12.5 ms base; numbers are measured on real GPUs under emulated delay.
- One draft configuration is used across all delays instead of deepening the draft tree as delay grows.
- The mode choice moves toward on-device reasoning as the cloud path gets slower.
- The authors say they will publicly release the code.

## Key technical points (ZH)
- 模型类别与设备：RTX 4090 上的 1.7B 草稿模型（附录另有 RTX 3090 复测），A100 上的 14B 目标模型。
- 链路：在 12.5 ms 基线之上仿真网络往返时延；数字是在仿真时延下于真实 GPU 上实测。
- 所有时延下使用同一草稿配置，而不是随时延加深草稿树。
- 云端路径越慢，模式选择越偏向端侧推理。
- 作者称将公开代码。

## Why it matters / what's new (EN)
`2026-12-30_arxiv-delay-adaptive-speculative-decoding-jetson-netem` chooses the draft length by delay; this paper instead keeps several draft trees in flight and also decides per query whether to use the remote model at all. For offload over a local WLAN the base round trip is usually short, and the paper's own gains are smaller there, so the larger figures apply to long or bursty paths.

## Why it matters / what's new (ZH)
`2026-12-30_arxiv-delay-adaptive-speculative-decoding-jetson-netem` 按时延选择草稿长度；本文则让多棵草稿树同时在途，并逐查询决定是否使用远端模型。本地 WLAN 上做卸载时基线往返时延通常较短，论文中这一区间的增益也较小，较大的数字适用于长时延或突发时延路径。

## Images
![SpecRelay overview: router, on-device modes and speculative decoding with the server | SpecRelay 总览：路由器、端侧模式与服务器协同推测解码](https://arxiv.org/html/2611.18963v1/figures/overview_v7.png)
![Anchor-hedged asynchronous verification pipeline | 锚点对冲的异步验证流水线](https://arxiv.org/html/2611.18963v1/figures/async_k3_v8.png)
