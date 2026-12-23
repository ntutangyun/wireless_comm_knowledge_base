---
id: 2026-12-09_arxiv-muse-memory-device-cloud-online-video-understanding-uplink-constrained
date_published: 2026-12-01
date_found: 2026-12-09
technology: edge-ai
type: academic-paper
title_en: "Recall Before Glimpse: A Memory-based Device-Cloud Collaborative System for Online Video Understanding on Mobile Devices"
title_zh: "先回忆再一瞥：面向移动设备在线视频理解的基于记忆的端云协同系统"
url: "https://arxiv.org/abs/2612.01295"
source_quality: full
topics: [device-cloud-collaboration, VideoLLM, uplink-bandwidth, frame-selection, visual-token-memory, online-video-understanding]
topic_primary: compute-offloading
topics_secondary: [task-oriented-communication]
novelty_score: 3
cover: "https://arxiv.org/html/2612.01295v1/figure/fig1_left.png"
cover_kind: figure
---

## Summary (EN)

A team from the University of Science and Technology of China and the University of Hong Kong presents Muse, a device-cloud system for online video understanding with video large language models (VideoLLMs) on mobile devices. The paper's starting point is that existing edge-cloud systems upload query-relevant frames for every query, which performs poorly over a constrained uplink. Muse instead continuously maintains a compact cloud memory of query-irrelevant visual tokens: the device keeps representative frames, encodes them into visual tokens, compresses them and uploads them to update the cloud memory, while the original tokens and frames stay in a device cache. When a query arrives, an entropy-based router decides whether the cloud memory is enough to answer; only if not does the device select and upload extra frames, chosen by a memory-guided online Determinantal Point Process (DPP) selection.

Link: an emulated device-to-cloud uplink, not a measured wireless link. The paper emulates a device-cloud environment with a Jetson TX2 NX as the device and a server with NVIDIA A40 GPUs, and limits the uplink to 8 Mbps, a rate it places within published mobile-network uplink speeds (it cites T-Mobile reporting 2 to 15 Mbps on 4G and 6 to 34 Mbps on 5G for prepaid plans). The paper's own motivating measurement shows that, for a state-of-the-art edge-cloud system, latency is far higher in the device-cloud setting than in the edge-cloud setting, with transmission delay dominating and growing with the number of uploaded frames.

Evaluated with Qwen2-VL-7B-Instruct and VideoLLaMA3-7B on StreamingBench, LongVideoBench and Video-MME, Muse achieves a 1.42 to 1.86 times speedup in end-to-end latency and a 2.01% to 6.20% accuracy improvement over state-of-the-art edge-cloud collaborative baselines. Keeping the cloud memory current is cheap on the uplink: with the largest compression budget tested (T=9) it needs no more than 30 KB/s.

## Summary (ZH)

中国科学技术大学与香港大学的团队提出 Muse，一个面向移动设备上视频大语言模型（VideoLLM）在线视频理解的端云系统。论文的出发点是：现有边云系统对每次查询都上传与查询相关的帧，在受限上行链路上表现不佳。Muse 则持续维护一份紧凑的、由与查询无关的视觉 token 组成的云端记忆：设备保留代表性帧，将其编码为视觉 token 并压缩后上传以更新云端记忆，而原始 token 和帧保留在设备缓存中。查询到达时，基于熵的路由器判断云端记忆是否足以作答；只有不够时，设备才选取并上传额外帧，选取采用记忆引导的在线行列式点过程（DPP）选择。

所经链路：仿真的设备到云上行链路，不是实测无线链路。论文用 Jetson TX2 NX 作为设备、配有 NVIDIA A40 GPU 的服务器作为云端来仿真端云环境，并把上行限制为 8 Mbps，论文认为该速率处于已公布的移动网络上行速率范围内（引用 T-Mobile 报告的预付费套餐上行速度：4G 为 2 至 15 Mbps，5G 为 6 至 34 Mbps）。论文自己的动机测量显示，对一个最先进的边云系统，端云设置下的时延远高于边云设置，传输时延占主导且随上传帧数增加。

使用 Qwen2-VL-7B-Instruct 和 VideoLLaMA3-7B，在 StreamingBench、LongVideoBench 和 Video-MME 上评估，Muse 相对最先进的边云协同基线取得 1.42 至 1.86 倍的端到端时延加速和 2.01% 至 6.20% 的准确率提升。维护云端记忆在上行侧开销很小：在测试的最大压缩预算（T=9）下，不超过 30 KB/s。

## Key technical points (EN)

- The design decouples frame transmission from query response: queries are answered from the cloud memory when possible, and extra frames are uploaded only when needed.
- The paper's observation behind the design: query-irrelevant visual tokens from a small fraction of frames answer most queries accurately; at 0.1 FPS and a token compression ratio of 0.5% they retain about 70% of the accuracy achieved without compression.
- The memory-conditioned entropy-based router balances accuracy against end-to-end latency; the DPP selection targets coverage of evidence missing from the cloud memory under a limited upload budget.
- On the Jetson TX2 NX the vision encoder runs at about 0.6 FPS according to the paper.
- The evaluation uses a single emulated uplink setting (8 Mbps); the paper varies uplink bandwidth only for an existing system in its motivation figure, not for Muse.

## Key technical points (ZH)

- 设计把帧传输与查询响应解耦：可能时直接用云端记忆作答，仅在需要时才上传额外帧。
- 设计所依据的论文观察：只取一小部分帧得到的与查询无关的视觉 token 即可准确回答大多数查询；在 0.1 FPS、token 压缩比 0.5% 时，仍保留未压缩时约 70% 的准确率。
- 记忆条件化的熵路由器在准确率与端到端时延之间折中；DPP 选择则在有限上传预算下覆盖云端记忆中缺失的证据。
- 论文称 Jetson TX2 NX 上视觉编码器的速度约为 0.6 FPS。
- 评估只使用一种仿真上行设置（8 Mbps）；论文仅在动机图中对一个既有系统改变上行带宽，未对 Muse 这样做。

## Why it matters / what's new (EN)

The paper targets the uplink cost of cloud video understanding from mobile devices by shifting part of the evidence into a continuously updated cloud memory, and measures it at a fixed emulated 8 Mbps rate. It sits alongside the other device-cloud video-query system added the same day (Aperture) with a different mechanism: a cloud-side token memory rather than an on-device index. Its link is a rate cap, so the results should not be read as a Wi-Fi or cellular measurement.

## Why it matters / what's new (ZH)

该论文通过把部分证据转入持续更新的云端记忆，来应对移动设备上云端视频理解的上行代价，并在固定的仿真 8 Mbps 速率下做了测量。它与同日加入的另一个端云视频查询系统（Aperture）并列，机制不同：采用云端 token 记忆而非设备端索引。其链路只是速率上限，因此结果不应被当作 Wi-Fi 或蜂窝的测量结果。
