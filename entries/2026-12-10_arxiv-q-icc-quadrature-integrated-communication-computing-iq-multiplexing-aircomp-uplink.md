---
id: 2026-12-10_arxiv-q-icc-quadrature-integrated-communication-computing-iq-multiplexing-aircomp-uplink
date_published: 2026-12-08
date_found: 2026-12-10
technology: edge-ai
type: academic-paper
title_en: "Integrated Communication and Computing via In-Phase and Quadrature Multiplexing"
title_zh: "基于同相与正交复用的通信计算一体化"
url: "https://arxiv.org/abs/2612.13453"
source_quality: full
topics: [over-the-air-computation, integrated-communication-and-computing, IQ-multiplexing, widely-linear-processing, uplink, multi-antenna-AP]
topic_primary: over-the-air-computation
topics_secondary: []
novelty_score: 3
cover: "https://arxiv.org/html/2612.13453v2/fig_1a.png"
cover_kind: figure
---

## Summary (EN)

Hyeon Seok Rou and Junil Choi (KAIST) propose quadrature integrated communication and computing (Q-ICC), an uplink scheme in which each edge device multiplexes its communication data and its computing data onto the in-phase and quadrature components of one complex transmit symbol. The multi-antenna access point can then jointly detect each device's data stream and compute the over-the-air computing (OTAC) target function within a single channel use. The letter, submitted to IEEE Wireless Communications Letters, shows that Q-ICC reaches the data performance of a data-only QAM uplink and the computing performance of quadrature over-the-air computing, whereas the power-domain ICC scheme, which superposes the two symbols on the same signal dimension, suffers error floors.

Link: a simulated multi-user uplink with an abstract channel, not an over-the-air measurement and no specific radio. The setup has 20 single-antenna edge devices and a 30-antenna access point, i.i.d. complex Gaussian channel entries, two data bits per device and one function per channel use, and the summation function as the OTAC target. Computing accuracy is measured as normalised mean square error. The computed function is a sum; the paper does not frame it around a machine-learning task.

Simulations show Q-ICC outperforming the existing ICC baselines in computing accuracy at equal energy, data rate and computation rate, including with a low-complexity widely linear receiver with soft data cancellation.

## Summary (ZH)

KAIST 的 Hyeon Seok Rou 和 Junil Choi 提出正交通信计算一体化（Q-ICC）：一种上行方案，每个边缘设备把通信数据与计算数据分别复用到同一个复数发射符号的同相和正交分量上。多天线接入点随后可在一次信道使用内联合检测各设备的数据流，并计算空中计算（OTAC）目标函数。这篇已投稿 IEEE Wireless Communications Letters 的短文表明，Q-ICC 既达到仅传数据的 QAM 上行的数据性能，也达到正交空中计算的计算性能，而把两个符号叠加在同一信号维度上的功率域 ICC 方案则出现误差平台。

所经链路：仿真的多用户上行链路，信道为抽象模型，不是空口实测，也未指定具体无线电。设置为 20 个单天线边缘设备和一个 30 天线接入点，信道元素为独立同分布复高斯，每个设备每次信道使用传 2 比特数据、算 1 个函数，OTAC 目标为求和函数，计算精度用归一化均方误差衡量。所计算的函数是求和；论文并未围绕某个机器学习任务展开。

仿真显示，在能量、数据速率和计算速率相同的条件下，Q-ICC 在计算精度上优于现有 ICC 基线，包括使用带软数据消除的低复杂度宽线性接收机时。

## Key technical points (EN)

- Each device sends data on one real dimension and the computing symbol on the other, and the two streams reach the access point through distinct real-valued channel components, so widely linear processing can separate them.
- The receiver uses widely linear (WL) processing with soft data cancellation (soft-IC) to separate the two streams.
- Without interference cancellation Q-ICC is equivalent to the orthogonal time-division ICC baseline, exactly at a power split of 0.5 and at high SNR otherwise; the paper then gives a closed-form gain from soft cancellation in the computing stream.
- Power-domain ICC is shown to leave error floors, tested at power splits of 0.03, 0.1 and 0.3.
- Q-ICC and time-division ICC use a 0.5 power split by default.

## Key technical points (ZH)

- 每个设备在一个实数维度上发送数据，在另一个维度上发送计算符号，两路信号经由不同的实值信道分量到达接入点，因此可由广义线性（widely linear）处理将其分离。
- 接收端使用宽线性（WL）处理和软数据消除（soft-IC）来分离两路数据流。
- 不做干扰消除时，Q-ICC 与正交时分 ICC 基线等价：功率分配为 0.5 时严格等价，其他情形在高 SNR 下等价；论文随后给出软消除在计算流上带来增益的闭式表达。
- 功率域 ICC 被证明存在误差平台，测试的功率分配为 0.03、0.1 和 0.3。
- Q-ICC 与时分 ICC 默认使用 0.5 的功率分配。

## Why it matters / what's new (EN)

Power-domain integrated communication and computing leaves error floors, and avoiding them with transmit-side precoding needs channel knowledge at the transmitter (CSIT); this letter shows one way to carry ordinary data and a computed function in the same channel use without the error floor of superposition. It is theory plus simulation over an idealised channel, and the target function is a plain sum, so although the introduction motivates the work with edge AI and machine learning, results for AI workloads such as federated learning are not shown.

## Why it matters / what's new (ZH)

功率域的通信计算一体化会留下误差平台，而用发射端预编码来避免则需要发射端信道信息（CSIT）；这篇短文展示了在同一次信道使用中既传输普通数据又计算函数、且避免叠加方案误差平台的一种方式。它属于理想化信道上的理论加仿真工作，目标函数是简单求和，引言虽以边缘 AI 与机器学习为动机，但联邦学习等 AI 负载上的结果并未给出。

## Images

None.
