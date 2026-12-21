---
id: 2026-12-21_arxiv-faithkv-device-edge-kv-cache-collaboration-wireless-bandwidth
date_published: 2026-12-17
date_found: 2026-12-21
type: academic-paper
technology: edge-ai
title_en: "FaithKV: Diagnosing and Mitigating Faithfulness Collapse in Heterogeneous KV-Cache Collaboration"
title_zh: "FaithKV：异构 KV 缓存协同中忠实性崩塌的诊断与缓解"
url: "https://arxiv.org/abs/2612.28330"
source_quality: full
topics: [collaborative-llm-inference, kv-cache-transfer, bandwidth-adaptive-upload, device-edge-collaboration, split-inference]
topic_primary: compute-offloading
topics_secondary: [edge-orchestration]
novelty_score: 3
---

## Summary (EN)
The paper (arXiv 2612.28330, 21 pages; Ziming Dai, Department of Data Science, City University of Hong Kong) studies device-edge collaborative LLM inference in which an on-device small language model sends precomputed key-value (KV) caches built from a long, noisy private history to a stronger edge LLM, while the raw text stays on the device. The authors report that existing cross-model KV baselines tend to degenerate into content-insensitive soft prompts on noisy histories (they call this "faithfulness collapse"), and that the setting also has cross-hop retrieval blind spots and a constrained wireless uplink.

FaithKV combines asymmetric dual-view handshaking and bandwidth-adaptive sparse low-bit (INT4) uploading, so that relevant evidence is sent within a wireless budget in a single device-edge round trip, with a manifold-locked, anti-shortcut edge translator trained contrastively to make the edge model read the transferred states. Across two model families, three heterogeneous model pairs and five benchmarks, the paper reports "tens to a few hundred KiB" of traffic, the strongest counterfactual faithfulness (Δd) across all open-ended and multiple-choice benchmarks, and substantial accuracy gains on multi-hop QA and long-term memory, while noting binary-prior and cross-family limits.

Link: simulated, not measured over a radio. Results are reported at a nominal 100 Mbps, at 500 Mbps labelled as a Wi-Fi 6 operating point (Qwen3-0.6B to 8B), and in a bandwidth sweep from 2 to 500 Mbps. The authors state that latency numbers combine measured GPU compute with analytical transmission time and do not measure mobile hardware latency, NIC jitter or battery energy (left to future work).

## Summary (ZH)
论文（arXiv 2612.28330，21 页；作者 Ziming Dai，香港城市大学数据科学系）研究端边协同大模型推理：端侧小语言模型把由冗长、含噪的私有历史预先计算的键值（KV）缓存发送给更强的边缘大模型，原始文本保留在端侧。作者报告，现有跨模型 KV 基线在含噪历史上容易退化为与内容无关的软提示（称为“忠实性崩塌”），且该场景还存在跨跳检索盲区和受限的无线上行带宽。

FaithKV 结合非对称双视角握手与带宽自适应的稀疏低比特（INT4）上传，使相关证据在无线预算内通过一次端边往返送达，并用流形锁定、抗捷径的边缘翻译器（对比训练）促使边缘模型真正读取传入状态。在两类模型族、三组异构模型对和五个基准上，论文报告以“数十到数百 KiB”的流量在所有开放式与多项选择基准上取得最强的反事实忠实性（Δd），并在多跳问答与长期记忆上取得明显准确率提升，同时说明了二值先验与跨模型族方面的边界。

链路：仿真，非无线实测。结果在名义 100 Mbps、标注为 Wi-Fi 6 工作点的 500 Mbps（Qwen3-0.6B 至 8B）以及 2 至 500 Mbps 带宽扫描下给出。作者说明时延数据由实测 GPU 计算与解析传输时间组合而成，未测量移动端硬件时延、网卡抖动与电池能耗（留待后续工作）。

## Key technical points (EN)
- Link: device-to-edge wireless uplink, simulated as a bandwidth cap (nominal 100 Mbps; 500 Mbps "Wi-Fi 6" point; sweep 2 to 500 Mbps). No radio measurement.
- Interface: KV-only; raw text is withheld from the uplink; one device-edge round trip.
- Device side: chunk selection under a bandwidth budget (chunk count chosen against a latency penalty), sparse anchor layers, per-channel low-bit encoding with bandwidth-aware truncation.
- Edge side: manifold-locked translator (ridge warm-start, native-projection subspace locking, donor-contrastive training).
- Reported: tens to a few hundred KiB of traffic; zero-retraining Pareto curves over a 50x bandwidth range (2 to 100 Mbps) in the paper's text.
- Latency: measured GPU compute plus analytical transmission.

## Key technical points (ZH)
- 链路：端到边缘的无线上行，以带宽上限仿真（名义 100 Mbps；500 Mbps “Wi-Fi 6” 点；2 至 500 Mbps 扫描），无射频实测。
- 接口：仅 KV；原始文本不上行；一次端边往返。
- 端侧：在带宽预算下选择文本块（以时延惩罚权衡块数）、稀疏锚点层、逐通道低比特编码并按带宽截断。
- 边缘侧：流形锁定翻译器（岭回归热启动、原生投影子空间锁定、供体对比训练）。
- 报告结果：数十到数百 KiB 流量；在 50 倍带宽范围（2 至 100 Mbps）上给出免重训的帕累托曲线。
- 时延：实测 GPU 计算加解析传输时间。

## Why it matters / what's new (EN)
Here the wireless budget decides what the device uploads: the selection and quantisation of KV states are driven by the available bandwidth, so removing the link would change the contribution. The authors present the single-round-trip, retriever-free KV collaboration as their contribution; this is their own claim, not checked against other work. The link is a simulated bandwidth model, so the numbers say nothing about real Wi-Fi behaviour.

## Why it matters / what's new (ZH)
这里无线预算决定端侧上传什么：KV 状态的选择与量化由可用带宽驱动，去掉链路则贡献不同。作者将单次往返、无需检索器的 KV 协同视为自身贡献，这是其自述，未与其他工作核对。链路为仿真的带宽模型，因此数字不能说明真实 Wi-Fi 的表现。

## Images
![FaithKV overview | FaithKV 总体框架](https://arxiv.org/html/2612.28330v1/fig_overview.png)
