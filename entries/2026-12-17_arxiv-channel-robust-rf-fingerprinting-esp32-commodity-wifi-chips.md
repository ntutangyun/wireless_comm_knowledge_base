---
id: 2026-12-17_arxiv-channel-robust-rf-fingerprinting-esp32-commodity-wifi-chips
date_published: 2026-12-15
date_found: 2026-12-17
type: academic-paper
technology: wifi
title_en: "Channel-Robust Radio Frequency Fingerprinting Using Low-Cost Commodity Wi-Fi Chips"
title_zh: "基于低成本商用 Wi-Fi 芯片的信道鲁棒射频指纹识别"
url: "https://arxiv.org/abs/2612.23552"
source_quality: full
topics: [RF-fingerprinting, physical-layer-authentication, ESP32, legacy-preamble, multi-receiver]
topic_primary: security-privacy
topics_secondary: [ai-for-wifi]
novelty_score: 3
---

## Summary (EN)
Radio frequency fingerprint identification (RFFI) authenticates a wireless device from the transmitter impairments carried in its signals. The authors (Rui Pan, Guanxiong Shen, Haomin Wang, Xiaoyu Zhao, Linning Peng, Liquan Chen) name two obstacles to deploying it in Wi-Fi networks: indoor multipath and temporal drift degrade generalization across locations and over time, and most systems are prototyped on costly software-defined radios (SDRs), whereas low-cost commodity Wi-Fi chips have stronger receiver impairments and a higher noise floor.

The framework has three parts. DeDom (De-Dominant) estimates only the dominant channel taps (L = 8 in the paper) from the legacy long training field, equalizes both the short and long training fields with them, and keeps the residual, which retains transmitter impairments while suppressing multipath; the 52-subcarrier residuals are stacked into a standardized 4x52 feature matrix. DriftMix is a training strategy that computes zero-mean drift matrices from repeated recordings of each transmitter, pools them across transmitters and adds randomly scaled copies to mini-batch features online. Multi-receiver collaboration trains one shared 1D-CNN on pooled features from several receivers and, at inference, averages the per-receiver softmax probabilities (soft fusion).

The testbed uses three ESP32-C5 boards (about US$10 each) at half-wavelength spacing as the collaborative receiver, with a US$30,000 NI USRP-2974 SDR as the reference, and 24 ESP32-C5 transmitters sending 802.11g frames on channel 11 (20 MHz). Training uses three recordings of about two hours each at one 2 m line-of-sight position; testing covers line-of-sight and non-line-of-sight positions at 2, 3 and 4 m, plus recordings 1, 5, 8 and 9 days later without retraining. The paper reports up to 99.34 % identification accuracy at the training position with three receivers, above 95.5 % on cross-day tests up to 8 days and 86.74 % at 9 days, and DeDom with DriftMix reaches 66.07% at the 4 m non-line-of-sight position (N4), 18.51 points above the strongest DriftMix-augmented baseline, CSI-RFF (47.56%). At equal training samples the ESP32 system is reported 2.22 % above the SDR in mean line-of-sight accuracy and within 2.12 % overall; ESP32-trained models transfer zero-shot to the SDR with up to 92.15 % accuracy.

## Summary (ZH)
射频指纹识别（RFFI）依据信号中携带的发射机器件缺陷对无线设备进行认证。作者（Rui Pan、Guanxiong Shen、Haomin Wang、Xiaoyu Zhao、Linning Peng、Liquan Chen）指出其在 Wi-Fi 网络中部署面临两个障碍：室内多径和时间漂移会削弱跨位置、跨时间的泛化能力；多数系统以昂贵的软件无线电（SDR）为原型，而低成本商用 Wi-Fi 芯片的接收机缺陷更严重、底噪更高。

框架包含三部分。DeDom（De-Dominant）仅从 legacy 长训练字段估计主导信道抽头（论文取 L = 8），用其对短、长训练字段做均衡并保留残差，残差在抑制多径的同时保留发射机缺陷；52 个子载波的残差堆叠为标准化的 4x52 特征矩阵。DriftMix 是一种训练策略：从每个发射机的多次重复录制中计算零均值漂移矩阵，跨发射机汇总，并在训练时将随机缩放后的漂移矩阵在线叠加到小批量特征上。多接收机协作则用多个接收机的汇总特征训练一个共享的一维 CNN，推理时对各接收机的 softmax 概率取平均（软融合）。

