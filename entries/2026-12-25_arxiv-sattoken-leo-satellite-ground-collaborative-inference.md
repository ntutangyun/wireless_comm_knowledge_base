---
id: 2026-12-25_arxiv-sattoken-leo-satellite-ground-collaborative-inference
date_published: 2026-12-23
date_found: 2026-12-25
type: academic-paper
technology: edge-ai
title_en: "SatToken: Reliability-Aware Token Communication for LEO Satellite-Ground Collaborative Inference"
title_zh: "SatToken：面向 LEO 星地协同推理的可靠性感知 token 通信（仿真下行链路）"
url: "https://arxiv.org/abs/2612.39223"
source_quality: full
topics: [LEO, satellite-ground, token-communication, split-inference, VLM, JSCC]
topic_primary: task-oriented-communication
topics_secondary: [compute-offloading]
novelty_score: 3
cover: "https://arxiv.org/html/2612.39223v1/sattoken.png"
cover_kind: figure
---

## Summary (EN)
Wei Liu, Guangping Xu and co-authors (Tianjin University of Technology and other institutions, arXiv 23 Dec 2026) split a remote-sensing vision-language model between a low-Earth-orbit satellite and a ground station. The satellite runs the first visual blocks, ranks visual tokens by their relevance to a text task, and sends the selected tokens as joint source-channel coded symbols. The ground station performs inference without reconstructing the image.

An acceptance gate on the ground, inspired by conformal risk control and calibrated empirically on held-out data, decides whether to report each output. A rejected output triggers feedback to the satellite, which retransmits with more tokens or more symbols per token. The downlink is a simulated block-fading LEO channel with path loss, log-normal shadowing and Rician fading.

Against an adaptive token communication baseline with the same acceptance and feedback protocol, the authors report 80.1% less cumulative transmission on the AID scene-classification set and 78.5% less on the RSVQA-LR question-answering set. Accepted-output risk is 9.74% and 9.66%, below the 10% target. The authors state that the calibrated table guides configuration selection and does not give a statistical guarantee for multi-round adaptive inference.

## Summary (ZH)
Wei Liu、Guangping Xu 等（天津理工大学等机构，arXiv 2026 年 12 月 23 日）把一个遥感视觉语言模型切分到低轨卫星和地面站两端。卫星运行前若干视觉层，按与文本任务的相关度对视觉 token 排序，把选中的 token 用联合信源信道编码符号发送；地面站不重建图像，直接做推理。

地面端用受保形风险控制（conformal risk control）启发的接受门限决定是否输出结果，门限在留出数据上经验校准。结果被拒绝时向卫星反馈，卫星用更多 token 或每 token 更多符号重传。下行链路是仿真的 LEO 块衰落信道，包含路径损耗、对数正态阴影和莱斯衰落。

与采用相同接受与反馈协议的自适应 token 通信基线相比，作者报告累计传输量在 AID 场景分类数据集上减少 80.1%，在 RSVQA-LR 问答数据集上减少 78.5%。已接受输出的风险分别为 9.74% 和 9.66%，低于 10% 的目标。作者说明：校准表用于指导配置选择，并不为多轮自适应推理提供统计保证。

## Key technical points (EN)
- Each transmission is set by two ratios: the fraction of visual tokens kept and the number of complex symbols per token.
- AID: 94.53 thousand complex symbols per task, against 475.20 thousand for the adaptive baseline, with accuracy 88.48% against 88.03%.
- RSVQA-LR: 17.97 thousand symbols against 83.57 thousand, with accuracy 84.21% against 80.75%.
- In a latency study using a representative Landsat-8 link and processing time measured on an RTX 4090, SatToken takes 59.31 ms end to end, against 65.36 ms for the adaptive baseline and 77.01 ms for uncompressed RGB. A fixed-configuration baseline is faster (54.85 ms) but exceeds the risk target.
- Under an abrupt 8 dB SNR drop within a slot, accepted-output risk is 10.22%, slightly above the target, against 11.58% for the adaptive baseline.

## Key technical points (ZH)
- 每次传输由两个比例决定：保留的视觉 token 比例，以及每个 token 使用的复符号数。
- AID：每任务 9.453 万个复符号，自适应基线为 47.52 万个；准确率 88.48% 对 88.03%。
- RSVQA-LR：1.797 万个符号对 8.357 万个；准确率 84.21% 对 80.75%。
- 时延分析采用代表性的 Landsat-8 链路，处理时间在 RTX 4090 上实测：SatToken 端到端 59.31 ms，自适应基线 65.36 ms，未压缩 RGB 为 77.01 ms。固定配置基线更快（54.85 ms），但超过风险目标。
- 时隙内 SNR 突降 8 dB 时，已接受输出风险为 10.22%，略高于目标；自适应基线为 11.58%。

## Why it matters / what's new (EN)
The paper ties the amount sent over a scarce satellite downlink to whether the ground-side model's answer passes a calibrated check, so retransmission is driven by the inference outcome. The results come from a simulated channel; validation on real satellite traces and onboard deployment is listed as future work.

## Why it matters / what's new (ZH)
论文把稀缺的卫星下行传输量与地面端模型答案能否通过校准检查挂钩，由推理结果驱动重传。结果来自仿真信道；作者把真实卫星链路轨迹验证和星上部署列为后续工作。

## Images
![SatToken architecture: satellite transmitter, LEO downlink, ground receiver | SatToken 架构：卫星发送端、LEO 下行链路、地面接收端](https://arxiv.org/html/2612.39223v1/sattoken.png)
