---
id: 2026-12-15_arxiv-vgtt-visual-geometry-token-transmission-6g-immersive-jsac
date_published: 2026-12-11
date_found: 2026-12-15
type: academic-paper
technology: edge-ai
title_en: "VGTT: Feed-Forward Visual Geometry Token Transmission for 6G Immersive Communication"
title_zh: "VGTT：面向 6G 沉浸式通信的前馈视觉几何 Token 传输"
url: "https://arxiv.org/abs/2612.18012"
source_quality: full
topics: [semantic communication, joint source-channel coding, 3D reconstruction, digital twin, task-oriented]
topic_primary: task-oriented-communication
topics_secondary: [compute-offloading]
novelty_score: 3
---

## Summary (EN)
Link: simulated, AWGN and Rayleigh-fading channels, with 5G NR LDPC baselines run in Sionna. Not an over-the-air measurement. The Comments field says the paper is accepted by IEEE JSAC.

VGTT (Visual Geometry Token Transmission) addresses wireless delivery of 3D information for digital twin networks. The authors contrast an occupancy-unit paradigm, which sends raw 3D primitives such as point clouds, with a pixel-feature paradigm, which sends compressed 2D views and leaves the receiver to recover geometry. VGTT instead transmits geometry-aware semantic tokens produced at the transmitter by cross-view spatial reasoning, and the receiver predicts several 3D attributes (depth, point maps, camera parameters) from those tokens in a single feed-forward pass.

Under bandwidth and channel constraints the design treats geometric semantics and spatial details as two complementary levels. It integrates three channel-aware components (named LARA, DLCM and CLIS in the paper) for bandwidth allocation, channel protection and intermediate-feature recovery, built on neural joint source-channel coding (JSCC) with an asymmetric codec.

Baselines are VGGT-coupled variants of the existing paradigms: VGGT at the transmitter followed by Draco and LDPC with QAM, VGGT(TX)+PCST, and BPG+LDPC, DeepJSCC and SwinJSCC with VGGT at the receiver. Experiments on DTU and other datasets (e.g. ScanNet++) use 4 to 16 input views; the paper reports that VGTT achieves the best geometric fidelity, that end-to-end latency grows more slowly with the number of views than for the competing pipelines, and that it degrades most gracefully as SNR drops, remaining stable at negative SNR. In an ablation under AWGN at SNR = 10 dB and a channel bandwidth ratio of 0.435, the adaptive allocation (LARA) reaches 3.29% AbsRel and 7.65 degrees RRE versus 3.25% and 7.59 degrees for an oracle allocation.

## Summary (ZH)
链路：仿真，AWGN 与瑞利衰落信道，5G NR LDPC 基线在 Sionna 中运行，并非空口实测。Comments 字段注明该论文已被 IEEE JSAC 接收。

VGTT（Visual Geometry Token Transmission）研究面向数字孪生网络的 3D 信息无线传输。作者对比了占用单元范式（发送点云等原始 3D 基元）与像素特征范式（发送压缩的 2D 视图，由接收端恢复几何）。VGTT 则传输发送端通过跨视图空间推理产生的几何感知语义 token，接收端在一次前馈推理中由这些 token 预测多种 3D 属性（深度、点图、相机参数）。

在带宽与信道约束下，该设计把几何语义与空间细节视为两个互补层级，并集成三个信道感知组件（论文中记为 LARA、DLCM、CLIS），分别负责带宽分配、信道保护和中间特征恢复，建立在带非对称编解码器的神经联合信源信道编码（JSCC）之上。

基线是现有范式的 VGGT 耦合变体：发送端 VGGT 加 Draco 与 LDPC/QAM、VGGT(TX)+PCST，以及接收端 VGGT 配合 BPG+LDPC、DeepJSCC 与 SwinJSCC。实验在 DTU 等数据集（如 ScanNet++）上使用 4 至 16 个输入视图；论文报告 VGTT 取得最佳几何保真度，端到端时延随视图数增长比对比方案更慢，并在 SNR 下降时退化最平缓，在负 SNR 下仍保持稳定。在 AWGN、SNR = 10 dB、信道带宽比 0.435 的消融实验中，自适应分配（LARA）取得 3.29% AbsRel 与 7.65 度 RRE，而理想（oracle）分配为 3.25% 与 7.59 度。

## Key technical points (EN)
- Link: simulated AWGN and Rayleigh channels; LDPC baselines follow the 5G NR specification via Sionna.
- Transmitted object: geometry-aware semantic tokens; downstream computation at the receiver: single-pass prediction of multiple 3D attributes.
- Three channel-aware components handle bandwidth allocation, channel protection and feature recovery on top of an asymmetric JSCC codec.
- Evaluated on DTU and other datasets (e.g. ScanNet++) with 4 to 16 views against Draco+LDPC, PCST, BPG+LDPC, DeepJSCC and SwinJSCC baselines.
- Ablation (AWGN, SNR = 10 dB, bandwidth ratio 0.435): LARA 3.29% AbsRel and 7.65 degrees RRE versus 3.25% and 7.59 degrees for an oracle allocation.

## Key technical points (ZH)
- 链路：仿真的 AWGN 与瑞利信道；LDPC 基线通过 Sionna 遵循 5G NR 规范。
- 传输对象：几何感知语义 token；接收端的下游计算：一次推理预测多种 3D 属性。
- 三个信道感知组件在非对称 JSCC 编解码器之上负责带宽分配、信道保护与特征恢复。
- 在 DTU 等数据集（如 ScanNet++）上使用 4 至 16 个视图，对比 Draco+LDPC、PCST、BPG+LDPC、DeepJSCC 与 SwinJSCC 基线。
- 消融（AWGN，SNR = 10 dB，带宽比 0.435）：LARA 为 3.29% AbsRel 与 7.65 度 RRE，oracle 分配为 3.25% 与 7.59 度。

## Why it matters / what's new (EN)
This is task-oriented transmission where the receiver-side computation (3D attribute prediction) defines what is sent, evaluated against the conventional separate source and channel coding pipelines on simulated channels. It is a simulated result and does not involve a specific radio standard beyond the 5G NR LDPC baseline code.

## Why it matters / what's new (ZH)
这是一项任务导向的传输工作：接收端计算（3D 属性预测）决定发送内容，并在仿真信道上与传统的信源/信道分离编码流水线对比。结果为仿真结果，除作为基线的 5G NR LDPC 码外不涉及具体的无线制式。

## Images
![VGTT paradigm comparison | VGTT 与现有范式对比](https://arxiv.org/html/2612.18012v1/para_comp.png)
