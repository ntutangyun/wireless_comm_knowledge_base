---
id: 2026-12-30_arxiv-mzcache-on-device-llm-memory-multitasking-phones
date_published: 2026-09-01
date_found: 2026-12-30
type: academic-paper
title_en: "mzCache: keeping an on-device LLM responsive when a multitasking phone evicts its memory"
title_zh: "mzCache：多任务手机回收内存时保持端侧大模型的响应速度"
url: "https://arxiv.org/abs/2609.01338"
source_quality: full
topics: [on-device-LLM, KV-cache, memory, smartphone, TTFT]
topic_primary: on-device-inference
topics_secondary: [offload-energy]
technology: edge-ai
novelty_score: 3
cover: "https://arxiv.org/html/2609.01338v1/1.png"
cover_kind: figure
---

## Summary (EN)
mzCache is an on-device LLM inference system from Seoul National University and UC Berkeley, presented at MobiCom 2026 according to the paper. It addresses what happens when a user switches apps: the phone's operating system evicts the idle model weights and KV cache, and the next request must reload them from storage or recompute the cache. The paper's example shows time to first token rising from 0.8 s to 16 s.

The system splits LLM memory into fine-grained shared buffers so that it can be evicted and restored partially, uses the unified memory of the mobile SoC so that GPU inference proceeds while the CPU restores, and combines a hybrid swap for the KV cache with a backward-out, forward-in eviction order. It is implemented on llama.cpp and deployed as an Android app.

On a Galaxy S25+ and a OnePlus 12 running Qwen3-0.6B and EXAONE-4.0-1.2B with 8k-32k token contexts, the authors report 2.1-5.5 times lower time to first token than storage-backed partial offload. In a session of about 45 minutes and ten rounds of everyday app use on the S25+, the default OS paging configuration was killed by Android's low-memory killer, mzCache evicting 25 percentage points per pressure callback survived all ten rounds, and the 15-point setting was terminated in four of them.

## Summary (ZH)
mzCache 是首尔大学与加州大学伯克利分校提出的端侧大模型推理系统，论文注明发表于 MobiCom 2026。它针对用户切换应用时的情况：手机操作系统回收闲置的模型权重和 KV 缓存，下一次请求必须从存储重新加载或重新计算缓存。论文示例中首 token 时间从 0.8 秒升至 16 秒。

系统把大模型内存划分为细粒度共享缓冲区，使其可部分回收和部分恢复；利用移动 SoC 的统一内存，让 GPU 在 CPU 恢复数据的同时开始推理；对 KV 缓存采用混合交换，并按“从后向前换出、从前向后换入”的顺序管理。系统基于 llama.cpp 实现，以 Android 应用部署。

在运行 Qwen3-0.6B 和 EXAONE-4.0-1.2B、上下文 8k-32k token 的 Galaxy S25+ 与 OnePlus 12 上，作者报告首 token 时间比基于存储的部分卸载低 2.1-5.5 倍。在 S25+ 上约 45 分钟、十轮日常应用使用的会话中，默认的系统换页配置被 Android 低内存终止机制杀掉；每次内存压力回调回收 25 个百分点的 mzCache 十轮全部存活，回收 15 个百分点的配置在其中四轮被终止。

## Key technical points (EN)
- Model and devices: 0.6B and 1.2B models on two commercial phones; no network link is involved; numbers are measured on the phones.
- The paper puts weights plus KV cache of a small mobile model at 5-7 GB in long interactions, against typical 12 GB of phone RAM.
- General-purpose zRAM compression (lz4, zstd) saves only 0.2-9.3% on the KV cache in the authors' test.
- On the S25+, peak power during restoration is higher (19.2 W against 14.6 W for partial offload), but the authors report lower total energy because it finishes sooner.

## Key technical points (ZH)
- 模型与设备：两款商用手机上的 0.6B 与 1.2B 模型；不涉及网络链路；数据为手机实测。
- 论文称长交互下小型移动模型的权重加 KV 缓存可达 5-7 GB，而手机内存通常为 12 GB。
- 在作者测试中，通用的 zRAM 压缩（lz4、zstd）对 KV 缓存仅节省 0.2-9.3%。
- S25+ 上恢复阶段峰值功耗更高（19.2 W，对比部分卸载的 14.6 W），但作者报告因完成更快，总能耗更低。

## Why it matters / what's new (EN)
It measures a limit on what a phone can offer as an inference provider or local fallback: a resident model does not stay resident while the user does other things, and the restore cost shows up in time to first token.

## Why it matters / what's new (ZH)
它测量了手机作为推理提供方或本地兜底时的一个限制：用户使用其他应用时模型无法一直驻留内存，恢复代价会直接体现在首 token 时间上。

## Images
![Memory pressure under multitasking raises response time | 多任务内存压力导致响应时间上升](https://arxiv.org/html/2609.01338v1/1.png)
![Process memory trace on a Galaxy S25+ | Galaxy S25+ 上的进程内存轨迹](https://arxiv.org/html/2609.01338v1/2.png)