测试平台以三块 ESP32-C5 开发板（每块约 10 美元，间距半波长）作为协作接收机，以 3 万美元的 NI USRP-2974 SDR 为参照，24 个 ESP32-C5 发射机在 11 信道（20 MHz）发送 802.11g 帧。训练使用在单个 2 m 视距位置录制的三段数据（每段约两小时）；测试涵盖 2、3、4 m 的视距与非视距位置，以及训练后 1、5、8、9 天的录制数据（不重新训练）。论文报告：三接收机在训练位置的识别准确率最高达 99.34 %；跨天测试在 8 天内高于 95.5 %，9 天时为 86.74 %；在 4 m 非视距位置（N4），DeDom 搭配 DriftMix 达到 66.07%，比经 DriftMix 增强的最强基线 CSI-RFF（47.56%）高 18.51 个百分点。在训练样本数相同时，ESP32 系统的平均视距准确率比 SDR 高 2.22 %，总体差距在 2.12 % 以内；ESP32 训练的模型零样本迁移到 SDR 时准确率最高达 92.15 %。

## Key technical points (EN)
- DeDom equalizes the legacy preamble with only the dominant channel taps (L = 8) and keeps the residual as a 4x52 feature matrix.
- DriftMix adds randomly scaled, empirically estimated drift matrices to training features online to counter temporal drift.
- Soft fusion over three ESP32-C5 receivers (about US$30 in total) with a shared 1D-CNN.
- 24 ESP32-C5 transmitters, 802.11g on channel 11 (20 MHz); training from one 2 m line-of-sight position, about two hours per recording.
- Reported: up to 99.34 % accuracy; above 95.5 % up to 8 days later and 86.74 % at 9 days; collaboration gain up to 22.30 % at the 3 m non-line-of-sight position.
- The SDR retains an advantage at 4 m line-of-sight and at 3 m and 4 m non-line-of-sight, where its SNR is 7.3-9.2 dB higher (per the paper's analysis).
- Dataset and code are promised only upon acceptance.

## Key technical points (ZH)
- DeDom 仅用主导信道抽头（L = 8）对 legacy 前导做均衡，并将残差保留为 4x52 特征矩阵。
- DriftMix 在训练特征上在线叠加经经验估计、随机缩放的漂移矩阵，以应对时间漂移。
- 三块 ESP32-C5 接收机（合计约 30 美元）经软融合，共用一个一维 CNN。
- 24 个 ESP32-C5 发射机，11 信道（20 MHz）802.11g；训练数据来自单个 2 m 视距位置，每段录制约两小时。
- 报告结果：准确率最高 99.34 %；8 天内高于 95.5 %，9 天为 86.74 %；协作增益在 3 m 非视距位置最高达 22.30 %。
- 在 4 m 视距及 3 m、4 m 非视距位置，SDR 仍保持优势，其信噪比高 7.3-9.2 dB（据论文分析）。
- 数据集与代码仅承诺在论文被接收后公开。

## Why it matters / what's new (EN)
This is the second Wi-Fi RFFI paper in the KB within a week. The earlier entry, 2026-12-15_arxiv-rf-fingerprinting-pretraining-ambient-wifi-signals, addresses label scarcity with pre-training on ambient signals; this paper instead targets channel and drift robustness and the move from an SDR prototype to ESP32-class receivers. Both rely on the legacy preamble and 802.11g-style frames, so the reported accuracies are for that frame format only.

## Why it matters / what's new (ZH)
这是本知识库一周内收录的第二篇 Wi-Fi 射频指纹识别论文。此前条目 2026-12-15_arxiv-rf-fingerprinting-pretraining-ambient-wifi-signals 通过环境信号预训练应对标注稀缺；本文则针对信道与漂移鲁棒性，以及从 SDR 原型迁移到 ESP32 级接收机。两者都依赖 legacy 前导和 802.11g 类帧，因此所报告的准确率仅适用于该帧格式。

## Images
![Overview of the multi-receiver RFFI framework | 多接收机射频指纹识别框架总览](https://arxiv.org/html/2612.23552v1/system_overview.png)
![Indoor floor plan and measurement layout | 室内平面图与测量布局](https://arxiv.org/html/2612.23552v1/room.png)
