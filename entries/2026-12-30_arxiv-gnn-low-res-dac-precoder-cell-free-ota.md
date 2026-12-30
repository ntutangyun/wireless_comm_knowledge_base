---
id: 2026-12-30_arxiv-gnn-low-res-dac-precoder-cell-free-ota
date_published: 2026-12-29
date_found: 2026-12-30
type: academic-paper
technology: cellular
title_en: "From Learning to Over-the-Air Validation of Nonlinear Precoding for Cell-Free Massive MIMO with Low-Resolution DACs"
title_zh: "从学习到空口验证：低分辨率 DAC 无蜂窝大规模 MIMO 的非线性预编码"
url: "https://arxiv.org/abs/2612.46402"
source_quality: full
topics: [cell-free-MIMO, precoding, GNN, low-resolution-DAC, fronthaul, 6G]
topic_primary: cellular-massive-mimo
topics_secondary: [cellular-ai]
novelty_score: 3
cover: "https://arxiv.org/html/2612.46402v1/Techtile.png"
cover_kind: figure
---

## Summary (EN)
Tianzheng Miao, Thomas Feys, Md Arifur Rahman and François Rottenberg (IS-Wireless and KU Leuven) consider cell-free massive MIMO access points with low-resolution DACs, which cut power use and fronthaul load but distort the downlink when the output of a linear precoder is simply quantized. The distortion is correlated across antennas, so whether it adds up or cancels at the users depends on the levels chosen at all access points together.

They propose a graph neural network that takes the channel and the current symbol vector and outputs the quantized I/Q levels for all access points in one forward pass. It is trained to maximize a sum rate estimated over many symbol vectors per channel, not a per-symbol distance. In simulation at the training SNR of 20 dB, the authors report a 25%-152% higher mean sum rate than quantized WMMSE, and better results than an iterative symbol-level precoder in most 2- and 3-bit configurations.

The precoder was then tested over the air on Techtile, a 140-node distributed testbed, with one and two users. The authors report mean sum-rate gains of 5%-72% over quantized WMMSE, and the 2-bit network beating the 3-bit WMMSE and 3-bit symbol-level baselines while reducing fronthaul payload by 33%. The low-resolution DACs were emulated in software at the baseband interface (the radios have 12-bit DACs). The paper has been submitted to IEEE and is not yet peer reviewed.

## Summary (ZH)
Tianzheng Miao、Thomas Feys、Md Arifur Rahman 与 François Rottenberg（IS-Wireless、鲁汶大学）研究配备低分辨率 DAC 的无蜂窝大规模 MIMO 接入点。低分辨率 DAC 可降低功耗和前传负载，但直接量化线性预编码输出会造成下行失真。该失真在天线间相关，因此它在用户处叠加还是抵消取决于所有接入点共同选取的电平。

作者提出一种图神经网络：输入信道与当前符号向量，一次前向即输出全部接入点的量化 I/Q 电平。训练目标是最大化按同一信道下多个符号向量估计的和速率，而非逐符号的距离度量。在训练信噪比 20 dB 的仿真中，作者报告平均和速率比量化 WMMSE 高 25%–152%，且在多数 2、3 比特配置下优于迭代式符号级预编码。

随后在 140 节点分布式测试台 Techtile 上做了单用户与双用户空口实验。作者报告平均和速率比量化 WMMSE 高 5%–72%；2 比特网络超过 3 比特的 WMMSE 与 3 比特符号级基线，同时前传负载减少 33%。低分辨率 DAC 是在基带接口处用软件模拟的（射频设备本身为 12 比特 DAC）。论文已投稿 IEEE，尚未经同行评议。

## Key technical points (EN)
- One-shot GNN inference replaces per-symbol iteration; log-magnitude and phase edge features handle widely differing link strengths.
- The OTA captures use M = 40 access points, K = 1 and 2 users, 20 captures with independent channels per K.
- Reported rates are derived from measured SINDR using 16-QAM probing signals, not from decoded throughput.
- At 3 bits, the measured GNN reaches 78% (K = 1) and 86% (K = 2) of the mean sum rate of unquantized WMMSE; hardware impairments common to all precoders narrow the gaps seen in simulation.
- Simulated exceptions: the iterative baseline stays stronger with 1-bit levels and multiple users, and at 2 bits with six users.

## Key technical points (ZH)
- GNN 一次推理代替逐符号迭代；边特征采用对数幅度与相位，以适应差异很大的链路强度。
- 空口采集使用 M = 40 个接入点、K = 1 和 2 个用户，每种 K 采集 20 组独立信道。
- 所报告的速率由实测 SINDR（以 16-QAM 作探测信号）推算，并非解码吞吐。
- 3 比特时，实测 GNN 达到未量化 WMMSE 平均和速率的 78%（K = 1）和 86%（K = 2）；各预编码器共有的硬件损伤使仿真中的差距收窄。
- 仿真中的例外：1 比特多用户，以及 2 比特 6 用户时，迭代基线更强。

## Why it matters / what's new (EN)
The paper's own point is that earlier finite-alphabet precoders were evaluated in simulation with ideal transmitters; it checks whether joint level selection still helps when geographically separated radios have residual phase, amplitude and channel-estimation errors.

## Why it matters / what's new (ZH)
论文自身指出，此前的有限字符集预编码多在理想发射机假设下仿真评估；本文检验了在分布式射频存在残余相位、幅度和信道估计误差时，联合选电平是否仍然有效。

## Images
![Techtile testbed used for the over-the-air tests (from the paper) | 空口实验使用的 Techtile 测试台（取自论文）](https://arxiv.org/html/2612.46402v1/Techtile.png)
