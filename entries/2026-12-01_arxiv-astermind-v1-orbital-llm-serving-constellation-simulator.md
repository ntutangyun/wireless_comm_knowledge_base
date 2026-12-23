---
id: 2026-12-01_arxiv-astermind-v1-orbital-llm-serving-constellation-simulator
date_published: 2026-11-26
date_found: 2026-12-01
type: academic-paper
technology: satellite
title_en: "AsterMind V1: Exploring Space Intelligence"
title_zh: "AsterMind V1：探索太空智能"
url: "https://arxiv.org/abs/2611.35599"
source_quality: full
topics: [orbital computing, LLM serving, LEO constellation, simulation, KV cache, request scheduling, inter-satellite links]
topic_primary: sat-ai
topics_secondary: [leo-constellations]
novelty_score: 3
cover: "https://arxiv.org/html/2611.35599v1/Figures/network_architecture.png"
cover_kind: figure
---

## Summary (EN)

Lidong Guo, Yuze Liu, Jinwen Huang, Teng Jia, Qian Wang, Shengen Yan, Shengqing Shi, Yi Shan, Zhenhua Zhu and Yu Wang (affiliations listed as GUANYU, Tsinghua University, University of Chinese Academy of Sciences, UESTC and BUPT) introduce AsterMind, an extensible simulation framework that jointly models orbital dynamics, computation and communication to evaluate LLM serving from compute satellites in LEO. The paper's premise is that provisioning compute and power in orbit does not guarantee usable serving capacity, because orbital motion keeps changing ground access and inter-satellite paths while request execution changes compute load and reusable session state.

The envisioned system organises compute satellites into formations ("compute cells"); user requests go through ground gateways and relay satellites to one cell, which runs inference and returns the response. AsterMind has an offline constellation builder (satellite, formation and constellation levels, with precomputed time-resolved geometry and candidate links) and a state-coupled runtime engine that replays geo-temporal workloads on a shared event timeline. The code is stated to be open-sourced on GitHub (GUANYU-Tech/AsterMind).

## Summary (ZH)

Lidong Guo、Yuze Liu、Jinwen Huang、Teng Jia、Qian Wang、Shengen Yan、Shengqing Shi、Yi Shan、Zhenhua Zhu 和 Yu Wang（单位列为 GUANYU、清华大学、中国科学院大学、电子科技大学和北京邮电大学）提出 AsterMind，这是一个可扩展的仿真框架，联合建模轨道动力学、计算与通信，用于评估低轨计算卫星上的大模型推理服务。论文的前提是：在轨配置算力和电力并不保证可用的服务能力，因为轨道运动不断改变地面接入和星间路径，而请求执行又会改变计算负载和可复用的会话状态。

所设想的系统将计算卫星组织为编队（“计算单元”）；用户请求经地面网关和中继卫星送达某一个计算单元，由其执行推理并返回结果。AsterMind 包含离线星座构建器（卫星、编队、星座三级，预计算随时间变化的几何和候选链路）以及状态耦合的运行时引擎，后者在共享事件时间线上回放地理-时间分布的负载。文中称代码已在 GitHub（GUANYU-Tech/AsterMind）开源。

## Key technical points (EN)

- Motivating example in the paper: for a satellite in a 550 km orbit with a period of about 95.5 minutes, an overhead pass gives about 4.5 minutes of visibility; two requests at the same gateway can reach ten and three compute satellites respectively within the same time budget.
- Case study: a 24-hour multi-turn workload of 215,722 requests built from WildChat; each cell serves GLM-5.2 in BF16 on eight H200 GPUs per satellite (tensor parallel 8 within a satellite, pipeline parallel 4 across four satellites); topology snapshots every 60 s.
- Three scheduling policies compared: nearest, session-fixed and least-loaded. Median time to first token (TTFT) was 119.5 ms (nearest), 121.0 ms (session-fixed) and 162.8 ms (least-loaded); P99 TTFT was 639.1, 359.3 and 387.4 ms. Least-loaded had the lowest time per output token and, versus nearest, reduced TPOT by up to 56.2% and end-to-end latency by up to 38.9%.
- KV-cache reuse on later turns: 98.0% (session-fixed), 56.1% (nearest) and 7.6% (least-loaded). For 1,178 requests with at least 4,096 tokens of prior context, median TTFT was 182.6 ms (session-fixed) versus 462.1 ms (least-loaded). Mean uplink delay was 24.7, 31.6 and 46.3 ms respectively.

## Key technical points (ZH)

- 论文中的动机示例：550 km 轨道、周期约 95.5 分钟的卫星，一次过顶仅提供约 4.5 分钟可见时间；同一网关的两个请求在相同时间预算内分别能到达十颗和三颗计算卫星。
- 案例研究：基于 WildChat 构建 24 小时多轮负载，共 215,722 个请求；每个计算单元在每颗卫星八块 H200 GPU 上以 BF16 运行 GLM-5.2（卫星内张量并行 8，跨四颗卫星流水并行 4）；拓扑快照每 60 s 一次。
- 对比三种调度策略：就近、会话固定和最小负载。首 token 时延（TTFT）中位数分别为 119.5 ms（就近）、121.0 ms（会话固定）、162.8 ms（最小负载）；P99 TTFT 分别为 639.1、359.3 和 387.4 ms。最小负载策略的每输出 token 时间最低，相比就近策略，TPOT 最多降低 56.2%，端到端时延最多降低 38.9%。
- 后续轮次的 KV 缓存复用率：会话固定 98.0%，就近 56.1%，最小负载 7.6%。对 1,178 个先前上下文至少 4,096 token 的请求，TTFT 中位数在会话固定下为 182.6 ms，在最小负载下为 462.1 ms。平均上行时延分别为 24.7、31.6 和 46.3 ms。

## Why it matters / what's new (EN)

The paper states it is the first open-sourced simulation platform for space intelligence computing (the authors' claim) and argues that existing orbital, network and onboard-system simulators, used in isolation, leave the interaction between orbital conditions and LLM inference progress unmodelled. The reported numbers come from simulation of a hypothetical constellation, not from in-orbit hardware.

## Why it matters / what's new (ZH)

论文声称这是首个面向太空智能计算的开源仿真平台（作者自述），并指出现有轨道、网络和星载系统仿真工具若单独使用，无法刻画轨道条件与大模型推理进程之间的相互作用。文中数据来自对假想星座的仿真，并非在轨硬件结果。

## Images

None.
