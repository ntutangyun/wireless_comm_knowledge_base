---
id: 2026-12-04_arxiv-dpgr-gcam-channel-aware-tiered-transmission-federated-vlm-fading
date_published: 2026-10-19
date_found: 2026-12-04
technology: edge-ai
type: academic-paper
title_en: "Communication-Efficient Federated Domain Generalization in Edge Networks via Dynamic Prototype Regulation"
title_zh: "边缘网络中基于动态原型调控的通信高效联邦域泛化"
url: "https://arxiv.org/abs/2610.25810"
source_quality: full
topics: [federated-learning, CLIP, PEFT, fading-channel, OFDMA, domain-generalization, stragglers]
topic_primary: edge-federated-learning
topics_secondary: [compute-offloading]
novelty_score: 3
---

## Summary (EN)

Xia, Wang, Yuan, Hong, Yin and Zhou consider federated learning of vision-language models over wireless edge networks, where large model parameters increase uplink latency over bandwidth-constrained fading channels and non-IID data causes client drift. According to the paper, existing feature-alignment methods add local computation that consumes the time slots meant for wireless parameter transmission, which raises the chance of straggler dropouts under delay constraints.

Link: simulated wireless uplink. The system is an OFDMA network with K edge devices and a server; the uplink rate follows the Shannon formula with Rayleigh fading (unit-mean exponential gain), path loss 128.1 + 37.6 log10(d) dB, 500 m cell radius, 20 MHz total bandwidth shared equally among active devices, 20 dBm maximum power, noise density -114 dBm/MHz and a 5.0 s delay budget per aggregation round. No over-the-air measurement is involved.

The proposed DPGR-GCAM keeps CLIP ViT-B/16 frozen and trains only a visual adapter and a text prompt learner (dual parameter-efficient fine-tuning). A channel-aware tiered transmission scheme sends the full payload (adapter, prompt and prototypes) when the rate allows, the prompt only at lower rates, and nothing otherwise, with thresholds set by the delay budget minus computation time. Gradient-Conflict Aware Modulation (GCAM) resolves conflicts between the cross-entropy and the prototype-alignment losses at the feature level to keep local computation small. On DomainNet the authors report 73.56% (alpha = 0.01) and 76.04% (alpha = 0.5) average accuracy against 69.63% and 71.49% for the strongest baseline (FedProto); the payload is 12.78 MB against 487.04 MB for full fine-tuning (97.4% reduction).

## Summary (ZH)

Xia、Wang、Yuan、Hong、Yin 和 Zhou 研究无线边缘网络上视觉-语言模型的联邦学习：模型参数很大，在带宽受限的衰落信道上会增加上行时延，非独立同分布数据又会引起客户端漂移。论文指出，现有特征对齐方法会增加本地计算，占用本应用于无线参数传输的时隙，使延迟约束下掉队（straggler）的概率上升。

所经链路：仿真的无线上行。系统为 K 个边缘设备与服务器组成的 OFDMA 网络；上行速率采用香农公式，Rayleigh 衰落（单位均值指数增益），路径损耗 128.1 + 37.6 log10(d) dB，小区半径 500 m，总带宽 20 MHz 在活跃设备间平均分配，最大功率 20 dBm，噪声密度 -114 dBm/MHz，每轮聚合时延预算 5.0 s。不涉及空口实测。

所提 DPGR-GCAM 冻结 CLIP ViT-B/16，仅训练视觉适配器和文本提示学习器（双参数高效微调）。信道感知的分级传输方案在速率允许时发送完整载荷（适配器、提示与原型），速率较低时仅发送提示，否则不发送，阈值由时延预算减去计算时间确定。梯度冲突感知调制（GCAM）在特征层面化解交叉熵与原型对齐损失之间的冲突，以保持本地计算量较小。在 DomainNet 上，作者报告平均准确率为 73.56%（alpha = 0.01）和 76.04%（alpha = 0.5），最强基线（FedProto）分别为 69.63% 和 71.49%；载荷为 12.78 MB，而全量微调为 487.04 MB（降低 97.4%）。

## Key technical points (EN)

- Datasets: DomainNet and Office-Caltech10 with Dirichlet partitioning (alpha 0.01 and 0.5); 5 local epochs, 50 rounds; baselines FedAvg, FedProto, FedCLIP, PromptFL, FedAPT and FedOTP.
- Table II: 3.35 M trainable parameters and 6,125 MB peak memory against 10,968 MB for full fine-tuning.
- Not uniformly best: at alpha = 0.01 on Office-Caltech10, FedAPT scores 98.16% against 97.26% for DPGR-GCAM.
- Ablation on DomainNet / Office-Caltech10 (alpha = 0.5 setting): PEFT only 71.45 / 95.23, plus regularisation 72.84 / 96.43, full method 76.04 / 98.93.
- Robustness: 75.73% on DomainNet at a 10% client participation rate.
- The joint delay, bandwidth and power problem is formulated as a mixed-integer nonlinear programme but not solved directly; the constraints are met heuristically through the tiered transmission.
- Limitations implied by the text: system-level simulation without a real testbed; the number of clients K is not given in the text read.

## Key technical points (ZH)

- 数据集：DomainNet 与 Office-Caltech10，采用 Dirichlet 划分（alpha 为 0.01 与 0.5）；5 个本地轮次、50 轮通信；基线为 FedAvg、FedProto、FedCLIP、PromptFL、FedAPT 和 FedOTP。
- 表 II：可训练参数 3.35 M，峰值显存 6,125 MB，全量微调为 10,968 MB。
- 并非处处最优：在 Office-Caltech10、alpha = 0.01 时，FedAPT 为 98.16%，高于 DPGR-GCAM 的 97.26%。
- DomainNet / Office-Caltech10 上的消融（alpha = 0.5）：仅 PEFT 为 71.45 / 95.23，加正则项为 72.84 / 96.43，完整方法为 76.04 / 98.93。
- 鲁棒性：客户端参与率 10% 时 DomainNet 准确率为 75.73%。
- 时延、带宽与功率的联合问题被表述为混合整数非线性规划，但未直接求解；约束通过分级传输以启发式方式满足。
- 文本所暗示的局限：为系统级仿真、无真实测试床；所读文本中未给出客户端数量 K。

## Why it matters / what's new (EN)

The channel state decides what each client uploads in each round, so the learning payload and the radio condition are designed together; the evidence is system-level simulation with a Shannon-rate fading model. The result is one of several simulated wireless federated-learning entries in the KB, distinguished here by applying the tiered payload to a frozen CLIP backbone with adapter and prompt updates only.

## Why it matters / what's new (ZH)

信道状态决定每个客户端每轮上传什么，因此学习载荷与无线条件被联合设计；证据为基于香农速率衰落模型的系统级仿真。KB 中已有若干仿真无线联邦学习条目，本文的区别在于对冻结的 CLIP 骨干、仅更新适配器与提示的载荷采用分级传输。
