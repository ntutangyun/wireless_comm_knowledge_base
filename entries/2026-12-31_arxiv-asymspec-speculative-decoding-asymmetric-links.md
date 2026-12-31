---
id: 2026-12-31_arxiv-asymspec-speculative-decoding-asymmetric-links
date_published: 2026-08-05
date_found: 2026-12-31
type: academic-paper
title_en: "AsymSpec: Efficient Cloud-Edge Speculative Decoding over Asymmetric Networks"
title_zh: "AsymSpec：面向上下行不对称网络的端云推测解码"
url: "https://arxiv.org/abs/2608.04974"
source_quality: full
topics: [speculative-decoding, edge-cloud, uplink, scheduling, LLM]
topic_primary: compute-offloading
topics_secondary: [edge-ai-networking]
technology: edge-ai
novelty_score: 3
cover: "https://arxiv.org/html/2608.04974v1/Spec-0.png"
cover_kind: figure
---

## Summary (EN)
This paper from Tianjin University places the draft model of speculative decoding at an edge gateway and the target model in the cloud, and looks at what crosses the link in each direction. A verification exchange that uploads a full vocabulary-sized probability distribution per candidate token loads the uplink far more than the downlink: the authors compute 0.98 to 1.16 MiB of upload for only four candidate positions, against a 64-byte download.

AsymSpec uploads only what is needed to test acceptance and returns richer correction data on the downlink, only after a rejection. A total-variation certificate decides whether a small top-K answer from the target is enough, with fallback to the full distribution. A second mechanism drafts for other, independent requests while one request waits for verification, instead of drafting ahead on an unconfirmed prefix.

The prototype uses one RTX 3090 at the edge and four A100 GPUs as the cloud, with Qwen3 4B/32B, GLM-4 9B/32B and Llama 3.1 8B/70B pairs. Linux traffic control and NetEm emulate three access profiles (uplink/downlink 50/150, 150/1,000 and 250/2,500 Mbps), described by the authors as ranges consistent with commercial 4G/5G measurements. The authors report 2.82 to 28.03 times the output-token throughput of the strongest baseline at each operating point, and a geometric-mean throughput that changes by 1.9% from the strongest to the weakest profile while the three baselines lose 71.4% to 78.6%.

## Summary (ZH)
本文来自天津大学：把推测解码的草稿模型放在边缘网关、目标模型放在云端，并考察链路两个方向上分别传什么。若验证交互为每个候选 token 上传整个词表大小的概率分布，上行负担远大于下行：作者计算，仅 4 个候选位置的上传量就有 0.98 至 1.16 MiB，而下载只有 64 字节。

AsymSpec 上行只传验收所需的内容，更丰富的纠正数据仅在拒绝发生后经下行返回；用全变差证书判断目标模型返回较小的 top-K 是否足够，否则回退到完整分布。另一机制是在某个请求等待验证时，为其他相互独立的请求起草，而不是在未确认的前缀上超前起草。

原型在边缘用一块 RTX 3090，云端用四块 A100，模型对为 Qwen3 4B/32B、GLM-4 9B/32B 和 Llama 3.1 8B/70B。用 Linux traffic control 与 NetEm 仿真三种接入条件（上行/下行 50/150、150/1,000、250/2,500 Mbps），作者称其带宽范围与商用 4G/5G 测量一致。作者报告：各工作点的输出 token 吞吐为最强基线的 2.82 至 28.03 倍；从最强到最弱的网络条件，几何平均吞吐变化 1.9%，而三种基线下降 71.4% 至 78.6%。

## Key technical points (EN)
- Model class and devices: 4B to 9B draft models on an RTX 3090; 32B to 70B targets on A100 GPUs.
- Link: emulated asymmetric bandwidth (NetEm); no radio link; throughput is measured on real GPUs under that emulation.
- Workloads are GSM8K and HumanEval with many concurrent requests; the reported tokens per second are system throughput, not one user's generation speed.
- In the weakest profile, removing the asymmetric correction and top-K support together cuts throughput by 98.6% (authors' ablation).

## Key technical points (ZH)
- 模型类别与设备：RTX 3090 上的 4B 至 9B 草稿模型；A100 上的 32B 至 70B 目标模型。
- 链路：仿真的上下行不对称带宽（NetEm），无无线链路；吞吐是在该仿真下于真实 GPU 上实测。
- 负载为 GSM8K 和 HumanEval，多请求并发；所报 tokens/s 是系统吞吐，不是单个用户的生成速度。
- 在最弱条件下，同时去掉不对称纠正和 top-K 支持会使吞吐下降 98.6%（作者的消融实验）。

## Why it matters / what's new (EN)
Upload is often the narrower direction on a wireless access link, and this paper gives payload sizes and a protocol for keeping the frequent upload small. Related entries on the same theme: `2026-09-03_arxiv-acespec-edge-cloud-speculative-decoding-wan`, which also sends compact data over a shaped link.

## Why it matters / what's new (ZH)
无线接入链路上行往往是较窄的方向，本文给出了载荷大小，以及让高频上行保持小数据量的协议。相关条目：`2026-09-03_arxiv-acespec-edge-cloud-speculative-decoding-wan` 同样在限速链路上传紧凑数据。

## Images
![Prior cloud-edge speculative serving compared with AsymSpec | 既有端云推测解码与 AsymSpec 对比](https://arxiv.org/html/2608.04974v1/Spec-0.png)
![Stop-and-wait, same-request runahead and confirmed-prefix multi-request scheduling | 停等、同请求超前与已确认前缀多请求调度](https://arxiv.org/html/2608.04974v1/Spec-1.png)
