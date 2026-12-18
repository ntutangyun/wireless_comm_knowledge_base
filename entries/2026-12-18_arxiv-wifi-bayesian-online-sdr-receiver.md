---
id: 2026-12-18_arxiv-wifi-bayesian-online-sdr-receiver
date_published: 2026-12-16
date_found: 2026-12-18
technology: wifi
type: academic-paper
title_en: "Real-Time Adaptive Deep WiFi Receiver: Rapid Online Learning on SDRs"
title_zh: "面向实时自适应的深度学习 WiFi 接收机：软件定义无线电上的快速在线学习"
url: "https://arxiv.org/abs/2612.26500"
source_quality: full
topics: [802.11g, AI-for-WiFi, SDR]
topic_primary: ai-for-wifi
topics_secondary: []
novelty_score: 3
---

## Summary (EN)

This paper presents an embedded demonstration of a continuously self-adapting, deep-learning-based WiFi receiver running on a low-cost software-defined radio (SDR). The authors frame the problem as follows: deep-learning receivers can help cope with the growing complexity of wireless systems, but deploying them in practice is hard because wireless channels change quickly while embedded PHY hardware has tight latency, compute, and energy budgets. Most prior online-adaptation work relies on iterative gradient-based optimization, which the authors argue is unrealistic for real-time, embedded operation.

The receiver operates on two timescales. At the packet level, a short analytical filter (6 taps for BPSK/QPSK, 52 taps for 16/64-QAM) is fitted in closed form from the Long Training Field (LTF) once per packet. At the symbol level, a lightweight residual CNN augments this analytical equalizer and is updated from the four pilot subcarriers of each OFDM symbol using a single-step, Kalman-style Bayesian online update (BONG, the Bayesian online natural-gradient method of Jones et al., NeurIPS 2024, which the authors previously applied to deep receivers), before the data subcarriers of that same symbol are equalized. A reduced covariance representation keeps the per-symbol update cheap enough for embedded use, and inference itself uses only the posterior mean.

The system is implemented on an IEEE 802.11g link: a Pluto+ SDR (its onboard ARM core handles acquisition and the L-SIG gate) paired with a commodity Windows 11 host (Intel Core Ultra 7 255H) that performs channel emulation, synchronization, carrier-frequency-offset correction, and the FFT. The testbed is a cable loopback at 2.412 GHz / 20 MS/s with an emulated TGn-B Rayleigh channel, a memory-polynomial nonlinearity, and AWGN; packets are 512-byte PSDUs sent at 6-20 packets/s. Three receivers are compared: analytical LS-MMSE, a one-step-gradient CNN (CNN-SGD), and the proposed CNN-BONG, swept across 20 acquisitions (five seeds for each of the four modulations), 476 SNR operating points and 47,600 packet observations, for BPSK through 64-QAM.

At a fixed 10% block-error rate, CNN-BONG improves SNR by 6.33 dB over LS-MMSE and 1.50 dB over CNN-SGD in 64-QAM; the paper's conclusion states the benefit of online learning grows with constellation density, and reports gains below 0.2 dB for BPSK/QPSK (though the paper's own per-point table shows a +0.358 dB BPSK-at-5%-BLER gain over LS-MMSE, slightly above that stated bound). Gains are mixed or absent for 16-QAM. The paper is explicit about the demonstration's limits: the host, not the SDR itself, performs synchronization and the FFT; the SGD baseline's step size was fixed before the sweep rather than re-tuned; and per-packet BONG processing runs 2.2-4.3x slower than LS-MMSE, with 95th-percentile pipeline latency exceeding the packet interval (the paper argues buffering keeps this bounded in practice).

## Summary (ZH)

本文展示了一种可在低成本软件定义无线电（SDR）上持续在线自适应的深度学习 WiFi 接收机的嵌入式实现。作者指出：深度学习接收机有助于应对无线系统日益增长的复杂度，但实际部署困难重重——无线信道变化很快，而嵌入式物理层硬件的延迟、算力与能耗预算都很紧张；此前多数在线自适应方法依赖迭代式梯度优化，作者认为这在实时嵌入式场景中并不现实。

