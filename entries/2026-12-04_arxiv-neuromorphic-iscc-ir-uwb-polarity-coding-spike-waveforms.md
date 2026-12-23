---
id: 2026-12-04_arxiv-neuromorphic-iscc-ir-uwb-polarity-coding-spike-waveforms
date_published: 2026-12-02
date_found: 2026-12-04
type: academic-paper
technology: uwb
title_en: "Neuromorphic Integrated Sensing, Communication, and Computation: Sensing-Aware Polarity Coding of Spike-Based Waveforms for Split Inference"
title_zh: "神经形态感知—通信—计算一体化：面向分割推理的脉冲波形感知极性编码"
url: "https://arxiv.org/abs/2612.03346"
source_quality: full
topics: [UWB, IR-UWB, ISCC, spiking-neural-network, split-inference, waveform-design, ranging, polarity-coding]
topic_primary: uwb-radar
topics_secondary: [uwb-ranging]
novelty_score: 3
cover: "https://arxiv.org/html/2612.03346v1/figures/system_architecture.png"
cover_kind: figure
---

## Summary (EN)

The letter (Etiabi, Ajib, Amhoud, Elbiaze; UQAM Montreal and Mohammed VI Polytechnic University; marked as submitted to the IEEE) proposes NeurISCC, a neuromorphic integrated sensing, communication and computation architecture. Intermediate activations of a spiking neural network (SNN), split between a device and an edge server, are mapped one-to-one to impulse-radio UWB (IR-UWB) pulse positions for transmission, and the same waveform is used for monostatic range sensing.

The spike values, support and transmit energy are preserved; only the pulse polarity is designed. The polarity sequence is optimized from calibration SNN activations to minimize the weighted normalized integrated sidelobe level (ISL) of the data-dependent waveform, using an exact one-coordinate descent update for the resulting binary quartic problem. With coherent polarity compensation at the edge receiver, the communication observation distribution does not depend on the chosen polarity sequence under the paper's Gaussian noise model.

On DVS128 Gesture (11 classes; noise-free test accuracy 95.55% at the native wireless interface), the optimized sequence gives a mean normalized ISL of 0.0362 versus 0.0631 for an optimizer run on coordinate-shuffled activations and 0.0670 for random bipolar coding (a 42.6% and 45.9% reduction). At a 20 dB strong-to-weak reflector power ratio the weak target is recovered in 67.9% of trials versus 58.2% (activity-agnostic) and 59.2% (random bipolar), and 6.5% for a unipolar waveform.

## Summary (ZH)

该快报（Etiabi、Ajib、Amhoud、Elbiaze；魁北克大学蒙特利尔分校与穆罕默德六世理工大学；标注已提交 IEEE）提出 NeurISCC，一种神经形态的感知—通信—计算一体化架构。脉冲神经网络（SNN）在设备与边缘服务器之间分割，其中间激活被一一映射到脉冲无线电 UWB（IR-UWB）的脉冲位置进行传输，同一波形还用于单站测距。

脉冲取值、支撑集和发射能量保持不变，只设计脉冲极性。极性序列依据校准用的 SNN 激活进行优化，目标是最小化数据相关波形的加权归一化积分旁瓣电平（ISL），所得二值四次问题采用精确的单坐标下降更新求解。在论文的高斯噪声模型下，边缘接收端做相干极性补偿后，通信观测的分布与所选极性序列无关。

在 DVS128 Gesture（11 类；原生无线接口处无噪声测试精度 95.55%）上，优化序列的平均归一化 ISL 为 0.0362，对比在坐标打乱后的激活上优化的 0.0631 和随机双极编码的 0.0670（分别降低 42.6% 和 45.9%）。在强弱反射体功率比 20 dB 时，弱目标恢复概率为 67.9%，对比 58.2%（与激活无关的基线）、59.2%（随机双极）和单极波形的 6.5%。

## Key technical points (EN)

- Waveform: each latent coordinate maps to one pulse position; polarity changes the physical waveform without changing spike support, amplitudes, pulse count or transmit energy; the mainlobe is fixed while sidelobes remain designable.
- Optimization: one fixed polarity sequence per split point, iterated coordinate flips until a one-flip local optimum, with random initializations; the held-out test set is not used for design.
- Ranging setup: unit-energy Gaussian monocycle, 1.282 GHz sampled bandwidth, 1.874 cm range-grid spacing, 2000 trials per power ratio; at 15 dB the three bipolar mappings recover the weak reflector in at least 99.7% of trials.
- Channel check: under the IEEE 802.15.4a residential LOS and NLOS models, recovery at 10 dB is 83.1% (LOS) and 91.0% (NLOS) with the proposed code, comparable to the bipolar baselines; at 20 dB recovery falls below 4% for all mappings.
- Split sweep: four interfaces (F3, F7, F9, FC; latent dimensions 131072, 8192, 2048, 2048) trade device computation, waveform serialization duration, sensing sidelobes and accuracy; selection under compute/energy budgets and a minimum accuracy is done by enumeration.

## Key technical points (ZH)

- 波形：每个潜变量坐标对应一个脉冲位置；极性改变物理波形，但不改变脉冲支撑集、幅度、脉冲个数或发射能量；主瓣固定，旁瓣可设计。
- 优化：每个分割点一条固定极性序列，迭代翻转坐标直到单翻转局部最优，并采用多次随机初始化；设计过程不使用留出测试集。
- 测距设置：单位能量高斯单周期脉冲，采样带宽 1.282 GHz，距离栅格间隔 1.874 cm，每个功率比 2000 次试验；15 dB 时三种双极映射恢复弱反射体的概率均不低于 99.7%。
- 信道检验：在 IEEE 802.15.4a 住宅 LOS 与 NLOS 模型下，所提编码在 10 dB 时的恢复率为 83.1%（LOS）和 91.0%（NLOS），与双极基线相当；20 dB 时所有映射的恢复率均低于 4%。
- 分割点扫描：四个接口（F3、F7、F9、FC；潜变量维度 131072、8192、2048、2048）在设备计算量、波形串行化时长、感知旁瓣和精度之间折中；在计算/能量预算与最低精度约束下通过枚举选择。

## Why it matters / what's new (EN)

The letter's stated motivation is that SNN activations carry the inference payload in pulse support and amplitude, leaving pulse polarity as a free physical degree of freedom for sensing. It builds on earlier work it cites on IR waveforms for SNN spikes, sparsity-aware IR-UWB transceivers and neuromorphic ISAC with 802.15.4z-compliant signalling. Results are from simulation with a Gaussian monocycle on one gesture dataset; no hardware measurement is reported.

## Why it matters / what's new (ZH)

快报自述的动机是：SNN 激活通过脉冲支撑集和幅度承载推理负载，脉冲极性因此成为可用于感知的自由物理自由度。它建立在其所引用的 SNN 脉冲 IR 波形、稀疏感知 IR-UWB 收发机以及采用 802.15.4z 兼容信号的神经形态 ISAC 等已有工作之上。结果来自基于高斯单周期脉冲、单一手势数据集的仿真，未报告硬件测量。
