---
id: 2026-12-30_arxiv-mint-genai-traffic-model-ethernet-wifi-5g
date_published: 2026-09-28
date_found: 2026-12-30
type: academic-paper
title_en: "MINT: a measurement-driven model of generative AI network traffic across Ethernet, Wi-Fi and 5G"
title_zh: "MINT：覆盖以太网、Wi-Fi 与 5G 的生成式 AI 网络流量实测建模"
url: "https://arxiv.org/abs/2609.35742"
source_quality: full
topics: [AI-traffic, traffic-model, Wi-Fi, ns-3, LLM]
topic_primary: edge-ai-networking
topics_secondary: [compute-offloading]
technology: edge-ai
novelty_score: 3
cover: "https://arxiv.org/html/2609.35742v1/title_diagram.png"
cover_kind: figure
---

## Summary (EN)
MINT is a measurement and modelling framework for the network traffic of generative AI services, by authors at Rensselaer Polytechnic Institute and Samsung Research America, accepted to ACM WiNTECH 2026 according to the paper. It responds to the lack of measurement-driven AI traffic models in packet-level simulators.

The authors call provider APIs directly from a Python client and capture each session inside a dedicated Linux network namespace, so that browser and background traffic is excluded (the code-generation traces come from Claude Code and Codex, and the burst models are fitted on ChatGPT data). They report nearly 10,000 client-side session traces over four modalities (text to text, text to image, image to text, code generation), three providers (OpenAI, Anthropic, Qwen), cloud servers and an edge vLLM server, and Ethernet, Wi-Fi and 5G access. Packet inter-arrival times are grouped into time-scale burst regimes, fitted to distributions and reproduced as an ns-3 client/server application pair.

Findings reported: the uplink/downlink mix changes by modality and by phase of a session; streamed text has a median burst inter-arrival time of 10 ms, well below the 100 ms token rate used by a simple token generator in earlier work; and the largest-scale burst timing is consistent across Ethernet, Wi-Fi and 5G, which the authors read as a property of the application rather than the access network. Simulated traffic matches measured burst inter-arrival distributions within 2-25% normalised Wasserstein distance, against deviations of up to 491% for the constant-rate baseline.

Limitations stated by the authors: the model covers single-shot text and image API calls, not browser or app traffic, multi-turn use with think time, or agentic workloads, and stage boundaries are inferred from encrypted packets. Dataset, capture framework and ns-3 code are released.

## Summary (ZH)
MINT 是面向生成式 AI 服务网络流量的测量与建模框架，作者来自伦斯勒理工学院和三星美国研究院，论文注明已被 ACM WiNTECH 2026 接收。它针对的问题是包级仿真器缺少基于实测的 AI 流量模型。

作者用 Python 客户端直接调用各服务商 API，并在独立的 Linux 网络命名空间中抓取每个会话，以排除浏览器和后台流量（代码生成轨迹来自 Claude Code 和 Codex，突发模型以 ChatGPT 数据拟合）。数据包括近 10,000 条客户端会话轨迹，覆盖四种模态（文本到文本、文本到图像、图像到文本、代码生成）、三家服务商（OpenAI、Anthropic、Qwen）、云端服务器和一台边缘 vLLM 服务器，以及以太网、Wi-Fi 和 5G 三种接入。包到达间隔按时间尺度划分为不同突发层级，拟合分布后在 ns-3 中实现为一对客户端/服务器应用。

论文报告的发现：上下行比例随模态和会话阶段变化；流式文本的突发到达间隔中位数为 10 ms，远小于此前一种简单 token 生成器采用的 100 ms token 速率；最大尺度的突发时序在以太网、Wi-Fi 和 5G 上一致，作者据此认为它取决于应用而非接入网络。仿真流量与实测突发间隔分布的归一化 Wasserstein 距离为 2-25%，恒定速率基线的偏差最高达 491%。

作者说明的局限：模型只覆盖单轮文本与图像 API 调用，不含浏览器或应用流量、带思考时间的多轮使用和智能体负载；阶段边界由加密报文推断。数据集、抓取框架和 ns-3 代码已公开。

## Key technical points (EN)
- Workloads and links: large commercial and open models (including Qwen 3.5 122B) served in the cloud or on an edge server; client access over real Ethernet, Wi-Fi and a 5G modem; traces are measured, the reproduction is simulated in ns-3.
- Over Wi-Fi and 5G the sub-burst and serialisation regimes are blurred, so the authors use a throughput-based burst extraction there.
- Text modalities transfer far less data than image modalities; image-to-text is upload-heavy followed by a small text response.
- A multi-turn code-generation run is shown qualitatively and not modelled.

## Key technical points (ZH)
- 负载与链路：大型商用与开源模型（含 Qwen 3.5 122B），部署在云端或边缘服务器；客户端经真实的以太网、Wi-Fi 和 5G 模组接入；轨迹为实测，复现部分为 ns-3 仿真。
- 在 Wi-Fi 和 5G 上，子突发与串行化层级变得模糊，作者改用基于吞吐量的突发提取方法。
- 文本类模态的传输数据量远小于图像类；图像到文本表现为较大的上传后接小的文本响应。
- 多轮代码生成只做定性展示，未建模。

## Why it matters / what's new (EN)
It provides an open, reusable traffic source for simulating AI sessions on a WLAN. It complements 2026-12-14_arxiv-agent-traffic-6g-workload-real-cellular-telemetry, which measured agent traffic on a cellular link.

## Why it matters / what's new (ZH)
它提供了可复用的开源流量源，可用于在 WLAN 仿真中模拟 AI 会话。与在蜂窝链路上测量智能体流量的条目 2026-12-14_arxiv-agent-traffic-6g-workload-real-cellular-telemetry 互补。

## Images
![MINT pipeline: measurements, models and simulation | MINT 流程：测量、建模与仿真](https://arxiv.org/html/2609.35742v1/title_diagram.png)
![Measurement testbed | 测量测试床](https://arxiv.org/html/2609.35742v1/testbench.png)
