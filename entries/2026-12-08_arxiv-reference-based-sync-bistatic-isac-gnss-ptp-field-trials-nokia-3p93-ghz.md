---
id: 2026-12-08_arxiv-reference-based-sync-bistatic-isac-gnss-ptp-field-trials-nokia-3p93-ghz
date_published: 2026-12-04
date_found: 2026-12-08
type: academic-paper
technology: cellular
title_en: "Reference-based Synchronization in Bistatic ISAC: Field Trials and Analysis for GNSS and PTP"
title_zh: "双基地 ISAC 中基于参考源的同步：GNSS 与 PTP 的外场试验与分析"
url: "https://arxiv.org/abs/2612.07030"
source_quality: full
topics: [bistatic ISAC, gNB synchronization, GNSS, PTP, precision time protocol, field trial, drone detection, 5G NR, range bias, phase drift]
topic_primary: 6g-vision
topics_secondary: [5g-nr]
novelty_score: 3
---

## Summary (EN)

The paper (Giroto, Grudnitsky, Henninger, Pinto, Sztuka, Palhares, Guan and Mandelli; Nokia Bell Labs Stuttgart, with affiliations at the University of Oulu and Nokia Krakow; arXiv eess.SP, submitted 4 Dec 2026, 6 pages; the authors note it was submitted for possible publication and acknowledge funding from the German project SENSATION) studies how well two base stations can be synchronised for bistatic integrated sensing and communication (ISAC) when their clocks are disciplined by an external reference rather than by over-the-air synchronisation. In the setup, gNB #1 transmits and gNB #2 receives a 5G NR numerology-1 OFDM signal, and each gNB's oven-controlled crystal oscillator is disciplined either by a GNSS receiver via a 1PPS signal or by PTP from a telecom grandmaster. The motivating application is detecting unauthorised drones to protect critical infrastructure.

