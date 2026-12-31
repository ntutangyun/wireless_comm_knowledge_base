---
id: 2026-12-31_arxiv-llm-traffic-analysis-benchmark-side-channel
date_published: 2026-09-25
date_found: 2026-12-31
type: academic-paper
title_en: "A Large-Scale Benchmark and Risk Assessment of Traffic Analysis Attacks on Cloud LLM Services"
title_zh: "远端大模型服务流量分析风险的大规模基准与评估"
url: "https://arxiv.org/abs/2609.31877"
source_quality: full
topics: [side-channel, encrypted-traffic, privacy, multi-agent, LLM]
topic_primary: offload-security
topics_secondary: [edge-ai-networking]
technology: edge-ai
novelty_score: 3
cover: "https://arxiv.org/html/2609.31877v2/threat_model.png"
cover_kind: figure
---

## Summary (EN)
The authors study what a passive observer on the path can infer about remote LLM inference from encrypted packet metadata alone: sizes, directions, timing and bursts. They build a benchmark of 60,000 user-to-LLM interactions across 10 models and 6 prompt categories, plus 2,838 multi-agent executions covering 10 task categories and graph and star coordination topologies.

The traffic is real encrypted traffic, but it was not carried over a real network: model serving, capture and feature extraction ran on one server with two NVIDIA H100 NVL GPUs, capturing at the client-facing interface for single-agent runs and on a proxy-facing loopback interface for multi-agent runs, where all agents use a locally hosted Llama 3.2 3B through Ollama.

The authors report 97.7% balanced accuracy for identifying the serving model, 76.7% mean accuracy for identifying the prompt category, and up to 90.7% accuracy for identifying the multi-agent task. Rewording prompts weakens but does not remove the model-specific leakage, and tasks remain detectable when the observer sees only one agent's traffic. They conclude that defences would have to reshape the whole traffic profile rather than mask a single feature, at some cost in bandwidth, latency or usability.

## Summary (ZH)
作者研究路径上的被动观察者仅凭加密数据包元数据（大小、方向、时间间隔和突发）能对远端大模型推理推断出什么。他们构建了一个基准：10 个模型、6 类提示词的 60,000 次用户与大模型交互，以及覆盖 10 类任务、图状与星形两种协作拓扑的 2,838 次多智能体运行。

流量是真实的加密流量，但并未经过真实网络：模型服务、抓包和特征提取都在一台配两块 NVIDIA H100 NVL 的服务器上完成；单智能体场景在面向客户端的接口抓包，多智能体场景在面向代理的回环接口抓包，所有智能体经 Ollama 使用本地部署的 Llama 3.2 3B。

作者报告：识别服务模型的均衡准确率为 97.7%，识别提示词类别的平均准确率为 76.7%，识别多智能体任务的准确率最高 90.7%。改写提示词会削弱但不能消除模型特有的泄露；即使观察者只看到一个智能体的流量，任务仍可识别。作者认为防御需要重塑整体流量特征，而不是掩盖单一特征，并会付出带宽、时延或可用性上的代价。

## Key technical points (EN)
- Model class and devices: 10 open-weight models of a few billion to about 15B parameters on one H100 server; multi-agent runs on a 3B model.
- Link: none beyond local interfaces on the same host; a controlled measurement, with no radio and no wide-area jitter.
- Burst features alone reach 94.17% model identification in the paper's feature-family analysis (all features: 95.67%, one repetition per model and prompt).

## Key technical points (ZH)
- 模型类别与设备：参数量数十亿到约 150 亿的 10 个开放权重模型，运行于一台 H100 服务器；多智能体运行使用 3B 模型。
- 链路：仅同一主机上的本地接口；属受控测量，没有无线链路，也没有广域网抖动。
- 在论文的特征族分析中，仅用突发特征即可达到 94.17% 的模型识别率（全部特征为 95.67%，每个模型与提示词取一次重复）。

## Why it matters / what's new (EN)
`2026-12-23_arxiv-tokensniffer-llm-activity-inference-encrypted-80211-frames` infers LLM use and task type from 802.11 frames over the air. This benchmark works with packet traces on one host and adds multi-agent task inference. The figures come from a single host without network noise.

## Why it matters / what's new (ZH)
`2026-12-23_arxiv-tokensniffer-llm-activity-inference-encrypted-80211-frames` 从空口 802.11 帧推断大模型使用和任务类型。本基准使用单机上的数据包轨迹，并增加了多智能体任务推断。这些数字来自没有网络噪声的单机环境。

## Images
![Threat model: passive observer in user-to-LLM and multi-agent settings | 威胁模型：用户直连与多智能体场景中的被动观察者](https://arxiv.org/html/2609.31877v2/threat_model.png)
