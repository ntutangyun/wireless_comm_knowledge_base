---
id: 2026-12-30_40c3-bare-metal-gps-jamming-spoofing
technology: satellite
date_published: 2026-12-28
date_found: 2026-12-30
type: community-signal
title_en: "40C3 talk: a GPS L1 receiver built up in Python, with recorded jamming and spoofing and a low-power coherent jammer demonstration"
title_zh: "40C3 报告：用 Python 从零搭建 GPS L1 接收机，并展示实录的干扰与欺骗及低功率相干干扰机演示"
url: "https://events.ccc.de/congress/2026/hub/event/40c3-3162-bare-metal-gps-hello-satellite-learning-signal-processing-in-python-all-the-way-down-to-the-fpga/"
source_quality: full
topics: [GNSS, GPS, jamming, spoofing, SDR, FPGA]
topic_primary: sat-direct-device
novelty_score: 3
cover: "https://raw.githubusercontent.com/meriac/bare-metal-gps/main/docs/images/example_superframe_per_prn.png"
cover_kind: figure
---

## Summary (EN)
On 28 December 2026 Milosch Meriac presented "Bare-metal GPS: Hello, satellite! Learning signal processing in Python, all the way down to the FPGA" at the 40th Chaos Communication Congress (40C3) in Hamburg. The talk starts from the fact that the GPS L1 signal reaches the antenna 14.6 dB below the thermal noise and ends with satellites found in samples that an FPGA downmixed, with Python at every step.

The signal-processing part explains I/Q sampling, BPSK, the per-satellite PRN codes and correlation by FFT. According to the slides, about 22 W are transmitted for L1 C/A (479 W EIRP), a satellite's Doppler shift reaches up to 4.9 kHz, and correlating 1 ms with the known code gains 30 dB. The search fits into 95 lines of NumPy and SciPy and finds six satellites in a 250 ms RTL-SDR recording. In the speaker's laptop measurement, processing 30 s of signal takes 96 s on the CPU and 6.9 s on the GPU with PyTorch.

The talk then shows two attacks recorded off the air. In the first, a noise jammer raises the band level and the correlation peaks drown; the last tracked satellite is lost. In the second, a spoofer sends copies of eleven satellites at once and each satellite gets a second peak beside the real one; the speaker notes that a receiver which trusts the strongest peak is easily deceived.

Finally the speaker describes a "smart jammer" of his own whose signals are copies of the GPS signals, and states that it needs up to 500 times less power than a noise or sweeping jammer to override a GPS signal. The slides show it run over cable through an attenuator, not into an antenna. These are the speaker's own results; this entry found no independent confirmation.

## Summary (ZH)
2026 年 12 月 28 日，Milosch Meriac 在汉堡第 40 届 Chaos Communication Congress（40C3）上做了题为 "Bare-metal GPS: Hello, satellite! Learning signal processing in Python, all the way down to the FPGA" 的报告。报告从 GPS L1 信号到达天线时比热噪声低 14.6 dB 这一事实讲起，最后在经 FPGA 下变频的采样中找到卫星，每一步都使用 Python。

信号处理部分讲解 I/Q 采样、BPSK、各卫星的 PRN 码以及基于 FFT 的相关。幻灯片称 L1 C/A 的发射功率约 22 W（EIRP 479 W），卫星多普勒频移最高 4.9 kHz，用已知码对 1 ms 信号做相关可获得 30 dB 增益。整个搜索过程用 95 行 NumPy 与 SciPy 代码即可实现，在一段 250 ms 的 RTL-SDR 录制中找到六颗卫星。演讲者在笔记本上实测：处理 30 秒信号，CPU 需 96 秒，GPU（PyTorch）需 6.9 秒。

随后报告展示了两段空口实录的攻击。第一段中，噪声干扰机抬高了整个频带的电平，相关峰被淹没，最后一颗被跟踪的卫星也丢失。第二段中，欺骗源同时发送十一颗卫星的副本，每颗卫星在真实峰旁出现第二个峰；演讲者指出，只信任最强峰的接收机很容易被欺骗。

