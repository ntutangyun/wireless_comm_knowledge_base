---
id: 2026-12-30_arxiv-open-pim-cancellation-benchmark
date_published: 2026-12-25
date_found: 2026-12-30
type: academic-paper
technology: cellular
title_en: "Open PIM: A Benchmark for External PIM Cancellation and a Bridge Between Signal Processing and Machine Learning"
title_zh: "Open PIM：外部无源互调对消基准，连接信号处理与机器学习两个研究圈"
url: "https://arxiv.org/abs/2612.42050"
source_quality: full
topics: [passive-intermodulation, PIM, self-interference, FDD, neural-networks, benchmark]
topic_primary: cellular-massive-mimo
topics_secondary: [cellular-ai]
novelty_score: 3
cover: "assets/2026-12-30_arxiv-open-pim-cancellation-benchmark/cover.png"
cover_kind: screenshot
---

## Summary (EN)
Gleb Karpov, Svetlana Kuziakina, Alexander Ryabov, Evgeny Burnaev and Egor Shvetsov (Applied AI Institute, Luxembourg Centre for Systems Biomedicine, AXXX) address digital cancellation of passive intermodulation (PIM): strong transmitted carriers mix in weakly nonlinear passive structures and some products fall into the receive band. The authors say signal-processing and machine-learning work on this kind of problem has developed largely apart and lacks a widely adopted open benchmark.

The paper introduces the problem for readers outside signal processing, describes classical and neural models in a common Wiener–Hammerstein framework (linear transmit and receive filters around a nonlinear core), and compares them under one protocol. The data are synthetic external-PIM signals from a physics-based third-order Volterra model in three configurations: two antennas with two PIM sources, and four antennas with one or three sources. Code and data are released.

A recurrent core between the filters (WH-RNN) gives the greatest mean cancellation on all three datasets: 11.82 dB (two-channel), 11.03 dB (four channels, one source) and 6.99 dB (four channels, three sources), averaged over five seeds.

## Summary (ZH)
Gleb Karpov、Svetlana Kuziakina、Alexander Ryabov、Evgeny Burnaev 与 Egor Shvetsov（Applied AI Institute、卢森堡系统生物医学中心、AXXX）研究无源互调（PIM）的数字对消：强发射载波在弱非线性的无源结构中混频，部分产物落入接收频段。作者称，信号处理与机器学习两个领域在这类问题上大体各自发展，缺少被广泛采用的开放基准。

论文先向信号处理领域之外的读者介绍该问题，再把经典模型与神经网络模型纳入统一的 Wiener–Hammerstein 框架（非线性核心两侧为发射和接收线性滤波器），并按同一评测规程比较。数据是由基于物理的三阶 Volterra 模型生成的合成外部 PIM 信号，共三种配置：两天线两个 PIM 源，以及四天线一个或三个 PIM 源。代码与数据已公开。

在滤波器之间使用循环网络核心（WH-RNN）在三个数据集上均取得最大平均对消量：11.82 dB（双通道）、11.03 dB（四通道、单源）和 6.99 dB（四通道、三源），为五个随机种子的平均值。

## Key technical points (EN)
- Adding the transmit and receive filters improves both the recurrent and the Transformer core; WH-RNN beats the standalone RNN by 3.78 dB and 4.29 dB on the two four-channel sets.
- The polynomial baseline (WH-Poly), whose core cannot form cross-antenna products, cancels 5.69 dB on two channels and almost nothing (0.07 and 0.47 dB) on the four-channel sets.
- At four channels and sequence length 512, Transformer models need 9.4 to 18.1 times the FLOPs of WH-RNN and none cancels more on any dataset.
- At fixed sequence length, filter cost grows linearly with channel count while the nonlinear cores studied grow quadratically.
- Stated limits: synthetic data only, a generator with the same cascade structure that may favour matching models, one shared training setting without per-model tuning, and filters that see future samples while the standalone RNN is causal.

## Key technical points (ZH)
- 加入收发滤波器后，循环网络核心和 Transformer 核心都得到提升；在两个四通道数据集上，WH-RNN 比独立 RNN 分别高 3.78 dB 和 4.29 dB。
- 多项式基线（WH-Poly）的核心无法构造跨天线乘积项，双通道对消 5.69 dB，四通道数据集上几乎为零（0.07 与 0.47 dB）。
- 在四通道、序列长度 512 下，Transformer 模型所需 FLOPs 是 WH-RNN 的 9.4 至 18.1 倍，且在任何数据集上都没有更高的对消量。
- 固定序列长度时，滤波器开销随通道数线性增长，而所研究的非线性核心按平方增长。
- 作者说明的局限：仅用合成数据；生成器本身的级联结构可能偏向同结构模型；所有模型共用一套训练设置；滤波器能看到未来样本，而独立 RNN 是因果的。

## Why it matters / what's new (EN)
The contribution is a shared, reproducible comparison ground for PIM cancellation. The absolute numbers, and possibly the ranking, may differ on measured data, as the authors note that no open real-world PIM dataset is available for direct comparison.

## Why it matters / what's new (ZH)
其贡献是为 PIM 对消提供了一个共享、可复现的比较基础。作者指出目前没有可供直接对照的开放实测 PIM 数据集，因此在实测数据上绝对数值乃至排名都可能不同。

## Images
None.
