---
id: 2026-12-30_arxiv-phyliteadapt-elastic-ran-nn-adaptation
date_published: 2026-12-28
date_found: 2026-12-30
type: academic-paper
technology: cellular
title_en: "Compute-Efficient Continual Adaptation of Elastic RAN Neural Networks via Physical Measurements"
title_zh: "借助物理测量实现弹性 RAN 神经网络的低算力持续适配"
url: "https://arxiv.org/abs/2612.44120"
source_quality: full
topics: [AI-RAN, continual-learning, elastic-networks, channel-estimation, beam-selection, positioning]
topic_primary: cellular-ai
topics_secondary: [6g-vision]
novelty_score: 3
cover: "https://arxiv.org/html/2612.44120v1/framework.png"
cover_kind: figure
---

## Summary (EN)
Kuiyuan Ding, Caili Guo, Yang Yang (Beijing University of Posts and Telecommunications), Jiangbo Dong (China Mobile Design Institute), Dong Wei and Meng Zhang (Institute of Information Engineering, CAS) consider neural networks in the radio access network that must both adapt as the radio environment drifts and run at different compute budgets. An elastic network offers many width and depth subnetworks, and the authors note that updating only the largest one does not guarantee gains for the smaller ones, while adapting each separately duplicates work.

Their method, PhyLiteAdapt, freezes the elastic backbone and adds one analytic branch shared by all subnetworks. The branch takes a fixed representation built directly from physical measurements (such as CSI or received signal strength), so it does not depend on subnetwork width or depth. It is updated in closed form from accumulated statistics, without replaying old training data or backpropagation, and its output is fused with each subnetwork's own prediction using coefficients calibrated on the task metric.

The tests cover localisation on the measured DICHASUS-cf02 industrial dataset, beam selection on a 28 GHz ray-tracing dataset, and OFDM channel estimation on 3GPP TDL-A channels. Against RanPAC, an analytic continual-learning baseline, cumulative update FLOPs fall by 24.3% to 36.9%, while family-mean localisation error falls by 43.5%, RSS loss by 0.330 dB and channel-estimation NMSE by 0.141 dB respectively.

## Summary (ZH)
Kuiyuan Ding、Caili Guo、Yang Yang（北京邮电大学）、Jiangbo Dong（中国移动设计院）、Dong Wei 和 Meng Zhang（中国科学院信息工程研究所）考虑无线接入网中这样的神经网络：既要随无线环境漂移持续适配，又要在不同算力预算下运行。弹性网络提供多种宽度与深度的子网络；作者指出，只更新最大的子网络并不能保证较小子网络同样受益，而逐个单独适配又带来重复开销。

他们的方法 PhyLiteAdapt 冻结弹性主干，增加一个由所有子网络共享的解析分支。该分支的输入是直接由物理测量（如 CSI 或接收信号强度）构造的固定表示，因此与子网络的宽度和深度无关。它依据累积统计量以闭式解更新，无需回放历史训练数据，也无需反向传播；其输出与各子网络自身的预测按照任务指标标定出的系数融合。

实验包括在实测工业场景数据集 DICHASUS-cf02 上做定位、在 28 GHz 射线追踪数据集上做波束选择，以及在 3GPP TDL-A 信道上做 OFDM 信道估计。与解析持续学习基线 RanPAC 相比，累计更新 FLOPs 降低 24.3% 至 36.9%，同时子网络族平均定位误差降低 43.5%、RSS 损失降低 0.330 dB、信道估计 NMSE 降低 0.141 dB。

## Key technical points (EN)
- The authors prove that, under common quadratic fitting conditions, the best shared readout is the mean of the independently optimised readouts, and bound the extra loss caused by sharing.
- Sharing reduces readout storage by factors of 9, 9 and 15 across the three tasks.
- Localisation error after four adaptation batches is 1.054 m, against 1.810 m for InfLoRA and 3.429 m for full fine-tuning; joint training on all seen data reaches 0.895 m.
- Cumulative update FLOPs are under 5% of those of joint training on all observed data.
- Over-the-air channel estimation with three USRPs under structured interference: -20.55 dB NMSE after the third interference domain, against -20.17 dB for RanPAC, -20.15 dB for full fine-tuning and -20.47 dB for joint training.
- Experiments ran on NVIDIA RTX 4090 GPUs.

## Key technical points (ZH)
- 作者证明：在共同的二次拟合条件下，最优共享读出层等于各自独立优化的读出层的均值，并给出共享带来的额外损失上界。
- 共享使三个任务的读出层存储分别缩小 9、9 和 15 倍。
- 经过四批适配后定位误差为 1.054 m，InfLoRA 为 1.810 m，全量微调为 3.429 m；用全部已见数据联合训练可达 0.895 m。
- 累计更新 FLOPs 不到用全部已观测数据联合训练的 5%。
- 三台 USRP 在结构化干扰下的空口信道估计：第三个干扰域之后 NMSE 为 -20.55 dB，RanPAC 为 -20.17 dB，全量微调 -20.15 dB，联合训练 -20.47 dB。
- 实验在 NVIDIA RTX 4090 GPU 上运行。

## Why it matters / what's new (EN)
The authors argue that update computation competes with time-critical network functions on RAN platforms. Their method targets the update cost of a whole elastic model family, which they say existing continual-adaptation methods, designed mainly for fixed architectures, do not directly address.

## Why it matters / what's new (ZH)
作者认为，在 RAN 平台上模型更新的计算会与时间敏感的网络功能争抢资源。该方法针对整个弹性模型族的更新开销；作者称现有持续适配方法主要面向固定结构，未直接处理这一问题。

## Images
![Overall architecture of PhyLiteAdapt | PhyLiteAdapt 总体架构](https://arxiv.org/html/2612.44120v1/framework.png)
![Over-the-air channel estimation testbed and results | 空口信道估计实验平台与结果](https://arxiv.org/html/2612.44120v1/ota_main_1x3.png)
