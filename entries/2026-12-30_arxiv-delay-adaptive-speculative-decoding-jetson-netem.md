---
id: 2026-12-30_arxiv-delay-adaptive-speculative-decoding-jetson-netem
date_published: 2026-05-17
date_found: 2026-12-30
type: academic-paper
title_en: "Delay-adaptive control of draft length for edge-cloud speculative decoding, tested on a Jetson with injected network delay"
title_zh: "面向端云推测解码的时延自适应草稿长度控制：Jetson 测试床与注入网络时延验证"
url: "https://arxiv.org/abs/2606.20591"
source_quality: full
topics: [speculative-decoding, edge-cloud, network-delay, LLM]
topic_primary: compute-offloading
topics_secondary: [edge-ai-networking]
technology: edge-ai
novelty_score: 3
cover: "https://arxiv.org/html/2606.20591v1/ex.png"
cover_kind: figure
---

## Summary (EN)
In distributed speculative decoding a small model on an edge device drafts several tokens and a larger remote model verifies them. Longer drafts spread the communication delay over more tokens but are accepted less often. This paper, from Shanghai Jiao Tong University and CUHK-Shenzhen and stated to be under submission to an IEEE journal, treats the choice of draft length as an optimal stopping problem.

The authors prove that the best draft length is a threshold that does not decrease with delay, that below a critical delay single-token speculation is best, and that the optimal length grows only logarithmically with delay. For unknown conditions they propose an online algorithm, UCB-SpecStop.

The testbed is a Jetson Orin Nano Super (8 GB) running the draft model and a server with an RTX 3090 Ti running the target model, with pairs Qwen2.5-0.5B with Qwen2.5-7B-Instruct and Llama-3.2-1B-Instruct with Llama-3.1-8B-Instruct. The two are joined by a LAN with a measured baseline round trip of about 9-10 ms, and extra one-way delay is injected with tc netem. The authors report transition points near 83 ms and 111 ms, per-token latency up to 22.4% lower than SpecDec++ (Qwen pair at 20 ms), results within 0.2-2.4% of an offline oracle when communication dominates, and a 14.0-18.7% penalty for a draft length tuned once and kept while delay drifts.

## Summary (ZH)
分布式推测解码中，端侧设备上的小模型起草若干 token，远端大模型进行验证。草稿越长，通信时延分摊到的 token 越多，但接受率越低。本文作者来自上海交通大学和香港中文大学（深圳），论文注明已投稿 IEEE 期刊，把草稿长度选择建模为最优停止问题。

作者证明：最优草稿长度是随时延单调不减的阈值策略；低于某个临界时延时单 token 推测最优；最优长度随时延仅呈对数增长。针对未知环境，作者提出在线算法 UCB-SpecStop。

测试床由运行草稿模型的 Jetson Orin Nano Super（8 GB）和运行目标模型的 RTX 3090 Ti 服务器组成，模型对为 Qwen2.5-0.5B 与 Qwen2.5-7B-Instruct、Llama-3.2-1B-Instruct 与 Llama-3.1-8B-Instruct。两者经局域网连接，实测基线往返时延约 9-10 ms，额外的单向时延由 tc netem 注入。作者报告：转变点约在 83 ms 和 111 ms；每 token 时延比 SpecDec++ 最多低 22.4%（Qwen 组合、20 ms）；通信占主导时与离线最优差距在 0.2-2.4% 以内；一次调定后在时延漂移中保持不变的草稿长度会带来 14.0-18.7% 的损失。

## Key technical points (EN)
- Model and devices: 0.5B/1B draft models on a Jetson, 7B/8B targets on an RTX 3090 Ti; link: a LAN through a local router (the paper likens it to a lightly loaded gigabit link; the medium is not stated) with emulated delay; latency numbers are measured on real hardware under emulated delay.
- The Qwen pair matches the geometric acceptance model; the Llama pair needs calibration from measured acceptance data.
- A contextual variant that uses channel-state information gains a further 3.0-6.8% on a modelled two-state channel.
- Code is public.

## Key technical points (ZH)
- 模型与设备：Jetson 上的 0.5B/1B 草稿模型与 RTX 3090 Ti 上的 7B/8B 目标模型；链路为经本地路由器的局域网（论文称与轻载千兆链路相符，未说明介质），时延为仿真注入；时延数据是在仿真网络时延下于真实硬件上实测。
- Qwen 组合与几何接受率模型吻合；Llama 组合需要用实测接受率校准。
- 利用信道状态信息的上下文版本在建模的两状态信道上再获得 3.0-6.8% 增益。
- 代码已公开。

## Why it matters / what's new (EN)
It gives a measured way to set draft length from the delay between drafting and verifying devices. Related KB work includes 2026-10-28_arxiv-disco-distributed-speculative-decoding-server-side-draft-replica (device-server speculative decoding) and 2026-12-07_arxiv-queuespec-speculative-action-execution-edge-cloud-ai-glasses-wifi (speculative execution of tools, not of tokens).

## Why it matters / what's new (ZH)
它给出了根据起草端与验证端之间时延设置草稿长度的实测依据。知识库中相关工作包括 2026-10-28_arxiv-disco-distributed-speculative-decoding-server-side-draft-replica（端—服务器推测解码）和 2026-12-07_arxiv-queuespec-speculative-action-execution-edge-cloud-ai-glasses-wifi（对工具调用而非 token 的推测执行）。

## Images
![Experimental setup: Jetson edge node and GPU server | 实验环境：Jetson 端节点与 GPU 服务器](https://arxiv.org/html/2606.20591v1/ex.png)
