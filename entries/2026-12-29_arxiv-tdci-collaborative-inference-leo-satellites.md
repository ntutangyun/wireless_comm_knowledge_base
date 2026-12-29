---
id: 2026-12-29_arxiv-tdci-collaborative-inference-leo-satellites
date_published: 2026-12-28
date_found: 2026-12-29
type: academic-paper
technology: edge-ai
title_en: "Task-Driven Collaborative Inference for Remote Sensing Foundation Models in LEO Satellite Networks"
title_zh: "低轨卫星网络中遥感基础模型的任务驱动协作推理（仿真链路）"
url: "https://arxiv.org/abs/2612.44357"
source_quality: full
topics: [split-inference, LEO, token-merging, remote-sensing]
topic_primary: compute-offloading
topics_secondary: [edge-orchestration, task-oriented-communication]
novelty_score: 3
cover: "https://arxiv.org/html/2612.44357v1/2.png"
cover_kind: figure
---

## Summary (EN)
Wenyu Liang, Zesong Fei, Xinyi Wang, Peng Liu and Zhong Zheng (Beijing Institute of Technology, arXiv 28 Dec 2026) describe a framework for running a remote-sensing foundation model across several low-Earth-orbit satellites that exchange intermediate features over inter-satellite links.

Redundant patch tokens of the vision transformer are merged, to a degree set by each task's accuracy requirement, which lowers both the computation and the size of the features to be forwarded. A distributed, graph-enhanced hierarchical Double DQN scheduler then decides on each satellite whether to compute further layers locally or forward to a next hop.

The case study uses SatMAE (ViT-L) split into six stages. Classification accuracy is measured on 53,041 fMoW validation images, computation and communication costs are analytical, and the network is simulated: 288 satellites, laser inter-satellite links and Ka-band downlinks to 11 ground stations. No over-the-air measurement is involved.

## Summary (ZH)
Wenyu Liang、Zesong Fei、Xinyi Wang、Peng Liu 与 Zhong Zheng（北京理工大学，arXiv 2026 年 12 月 28 日）提出一个框架，让遥感基础模型分布在多颗低轨卫星上运行，卫星之间通过星间链路交换中间特征。

框架按各任务的精度要求合并视觉 Transformer 中冗余的图像块 token，从而同时降低计算量和需要转发的特征大小。分布式的图增强分层 Double DQN 调度器在每颗卫星上决定是继续本地计算后续层，还是转发给下一跳。

案例研究把 SatMAE（ViT-L）划分为六段。分类精度在 53,041 张 fMoW 验证图像上实测，计算与通信开销按解析模型给出，网络为仿真：288 颗卫星、激光星间链路、通往 11 个地面站的 Ka 频段下行链路。不涉及空口实测。

## Key technical points (EN)
- Halving the patch-token count costs about one percentage point of top-1 accuracy (full-token model about 75.9%); whole-model FLOPs fall about 24.5% and intermediate feature volume about 7.9-40.1% across candidate split points.
- At a 90% reduction ratio the accuracy loss is about 3.8 points.
- At 1.8 tasks/s the success rate is about 85%, against 78% (same scheduler without token merging), 64% (whole-model execution on one satellite) and 65% (partitioning along the shortest path).
- At the highest workload, average inference latency is 22-34% lower than the three baselines.

## Key technical points (ZH)
- 图像块 token 数减半时 top-1 精度约降 1 个百分点（完整 token 模型约 75.9%）；整模型 FLOPs 约降 24.5%，各候选切分点的中间特征传输量约降 7.9-40.1%。
- 削减比例达 90% 时精度损失约 3.8 个百分点。
- 任务到达率 1.8 个/秒时任务成功率约 85%，三个基线分别为：不做 token 合并的同类调度器 78%、整模型在单星执行 64%、沿最短路径切分 65%。
- 在最高负载下，平均推理时延比三个基线低 22-34%。

## Why it matters / what's new (EN)
The paper describes token reduction, model partitioning and routing as coupled; in its scheme the merging level is set from each task's accuracy requirement and the scheduler then chooses split points and route. The results are simulation-based.

## Why it matters / what's new (ZH)
论文指出 token 削减、模型切分与路由相互耦合；其方案先按任务精度要求确定合并程度，再由调度器决定切分点与路由。结果基于仿真。

## Images
![Collaborative inference architecture and three-layer framework | 协作推理架构与三层框架](https://arxiv.org/html/2612.44357v1/2.png)
![Inference strategies for satellite-ground networks | 星地网络中的推理策略对比](https://arxiv.org/html/2612.44357v1/1.png)