该接收机工作在两个时间尺度上。在数据包级别，利用每个数据包的长训练字段（LTF）以闭式解一次性拟合出一个短的解析滤波器（BPSK/QPSK 用 6 抽头，16/64-QAM 用 52 抽头）。在符号级别，一个轻量级残差 CNN 叠加在该解析均衡器之上，使用卡尔曼式的单步贝叶斯在线更新（BONG，即 Jones 等人在 NeurIPS 2024 提出的贝叶斯在线自然梯度方法，作者此前已将其用于深度接收机）从每个 OFDM 符号的 4 个导频子载波中更新，随后再对该符号的数据子载波做均衡。经过降维处理的协方差表示使每符号的更新开销足够小，可用于嵌入式场景；推理阶段只使用后验均值。

该系统基于 IEEE 802.11g 链路实现：Pluto+ SDR（其自带 ARM 核负责采集与 L-SIG 门控）配合一台普通 Windows 11 主机（Intel Core Ultra 7 255H），由主机完成信道仿真、同步、载波频偏校正与 FFT。测试平台为 2.412 GHz / 20 MS/s 的线缆环回，叠加仿真的 TGn-B 瑞利信道、记忆多项式非线性与加性高斯白噪声；数据包为 512 字节 PSDU，发送速率为每秒 6-20 个包。文中比较了三种接收机：解析式 LS-MMSE、单步梯度 CNN（CNN-SGD）与本文提出的 CNN-BONG，扫描范围共 20 次采集（四种调制各 5 个随机种子）、476 个信噪比工作点、47,600 个数据包观测，调制方式从 BPSK 到 64-QAM。

在固定 10% 误块率下，64-QAM 场景中 CNN-BONG 相对 LS-MMSE 带来 6.33 dB 的信噪比增益，相对 CNN-SGD 带来 1.50 dB 的增益；论文结论部分指出在线学习的收益随星座密度增大而增大，并称 BPSK/QPSK 场景下增益低于 0.2 dB（不过文中自己的逐点结果表显示，BPSK 在 5% 误块率下相对 LS-MMSE 有 +0.358 dB 的增益，略高于该表述）。16-QAM 场景下的增益则喜忧参半甚至为负。论文也明确说明了该演示的局限：同步与 FFT 由主机而非 SDR 本身完成；SGD 基线的步长在扫描前就已固定，未重新调优；且 BONG 每包处理耗时是 LS-MMSE 的 2.2-4.3 倍，95 百分位流水线延迟超过了包间隔（论文认为实践中可通过缓冲来控制这一影响）。

## Key technical points (EN)

- Two-timescale adaptation: a closed-form per-packet analytical filter (from the LTF) plus a per-OFDM-symbol neural correction updated from the 4 pilot subcarriers.
- The neural update uses BONG (Bayesian Online Natural-Gradient-style update), a single-step Kalman-style Bayesian online-learning rule, not iterative gradient descent.
- A reduced covariance representation lowers the per-update compute/memory cost; inference uses only the posterior mean (no sampling).
- Hardware: Pluto+ SDR + commodity Windows 11 host (Intel Core Ultra 7 255H); testbed is a 2.412 GHz / 20 MS/s cable loopback with an emulated TGn-B Rayleigh channel, memory-polynomial nonlinearity, and AWGN, at 6-20 packets/s (512-byte PSDUs).
- Sweep: 20 acquisitions (five seeds for each of the four modulations), 476 SNR operating points and 47,600 packet observations, BPSK through 64-QAM; compared against LS-MMSE and one-step CNN-SGD.
- At 10% BLER: +6.33 dB (64-QAM, vs LS-MMSE) and +1.50 dB (64-QAM, vs CNN-SGD); RF-slot failure counts at 64-QAM are 1301 (LS-MMSE) / 688 (SGD) / 292 (BONG).
- Runtime: for 64-QAM, mean per-packet processing is 24.64 ms (LS-MMSE), 53.32 ms (SGD), 55.39 ms (BONG).
- Stated limitations: host-assisted synchronization/FFT (not a fully embedded receiver); cable loopback with emulated channel, not over-the-air; un-tuned SGD baseline; some PSK gain over LS-MMSE attributable to header (L-SIG) decoding rather than equalization; pointwise reversals against both baselines still occur.

