---
id: 2026-12-17_arxiv-waveforms-as-operating-system-signal-channel-abstraction-ai-ran
date_published: 2026-12-15
date_found: 2026-12-17
technology: cellular
type: academic-paper
title_en: "Waveforms as an Operating System: A Signal-Channel Abstraction for AI-RAN"
title_zh: "把波形当作“操作系统”：面向 AI-RAN 的信号-信道抽象"
url: "https://arxiv.org/abs/2612.23545"
source_quality: full
topics: [AI-RAN, AI-native air interface, waveform design, DeepJSCC, CSI feedback, PAPR, spreading waveform, over-the-air experiments, USRP X310]
topic_primary: cellular-ai
topics_secondary: [6g-vision]
novelty_score: 3
cover: "https://arxiv.org/html/2612.23545v1/figures/testbed.png"
cover_kind: figure
---

## Summary (EN)

This article (arXiv 2612.23545, submitted 15 Dec 2026, accepted for publication in IEEE Wireless Communications) argues that AI-RAN systems operating directly on I/Q symbols (deep joint source-channel coding, neural receivers, autoencoder CSI feedback) are usually trained under a fixed assumption such as AWGN, while real channels and RF hardware produce structured, sometimes heavy-tailed residual errors. It also notes that AI-generated symbols are model-dependent, so the RF front-end faces signal statistics that vary with the neural architecture and task. The authors call this a double black-box problem and propose treating waveform design as an abstraction layer between the AI model and the physical medium, by analogy with an operating system, with two objectives: AI-facing invariance (impairments seen by the model become less deployment-specific) and RF-facing regularity (transmitted signal statistics become more predictable across models).

They derive two design principles, marginal-statistics regularization and structured-dependence regularization, and illustrate them with a spreading-based waveform from their concurrent work (two-dimensional spreading with permutation and phase dithering). One observation concerns PAPR: for bounded inputs DFT-S-OFDM tends to give lower PAPR, but for sufficiently heavy-tailed AI-generated symbols the statistical mixing of OFDM or spreading can be more favorable.

The prototype validation uses USRP X310 radios at 2.2 GHz (2x2 MIMO link, 72 occupied subcarriers, 128-point FFT, 15 kHz spacing, zero-forcing equalization) at 12 locations covering indoor/outdoor and LoS/NLoS, with 100 trials per task, waveform and environment (1,200 trials per waveform and task). Two fixed AWGN-trained models are tested without waveform-specific retraining: a CNN semantic image codec trained on ImageNet and the AnalogDeepCMC CSI-feedback autoencoder (DeepMIMO i3 data). The authors report that the spreading waveform outperformed conventional OFDM, DFT-S-OFDM and an OTFS-like two-dimensional spreading baseline on both tasks, that TX-WOLA-OFDM closely tracked OFDM, and a PAPR improvement of roughly 6 dB over DFT-S-OFDM at a fixed low-CCDF point for the heavy-tailed ImageNet symbols.

## Summary (ZH)

本文（arXiv 2612.23545，2026 年 12 月 15 日提交，已被 IEEE Wireless Communications 接收）指出，直接作用于 I/Q 符号的 AI-RAN 系统（深度联合信源信道编码、神经接收机、自编码器 CSI 反馈）通常在 AWGN 等固定假设下训练，而真实信道和射频硬件会产生有结构、有时呈重尾的残余误差。文章还指出，AI 生成的符号依赖于具体模型，因此射频前端面对的信号统计量会随神经网络结构和任务而变化。作者称之为“双重黑箱”问题，提出把波形设计视为 AI 模型与物理介质之间的抽象层（类比操作系统），有两个目标：面向 AI 的不变性（模型看到的损伤更少依赖具体部署）和面向射频的规整性（发射信号统计量在不同模型间更可预测）。

他们提出两条设计原则：边缘统计量规整和结构化相关性规整，并用其并行工作中的基于扩频的波形（二维扩频加置换与相位抖动）加以说明。其中一项观察涉及 PAPR：对有界输入，DFT-S-OFDM 通常 PAPR 更低，但对足够重尾的 AI 生成符号，OFDM 或扩频的统计混合反而可能更有利。

