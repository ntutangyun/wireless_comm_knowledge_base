---
id: 2026-12-08_arxiv-tokens-in-orbit-sage-sd-space-air-ground-speculative-decoding-llm-inference
date_published: 2026-11-02
date_found: 2026-12-08
technology: edge-ai
type: academic-paper
title_en: "Tokens in Orbit: Collaborative Large AI Inference across Space, Aerial, and Ground Networks"
title_zh: "轨道上的 Token：跨空间、空中与地面网络的大模型协同推理"
url: "https://arxiv.org/abs/2612.02465"
source_quality: full
topics: [LLM-inference, speculative-decoding, satellite-computing, space-air-ground, token-throughput, KV-cache, feeder-link]
topic_primary: compute-offloading
topics_secondary: [edge-orchestration]
novelty_score: 3
cover: "https://arxiv.org/html/2612.02465v1/figure1.png"
cover_kind: figure
---

## Summary (EN)

Sha, Li (Xidian University), Mashhadi, Tafazolli (University of Surrey) and Huang (University of Hong Kong) present SAGE-SD (Space-Air-Ground Elastic Speculative Decoding), a framework in which a lightweight draft model generates candidate tokens near the user (terrestrial or aerial edge nodes) and a larger target model verifies them in parallel at a cloud node or on a compute-enabled satellite. Instead of sending a whole task to orbit, the scheduler decides per request which stage runs where (local, terrestrial cloud, aerial drafting, orbital verification, distributed experts) from task urgency, satellite visibility window, propagation delay, feeder-link load, onboard energy and thermal margin, and the expected token acceptance rate. A hybrid policy applies rule-based feasibility checks first and then an RL-based selection of nodes, route, partition, batch size, confidence threshold and compression level. The article pairs the framework with a system-level evaluation, not a hardware measurement.

Link: satellite (simulated). The evaluation uses a modelled 72-satellite LEO constellation (six planes, 600 km, 53 degrees inclination, 20 degree minimum elevation), 20 ms per-link propagation delay plus 40 ms for gateway processing and orbital routing, and feeder-link and inter-satellite-link rates of 200 Mbps and 1 Gbps. Computation times are modelled effective per-token latencies for heterogeneous accelerators, not measured device performance; requests are GSM8K prompts with Llama-2-7B as target and TinyLlama-1.1B as draft (FP16, eight-token speculative batch). The link shapes the computation directly: orbital verification is chosen only when the remaining visibility window covers uplink, verification and return and the utility gain exceeds the best non-orbital mode, otherwise execution reverts to ground.

Against six baselines (cloud-only, onboard-only satellite, ground-edge split, satellite relay offloading, a SpaceMoE-style distributed-expert scheme and a PipeSD-style terrestrial edge-cloud speculative scheme), SAGE-SD's TPOT falls from 18.5 to 10.0 ms/token as output length grows from 128 to 1536 tokens, and at 1536 tokens the authors report TPOT savings of 49.5%, 61.5%, 43.8% and 23.1% over cloud, relay, SpaceMoE and PipeSD. TTFT at 128 tokens is 0.70 s against 0.86 s for PipeSD. In a thermal-constraint experiment (32 concurrent requests, eight visible satellites) SAGE-SD reaches 193 tokens/s at 40% normalized payload thermal utilization against 145 for SpaceMoE, and retains 136 tokens/s at 100% against 116 for PipeSD.

## Summary (ZH)

Sha、Li（西安电子科技大学）、Mashhadi、Tafazolli（萨里大学）和 Huang（香港大学）提出 SAGE-SD（空-天-地弹性推测解码）框架：轻量草稿模型在用户附近（地面或空中边缘节点）生成候选 token，由云节点或具备算力的卫星上的较大目标模型并行验证。调度器不是把整个任务送上轨道，而是针对每个请求，依据任务紧迫度、卫星可见窗口、传播时延、馈电链路负载、星上能量与热裕量以及预期 token 接受率，决定各阶段在何处运行（本地、地面云、空中草稿、轨道验证、分布式专家）。混合策略先做规则化可行性筛选，再用强化学习选择节点、路由、划分、批大小、置信度阈值和压缩级别。该文在提出框架的同时附有系统级评估，并非硬件实测。

