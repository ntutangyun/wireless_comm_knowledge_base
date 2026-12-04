---
id: 2026-12-04_arxiv-learned-icc-neural-encoder-decoder-aircomp-dirty-paper
date_published: 2026-06-22
date_found: 2026-12-04
technology: edge-ai
type: academic-paper
title_en: "Learning to Compute on Dirty Paper"
title_zh: "在脏纸上学习计算：学习式通信与计算一体化"
url: "https://arxiv.org/abs/2606.23252"
source_quality: full
topics: [AirComp, integrated-communication-and-computing, dirty-paper-coding, lattice, neural-encoder, MAC]
topic_primary: over-the-air-computation
topics_secondary: []
novelty_score: 3
---

## Summary (EN)

Shrestha, Ranasinghe, de Abreu and Erkip (arXiv comments: 5 pages, Asilomar 2026; v1 on 22 June 2026, revised on 2 December 2026) consider integrated communication and computing (ICC), in which users send data symbols together with computing symbols for over-the-air computation (AirComp) on a shared multiple-access channel, at the cost of mutual interference between the two tasks. Because the computing symbols are known at the users, lattice-based dirty paper coding (DPC) can pre-cancel them, as in Lattice ICC; this leaves data detection largely free of interference but obscures the computing symbols at the receiver, giving an exponentially complex estimator and an error floor in the computing task.

Link: simulated uplink. A single-input multiple-output block-Rayleigh-fading uplink with K single-antenna users and an N-antenna base station, perfect CSI at the base station and none at the users; the target function is the arithmetic sum of the users' computing symbols. No over-the-air measurement is involved and the computation is a sum, not an AI inference task, although the transceiver is neural.

The proposed Learned ICC replaces the lattice precoder with one neural encoder (an MLP) shared by all users, which takes the data symbol, computing symbol and dither as input without CSI, and replaces the receiver with a dual-headed neural decoder: one head classifies each user's data symbol and the other regresses the sum. Both are trained end-to-end with a weighted loss of cross-entropy, normalised squared error and a soft power penalty. In simulation (K = 2 users, N = 5 antennas, T = 5 slots, QPSK data, trained at a single SNR of 10 dB) Learned ICC removes the error floor and reduces the computing MSE relative to Lattice ICC across the SNR range, with a moderate loss in data detection.

## Summary (ZH)

Shrestha、Ranasinghe、de Abreu 和 Erkip（arXiv 备注：5 页，Asilomar 2026；v1 于 2026 年 6 月 22 日，2026 年 12 月 2 日修订）研究通信与计算一体化（ICC）：用户在共享多址信道上同时发送数据符号和用于空中计算（AirComp）的计算符号，但两项任务会相互干扰。由于计算符号在用户端已知，基于格的脏纸编码（DPC）可以预先抵消它们（即 Lattice ICC），使数据检测基本不受干扰，但计算符号在接收端被掩盖，导致估计器复杂度呈指数增长，并使计算任务出现误差平台。

所经链路：仿真上行。K 个单天线用户、N 天线基站的单输入多输出块 Rayleigh 衰落上行，基站有完美 CSI、用户无 CSI；目标函数为用户计算符号的算术和。不涉及空口实测；计算为求和而非 AI 推理，但收发器为神经网络。

所提 Learned ICC 用所有用户共享的一个神经编码器（MLP）取代格预编码器，其输入为数据符号、计算符号和抖动（dither），无需 CSI；并用双头神经解码器取代接收机：一个头对各用户数据符号分类，另一个头回归求和。二者以交叉熵、归一化平方误差与软功率惩罚的加权损失端到端训练。仿真中（K = 2 个用户、N = 5 根天线、T = 5 个时隙、QPSK 数据、仅在 10 dB 单一信噪比下训练），Learned ICC 在整个信噪比范围内消除了误差平台，并相对 Lattice ICC 降低计算 MSE，数据检测性能有适度损失。

## Key technical points (EN)

- Setup: blocks of T slots; each user sends a data symbol (D = 4) every slot and a computing symbol that stays fixed over the block; coarse lattice parameter 2 and per-user power budget 7/6; the computing constellation is a 45-degree-rotated one.
- Encoder hidden layers 64-64-32; decoder trunk 256-256-128; Adam, learning rate 1e-3, 5,000 iterations, batch 1,024; evaluation averages 1e5 Monte Carlo runs per SNR point.
- Baselines: superposition ICC, whose symbol error rate and MSE do not improve with SNR, and Lattice ICC, whose MSE saturates at moderate SNR.
- Learned ICC uses an average transmit power of about 1.19, close to the budget; with T = 1 it already beats Lattice ICC at high SNR.
- The paper gives no exact MSE values in its text (they appear only in its Fig. 2).
- Scope: one small configuration (K = 2, N = 5), trained at a single SNR, with the sum as the only target function; the data/computing operating point is set by the loss weights; the authors leave larger systems to future work.

## Key technical points (ZH)

- 设置：以 T 个时隙为一块；每个用户每个时隙发送一个数据符号（D = 4），以及在块内保持不变的计算符号；粗格参数为 2，每用户功率预算 7/6；计算星座为旋转 45 度的星座。
- 编码器隐藏层 64-64-32；解码器主干 256-256-128；Adam，学习率 1e-3，5,000 次迭代，批大小 1,024；每个信噪比点评估取 1e5 次蒙特卡洛平均。
- 基线：叠加式 ICC（符号错误率与 MSE 不随信噪比改善）与 Lattice ICC（MSE 在中等信噪比处饱和）。
- Learned ICC 的平均发射功率约 1.19，接近预算；T = 1 时在高信噪比下已优于 Lattice ICC。
- 论文正文未给出具体 MSE 数值（仅见于其图 2）。
- 评估范围：仅一个小配置（K = 2、N = 5），单一训练信噪比，仅以求和为目标函数；数据与计算的工作点由损失权重决定；作者将更大规模系统留待未来工作。

## Why it matters / what's new (EN)

The channel is itself the computing medium here, and the contribution is a learned transceiver that makes the computing and data tasks share it without an error floor. The scale of the evaluation is small and simulated, so it is a proof of concept rather than a system result. It sits alongside the KB's other AirComp entries, for example 2026-11-23 Integrated Communication and Computing with Index Modulation, which addresses the same ICC setting with a different design.

## Why it matters / what's new (ZH)

这里信道本身就是计算介质，论文的贡献是一个学习式收发器，使计算任务与数据任务共用信道而不出现误差平台。评估规模小且为仿真，属于概念验证而非系统级结果。它与 KB 中其他 AirComp 条目并列，例如 2026-11-23 的 Integrated Communication and Computing with Index Modulation，二者针对同一 ICC 场景但设计不同。