原型验证使用 2.2 GHz 的 USRP X310 无线电（2x2 MIMO 链路、72 个占用子载波、128 点 FFT、15 kHz 间隔、迫零均衡），在 12 个涵盖室内 / 室外与 LoS / NLoS 的位置进行，每个任务、波形、环境做 100 次传输（每种波形和任务共 1,200 次）。测试了两个在 AWGN 下训练、且不针对波形重新训练的固定模型：在 ImageNet 上训练的 CNN 语义图像编解码器，以及 AnalogDeepCMC CSI 反馈自编码器（DeepMIMO i3 数据）。作者报告，扩频波形在两个任务上均优于传统 OFDM、DFT-S-OFDM 以及类 OTFS 二维扩频基线，TX-WOLA-OFDM 则与 OFDM 接近，对重尾的 ImageNet 符号，在固定的低 CCDF 点上 PAPR 比 DFT-S-OFDM 改善约 6 dB。

## Key technical points (EN)

- Framing: AI-RAN needs an explicit statistical interface between AI models and the PHY; the authors label this "train-once, deploy-broadly" operation (a stated aim, not a demonstrated result across arbitrary deployments).
- Two-sided requirement: model-dependent signal statistics (PAPR, tails) and deployment-dependent decoder-input error statistics.
- Illustrative waveform: two-dimensional spreading with permutation and phase dithering, taken from the authors' concurrent work; the authors say spreading alone does not explain the whole gain over the OTFS-like baseline.
- OTA setup: USRP X310, 2.2 GHz, two spatial streams, 12 locations, 100 trials each; tasks are semantic image reconstruction (PSNR) and CSI feedback (NMSE), with effective SNR at the decoder input.
- Reported: more Gaussian-like decoder-input error and time-domain sample marginals than OFDM and DFT-S-OFDM (decoder-input error Kolmogorov distance / skewness / excess kurtosis of 0.0011 / 0.0011 / -0.014 for the spreading waveform, against 0.0273 / 0.0102 / 3.61 for DFT-S-OFDM and 0.0955 / -1.34 / 264.67 for OFDM); about 6 dB PAPR improvement versus DFT-S-OFDM for heavy-tailed ImageNet symbols.
- Scope note: the evaluation covers two AWGN-trained models and one waveform family at one carrier frequency; the authors list broader tasks, models and benchmarking criteria as future work.

## Key technical points (ZH)

- 设定：AI-RAN 需要在 AI 模型与物理层之间有明确的统计接口；作者将其称为“一次训练、广泛部署”（这是声明的目标，而非在任意部署上已被证明的结果）。
- 双侧要求：与模型相关的信号统计量（PAPR、尾部）和与部署相关的解码器输入误差统计量。
- 示例波形：二维扩频加置换与相位抖动，取自作者的并行工作；作者称相对类 OTFS 基线的全部增益不能仅由扩频解释。
- 空口设置：USRP X310，2.2 GHz，两个空间流，12 个位置，每处 100 次试验；任务为语义图像重建（PSNR）与 CSI 反馈（NMSE），并以解码器输入处的有效信噪比衡量。
- 报告结果：解码器输入误差和时域样本的边缘分布比 OFDM、DFT-S-OFDM 更接近高斯（解码器输入误差的 Kolmogorov 距离 / 偏度 / 超额峰度：扩频波形为 0.0011 / 0.0011 / -0.014，DFT-S-OFDM 为 0.0273 / 0.0102 / 3.61，OFDM 为 0.0955 / -1.34 / 264.67）；对重尾的 ImageNet 符号，相比 DFT-S-OFDM 的 PAPR 改善约 6 dB。
- 范围说明：评估只涉及两个在 AWGN 下训练的模型、一类波形和一个载频；作者将更广泛的任务、模型和基准评测准则列为未来工作。

## Why it matters / what's new (EN)

This article moves the AI-native PHY question to the waveform that sits between learned models and the radio, and ties it to PAPR and training-deployment mismatch. It is a magazine-style perspective piece with a prototype validation of a waveform taken from the authors' concurrent work; the 12-location over-the-air measurements are reported in this article, and it is framed for AI-RAN generally rather than for a specific 3GPP release.

## Why it matters / what's new (ZH)

本文把 AI 原生物理层的问题转移到位于学习型模型与射频之间的波形，并将其与 PAPR 和训练-部署失配联系起来。这是一篇杂志风格的观点文章，原型验证所用波形取自作者的并行工作，12 个位置的空口测量在本文中报告，其框架面向一般的 AI-RAN，而非某个具体的 3GPP 版本。

## Images

None.