所经链路：卫星（仿真）。评估使用建模的 72 颗卫星 LEO 星座（6 个轨道面、600 km、倾角 53 度、最低仰角 20 度），单跳传播时延 20 ms，另加 40 ms 网关处理与轨道路由时延，馈电链路和星间链路速率分别为 200 Mbps 和 1 Gbps。计算时间采用对异构加速器建模的有效单 token 时延，而非实测设备性能；请求取自 GSM8K 提示，目标模型为 Llama-2-7B，草稿模型为 TinyLlama-1.1B（FP16，8 token 推测批）。链路直接决定计算安排：仅当剩余可见窗口能覆盖上行、验证和回传，且效用增益超过最佳非轨道模式时才选择轨道验证，否则回退到地面执行。

与六个基线（仅云、仅星上、地面边缘拆分、卫星中继卸载、SpaceMoE 式分布式专家、PipeSD 式地面边缘-云推测方案）相比，输出长度从 128 增至 1536 个 token 时，SAGE-SD 的 TPOT 从 18.5 降至 10.0 ms/token；在 1536 个 token 时，作者报告相对云、中继、SpaceMoE 和 PipeSD 的 TPOT 分别降低 49.5%、61.5%、43.8% 和 23.1%。128 个 token 时的 TTFT 为 0.70 s，PipeSD 为 0.86 s。在热约束实验（32 个并发请求、8 颗可见卫星）中，SAGE-SD 在归一化载荷热利用率 40% 时达到 193 tokens/s，SpaceMoE 为 145；在 100% 时仍保持 136 tokens/s，PipeSD 为 116。

## Key technical points (EN)

- Stages of inference (prompt collection, draft generation, state compression, target verification, cache reuse) are mapped to terrestrial, aerial and orbital layers; the aerial layer compresses intermediate representations, shares KV cache and runs drafting.
- The scheduler observes three state maps (task, communication, resource) plus decoding information such as draft-token confidence, predicted acceptance rate and token backlog; rules remove infeasible choices (visibility window shorter than verification time, thermally limited node, privacy-sensitive state over an untrusted route) before the RL policy chooses.
- Orbital verification is selected only if its utility exceeds the best feasible non-orbital mode by a margin; thermal controls (throttling, duty cycling, task shedding) begin at 80% of the safe thermal budget in the experiment.
- Section V gives an illustrative uplink calculation: an eight-token batch with a 4096-dimensional hidden state is about 65.5 kB in FP16 and about 16.4 kB at 4-bit quantization, which at an illustrative 5 Mbps uplink in a 5 MHz NTN channel is about 105 ms versus 26 ms.
- Evaluation basis as the paper describes it: computation times are modelled, not measured, and the evaluation is system-level simulation. The authors note ChatGPT was used for writing support and visual content.

## Key technical points (ZH)

- 推理阶段（提示收集、草稿生成、状态压缩、目标验证、缓存复用）被映射到地面、空中和轨道三层；空中层负责压缩中间表示、共享 KV 缓存并运行草稿生成。
- 调度器观察三类状态图（任务、通信、资源）以及草稿 token 置信度、预测接受率和 token 积压等解码信息；规则先剔除不可行选项（可见窗口短于验证时间、热受限节点、隐私敏感状态经不可信路由），再由强化学习策略做选择。
- 仅当轨道验证的效用超过最佳可行非轨道模式并达到一定裕量时才选用；实验中热控制（降频、占空比控制、任务丢弃）在安全热预算的 80% 开始。
- 第 V 节给出示意性上行计算：8 个 token、隐藏维度 4096 的批在 FP16 下约 65.5 kB，4 比特量化后约 16.4 kB；在示意性的 5 Mbps 上行、5 MHz NTN 信道下，传输时间约从 105 ms 降到 26 ms。
- 论文说明的评估基础：计算时间为建模值而非实测，评估为系统级仿真。作者还说明写作辅助和图示使用了 ChatGPT。

## Why it matters / what's new (EN)

It places speculative decoding across a satellite link where the state of the link (visibility window, propagation delay, feeder-link load), together with onboard energy and thermal limits and the expected token acceptance rate, decides whether verification happens in orbit. In the KB it sits beside the satellite offloading and in-orbit inference entries as a large-language-model example; the numbers come from a simulation with modelled compute times, so they describe the authors' model rather than a deployed system.

## Why it matters / what's new (ZH)

该文把推测解码放到卫星链路上，由链路状态（可见窗口、传播时延、馈电链路负载）以及星上能量与热限制和预期 token 接受率共同决定验证是否在轨道上进行。在 KB 中，它与卫星卸载和在轨推理条目并列，是一个大语言模型示例；数字来自计算时间为建模值的仿真，反映的是作者的模型而非已部署系统。
