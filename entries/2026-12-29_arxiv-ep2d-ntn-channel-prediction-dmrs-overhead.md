---
id: 2026-12-29_arxiv-ep2d-ntn-channel-prediction-dmrs-overhead
date_published: 2026-12-28
date_found: 2026-12-29
type: academic-paper
technology: satellite
title_en: "Reduced DM-RS Overhead in 6G NTNs with EP2D Channel Prediction"
title_zh: "用 EP2D 信道预测降低 6G 非地面网络的 DM-RS 开销"
url: "https://arxiv.org/abs/2612.44678"
source_quality: full
topics: [NTN, DM-RS, channel-prediction, PUSCH, on-board-AI, 6G]
topic_primary: sat-direct-device
topics_secondary: [sat-ai]
novelty_score: 3
cover: "https://arxiv.org/html/2612.44678v1/Figures/TMLCN26_systemModel_v2.png"
cover_kind: figure
---

## Summary (EN)
De Filippo, Amatetti and Vanelli-Coralli of the University of Bologna (arXiv 28 Dec 2026, submitted for publication) address the overhead of demodulation reference signals (DM-RS) in the 6G NTN uplink. Predicting the channel lets the receiver accept slots that carry no pilots, but error propagation forces frequent pilot transmission with current low-complexity predictors.

Their encoder-predictor-dual-decoder (EP2D) network refines the current slot's channel estimate from the received data symbols and predicts the next slot's channel frequency response. A differentiable soft expectation-maximization step lets the slot-to-slot recursion be unrolled and trained end to end, and the two decoders share weights. The model works for any number of physical resource blocks. Three predictor variants are compared: self-attention, LSTM and temporal convolutional network.

In link-level Monte Carlo simulations (2 GHz carrier, 600 km LEO altitude, NTN-TDL channel profiles, with the user terminal pre-compensating deterministic Doppler and delay using GNSS), the self-attention variant reaches a 13.1% spectral-efficiency gain over pilot-based OFDM at four pilotless slots, within half a percentage point of the error-free bound. The authors report the gains persist when the pre-trained model is tested under fading and mobility conditions that differ from training.

## Summary (ZH)
博洛尼亚大学的 De Filippo、Amatetti 与 Vanelli-Coralli（arXiv 2026 年 12 月 28 日，已投稿）关注 6G NTN 上行链路中解调参考信号（DM-RS）的开销。信道预测使接收端可以接收不带导频的时隙，但现有低复杂度预测器的误差传播迫使系统频繁发送导频。

所提的编码器—预测器—双解码器（EP2D）网络利用接收到的数据符号细化当前时隙的信道估计，并预测下一时隙的信道频率响应。可微分的软期望最大化步骤使时隙间递归可以展开并端到端训练，两个解码器共享权重。模型适用于任意数量的物理资源块。论文比较了三种预测器变体：自注意力、LSTM 与时间卷积网络。

在链路级蒙特卡洛仿真中（载频 2 GHz、低轨高度 600 公里、NTN-TDL 信道模型，用户终端借助 GNSS 预补偿确定性的多普勒与时延），自注意力变体在 4 个无导频时隙下相对基于导频的 OFDM 获得 13.1% 的频谱效率增益，与无误码上界相差不到 0.5 个百分点。作者报告，在与训练条件不同的衰落和移动条件下测试预训练模型时，增益依然保持。

## Key technical points (EN)
- Training uses NTN-TDL-C at 5 km/h; mismatch tests use TDL-C at 30 km/h and TDL-D at 5 and 30 km/h.
- At the fifth slot the self-attention variant's block error rate is 5-22 times lower than the Wiener and EKF benchmarks when the test channel matches training (QPSK test data; training used 16-QAM).
- All three variants need under 40k multiply-accumulate operations per physical resource block and under 2k parameters.
- On an Apple M4 Pro laptop chip (not space-grade hardware, as the authors note), the self-attention variant's 95th-percentile latency is about 100 µs, and allocations up to 4 users with 22 resource blocks each stay within 1 ms.
- The authors call the latency and power figures preliminary and say realistic figures require real implementations, e.g. on an FPGA.

## Key technical points (ZH)
- 训练条件为 NTN-TDL-C、5 km/h；失配测试包括 30 km/h 的 TDL-C，以及 5 和 30 km/h 的 TDL-D。
- 在测试信道与训练一致时（测试数据为 QPSK，训练用 16-QAM），第 5 个时隙上自注意力变体的误块率比维纳滤波和 EKF 基准低 5 到 22 倍。
- 三种变体每个物理资源块的乘加运算均低于 4 万次，参数量低于 2 千。
- 在 Apple M4 Pro 笔记本芯片上（作者指出并非宇航级硬件），自注意力变体的 95 分位时延约 100 微秒，最多 4 个用户、每用户 22 个资源块的分配仍在 1 毫秒以内。
- 作者称时延与功耗数据是初步评估，实际数值需要在 FPGA 等真实实现上测得。

## Why it matters / what's new (EN)
According to the authors, the predictor architecture handles channel-estimate refinement and one-slot-ahead prediction in a single weight-tied backbone and targets the 1 ms slot budget for on-board inference. The results come from link-level simulation.

## Why it matters / what's new (ZH)
据作者介绍，该预测器用一个权重共享的主干同时完成信道估计细化与超前一个时隙的预测，并以星上推理满足 1 毫秒时隙预算为目标。结果来自链路级仿真。

## Images
![Slot structure and proposed receiver | 时隙结构与所提接收机](https://arxiv.org/html/2612.44678v1/Figures/TMLCN26_systemModel_v2.png)
![Spectral-efficiency gain, NTN-TDL-C at 5 km/h, QPSK | 频谱效率增益（NTN-TDL-C，5 km/h，QPSK）](https://arxiv.org/html/2612.44678v1/Figures/SEgain_QPSK_C5.png)
