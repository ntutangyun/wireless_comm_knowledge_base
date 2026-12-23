---
id: 2026-12-23_arxiv-hato-device-edge-token-offloading-sd
date_published: 2026-12-21
date_found: 2026-12-23
type: academic-paper
technology: edge-ai
title_en: "Hierarchical Adaptive Token Offloading for Device-Edge Collaborative LLM Inference with Speculative Decoding"
title_zh: "面向端边协同大模型推理的分层自适应 token 卸载与推测解码（无线链路，仿真建模）"
url: "https://arxiv.org/abs/2612.34111"
source_quality: full
topics: [split-inference, speculative-decoding, token-offloading, KV-cache, scheduling]
topic_primary: compute-offloading
topics_secondary: [edge-orchestration]
novelty_score: 3
cover: "https://arxiv.org/html/2612.34111v1/HATO.png"
cover_kind: figure
---

## Summary (EN)
Tang, Sun, Dong, Zhou and Niu (arXiv, 21 Dec 2026; the listing says "Submitted to IEEE Wireless Communications") propose HATO, a two-level scheduler for device-edge collaborative LLM inference. End devices run small language models and keep local context; edge servers run a larger target model; the two are connected by wireless links whose available bandwidth and latency may vary. The link is a generic wireless link, modelled analytically, not measured over the air.

The task-level layer splits computing, communication and storage resources between prefill and decode according to system load, and routes prompt-token chunks (with KV-cache transfer) across devices and edge servers. The token-level layer uses speculative decoding: the device drafts tokens, stops drafting when generative entropy exceeds a threshold, respects a long-term device energy budget through a Lyapunov virtual queue, and groups several devices into pipelined verification batches.

The case study is profiling-driven: draft generation and verification run real model inference (Qwen2.5-0.5B-Instruct on the device side, Qwen2.5-7B-Instruct as target, GSM8K), edge resource levels are emulated on an RTX 4090 with NVIDIA MPS, and device computation and communication costs come from analytical models.

## Summary (ZH)
Tang、Sun、Dong、Zhou 与 Niu（arXiv，2026 年 12 月 21 日；页面注明"已投稿 IEEE Wireless Communications"）提出 HATO：面向端边协同大模型推理的两级调度框架。终端设备运行小语言模型并维护本地上下文，边缘服务器运行更大的目标模型，两者通过可用带宽和时延可能变化的无线链路连接。链路为通用无线链路，按解析模型建模，未做空口实测。

任务级调度按系统负载在预填充与解码之间划分计算、通信和存储资源，并在设备与边缘服务器之间为提示 token 分块选路（含 KV 缓存传输）。token 级调度采用推测解码：设备端起草 token，当生成熵超过阈值时停止起草；通过 Lyapunov 虚拟队列满足设备长期能耗预算；并把多个设备组成流水线化的验证批次。

案例研究基于性能剖析：起草与验证运行真实模型推理（端侧 Qwen2.5-0.5B-Instruct，目标模型 Qwen2.5-7B-Instruct，数据集 GSM8K），边缘算力档位在 RTX 4090 上用 NVIDIA MPS 模拟，设备计算和通信开销来自解析模型。

## Key technical points (EN)
- Objective: maximise system-wide token throughput subject to target-model output quality, device energy budgets and per-request latency constraints.
- Task level: event-triggered re-allocation when load deviates past a threshold; feedback of observed decode throughput corrects the capacity estimate.
- Token level: entropy-guided early stopping of drafting plus multi-user batched verification.
- Case-study link settings: 1 Gbps default effective capacity on prompt-chunk routes, varied over 0.5, 0.6, 0.7 and 1 Gbps; 20 MHz device-edge wireless bandwidth for token-level scheduling, 2 to 32 users.
- Reported: limited link capacity restricts the achievable throughput; mean energy-to-budget ratio 0.895; entropy-guided early stopping cuts energy consumption by 7.1% versus the variant without it.

## Key technical points (ZH)
- 目标：在目标模型输出质量、设备能耗预算和单请求时延约束下，最大化系统级 token 吞吐。
- 任务级：负载偏离超过阈值时事件触发重新分配；以实测解码吞吐反馈修正容量估计。
- token 级：熵引导的起草提前终止，加上多用户批量验证。
- 案例链路设置：提示分块路由上默认有效传输容量 1 Gbps，并在 0.5、0.6、0.7、1 Gbps 间变化；token 级调度的端边无线带宽 20 MHz，用户数 2 至 32。
- 报告结果：链路容量受限会限制可达吞吐；平均能耗/预算比 0.895；相对不含熵引导提前终止的版本，能耗降低 7.1%。

## Why it matters / what's new (EN)
The authors argue that most existing schemes operate at the task level and cannot capture token-level generation dynamics; HATO couples prefill/decode resource division with per-round drafting decisions. Results come from a profiling-driven case study with a modelled link, not from a radio testbed.

## Why it matters / what's new (ZH)
作者认为现有方案多停留在任务级，难以刻画 token 级生成动态；HATO 将预填充/解码资源划分与逐轮起草决策耦合起来。结果来自链路为模型的剖析驱动案例研究，而非无线试验床。

## Images
![HATO framework: task-level and token-level scheduling | HATO 框架：任务级与 token 级调度](https://arxiv.org/html/2612.34111v1/HATO.png)
![Device-edge collaborative LLM inference with prompt-chunk offloading and speculative decoding | 含提示分块卸载与推测解码的端边协同大模型推理](https://arxiv.org/html/2612.34111v1/frame.png)
