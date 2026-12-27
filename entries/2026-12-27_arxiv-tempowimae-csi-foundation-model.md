---
id: 2026-12-27_arxiv-tempowimae-csi-foundation-model
date_published: 2026-12-22
date_found: 2026-12-27
type: academic-paper
technology: cellular
title_en: "TempoWiMAE: Self-Supervised Spatiotemporal Representation Learning for Wireless Channels"
title_zh: "TempoWiMAE：面向无线信道的自监督时空表示学习"
url: "https://arxiv.org/abs/2612.36836"
source_quality: full
topics: [wireless foundation model, CSI, masked autoencoder, channel prediction, beam prediction, massive MIMO]
topic_primary: cellular-ai
topics_secondary: [cellular-massive-mimo, 6g-vision]
novelty_score: 3
cover: "assets/2026-12-27_arxiv-tempowimae-csi-foundation-model/cover.png"
cover_kind: screenshot
---

## Summary (EN)

Researchers at Universitat Pompeu Fabra and Telefónica propose TempoWiMAE, a self-supervised foundation model for time-varying channel state information (CSI), built as a masked autoencoder over sequences of CSI snapshots. Three elements are added: a fixed antenna permutation so that each token group covers a 2x2 sub-array, attention that alternates between time and spatial-frequency across Transformer layers through a fixed bias (same parameter count as joint attention), and pretraining losses for multi-lag channel correlation and cross-temporal contrast on top of masked reconstruction. Code is public.

The encoder is frozen after pretraining and tested on channel estimation, channel prediction, cross-frequency beam prediction and vision-aided localisation. All data are simulated or synthetic: pretraining uses WiFo datasets generated with QuaDRiGa, estimation and prediction use a Sionna RT scene of Soho, London (4x8 base-station array, 32 subcarriers, users at 30 km/h), and localisation uses the SoM2025 synthetic dataset.

Under matched pretraining with WiFo and LWM-Temporal, the authors report NMSE reductions of 48-86% in channel estimation and 39-97% in channel prediction against these external baselines, beam prediction Top-1 accuracy up to 7.3% higher (relative), localisation error up to 25% lower, and inference latency 70-91% lower than that of the more computationally demanding baseline (LWM-Temporal). The localisation gain is against LWM-Temporal; the authors call the result comparable to WiFo. They also note that average beam prediction accuracy is comparable to a label-free rule that reuses the last observed beam, with gains at longer snapshot intervals.

## Summary (ZH)

庞培法布拉大学与 Telefónica 的研究者提出 TempoWiMAE，一个面向时变信道状态信息（CSI）的自监督基础模型，采用针对 CSI 快照序列的掩码自编码器。它增加了三项设计：固定的天线重排，使每组 token 覆盖一个 2×2 子阵；通过固定偏置让 Transformer 各层在时间注意力与空频注意力之间交替（参数量与联合注意力相同）；在掩码重建之外增加多时延信道相关性损失和跨时间对比损失。代码已公开。

预训练后编码器冻结，在信道估计、信道预测、跨频段波束预测和视觉辅助定位上测试。数据全部为仿真或合成：预训练使用 QuaDRiGa 生成的 WiFo 数据集，估计与预测使用伦敦 Soho 的 Sionna RT 场景（基站 4×8 阵列、32 个子载波、用户时速 30 km/h），定位使用 SoM2025 合成数据集。

在与 WiFo、LWM-Temporal 采用相同预训练数据的条件下，作者报告相对这两个外部基线：信道估计 NMSE 降低 48–86%，信道预测降低 39–97%；波束预测 Top-1 准确率相对提升至多 7.3%，定位误差降低至多 25%；推理时延比计算量较大的基线（LWM-Temporal）低 70–91%。其中定位增益是相对 LWM-Temporal 而言，作者称与 WiFo 相当；作者还指出，波束预测的平均准确率与无需标注的“沿用上一波束”规则相当，增益主要出现在较长的快照间隔。

## Key technical points (EN)

- Encoder: about 0.21 M parameters (0.373 M trainable in total); hybrid masking at ratio 0.60.
- The paper notes that end-to-end supervised training still achieves lower NMSE than the frozen encoder, with the gap generally narrowing as labelled data shrinks.
- Longer observation history does not necessarily improve prediction; accuracy depends on how the observation window aligns with temporal tokens.
- Transfer tests cover a larger 8x8 array and a longer 2 ms snapshot interval without adapting the encoder.

## Key technical points (ZH)

- 编码器约 0.21 M 参数（可训练参数共 0.373 M）；混合掩码比例 0.60。
- 论文指出端到端监督训练的 NMSE 仍低于冻结编码器，标注数据减少时差距总体缩小。
- 更长的观测历史不一定改善预测；精度取决于观测窗口与时间 token 的对齐方式。
- 迁移测试覆盖更大的 8×8 阵列和更长的 2 ms 快照间隔，编码器不做适配。

## Why it matters / what's new (EN)

The work isolates the effect of attention topology in a channel foundation model by holding parameters fixed. The authors name fixed-length temporal tokenisation as a remaining limitation. Results rest on simulated channels, with no over-the-air measurement.

## Why it matters / what's new (ZH)

该工作在参数量不变的前提下单独考察了信道基础模型中注意力拓扑的作用。作者指出固定长度的时间 token 化仍是局限。结果基于仿真信道，没有空口实测。

## Images

None.
