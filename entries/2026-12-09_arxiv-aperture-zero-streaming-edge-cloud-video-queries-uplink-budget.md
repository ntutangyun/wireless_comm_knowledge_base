---
id: 2026-12-09_arxiv-aperture-zero-streaming-edge-cloud-video-queries-uplink-budget
date_published: 2026-12-07
date_found: 2026-12-09
technology: edge-ai
type: academic-paper
title_en: "Aperture: A Zero-Streaming Edge-Cloud System for Open-World Video Queries"
title_zh: "Aperture：面向开放世界视频查询的零流式传输边云系统"
url: "https://arxiv.org/abs/2612.10795"
source_quality: full
topics: [zero-streaming, video-queries, vision-language-model, uplink-bandwidth, edge-cloud, captions, frame-retrieval]
topic_primary: compute-offloading
topics_secondary: [task-oriented-communication]
novelty_score: 3
---

## Summary (EN)

A team from Simon Fraser University, the University of Illinois Urbana-Champaign and Shanghai Jiao Tong University presents Aperture, an edge-cloud system for asking open-world questions about video recorded by mobile platforms such as vehicles and robots. Because the evidence a future query needs is unknown at recording time, a zero-streaming design keeps all video on the device and uploads evidence only when a query arrives, so scarce uplink bandwidth is not spent on video that may never be queried. During recording the device builds linked visual and text indexes at recording speed; at query time the cloud vision-language model first answers from selected on-device captions, its calibrated confidence decides whether to escalate to pixel evidence, and predicted device, transmission and inference times determine how many frames to upload within the remaining latency budget.

Link: an emulated device-to-cloud path, not a wireless link and not a measured radio. The testbed is a Jetson AGX Orin device and a cloud GPU server (the paper does not describe a radio), and the link is shaped with Linux tc and netem to the global median mobile values the paper takes from the Speedtest Global Index (14 Mbps uplink, 113 Mbps downlink, 24 ms round-trip time); the uplink is also swept from 2 to 50 Mbps. The cloud model is Qwen3.5-27B, and the on-device captioner is Qwen3.5-2B.

The prototype ingests 152.5 hours of video in real time. Under the same latency budget it is 3.2 and 3.1 points more accurate on CG-Bench and Video-MME than a baseline that fetches frames for every query, and reduces mean uplink data per query by 44% and 64%. The advantages hold across latency budgets of 2 to 6 s and uplink rates of 2 to 50 Mbps, and with a second cloud model (Gemma 4 31B: 4.0 and 2.6 points more accurate with 52% and 73% less uploaded evidence). In the paper's measurements on the testbed, retrieved frames are costly to upload and can miss relevant evidence, while short, sparse captions remain useful for answering and localisation.

## Summary (ZH)

来自西蒙弗雷泽大学、伊利诺伊大学厄巴纳-香槟分校和上海交通大学的团队提出 Aperture，一个用于对车辆、机器人等移动平台所录视频提出开放世界问题的边云系统。由于未来查询需要什么证据在录制时未知，零流式传输设计把全部视频留在设备上，仅在查询到达时上传证据，因此不会把稀缺的上行带宽花在可能永远不会被查询的视频上。录制期间，设备以录制速度构建相互关联的视觉索引和文本索引；查询时，云端视觉-语言模型先基于选出的设备端字幕作答，由其校准后的置信度决定是否升级为像素证据，并根据预测的设备、传输和推理时间，在剩余时延预算内确定上传多少帧。

所经链路：仿真的设备到云路径，不是无线链路，也不是实测无线电。测试平台是 Jetson AGX Orin 设备和云端 GPU 服务器（论文未描述任何无线电），链路用 Linux tc 与 netem 整形为论文取自 Speedtest 全球指数的全球移动网络中位值（上行 14 Mbps、下行 113 Mbps、往返时延 24 ms）；上行还在 2 至 50 Mbps 范围内扫描。云端模型为 Qwen3.5-27B，设备端字幕模型为 Qwen3.5-2B。

原型可实时处理 152.5 小时视频。在相同时延预算下，它在 CG-Bench 和 Video-MME 上的准确率比每次查询都取帧的基线分别高 3.2 和 3.1 个点，每次查询的平均上行数据量分别减少 44% 和 64%。优势在 2 至 6 s 的时延预算、2 至 50 Mbps 的上行速率以及另一个云端模型下都成立（Gemma 4 31B：准确率高 4.0 和 2.6 个点，上传证据少 52% 和 73%）。论文在测试平台上的测量显示，检索到的帧上传代价高且可能漏掉相关证据，而简短、稀疏的字幕对回答和定位仍然有用。

## Key technical points (EN)

- Design cost axes: response latency, uplink data volume and cloud cost (approximated by input tokens per query).
- Zero-streaming with an index built at ingestion and 16 retrieved frames per query comes within a point of the accuracy of the default video input with 31 times less data (the paper's Observation 1); ingestion-time streaming of the development videos at native bitrates consumes 1.13 Mbps of uplink throughout recording.
- Linked visual and text indexes: temporal links let visual retrieval pick captions and captions guide retrieval of the corresponding frames; on escalation the cloud model reuses its state from caption answering to localise evidence, while device retrieval extends the search beyond the uploaded text.
- On the Jetson prototype even the 2B captioner cannot caption every frame, so caption length and frequency are constrained.
- The paper says the advantages do not depend on a slow uplink: at every tested uplink rate Aperture is 2.0 to 3.5 points more accurate than the frame-fetching baseline.

## Key technical points (ZH)

- 设计的代价维度：响应时延、上行数据量和云端成本（以每次查询的输入 token 数近似）。
- 录入时建索引、每次查询检索 16 帧的零流式传输，准确率与默认视频输入相差不到 1 个点，数据量少 31 倍（论文的观察 1）；开发集视频按原生码率做录入期流式传输时，整个录制期间占用 1.13 Mbps 上行带宽。
- 视觉与文本索引相互关联：时间链接使视觉检索可选出字幕，字幕也可指导对应帧的检索；升级时云端模型复用字幕作答阶段的状态来定位证据，设备端检索则把搜索扩展到已上传文本之外。
- 在 Jetson 原型上，即使 2B 字幕模型也无法为每一帧生成字幕，因此字幕长度和频率受限。
- 论文称其优势并不依赖慢速上行：在所有测试的上行速率下，Aperture 的准确率都比取帧基线高 2.0 至 3.5 个点。

## Why it matters / what's new (EN)

The paper treats uplink bytes as a first-order cost when a cloud model answers questions about video recorded on a mobile device, and shows how an on-device text index can replace part of the pixel upload. Its link is an emulated median mobile rate on a testbed for which the paper describes no radio, so the numbers say what happens at those rates, not how a particular 5G or Wi-Fi link behaves. It adds a device-to-cloud video-query example to the KB's offloading entries.

## Why it matters / what's new (ZH)

当云端模型回答关于移动设备所录视频的问题时，该论文把上行字节数作为一阶代价，并说明设备端文本索引如何替代部分像素上传。其链路是在论文未描述任何无线电的测试平台上仿真的移动网络中位速率，因此数字反映的是这些速率下的结果，而不是某条具体 5G 或 Wi-Fi 链路的表现。它为 KB 的卸载条目增加了一个设备到云的视频查询示例。