最后，演讲者介绍了自己的“智能干扰机”，其发射信号是 GPS 信号的副本，他称压制 GPS 信号所需功率比噪声或扫频干扰机低最多 500 倍。幻灯片显示该实验经衰减器以线缆连接运行，没有接天线发射。以上均为演讲者本人的结果；本条目未找到独立验证。

## Key technical points (EN)
- Link budget given in the slides: 22 W transmitter, antenna gain of 22 (479 W EIRP), at least -158.5 dBW received, 14.6 dB under thermal noise; 30 dB correlation gain puts the peak 15.5 dB above noise.
- Acquisition in the teaching code searches 71 Doppler steps of 200 Hz against 32 codes, with all code starts tried at once by FFT.
- GPU versus CPU on the speaker's laptop for 30 s of signal: 6.9 s against 96 s, and 0.20 Wh against 0.91 Wh.
- Noise-jamming recording: the band level rises 5.3 dB at onset and 16.3 dB by the end of the film; per the slides it took a jammer about 500 times as strong as a satellite to drown the last one.
- Spoofing recording: the band level rises 1.5 dB when the spoofer switches on, which the speaker says a receiver can watch for without any correlation.
- Coherent jammer: the abstract states up to 500 times less power than a noise or sweeping jammer; a slide separately states an advantage of up to 30 dB (1000 times) for a single satellite.
- The closing part uses Migen to turn Python into circuits for the FPGA of the ZeSDR platform; the speaker says it fits every GNSS system on the upper L-band into one gigabit link.

## Key technical points (ZH)
- 幻灯片给出的链路预算：发射功率 22 W，天线增益 22 倍（EIRP 479 W），接收功率至少 -158.5 dBW，低于热噪声 14.6 dB；30 dB 相关增益使峰值高出噪声 15.5 dB。
- 教学代码的捕获过程在 71 个 200 Hz 步进的多普勒频点上对 32 个码做搜索，并用 FFT 一次尝试所有码起点。
- 演讲者笔记本上处理 30 秒信号的 GPU 与 CPU 对比：6.9 秒对 96 秒，0.20 Wh 对 0.91 Wh。
- 噪声干扰录制：干扰开启时频带电平上升 5.3 dB，到影片结束时上升 16.3 dB；幻灯片称干扰机强度约为卫星信号的 500 倍时才淹没最后一颗卫星。
- 欺骗录制：欺骗源开启时频带电平上升 1.5 dB，演讲者称接收机无需任何相关运算即可监测到这一变化。
- 相干干扰机：摘要称所需功率比噪声或扫频干扰机低最多 500 倍；另有一页幻灯片称针对单颗卫星的优势最高 30 dB（1000 倍）。
- 报告最后部分用 Migen 把 Python 转成 ZeSDR 平台 FPGA 上的电路；演讲者称它能把上 L 频段的所有 GNSS 系统装进一条千兆链路。

## Why it matters / what's new (EN)
The talk puts recorded jamming and spoofing, seen inside a receiver's correlation space, next to a teaching implementation of acquisition, and argues from a demonstration that a jammer using the satellites' codes needs far less power than a noise jammer. It adds a practitioner view to the GNSS interference work already in this knowledge base.

## Why it matters / what's new (ZH)
该报告把在接收机相关空间中观察到的实录干扰与欺骗，与一套教学用的捕获实现放在一起，并通过演示论证：利用卫星扩频码的干扰机所需功率远低于噪声干扰机。它为本知识库已有的 GNSS 干扰研究补充了实践者视角。

## Images
![Per-satellite correlation stripes from the speaker's gnss-acq tool | 演讲者 gnss-acq 工具输出的逐卫星相关条带](https://raw.githubusercontent.com/meriac/bare-metal-gps/main/docs/images/example_superframe_per_prn.png)
![Upper L-band GNSS waterfall from the talk's live slides | 报告在线幻灯片中的上 L 频段 GNSS 瀑布图](https://zesdr.org/40C3/assets/waterfall-gnss-l1-iXskf0s1.png)
