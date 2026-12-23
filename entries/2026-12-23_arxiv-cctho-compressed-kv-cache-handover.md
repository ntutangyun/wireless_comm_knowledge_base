---
id: 2026-12-23_arxiv-cctho-compressed-kv-cache-handover
date_published: 2026-12-21
date_found: 2026-12-23
type: academic-paper
technology: edge-ai
title_en: "Compressed KV Cache Migration for Low-Latency Edge LLM Handover"
title_zh: "低时延边缘大模型切换中的压缩 KV 缓存迁移（基站间回传链路，带宽为模型参数）"
url: "https://arxiv.org/abs/2612.33777"
source_quality: full
topics: [MEC, edge-LLM, handover, KV-cache]
topic_primary: edge-orchestration
topics_secondary: [compute-offloading]
novelty_score: 3
cover: "https://arxiv.org/html/2612.33777v1/schematic_illustration_v3.png"
cover_kind: figure
---

## Summary (EN)
Lee, Park, Zheng and Park (arXiv, 21 Dec 2026) consider LLMs deployed at cellular base stations: when a user hands over, the target station must recover the KV cache held by the source station, either by transferring it over the backhaul or by re-running prefill. The link is the inter-base-station backhaul of a cellular network, represented by a bandwidth parameter from 1 to 100 Gbps; it is not a measurement over a physical backhaul or radio link.

The method (compressed cache-token handover, cctHO) prefills a contiguous prefix at the target while the source transfers only the most important entries of the remaining suffix, ranked by the attention weights the source already computed. An eviction error (the fraction of attention mass discarded) is bounded, and the split and retention ratio are chosen per request by bisection in under 1 ms, within 0.04% of the optimal delay.

Prefill delay parameters are measured on A100 GPUs and attention scores on LongBench prompts with Llama-3.1-8B and 70B. Concurrency of reception and prefill was checked on one server with reception reproduced by a rate-limited memory copy; the authors leave a two-node measurement over a physical backhaul to future work.

## Summary (ZH)
Lee、Park、Zheng 与 Park（arXiv，2026 年 12 月 21 日）考虑部署在蜂窝基站上的大模型：用户发生切换时，目标基站必须恢复源基站持有的 KV 缓存，要么经回传链路传输，要么重新做预填充。链路是蜂窝网络中的基站间回传，以 1 至 100 Gbps 的带宽参数表示；并非对物理回传或无线链路的实测。

该方法（压缩缓存-token 切换，cctHO）在目标侧预填充一段连续前缀，同时源侧只传输其余后缀中最重要的条目，重要性按源侧推理时已算出的注意力权重排序。驱逐误差（被丢弃的注意力质量占比）受上界约束，分割点和保留比例按请求用二分搜索确定，耗时不到 1 ms，时延与最优值相差 0.04% 以内。

预填充时延参数在 A100 GPU 上测得，注意力分数在 LongBench 提示上用 Llama-3.1-8B 与 70B 测得。接收与预填充的并发性在单台服务器上验证，接收过程用限速内存拷贝复现；经物理回传链路的双节点测量留作后续工作。

## Key technical points (EN)
- Quality bound: tolerance chosen as the largest that keeps all five LongBench task categories at 95% or more of full-cache quality (0.083 for 8B, 0.070 for 70B).
- At 8,192 context tokens and 50 Gbps: median handover delay of 45.3 ms (8B) and 169.0 ms (70B); 3.14x and 2.41x shorter than uncompressed cache-token handover; 12.9x and 28.7x shorter than token-based handover.
- Over 1 to 100 Gbps, cctHO is not slower than any baseline.
- Delays are computed from measured parameters and per-request attention scores; answer quality is measured at contexts up to 1,024 tokens.

## Key technical points (ZH)
- 质量约束：容差取使 LongBench 五类任务质量均不低于全缓存 95% 的最大值（8B 为 0.083，70B 为 0.070）。
- 8,192 个上下文 token、50 Gbps 下：切换时延中位数 45.3 ms（8B）和 169.0 ms（70B）；比未压缩的缓存-token 切换短 3.14 倍和 2.41 倍；比基于 token 的切换短 12.9 倍和 28.7 倍。
- 在 1 至 100 Gbps 范围内，cctHO 不慢于任何基线。
- 时延由实测参数和逐请求注意力分数计算得出；回答质量在不超过 1,024 token 的上下文上测量。

## Why it matters / what's new (EN)
The KB already holds ImpactHO (entry 2026-08-14_arxiv-impactho-kv-cache-edge-llm-handover, published 11 Aug 2026), which also sends KV entries by importance at handover and allocates a shared backhaul across users. This paper instead combines importance-based eviction of the transferred suffix with parallel prefill of a prefix at the target, under an explicit eviction-error bound.

## Why it matters / what's new (ZH)
本知识库已收录 ImpactHO（条目 2026-08-14_arxiv-impactho-kv-cache-edge-llm-handover，发表于 2026 年 8 月 11 日），同样在切换时按重要性发送 KV 条目，并在用户间分配共享回传带宽。本文则在显式的驱逐误差上界下，将后缀的按重要性驱逐与目标侧前缀并行预填充结合起来。

## Images
![Compressed cache-token handover between source and target base stations | 源基站与目标基站间的压缩缓存-token 切换](https://arxiv.org/html/2612.33777v1/schematic_illustration_v3.png)
![Handover delay versus backhaul bandwidth, Llama-3.1-8B | 切换时延随回传带宽变化（Llama-3.1-8B）](https://arxiv.org/html/2612.33777v1/plot_F5_delay_vs_C_8B_rev.png)