The measurements come from a Nokia 5G test installation in Finland, where fixed beams of the two gNBs pointed at each other to create a static line-of-sight path of about 600 m. The signal used carrier frequency 3.93 GHz, subcarrier spacing 30 kHz, 3276 subcarriers, 98.28 MHz bandwidth, 280 OFDM symbols per 10 ms frame, giving a stated bistatic range resolution of 3.05 m and Doppler resolution of 100 Hz. Five synchronisation pairs were compared (GNSS-GNSS, PTP-PTP, GNSS-PTP, and two with the GNSS receiver at gNB #2 intentionally misplaced to reduce satellite visibility); long-term acquisitions last from about 5 h to 44 h (partly interrupted) and short-term ones 120 s.

Reported results: frequency synchronisation reaches sub-Hz accuracy for all pairs, with Doppler-shift bias of at most 0.05 Hz. For the three pairs without a misplaced receiver the bistatic range bias lies between -7.61 m and -5.58 m, against up to 23.84 m for the misplaced pairs; the authors note these biases are stable and can be corrected using the known LoS length. The abstract states that, with PTP sources or properly placed GNSS receivers, range variation stays below 10 m for at least 3.5 h; GNSS-GNSS and PTP-PTP did not exceed 5 m within the longest evaluable windows (7.3 h and 3.5 h respectively), while GNSS-PTP exceeded 5 m after 10 min; these times refer to the 95th percentile of the peak-to-peak variation. The LoS phase drifts by one carrier cycle within about 0.55 s to 0.62 s for all pairs, so the authors recommend limiting the coherent processing interval or compensating the drift, for example by periodic over-the-air fine synchronisation on the reference path.

## Summary (ZH)

论文（Giroto、Grudnitsky、Henninger、Pinto、Sztuka、Palhares、Guan 和 Mandelli；诺基亚贝尔实验室斯图加特，另有奥卢大学和诺基亚克拉科夫的隶属关系；arXiv eess.SP，2026 年 12 月 4 日提交，共 6 页；作者注明稿件已提交待发表，并致谢德国 SENSATION 项目资助）研究在两个基站的时钟由外部参考源而非空口同步来校准时，双基地集成感知与通信（ISAC）的同步效果如何。实验中 gNB #1 发射、gNB #2 接收 5G NR 参数集 1 的 OFDM 信号，每个 gNB 的恒温晶振由 GNSS 接收机通过 1PPS 信号或由电信级主时钟通过 PTP 校准。其应用动机是检测非法无人机以保护关键基础设施。

测量数据来自芬兰的诺基亚 5G 测试装置，两个 gNB 的固定波束相互对准，形成约 600 m 的静态视距路径。所用信号的载频为 3.93 GHz，子载波间隔 30 kHz，3276 个子载波，带宽 98.28 MHz，每 10 ms 帧含 280 个 OFDM 符号，论文给出的双基地距离分辨率为 3.05 m，多普勒分辨率为 100 Hz。共比较五种同步源组合（GNSS-GNSS、PTP-PTP、GNSS-PTP，以及 gNB #2 的 GNSS 接收机被故意放置在卫星可见度较差位置的两种组合）；长时采集持续约 5 小时至 44 小时（部分因运行条件中断），短时采集为 120 s。

论文报告的结果：所有组合的频率同步均达到亚赫兹精度，多普勒频移偏差不超过 0.05 Hz。未放错 GNSS 接收机的三种组合，双基地距离偏差在 -7.61 m 至 -5.58 m 之间，而放错位置的组合最高达 23.84 m；作者指出这些偏差稳定，可利用已知的视距长度予以校正。摘要称，在使用 PTP 源或位置合适的 GNSS 接收机时，距离变化在至少 3.5 小时内保持在 10 m 以下；GNSS-GNSS 和 PTP-PTP 在最长可评估窗口内（分别为 7.3 小时和 3.5 小时）未超过 5 m，而 GNSS-PTP 在 10 分钟后超过 5 m；这些时间以峰峰值变化的第 95 百分位计。所有组合的视距相位均在约 0.55 s 至 0.62 s 内漂移一个载波周期，因此作者建议限制相干处理间隔，或对漂移进行补偿，例如周期性地利用参考路径进行空口精同步。

## Key technical points (EN)

- Clock model: the differential time error between the two gNBs enters the estimated bistatic range as a bias, the differential fractional frequency error as a Doppler bias, and the time error scaled by carrier frequency into the phase; direct RF sampling is assumed, as is common in FR1.
- Intra-frame effects, assessed from the short-term acquisitions: the symbol time offset (range bias of at most 23.84 m, or 80 ns) uses about 3% of the 2.34 microsecond cyclic prefix; the sampling frequency offset is at most 0.04 ppb, giving a carrier frequency offset of at most 0.16 Hz; sampling jitter (time deviation) is at most 1 ps, an upper bound that includes estimation noise, giving a common phase error of at most 1.41 degrees RMS. The authors conclude synchronisation does not limit intra-frame accuracy for any pair.
- Short-term range standard deviation is below 0.1 m for PTP-PTP and GNSS-PTP and about 0.25 m for the pairs with a GNSS-disciplined gNB #2; Doppler variation is dominated by estimation noise (about 1.15 Hz standard deviation for all pairs).
- Misplaced GNSS receivers show larger range wander: the range variation exceeds 5 m in under 80 s and 10 m after 7 to 14 minutes. The GNSS-GNSS (misplaced) long-term capture, the only one longer than 24 h, has an oscillation amplitude of 2.6 m when fitted with the 24 h periodic term the authors take from earlier work on GNSS-disciplined clocks.
- Stated limitations of the reference-based approach: GNSS is vulnerable to jamming, spoofing, outages and multipath, and PTP needs a timing-capable transport network. Separately, the trial recorded cropped periodograms because of storage constraints.

## Key technical points (ZH)

- 时钟模型：两个 gNB 之间的差分时间误差进入估计的双基地距离，表现为偏差；差分分数频率误差表现为多普勒偏差；时间误差经载频放大后进入相位；假设采用直接射频采样，这在 FR1 中很常见。
- 帧内效应（由短时采集评估）：符号时间偏移（距离偏差最大 23.84 m，即 80 ns）仅占用 2.34 微秒循环前缀的约 3%；采样频率偏移不超过 0.04 ppb，对应载波频率偏移不超过 0.16 Hz；采样抖动（时间偏差）不超过 1 ps，该上界包含估计噪声，对应的公共相位误差均方根不超过 1.41 度。作者结论是，对任何组合，同步都不限制帧内精度。
- 短时距离标准差：PTP-PTP 和 GNSS-PTP 低于 0.1 m，gNB #2 采用 GNSS 校准的组合约为 0.25 m；多普勒变化主要由估计噪声决定（所有组合标准差约 1.15 Hz）。
- 放错位置的 GNSS 接收机距离漂移更大：距离变化在不到 80 s 内超过 5 m，在 7 至 14 分钟后超过 10 m。GNSS-GNSS（放错位置）的长时采集是唯一超过 24 小时的一次，按作者引自已有 GNSS 校准时钟研究的 24 小时周期项拟合，振荡幅度为 2.6 m。
- 论文说明的参考源同步局限：GNSS 易受干扰、欺骗、中断和多径影响，PTP 需要具备授时能力的传输网络。另外，由于存储限制，试验所记录的数据是裁剪后的周期图。

## Why it matters / what's new (EN)

The paper gives measured numbers from commercial base-station hardware on how stable GNSS- and PTP-disciplined clocks are for bistatic sensing, split into range bias, Doppler bias, long-term stability and short-term phase drift. The authors conclude that time synchronisation from PTP or well-placed GNSS suffices for most applications but coherent multi-frame processing must account for phase drift of one carrier cycle in roughly 0.6 s. The evidence comes from one installation with two gNBs, a fixed static LoS path of about 600 m and one band (3.93 GHz); it does not test moving targets or jamming and spoofing of the references, and the authors do not claim a standardised procedure. This is a research result from the authors' project, not 3GPP-adopted text.

## Why it matters / what's new (ZH)

论文基于商用基站硬件给出了实测数据，说明 GNSS 和 PTP 校准的时钟对双基地感知有多稳定，并分解为距离偏差、多普勒偏差、长时稳定性和短时相位漂移。作者的结论是：PTP 或位置合适的 GNSS 提供的时间同步对大多数应用足够，但多帧相干处理必须考虑约 0.6 s 内漂移一个载波周期的相位。证据来自一处装置，两个 gNB、固定的约 600 m 静态视距路径和单一频段（3.93 GHz）；未测试运动目标，也未测试对参考源的干扰和欺骗，作者也未声称这是标准化流程。这是作者项目的研究结果，并非 3GPP 采纳的文本。

## Images

None.
