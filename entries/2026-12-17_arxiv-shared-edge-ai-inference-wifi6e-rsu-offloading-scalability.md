---
id: 2026-12-17_arxiv-shared-edge-ai-inference-wifi6e-rsu-offloading-scalability
date_published: 2026-12-15
date_found: 2026-12-17
type: academic-paper
technology: edge-ai
title_en: "A Multi-Node Performance Evaluation of Shared Edge AI Inference over Wi-Fi 6E"
title_zh: "基于 Wi-Fi 6E 的多节点共享边缘 AI 推理性能评估"
url: "https://arxiv.org/abs/2612.24451"
source_quality: full
topics: [edge AI inference, inference offloading, Wi-Fi 6E, roadside units, object detection, YOLOv5, multi-node contention]
topic_primary: compute-offloading
novelty_score: 3
---

## Summary (EN)

The preprint (arXiv cs.DC, submitted 15 Dec 2026, marked by the authors as submitted to IEEE for possible publication) is an experimental study of several edge devices sharing one inference node. Three roadside units (RSUs, Raspberry Pi 4B) concurrently offload object detection to a shared Zone Processor (ZP, an Intel N100 mini PC) connected through Wi-Fi 6E. The link computed over is Wi-Fi 6E, measured on a physical testbed.

The campaign covers 648 parameter configurations, varying AI model complexity (YOLOv5n, YOLOv5s, YOLOv5m), capture frame rate, image encoding (JPEG, WebP, PNG at three quality tiers) and the number of contending nodes. The authors report that offloading consistently beats local execution on the resource-constrained RSUs, cutting end-to-end latency by up to two seconds for the demanding models. Aggregate throughput saturates at roughly 18, 9 and 3 FPS for YOLOv5n, YOLOv5s and YOLOv5m respectively. In their latency breakdown, inference execution plus queue waiting account for more than 95% of end-to-end latency, while transmission is a small and nearly constant share.

## Summary (ZH)

该预印本（arXiv cs.DC，2026 年 12 月 15 日提交，作者标注为已投稿 IEEE、待发表）是一项关于多个边缘设备共享同一推理节点的实验研究。三个路侧单元（RSU，Raspberry Pi 4B）通过 Wi-Fi 6E 并发地把目标检测任务卸载到共享的区域处理器（ZP，Intel N100 迷你主机）。所计算经过的链路是 Wi-Fi 6E，在实体测试台上实测。

实验覆盖 648 种参数配置，变量包括 AI 模型复杂度（YOLOv5n、YOLOv5s、YOLOv5m）、采集帧率、图像编码（JPEG、WebP、PNG，各三个质量档）以及竞争节点数。作者报告：在资源受限的 RSU 上，卸载始终优于本地执行，对计算量大的模型可将端到端时延降低最多两秒。聚合吞吐量对 YOLOv5n、YOLOv5s、YOLOv5m 分别在约 18、9、3 FPS 处饱和。在时延分解中，推理执行与排队等待占端到端时延的 95% 以上，传输只占很小且近似恒定的一部分。

## Key technical points (EN)

- Link: Wi-Fi 6E between three RSUs and the ZP, measured (physical testbed, not simulated).
- Hardware: 3x Raspberry Pi 4B (8 GB) as RSUs, Intel N100 mini PC (16 GB) as ZP, a Ryzen 7 mini PC as experiment controller.
- 648 configurations over model, frame rate, codec/quality tier and node count.
- Saturation points of about 18 / 9 / 3 FPS aggregate for YOLOv5n / s / m.
- Latency share: inference plus queueing over 95%; transmission small and nearly constant, so in this setup the shared compute, not the Wi-Fi 6E hop, limits scalability.

## Key technical points (ZH)

- 链路：三个 RSU 与 ZP 之间的 Wi-Fi 6E，实测（实体测试台，非仿真）。
- 硬件：3 台 Raspberry Pi 4B（8 GB）作 RSU，Intel N100 迷你主机（16 GB）作 ZP，一台 Ryzen 7 迷你主机作实验控制器。
- 在模型、帧率、编码/质量档与节点数上共 648 种配置。
- YOLOv5n / s / m 的聚合饱和点约为 18 / 9 / 3 FPS。
- 时延占比：推理加排队超过 95%；传输占比小且近似恒定，因此在该设置下限制扩展性的是共享算力，而不是 Wi-Fi 6E 这一跳。

## Why it matters / what's new (EN)

The paper gives measured numbers for a question that single-device offloading studies leave open: what happens when several Wi-Fi-attached devices share one inference node. Its finding that the Wi-Fi 6E hop is not the bottleneck in this deployment is specific to the tested hardware (Raspberry Pi clients, CPU-only N100 server) and workloads, and should not be generalised to GPU-equipped edge servers or other links. It is a preprint, not yet peer reviewed.

## Why it matters / what's new (ZH)

单设备卸载研究没有回答的问题是：多个通过 Wi-Fi 接入的设备共享一个推理节点时会怎样。本文给出了实测数据。其结论（在该部署中 Wi-Fi 6E 这一跳不是瓶颈）仅针对所测试的硬件（Raspberry Pi 客户端、仅 CPU 的 N100 服务器）和负载，不应推广到带 GPU 的边缘服务器或其他链路。这是尚未经同行评审的预印本。

## Images

![System overview of the multi-node Edge AI architecture | 多节点边缘 AI 架构总览](https://arxiv.org/html/2612.24451v1/thesis_figures/overview_lim.png)
