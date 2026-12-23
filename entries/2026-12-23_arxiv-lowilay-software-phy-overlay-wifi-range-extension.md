---
id: 2026-12-23_arxiv-lowilay-software-phy-overlay-wifi-range-extension
date_published: 2026-12-19
date_found: 2026-12-23
type: academic-paper
technology: wifi
title_en: "LoWiLay: A Software-Only PHY Overlay for Wi-Fi Range Extension"
title_zh: "LoWiLay：面向 Wi-Fi 距离扩展的纯软件物理层叠加方案"
url: "https://arxiv.org/abs/2612.32429"
source_quality: full
topics: [802.11b, CCK, LoRa emulation, spectral scanning, cross-technology communication, IoT range extension]
topic_primary: amp-iot
topics_secondary: []
novelty_score: 3
cover: "https://arxiv.org/html/2612.32429v1/coverage_channel_mixed_cnn.png"
cover_kind: figure
---

## Summary (EN)
Zubow, Rösler and Dressler (TU Berlin) propose a low-rate fallback link between two ordinary Wi-Fi radios for short IoT messages (sensor readings, alarms, control messages) when obstacles or distance disrupt the link. The transmitter chooses the payload bits of 802.11b CCK frames (11 Mbps) so that a train of frames approximates LoRa-like chirps. The receiving Wi-Fi radio delivers spectral-scan power reports, from which software recovers the message.

On the receive side, a convolutional neural network trained on the emulated waveforms (including the distortions caused by Wi-Fi headers and FCSs) classifies the chirps; a joint search for packet start and carrier frequency offset (CFO) aligns the spectral powers; Reed-Solomon coding corrects symbol errors and CRC checks select a valid message.

The evaluation is a waveform-level simulation with four-byte payloads. With gap-free spectral scanning, three selected profiles (spreading factors 8 to 10) tolerate 11 to 17.5 dB more attenuation than 802.11b DSSS at 1 Mbps in AWGN and 5 to 15 dB more in static 802.11ax multipath models B, D and E at 95% packet delivery ratio. The cost is airtime: 13.44 to 182.24 ms per message against 0.48 ms for DSSS. The authors describe it as a low-rate fallback below Wi-Fi sensitivity, not a throughput advantage over a working Wi-Fi link. A hardware prototype and over-the-air validation are left to future work.

## Summary (ZH)
Zubow、Rösler 与 Dressler（柏林工业大学）针对物联网短消息（传感读数、告警、控制消息）提出两台普通 Wi-Fi 设备之间的低速回退链路，用于障碍物或距离导致链路中断的情形。发送端选择 802.11b CCK（11 Mbps）帧的载荷比特，使一串帧近似 LoRa 式啁啾；接收端 Wi-Fi 芯片输出频谱扫描功率报告，由软件从中恢复消息。

接收侧由在仿真波形（含 Wi-Fi 帧头与 FCS 造成的失真）上训练的卷积神经网络对啁啾分类；联合搜索分组起点与载波频偏（CFO）以对齐频谱功率；Reed-Solomon 编码纠正符号错误，CRC 校验选出有效消息。

评估为波形级仿真，载荷 4 字节。在无间隙频谱扫描下，三种选定配置（扩频因子 8 至 10）在 95% 分组投递率下比 1 Mbps 的 802.11b DSSS 多容忍 11–17.5 dB 衰减（AWGN），在静态 802.11ax 多径模型 B、D、E 中多 5–15 dB。代价是空口时间：每条消息 13.44–182.24 ms，DSSS 为 0.48 ms。作者将其定位为低于 Wi-Fi 灵敏度的低速回退方案，而非相对正常 Wi-Fi 链路的吞吐优势。硬件原型与空口验证留待后续工作。