## Key technical points (ZH)

- 双时间尺度自适应：基于 LTF 的闭式解析滤波器（每包一次）加上基于 4 个导频子载波更新的逐 OFDM 符号神经网络修正。
- 神经网络更新采用 BONG（贝叶斯在线自然梯度式更新），是单步的卡尔曼式贝叶斯在线学习规则，而非迭代梯度下降。
- 降维后的协方差表示降低了每次更新的算力/内存开销；推理阶段只使用后验均值（不做采样）。
- 硬件：Pluto+ SDR + 普通 Windows 11 主机（Intel Core Ultra 7 255H）；测试平台为 2.412 GHz / 20 MS/s 线缆环回，叠加仿真 TGn-B 瑞利信道、记忆多项式非线性与加性高斯白噪声，发包速率 6-20 包/秒（512 字节 PSDU）。
- 扫描规模：共 20 次采集（四种调制各 5 个随机种子）、476 个信噪比工作点、47,600 个数据包观测，调制方式覆盖 BPSK 到 64-QAM；与 LS-MMSE 及单步 CNN-SGD 对比。
- 在 10% 误块率下：64-QAM 场景相对 LS-MMSE 提升 6.33 dB，相对 CNN-SGD 提升 1.50 dB；64-QAM 下的射频时隙失败次数分别为 LS-MMSE 1301 次、SGD 688 次、BONG 292 次。
- 运行耗时：64-QAM 场景下每包平均处理时间为 LS-MMSE 24.64 毫秒、SGD 53.32 毫秒、BONG 55.39 毫秒。
- 论文说明的局限性：同步与 FFT 由主机而非 SDR 本身完成（并非完全嵌入式接收机）；测试为线缆环回加信道仿真，而非真实空口传输；SGD 基线未重新调优；相对 LS-MMSE 在 PSK 上的部分增益来自帧头（L-SIG）解码而非均衡本身；相对两种基线均仍存在个别取值上的反向结果。

## Why it matters / what's new (EN)

The `ai-for-wifi` topic bin already covers several ML-driven PHY/MAC optimization papers, but most online-adaptation work for neural WiFi receivers to date has relied on iterative gradient-based fine-tuning, which the authors argue is too slow for embedded, real-time deployment. This paper's contribution is specifically the embedded SDR demonstration of a non-gradient, single-step Bayesian online update running against a live (emulated-channel) 802.11g signal chain, with a head-to-head runtime and BLER/BER comparison against both an analytical equalizer and a gradient-based neural baseline on the same hardware. The gains are concentrated at higher-order modulation (64-QAM); the authors are explicit that lower-order modulations see little to no benefit, and that the demonstration is not yet a fully embedded (host-free) receiver.

## Why it matters / what's new (ZH)

`ai-for-wifi` 主题下已有多篇关于机器学习驱动物理层/MAC 层优化的论文，但迄今为止针对神经网络 WiFi 接收机的在线自适应工作大多依赖迭代式梯度微调，作者认为这对嵌入式实时部署而言过于缓慢。本文的贡献在于：针对真实（仿真信道）802.11g 信号链，给出了一种非梯度、单步贝叶斯在线更新方法的嵌入式 SDR 演示，并在同一硬件上将其与解析式均衡器及基于梯度的神经网络基线进行了运行耗时与误块率/误码率的正面对比。增益主要集中在高阶调制（64-QAM）；作者明确指出低阶调制收益甚微甚至没有，且该演示尚非完全脱离主机的嵌入式接收机。

## Images

![Two-timescale WiFi receiver architecture: analytical equalizer plus CNN with symbol-level BONG updates from pilots | 双时间尺度 WiFi 接收机架构：解析均衡器加上基于导频的符号级 BONG 更新 CNN](https://arxiv.org/html/2612.26500v1/figs/SystemDiagram_v07.png)
![Coded-bit BER versus SNR for LS-MMSE, CNN-SGD, and CNN-BONG receivers | LS-MMSE、CNN-SGD 与 CNN-BONG 三种接收机的编码比特误码率随信噪比变化曲线](https://arxiv.org/html/2612.26500v1/figs/ng_ber_curves_v07.png)
