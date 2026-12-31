---
id: 2026-12-31_arxiv-impulse-radio-neuromorphic-inference
date_published: 2026-04-26
date_found: 2026-12-31
type: academic-paper
technology: uwb
title_en: "Sparsity-Aware Event-Driven Impulse Radio Transceivers for Reliable Neuromorphic Inference"
title_zh: "面向可靠神经形态推理的稀疏感知事件驱动脉冲无线电收发机"
url: "https://arxiv.org/abs/2604.23559"
source_quality: full
topics: [UWB, IR-UWB, spiking-neural-network, remote-inference, time-hopping, OOK, event-camera]
topic_primary: uwb-radar
topics_secondary: []
novelty_score: 2
cover: "https://arxiv.org/html/2604.23559v1/Figure1.png"
cover_kind: figure
---

## Summary (EN)

Zhengzhong Guan, Jiaying Li, Kanghua Li, Bojun Cheng and Hong Xing (HKUST Guangzhou and HKUST) study remote inference in which several event cameras send their spike data over a UWB link to one receiver running a spiking neural network (arXiv 2604.23559, submitted 26 April 2026). The authors argue that existing work does not turn the sparsity of spikes into modulation or coding designed for latency and imbalanced bit priors, and often simplifies multiple access or the multipath channel.

Each user transmits with time-hopping on-off keying, sending a pulse only for a one bit. Because event frames are sparse, the authors add repetition inside a transmission frame on top of the usual repetition across frames. The receiver combines the strongest multipath components with a selective RAKE and feeds the spiking network in one of two ways: digital encoding, which first recovers the bits with a threshold adapted to an estimated sparsity, or analog encoding, which passes normalized correlator outputs straight to the network.

The evaluation is simulation only, on DVS128 Gesture (11 classes) over the IEEE 802.15.4a CM1 channel model. The authors report that intra-frame repetition beats inter-frame-only repetition, that both schemes outperform pulse-position-modulation baselines, and that the preferred scheme depends on SNR: digital encoding in the low-SNR regime, analog encoding at higher SNR.

## Summary (ZH)

香港科技大学（广州）与香港科技大学的 Zhengzhong Guan、Jiaying Li、Kanghua Li、Bojun Cheng、Hong Xing 研究一种远程推理系统：多个事件相机经 UWB 链路把脉冲数据发给一个运行脉冲神经网络的接收端（arXiv 2604.23559，2026 年 4 月 26 日提交）。作者认为，现有工作没有把脉冲稀疏性转化为兼顾时延与比特先验不均衡的调制或编码设计，并且常常简化了多址接入或多径信道。

各用户采用跳时开关键控，只在比特为 1 时发射脉冲。由于事件帧很稀疏，作者在常规的帧间重复之外增加了帧内重复。接收端用选择性 RAKE 合并最强的多径分量，再以两种方式送入脉冲网络：数字编码先用随稀疏度估计自适应的门限恢复比特；模拟编码则把归一化的相关器输出直接送入网络。

评估仅为仿真：采用 DVS128 Gesture 数据集（11 类）和 IEEE 802.15.4a CM1 信道模型。作者报告：帧内重复优于仅帧间重复，两种方案都优于脉冲位置调制基线；优选方案取决于信噪比，低信噪比用数字编码，较高信噪比用模拟编码。

## Key technical points (EN)

- Two-timescale repetition: each bit is repeated across N_f frames and N_p times within each frame, for N_f times N_p repetitions in N_f frames.
- Digital path: a MAP detection threshold with a bias toward ones, an SNN that estimates event sparsity, then majority voting across frames.
- Setup: 16 users each sending a tile of a 128 x 128 event frame, 16 time steps per gesture, 1,176 training and 166 test samples.
- Channel and pulse: second-order Gaussian monocycle, 100 ns frame, 2 ns chip; channel parameters are assumed known at the receiver; accuracy is averaged over 500 Monte-Carlo trials.
- Results are presented as accuracy-versus-SNR curves; the text gives no accuracy values.

## Key technical points (ZH)

- 两时间尺度重复：每个比特跨 N_f 帧重复，并在每帧内重复 N_p 次，即用 N_f 帧实现 N_f 乘 N_p 次重复。
- 数字路径：偏向判 1 的 MAP 检测门限、估计事件稀疏度的脉冲网络，再做跨帧多数表决。
- 设置：16 个用户各发送 128 x 128 事件帧中的一块，每个手势 16 个时间步，训练样本 1176 个、测试样本 166 个。
- 信道与脉冲：二阶高斯单周脉冲，帧长 100 ns，码片 2 ns；假设接收端已知信道参数；准确率取 500 次蒙特卡洛平均。
- 结果以准确率随信噪比变化的曲线给出，正文没有给出具体准确率数值。

## Why it matters / what's new (EN)

It adds an impulse-radio transceiver design for sending event-camera data to a remote spiking network, with multi-user interference and multipath in the model. A related entry on IR-UWB spike waveforms for integrated sensing, computing and communication is 2026-12-04_arxiv-neuromorphic-iscc-ir-uwb-polarity-coding-spike-waveforms.

## Why it matters / what's new (ZH)

本条目增加了一种把事件相机数据经脉冲无线电传给远端脉冲神经网络的收发机设计，模型中包含多用户干扰与多径。相关条目：面向通感算一体的 IR-UWB 脉冲波形研究 2026-12-04_arxiv-neuromorphic-iscc-ir-uwb-polarity-coding-spike-waveforms。

## Images
![System model: event cameras, time-hopping UWB transmitters and a neuromorphic receiver | 系统模型：事件相机、跳时 UWB 发射机与神经形态接收端](https://arxiv.org/html/2604.23559v1/Figure1.png)
![Digital and analog spike-encoding inference schemes | 数字与模拟脉冲编码推理方案](https://arxiv.org/html/2604.23559v1/Figure3.png)
