---
id: 2026-12-31_arxiv-pallas-proactive-kv-cache-migration-handover
date_published: 2026-08-17
date_found: 2026-12-31
type: academic-paper
title_en: "Pallas: Proactive KV-Cache Migration for Low-Latency LLM Serving across Handovers in AI-RAN"
title_zh: "Pallas：AI-RAN 中跨切换的低时延大模型服务——主动迁移 KV cache"
url: "https://arxiv.org/abs/2608.16477"
source_quality: full
topics: [KV-cache, handover, session-continuity, AI-RAN, vLLM]
topic_primary: session-continuity
topics_secondary: [compute-offloading]
technology: edge-ai
novelty_score: 3
cover: "https://arxiv.org/html/2608.16477v2/Overview.png"
cover_kind: figure
---

## Summary (EN)
When a user is handed over while a base station is generating an answer for them, the network attachment moves to the target station but the growing key-value (KV) cache stays at the source. This paper (University of Science and Technology of China and the Institute of Information Engineering, Chinese Academy of Sciences) proposes Pallas, which starts preparing the inference state at the predicted target before the handover, while the source keeps decoding and delivering tokens. The token sequence is split into a stable historical prefix, which the target rebuilds by running prefill itself, and an evolving suffix, whose KV blocks the source streams over. An online scheduler chooses when to start, using mobility predictions and measured runtime rates.

Pallas is implemented on vLLM 0.8.5 in about 1,700 lines of Python. The models are Llama-3-8B, Qwen3-14B and Qwen3-32B-Instruct-AWQ with ShareGPT requests. The main experiments run on two servers, each with one RTX A6000, joined by 1 Gbps Ethernet, with the inter-station goodput set to 100, 300 or 500 Mbps or replayed from measured 5G traces, and mobility taken from nuScenes trajectories. These are controlled runs on real GPUs over a wired link, not radio measurements. The authors report service interruption time 2.28 to 89.68 times lower than recovery methods that act only after the handover, and inter-token latency 16.0% to 50.0% lower than forwarding tokens from the source.

A separate physical test uses the same two hosts as base stations 30 m apart and a moving smartphone as the user device, with Qwen3-14B and a 588-token context at the handover trigger. Over three trials the measured interruption averaged 285.41 ms (standard deviation 3.53 ms). The text calls the testbed wireless but does not name the radio technology.

## Summary (ZH)
用户在基站正为其生成回答时发生切换，网络接入转到目标基站，而不断增长的键值缓存（KV cache）仍留在源侧。本文作者来自中国科学技术大学和中国科学院信息工程研究所，提出 Pallas：在切换发生之前就开始在预测的目标侧准备推理状态，同时源侧继续解码并下发 token。token 序列被分为稳定的历史前缀（由目标侧自行预填充重建）和持续变化的后缀（其 KV 块由源侧传送）。在线调度器根据移动性预测和实测的运行速率决定何时开始。

Pallas 在 vLLM 0.8.5 上实现，约 1,700 行 Python。模型为 Llama-3-8B、Qwen3-14B 和 Qwen3-32B-Instruct-AWQ，请求来自 ShareGPT。主要实验在两台各配一块 RTX A6000、经 1 Gbps 以太网互连的服务器上进行，站间有效带宽设为 100、300 或 500 Mbps，或回放实测 5G 轨迹，移动性取自 nuScenes 轨迹。这些是在真实 GPU、有线链路上的受控实验，并非无线测量。作者报告：相对于切换后才开始恢复的方法，服务中断时间降低 2.28 至 89.68 倍；相对于从源侧转发 token，token 间时延降低 16.0% 至 50.0%。

另有一项实物测试：同样两台主机充当相距 30 m 的基站，一部移动中的手机作为用户终端，模型为 Qwen3-14B，切换触发时上下文为 588 token。三次试验的实测中断时间平均 285.41 ms（标准差 3.53 ms）。文中称该测试床为无线测试床，但未说明无线制式。

## Key technical points (EN)
- Model class and devices: LLMs of 8B to 32B on RTX A6000 servers; a smartphone as the user device in the physical test.
- Link: 1 Gbps Ethernet with a set or trace-driven inter-station goodput (emulated); an unnamed wireless access link in the three-trial physical test (measured).
- Target-side reconstruction: historical prefix by local prefill, later KV blocks (16-token blocks) streamed from the source, final synchronisation at handover.
- The authors state that a KV cache for Qwen3-32B grows by about 256 KiB per cached token, about 1 GiB at 4,000 tokens, which takes about 28 s to send at 300 Mbps.

## Key technical points (ZH)
- 模型类别与设备：8B 至 32B 大模型，运行于 RTX A6000 服务器；实物测试中以手机为用户终端。
- 链路：1 Gbps 以太网，站间有效带宽为设定值或轨迹回放（受控模拟链路）；三次实物试验中的无线接入链路未说明制式（实测）。
- 目标侧重建：历史前缀靠本地预填充，其后的 KV 块（每块 16 token）由源侧传送，切换时做最终同步。
- 作者指出，Qwen3-32B 的 KV cache 每缓存一个 token 约增加 256 KiB，4,000 token 约 1 GiB，以 300 Mbps 传输约需 28 秒。

## Why it matters / what's new (EN)
The KB already holds two studies of KV-cache transfer at handover whose delay figures are computed or simulated: `2026-08-14_arxiv-impactho-kv-cache-edge-llm-handover` and `2026-12-23_arxiv-cctho-compressed-kv-cache-handover`. Pallas adds a prototype on a serving engine that prepares the state before the handover, and a small physical test with a moving phone. The paper studies cellular base stations, not Wi-Fi. Version 2 of the preprint (26 December 2026) was read for this entry.

## Why it matters / what's new (ZH)
知识库中已有两项关于切换时 KV cache 传输的研究，其时延数字为计算或仿真所得：`2026-08-14_arxiv-impactho-kv-cache-edge-llm-handover` 和 `2026-12-23_arxiv-cctho-compressed-kv-cache-handover`。Pallas 增加了一个在推理服务引擎上实现、在切换前准备状态的原型，以及一项用移动手机做的小规模实物测试。论文研究的是蜂窝基站，并非 Wi-Fi。本条目所读为预印本第 2 版（2026 年 12 月 26 日）。

## Images
![Pallas workflow: scheduler and parallel state preparation at source and target | Pallas 流程：调度器与源、目标两侧的并行状态准备](https://arxiv.org/html/2608.16477v2/Overview.png)