## Key technical points (EN)
- Transmit: CCK payload bits are chosen so frame trains approximate LoRa-like chirps (building on Wi-Lo++); the reference profiles use 3, 5 and 9 frames for SF8, SF9 and SF10.
- Receive: 256-bin spectral scans; acquisition matches the whole preamble while searching start time and CFO; each configuration has its own CNN with three convolutional layers.
- Lowest sampled received power with at least 95% delivery in AWGN: -112.5, -116 and -119 dBm for the three profiles, against -101.5 dBm for DSSS 1 Mbps.
- CFO search raises delivery of the SF10 reference profile (1.625 MHz, 16 classes) from 68.9% to 98.0% at -121.85 kHz CFO and -114.5 dBm in AWGN; the gains in the TGax D multipath channel are much smaller.
- Sparse scanning matters: going from 12.8 to 76.8 microsecond report intervals raises that profile's 95% threshold by 8.5 dB.
- A Sionna RT ray-tracing projection for a Munich outdoor scene estimates 27.2 to 49.7% more covered area than DSSS at a 75% delivery target.
- Stated prerequisites: control of CCK payload bits and back-to-back frame trains at the transmitter, and spectral-scan access at the receiver (the authors cite the Linux ath10k driver).

## Key technical points (ZH)
- 发送：选择 CCK 载荷比特使帧序列近似 LoRa 式啁啾（基于 Wi-Lo++）；参考配置对 SF8、SF9、SF10 分别使用 3、5、9 帧。
- 接收：256 点频谱扫描；捕获阶段匹配整个前导并同时搜索起点与 CFO；每种配置单独训练一个含三个卷积层的 CNN。
- AWGN 下达到 95% 以上投递率的最低采样接收功率：三种配置分别为 -112.5、-116、-119 dBm，DSSS 1 Mbps 为 -101.5 dBm。
- 在 AWGN、-121.85 kHz CFO、-114.5 dBm 条件下，CFO 搜索使 SF10 参考配置（1.625 MHz、16 类）投递率由 68.9% 升至 98.0%；在 TGax D 多径信道中增益小得多。
- 扫描稀疏度影响大：报告间隔从 12.8 增至 76.8 微秒时，该配置的 95% 门限抬高 8.5 dB。
- 基于 Sionna RT 射线追踪对慕尼黑室外场景的推算：在 75% 投递率目标下覆盖面积比 DSSS 多 27.2–49.7%。
- 论文列出的前提：发送端可控制 CCK 载荷比特并连续发送帧序列，接收端可获取频谱扫描（作者举例 Linux ath10k 驱动）。

## Why it matters / what's new (EN)
The work explores extending the reach of existing Wi-Fi nodes for tiny messages without adding a LoRa radio, using software at both ends. The related 802.11 spectral-scan data in this KB (2026-08-18_arxiv-wifispectraljam-jamming-dataset) serves a different purpose, jamming analysis; here the scan reports are used as the receiver itself. All results are from simulation.

## Why it matters / what's new (ZH)
该工作探索在不增加 LoRa 射频的情况下，仅靠两端软件扩展现有 Wi-Fi 节点传输极短消息的距离。本知识库中另一项涉及 802.11 频谱扫描的条目（2026-08-18_arxiv-wifispectraljam-jamming-dataset）用途不同（干扰分析）；本文则把扫描报告直接用作接收机。全部结果来自仿真。

## Images
![Projected outdoor coverage in Munich at 75% delivery or better | 慕尼黑室外场景中投递率不低于 75% 的覆盖推算](https://arxiv.org/html/2612.32429v1/coverage_channel_mixed_cnn.png)
![Message delivery ratio in AWGN against Wi-Fi and LoRa references | AWGN 下消息投递率与 Wi-Fi、LoRa 参考方案对比](https://arxiv.org/html/2612.32429v1/figures/pdr_snr20.png)
![Joint timing and frequency-offset acquisition | 定时与频偏联合捕获](https://arxiv.org/html/2612.32429v1/joint_timing_cfo.png)
