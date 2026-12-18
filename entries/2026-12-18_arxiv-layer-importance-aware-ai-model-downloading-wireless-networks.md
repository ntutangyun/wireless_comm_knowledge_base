---
id: 2026-12-18_arxiv-layer-importance-aware-ai-model-downloading-wireless-networks
date_published: 2026-12-16
date_found: 2026-12-18
type: academic-paper
technology: edge-ai
title_en: "Layer-Importance-Aware AI Model Downloading in Wireless Networks"
title_zh: "无线网络中面向层重要性的 AI 模型下载"
url: "https://arxiv.org/abs/2612.26026"
source_quality: full
topics: [AI-model-downloading, accuracy-oriented-transmission, analog-vs-digital, resource-allocation, edge-intelligence]
topic_primary: edge-ai-networking
topics_secondary: [task-oriented-communication]
novelty_score: 3
---

## Summary (EN)
Zhimiao Guo, Qiyuan Chen, Guanqiao Qu, Tao Li, Kaibin Huang and Xianhao Chen (The University of Hong Kong) study how a base station should deliver pre-trained AI model parameters to several users over a shared wireless channel. Instead of minimising bit errors, the allocation targets the users' inference accuracy: the authors derive a layer-wise accuracy-degradation metric from layer-wise transmission distortion, and use it to allocate bandwidth, power and transmission time across layers under latency, bandwidth and average-power constraints. Analog schemes (parameters sent directly as linearly modulated waveforms) and digital schemes (parameters quantised to 6 bits, 4-QAM unless stated otherwise) are both developed, for AWGN and Rayleigh fading channels. For AWGN both problems have closed-form optimal solutions; for Rayleigh fading a threshold-based SNR control gives an optimal solution for the analog scheme and a heuristic one for the digital scheme.

The paper motivates the problem with a 3GPP requirement of a 1-second model download for several AI/ML services, noting that models in such applications often exceed 100 MBytes. In the simulation, a base station with 200 MHz of bandwidth (effective spatial multiplexing gain of four) serves 7 UEs placed in a 1 km^2 area; the UEs hold ResNet-18, VGG-16, ShuffleNetV2 and MobileNetV2 models evaluated on CIFAR-10, CIFAR-100 and ImageNet. Baselines are model-wise importance-aware allocation, MSE-oriented allocation and an error-free digital transmission benchmark (finite-blocklength rate at a 10^-9 packet error rate).

The proposed schemes outperform all baselines under both channel models. The authors report up to a 39.3 percentage-point accuracy gain over the second-best method under stringent latency constraints with AWGN, a 75 % reduction in required latency for the analog scheme under Rayleigh fading, a gain above 30 percentage points in the low-power regime (which they equate to saving about 10 dB of power budget relative to the competing schemes), and bandwidth savings of up to 200 MHz to reach target accuracies. Analog transmission generally outperforms digital transmission under the same budgets, especially when resources are scarce. The channels are simulated; there is no over-the-air measurement.

## Summary (ZH)
香港大学的 Zhimiao Guo、Qiyuan Chen、Guanqiao Qu、Tao Li、Kaibin Huang 和 Xianhao Chen 研究基站如何在共享无线信道上向多个用户交付预训练 AI 模型参数。分配目标不是最小化误码，而是用户的推理准确率：作者由逐层传输失真推导出逐层准确率退化度量，并据此在时延、带宽和平均功率约束下，在各层之间分配带宽、功率和传输时间。论文同时给出模拟方案（参数以线性调制波形直接发送）和数字方案（参数量化为 6 比特，除特别说明外为 4-QAM），分别针对 AWGN 与瑞利衰落信道。AWGN 下两类问题均有闭式最优解；瑞利衰落下，基于门限的信噪比控制对模拟方案给出最优解，对数字方案给出启发式解。

论文以 3GPP 对若干 AI/ML 业务提出的 1 秒模型下载要求为动机，并指出此类应用的模型常超过 100 MBytes。仿真中，带宽 200 MHz（有效空间复用增益为 4）的基站为分布在 1 km^2 区域内的 7 个 UE 服务；UE 持有 ResNet-18、VGG-16、ShuffleNetV2 和 MobileNetV2 模型，在 CIFAR-10、CIFAR-100 和 ImageNet 上评测。基线包括按模型重要性分配、面向 MSE 的分配，以及无差错数字传输基准（目标误包率 10^-9 下的有限码长速率）。

所提方案在两种信道下均优于全部基线。作者报告：AWGN 下在严格时延约束时比次优方法的准确率最高高 39.3 个百分点；瑞利衰落下模拟方案所需时延降低 75 %；低功率区间优势超过 30 个百分点（作者折算为相对其他方案节省约 10 dB 功率预算）；达到目标准确率最多可节省 200 MHz 带宽。在相同预算下，模拟传输总体优于数字传输，资源受限时尤其如此。信道为仿真，没有空中实测。

## Key technical points (EN)
- Link: base station to multiple UEs, shared wireless channel; AWGN and Rayleigh fading, simulated.
- Objective: minimise layer-wise accuracy degradation (not bit error) under latency, bandwidth and average-power constraints.
- Analog (direct linear modulation) and digital (6-bit quantisation, 4-QAM by default) schemes; closed-form optimum for AWGN, threshold-based SNR control for Rayleigh.
- Setup: 200 MHz, 7 UEs in 1 km^2, ResNet-18 / VGG-16 / ShuffleNetV2 / MobileNetV2 on CIFAR-10 / CIFAR-100 / ImageNet.
- Reported: up to 39.3 points over the second-best method (AWGN, tight latency); 75 % lower required latency (analog, Rayleigh); more than 30 points at low power.
- The paper also evaluates robustness to imperfect CSI (not summarised here).

## Key technical points (ZH)
- 链路：基站到多个 UE，共享无线信道；AWGN 与瑞利衰落，仿真。
- 目标：在时延、带宽与平均功率约束下最小化逐层准确率退化（而非误码）。
- 模拟（线性调制直接发送）与数字（6 比特量化，默认 4-QAM）两类方案；AWGN 下有闭式最优解，瑞利衰落下采用基于门限的信噪比控制。
- 设置：200 MHz、1 km^2 内 7 个 UE，ResNet-18 / VGG-16 / ShuffleNetV2 / MobileNetV2，数据集 CIFAR-10 / CIFAR-100 / ImageNet。
- 报告结果：严格时延下 AWGN 比次优方法最高高 39.3 个百分点；瑞利衰落下模拟方案所需时延降低 75 %；低功率下高出 30 个百分点以上。
- 论文还评估了非理想 CSI 下的鲁棒性（此处未展开）。

## Why it matters / what's new (EN)
The link here carries the AI model itself rather than features, gradients or raw data. The authors state that existing edge-AI resource allocation mostly targets feature or gradient transmission and that they are the first to characterise layer-wise transmission distortion against inference accuracy; this is their own claim, not checked against the wider literature. All results are simulated, over AWGN and Rayleigh channels, with no deployed system.

## Why it matters / what's new (ZH)
这里无线链路承载的是 AI 模型本身，而不是特征、梯度或原始数据。作者表示，现有边缘 AI 资源分配多针对特征或梯度传输，并称自己首次刻画了逐层传输失真对推理准确率的影响；这是作者自己的说法，未与更广泛的文献核对。所有结果均为 AWGN 与瑞利信道下的仿真，没有实际部署系统。

## Images
![System model of multi-user AI model downloading | 多用户 AI 模型下载系统模型](https://arxiv.org/html/2612.26026v1/SYSTEMMODEL.png)
