---
id: 2026-11-25_arxiv-edge-device-collaborative-llm-inference-6g-ai-edge-hil-netem
date_published: 2026-08-01
date_found: 2026-11-25
technology: edge-ai
type: academic-paper
title_en: "Rethinking Edge-Device Collaborative LLM Inference for 6G AI Edge: An Empirical Evaluation (hardware-in-the-loop, emulated network)"
title_zh: "重新审视面向 6G AI Edge 的端边协同大模型推理：一项实证评估（硬件在环、网络仿真）"
url: "https://arxiv.org/abs/2611.27994"
source_quality: full
topics: [LLM-inference, model-split, speculative-decoding, model-routing, hardware-in-the-loop, network-emulation, TTFT]
topic_primary: compute-offloading
topics_secondary: [edge-ai-networking]
novelty_score: 3
---

## Summary (EN)

The article from Beijing University of Posts and Telecommunications, Minzu University of China and HKUST (Shanghai) evaluates four edge-device collaborative LLM inference paradigms under network conditions: edge inference, model routing, model split and speculative decoding. The first two are grouped as offloading-based and the last two as activation-based. The abstract describes the study as the first unified hardware-in-the-loop empirical study of these paradigms under practical network conditions (the authors' own claim).

Testbed (all figures in this entry are from version 2 of the paper, dated 3 December 2026): an NVIDIA Jetson AGX Orin (64 GB) acts as the device and an NVIDIA RTX 4090 server as the edge, running Llama3.1-8B (large) and Qwen2-1.5B (small, the second model routing candidate) with Hugging Face Transformers; speculative decoding uses an EAGLE-3 draft model on the device. Link: a 6G-like link whose impairments are emulated, not a real 6G radio link. The two machines are connected over a local area network (measured baseline about 248 Mbps uplink and 258 Mbps downlink) and Linux tc-netem shapes it into six profiles: normal, delay-jitter (5 ms delay, 1 ms jitter), 1% packet loss, a joint profile, a 50 Mbps uplink limit and a 50 Mbps downlink limit. Latency is decomposed into four stages (end-device compute, uplink, edge compute, downlink), with Chrony clock synchronisation below 100 microseconds.

The article closes by proposing a three-phase context-aware orchestration loop and a research roadmap: the device side identifies the task requirements (latency tolerance, raw-data locality, task type), the edge orchestrator combines them with network and computing conditions to pick a paradigm, and the system monitors the channel and falls back mid-session (for example from model split to edge inference, when sending the raw input is permitted).

## Summary (ZH)

来自北京邮电大学、中央民族大学和香港科技大学（上海）的这篇文章，在网络条件下评估四种端边协同大模型推理范式：边缘推理、模型路由、模型切分和投机解码。前两者归为基于卸载的范式，后两者归为基于激活传输的范式。摘要称这是对这些范式在实际网络条件下的首个统一硬件在环实证研究（作者自述）。

测试台（本条目中的数据均取自论文第 2 版，日期为 2026 年 12 月 3 日）：以 NVIDIA Jetson AGX Orin（64 GB）为终端设备，以 NVIDIA RTX 4090 服务器为边缘节点，运行 Llama3.1-8B（大模型）与 Qwen2-1.5B（小模型，模型路由的第二个候选），使用 Hugging Face Transformers；投机解码在终端侧使用 EAGLE-3 草稿模型。所经链路：损伤由仿真施加的类 6G 链路，并非真实 6G 无线链路。两台机器通过局域网相连（实测基线约为上行 248 Mbps、下行 258 Mbps），由 Linux tc-netem 整形为六种配置：正常、时延抖动（5 ms 时延、1 ms 抖动）、1% 丢包、联合配置、上行限速 50 Mbps 以及下行限速 50 Mbps。时延被分解为四个阶段（终端计算、上行、边缘计算、下行），并用 Chrony 做 100 微秒以内的时钟同步。

文章最后提出三阶段的上下文感知编排闭环和研究路线图：终端侧识别任务需求（时延容忍度、原始数据本地性、任务类型），边缘编排器结合网络与算力状况选择范式，系统监测信道并在会话中途回退（例如在允许传输原始输入时，由模型切分回退到边缘推理）。

## Key technical points (EN)

- Edge inference: TTFT (time to first token) is 73.13 ms under normal conditions; network impairments can inflate TTFT to about 4.4x its normal-profile value (speculative decoding, 613.39 ms to 2692.26 ms under the joint profile).
- Model split (split after the first Transformer layer): TTFT is 367.10 ms, of which the uplink is 175.19 ms; under packet loss the uplink rises to 345.60 ms and under the 50 Mbps uplink limit to 408.46 ms. About 2.3 MB of hidden-state tensors are sent uplink per prefill.
- Speculative decoding (the evaluated hidden-state-based EAGLE-3 implementation): the downlink takes 491.37 ms of TTFT and per-token latency (TPOT) is 63.61 ms, above edge inference at 41.20 ms; about 6.3 MB of hidden states is sent downlink during prefill. The paper notes that this overhead is specific to its deployment and is not inherent to all speculative decoding methods.
- Model routing requests sent to the small model reach 50.27 ms TTFT and 26.85 ms TPOT; in a device-edge-cloud extension, routing that jointly accounts for network latency, KV-cache reuse and serving load reduces the network-induced increase in mean TTFT by about 58% relative to least-load routing.
- No single paradigm dominates across all performance dimensions, which motivates the adaptive orchestration framework; the roadmap lists network-aware KV-cache orchestration, cross-paradigm feature compression and stateful session migration with interoperable KV-cache serialisation.

## Key technical points (ZH)

- 边缘推理：正常条件下 TTFT（首 token 时延）为 73.13 ms；网络损伤可使 TTFT 升至正常配置下的约 4.4 倍（投机解码在联合配置下由 613.39 ms 升至 2692.26 ms）。
- 模型切分（在第一个 Transformer 层之后切分）：TTFT 为 367.10 ms，其中上行 175.19 ms；丢包条件下上行升至 345.60 ms，上行限速 50 Mbps 时升至 408.46 ms。每次预填充约需上行传输 2.3 MB 隐状态张量。
- 投机解码（所评估的基于隐状态的 EAGLE-3 实现）：下行在 TTFT 中耗时 491.37 ms，单 token 时延（TPOT）63.61 ms，高于边缘推理的 41.20 ms；预填充阶段下行传输约 6.3 MB 隐状态。论文指出这一开销是其部署方式特有的，并非所有投机解码方法的固有要求。
- 模型路由中分配给小模型的请求 TTFT 为 50.27 ms、TPOT 为 26.85 ms；在端-边-云扩展场景中，联合考虑网络时延、KV 缓存复用和服务负载的路由，相对最小负载路由可将网络引起的平均 TTFT 增量降低约 58%。
- 没有任何单一范式在所有性能维度上占优，这推动了自适应编排框架；路线图列出网络感知的 KV 缓存编排、跨范式特征压缩，以及带可互操作 KV 缓存序列化的有状态会话迁移。

## Why it matters / what's new (EN)

The numbers show where each LLM collaboration paradigm pays for transmission, even under the Normal profile: model split spends 175.19 ms of a 367.10 ms TTFT on the uplink, and speculative decoding pays on the downlink. They come from a local area network with tc-netem profiles, which the paper calls a simplified approximation of wireless conditions; the real 6G radio behaviour is not tested.

## Why it matters / what's new (ZH)

这些数字显示各大模型协同范式的传输代价落在何处（即使在正常配置下）：模型切分在 367.10 ms 的 TTFT 中有 175.19 ms 花在上行，投机解码则在下行付出代价。数据来自加 tc-netem 配置的局域网，论文称其为对无线条件的简化近似；未测试真实 6G 无线电行为。

## Images

![Testbed architecture and paradigm workflows | 测试台架构与各范式流程](https://arxiv.org/html/2611.27994v1/x7.png)
