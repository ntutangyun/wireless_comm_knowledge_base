---
id: 2026-12-30_community-llama-rpc-two-machines-wifi-ethernet
date_published: 2026-11-01
date_found: 2026-12-30
type: community-signal
technology: edge-ai
title_en: "One model on two home machines with llama.cpp RPC: a user compares Wi-Fi and Ethernet for a dense and a mixture-of-experts model"
title_zh: "用 llama.cpp RPC 让两台家用电脑合跑一个模型：用户对比稠密与 MoE 模型在 Wi-Fi 和以太网上的速度"
url: "https://balpars.com/posts/one-model-two-machines/"
source_quality: full
topics: [Wi-Fi, llama.cpp-RPC, MoE, pipeline-parallelism]
topic_primary: distributed-inference
topics_secondary: [home-edge-ai]
novelty_score: 3
cover: "https://balpars.com/social-cards/one-model-two-machines.png"
cover_kind: share
---

## Summary (EN)
A blog post by the author balpars splits one model across a 16 GB M4 Mac mini (host) and a Windows PC with a 12 GB Intel Arc B580 (worker) using llama.cpp's RPC backend, so that each machine holds part of the layers. Neither could hold the tested models on its own.

Over Wi-Fi, the dense model Qwen3.8-27B (15.3 GiB, split 65/35) generated 8.5 tokens per second and the mixture-of-experts model Qwen3.6-35B-A3B (18.3 GiB, split 50/50) 28.3. With a direct Ethernet cable the figures were 9.4 and 39.4. Connection latency was 8.2 ms on Wi-Fi and 1.2 ms on the cable. Prompt processing rose from 92.7 to 141.6 tokens per second for the dense model and from 319.6 to 571.7 for the mixture-of-experts model; the author reports that the Wi-Fi link was moving only 12 to 21 MB/s.

The author explains that about 10 KB of hidden state crosses the network per token, so generation depends mainly on latency. For the dense model, memory reads dominate, and the author estimates the network cost only about 12 ms per token. Pipeline splitting adds memory capacity, not speed.

## Summary (ZH)
作者 balpars 的博客文章用 llama.cpp 的 RPC 后端，把一个模型切分到 16 GB 的 M4 Mac mini（主机端）和装有 12 GB Intel Arc B580 的 Windows PC（工作端）上，两机各持一部分层。所测模型任何一台机器单独都装不下。

经 Wi-Fi 时，稠密模型 Qwen3.8-27B（15.3 GiB，按 65/35 切分）生成速度为每秒 8.5 个 token，混合专家模型 Qwen3.6-35B-A3B（18.3 GiB，按 50/50 切分）为 28.3。改用直连网线后分别为 9.4 和 39.4。连接时延在 Wi-Fi 上为 8.2 ms，网线上为 1.2 ms。提示处理速度方面，稠密模型从每秒 92.7 升到 141.6 个 token，MoE 模型从 319.6 升到 571.7；作者称该 Wi-Fi 链路实际只传输 12 至 21 MB/s。

作者解释说，每个 token 跨网络传输约 10 KB 隐藏状态，因此生成速度主要取决于时延。稠密模型以内存读取为主，作者估计网络每个 token 只花约 12 ms。流水线切分增加的是内存容量，不是速度。

## Key technical points (EN)
- llama.cpp build b11960 on both machines; RPC worker over Vulkan, host on Metal.
- Generation, Wi-Fi vs Ethernet: dense 8.5 vs 9.4 tokens/s; MoE 28.3 vs 39.4 tokens/s (+39 %).
- Prompt processing (512 tokens), Wi-Fi vs Ethernet: dense 92.7 vs 141.6; MoE 319.6 vs 571.7.
- The RPC server has no authentication; the author restricted the firewall port to one address.
- First model load over Wi-Fi took about 10 minutes; later loads used the worker's disk cache.

## Key technical points (ZH)
- 两机均用 llama.cpp b11960；RPC 工作端用 Vulkan，主机端用 Metal。
- 生成速度（Wi-Fi 对以太网）：稠密 8.5 对 9.4 token/s；MoE 28.3 对 39.4 token/s（+39%）。
- 提示处理（512 token，Wi-Fi 对以太网）：稠密 92.7 对 141.6；MoE 319.6 对 571.7。
- RPC 服务端无认证；作者把防火墙端口限定为单一地址。
- 首次经 Wi-Fi 加载模型约需 10 分钟；之后使用工作端磁盘缓存。

## Why it matters / what's new (EN)
The same hardware was measured over Wi-Fi and over a cable, which separates the link's share of the time for generation and for prompt processing. It is a single user's test on one pair of machines, with no repeat counts given. It entered this knowledge base as a late pickup, two months after publication.

## Why it matters / what's new (ZH)
同一套硬件分别在 Wi-Fi 和网线上测量，从而分清链路在生成和提示处理中各占多少时间。这是单个用户在一对机器上的测试，未给出重复次数。本条为迟收录，距发布已两个月。

## Images
None.
