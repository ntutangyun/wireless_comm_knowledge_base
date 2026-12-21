---
id: 2026-12-21_arxiv-energy-calibrated-task-oriented-semantic-communication-multi-uav-edge-inference
date_published: 2026-12-17
date_found: 2026-12-21
type: academic-paper
technology: edge-ai
title_en: "Energy-Calibrated Task-Oriented Communication for Cooperative Multi-UAV Edge Inference"
title_zh: "面向多无人机协同边缘推理的能量校准任务导向通信"
url: "https://arxiv.org/abs/2612.28386"
source_quality: full
topics: [task-oriented-communication, semantic-communication, multi-uav, selective-retransmission, edge-inference]
topic_primary: task-oriented-communication
topics_secondary: [compute-offloading]
novelty_score: 3
---

## Summary (EN)
The paper (arXiv 2612.28386; Exaud Tarimo, Huanlai Xing (corresponding), Lexi Xu, Zonghai Zhu and Li Feng; Tarimo, Xing, Zhu and Feng are with Southwest Jiaotong University) proposes ECSC-MUAV, a semantic communication framework for several UAVs that each observe the same scene and send compact features to a single edge server, which fuses them to perform the inference. A lightweight encoder produces the transmitted features; an energy-based calibration module, EnergyNet, models the semantic compatibility between transmitted and received features to keep representations consistent under channel distortion; and a selective retransmission policy requests extra transmissions only for severely corrupted feature components.

Link: simulated UAV-to-edge uplinks. The system model uses a LoS/NLoS blockage model with free-space path loss and Nakagami-m small-scale fading; the experiments report AWGN and Rayleigh channels with noise variance varied from 0.01 to 1. No over-the-air measurement.

Experiments use UC Merced, RSSCN7 and NWPU-RESISC45 images, each cropped into per-UAV views. The paper reports accuracies of 71.90%, 84.29% and 63.64% with communication costs of 0.109, 0.188 and 0.125 KB respectively (Table I: 10 dB SNR, AWGN, K=2), the highest accuracy and lowest cost in its comparison; and, on RSSCN7 (Fig. 4, AWGN, K=2), a latency of 9.38 ms and an error rate of 15.71% at 0 dB SNR, and 52.8 transmitted bits, 14.7% fewer than the Multi-UAV-SC baseline. Code is stated to be available on GitHub.

## Summary (ZH)
论文（arXiv 2612.28386；作者 Exaud Tarimo、Huanlai Xing（通讯作者）、Lexi Xu、Zonghai Zhu 和 Li Feng，其中 Tarimo、Xing、Zhu、Feng 来自西南交通大学）提出 ECSC-MUAV，一种面向多无人机的语义通信框架：多架无人机观测同一场景，把紧凑特征发送给单个边缘服务器，由其融合并完成推理。轻量编码器生成传输特征；基于能量的校准模块 EnergyNet 对发送与接收特征之间的语义兼容性建模，以在信道失真下保持表示一致；选择性重传策略只对严重受损的特征分量请求额外传输。

链路：仿真的无人机到边缘上行链路。系统模型采用视距/非视距遮挡模型，含自由空间路径损耗与 Nakagami-m 小尺度衰落；实验报告 AWGN 与瑞利信道，噪声方差在 0.01 至 1 之间变化。没有空中实测。

实验使用 UC Merced、RSSCN7 与 NWPU-RESISC45 图像，并按无人机裁剪为不同视角。论文报告三个数据集上准确率分别为 71.90%、84.29% 和 63.64%，通信开销分别为 0.109、0.188 和 0.125 KB（表 I：10 dB 信噪比、AWGN、K=2），在其对比中准确率最高、开销最低；在 RSSCN7 上（图 4，AWGN，K=2），0 dB 信噪比下时延为 9.38 ms、错误率 15.71%，传输 52.8 比特，比 Multi-UAV-SC 基线少 14.7%。论文称代码已发布于 GitHub。

## Key technical points (EN)
- Link: K UAVs to one edge server, simulated (LoS/NLoS path loss with Nakagami-m fading; AWGN and Rayleigh in the experiments).
- Computation target: cooperative image-classification inference at the edge server over multi-view features.
- EnergyNet calibrates pairwise semantic compatibility of transmitted vs received features.
- Selective retransmission refines only severely corrupted components.
- Reported: 71.90 / 84.29 / 63.64% accuracy at 0.109 / 0.188 / 0.125 KB (UC Merced / RSSCN7 / RESISC45; 10 dB SNR, AWGN, K=2); 9.38 ms and 15.71% error at 0 dB SNR (RSSCN7, AWGN, K=2).
- Views are emulated by cropping single images; no real multi-UAV capture.

## Key technical points (ZH)
- 链路：K 架无人机到一个边缘服务器，仿真（视距/非视距路径损耗加 Nakagami-m 衰落；实验为 AWGN 与瑞利）。
- 计算目标：边缘服务器基于多视角特征的协同图像分类推理。
- EnergyNet 校准发送与接收特征的两两语义兼容性。
- 选择性重传只细化严重受损的分量。
- 报告结果：三个数据集准确率 71.90 / 84.29 / 63.64%，开销 0.109 / 0.188 / 0.125 KB（10 dB 信噪比、AWGN、K=2）；0 dB 下 9.38 ms、错误率 15.71%（RSSCN7、AWGN、K=2）。
- 各视角通过裁剪单张图像模拟，并非真实多无人机采集。

## Why it matters / what's new (EN)
The transmitted payload is a task feature rather than the raw image, and the retransmission decision is made per feature component to protect inference accuracy at low SNR. The gains are measured against the paper's own chosen baselines on emulated views over simulated channels, so they should not be read as field performance.

## Why it matters / what's new (ZH)
传输的是任务特征而非原始图像，重传决策按特征分量进行，以在低信噪比下保护推理准确率。收益是相对论文自选基线、在模拟视角与仿真信道下测得，不应视为外场性能。

## Images
![ECSC-MUAV system architecture | ECSC-MUAV 系统架构](https://arxiv.org/html/2612.28386v1/system_architecture.png)
