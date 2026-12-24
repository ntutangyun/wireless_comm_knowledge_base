---
id: 2026-12-24_arxiv-aoa-tof-5g-srs-cots-smartphone-o-ru-testbed
date_published: 2026-12-22
date_found: 2026-12-24
type: academic-paper
technology: cellular
title_en: "Experimental Evaluation of AoA and ToF Estimation from 5G SRS Using a COTS Smartphone and an O-RU"
title_zh: "基于商用手机与 O-RU 的 5G SRS 到达角与飞行时间估计实验评估"
url: "https://arxiv.org/abs/2612.36860"
source_quality: full
topics: [SRS, ISAC, O-RAN, Split-7.2, srsRAN, sensing, positioning]
topic_primary: open-ran
topics_secondary: [5g-nr, 6g-vision]
novelty_score: 3
cover: "https://arxiv.org/html/2612.36860v1/system_tof_aoa_estimation.png"
cover_kind: figure
---

## Summary (EN)
Masaki Nishimura and co-authors from The University of Osaka, Hiroshima City University, UC San Diego and NTT build an end-to-end pipeline that extracts angle of arrival (AoA) and relative time of flight (ToF) from uplink sounding reference signal (SRS) channel estimates. The testbed is O-RAN Split 7.2 with the srsRAN Project, a Lite-On O-RU and a Google Pixel 7, at 4.101 GHz with 100 MHz bandwidth in band n77.

The authors extend srsRAN to export per-antenna, per-frequency CSI, remove phase offsets between the O-RU's receive RF chains through wired splitter calibration, and apply 2D MUSIC and 2D FFT. In an indoor office, calibration reduces the mean absolute AoA error within -30 to 30 degrees from 39.03 to 11.29 degrees (MUSIC) and from 46.75 to 11.66 degrees (FFT); over -60 to 60 degrees the calibrated errors are 23.14 and 21.59 degrees.

Offset-aligned distance errors are 2.04 m (MUSIC) and 1.58 m (FFT). These come after fitting a constant delay offset to the reference trajectory, and splitter calibration did not materially change them (2.04 and 1.56 m without it). Reference trajectories were computed assuming constant-speed motion rather than measured. Measurement data and reproduction scripts are released.

## Summary (ZH)
大阪大学、广岛市立大学、加州大学圣迭戈分校与 NTT 的 Masaki Nishimura 等人构建了端到端流水线，从上行探测参考信号（SRS）信道估计中提取到达角（AoA）与相对飞行时间（ToF）。测试床采用 O-RAN Split 7.2，运行 srsRAN Project，配备光宝（Lite-On）O-RU 和 Google Pixel 7，工作于 n77 频段 4.101 GHz、100 MHz 带宽。

作者扩展 srsRAN 以导出逐天线、逐频点 CSI，通过有线功分器校准消除 O-RU 各接收射频链间的相位偏差，再使用二维 MUSIC 与二维 FFT 估计。在室内办公环境中，校准使 -30 至 30 度范围内的 AoA 平均绝对误差从 39.03 度降至 11.29 度（MUSIC）、从 46.75 度降至 11.66 度（FFT）；-60 至 60 度范围内校准后误差为 23.14 与 21.59 度。

经偏移对齐的距离误差为 2.04 m（MUSIC）和 1.58 m（FFT）。该结果是在对参考轨迹拟合一个常数时延偏移之后得到的，功分器校准对其没有实质改变（不校准时为 2.04 与 1.56 m）。参考轨迹按匀速运动假设计算，并非实测。测量数据与复现脚本已公开。

## Key technical points (EN)
- COTS UE plus COTS O-RU, four receive antennas with 3.6 cm spacing; SRS comb-4, 816 tones, 10 ms period.
- Calibration averages inter-port phase over 100 SRS occasions.
- Calibration matters strongly for AoA, little for ToF.
- ToF is relative: the delay offset is unknown and fitted out.
- Future work named by the authors: multiple O-RUs and better accuracy.

## Key technical points (ZH)
- 商用终端加商用 O-RU，四根接收天线、间距 3.6 cm；SRS comb-4、816 个音调、周期 10 ms。
- 校准对 100 次 SRS 时机的端口间相位取平均。
- 校准对 AoA 影响很大，对 ToF 影响很小。
- ToF 为相对值：时延偏移未知，通过拟合扣除。
- 作者提出的后续工作：多 O-RU 验证与精度提升。

## Why it matters / what's new (EN)
The authors say few studies have demonstrated SRS-based AoA and ToF extraction end to end with both a commercial smartphone and a commercial O-RU in an O-RAN Split 7.2 system. A related KB entry, 2026-12-11, uses 5G uplink SRS pilots for multistatic UAV sensing.

## Why it matters / what's new (ZH)
作者指出，很少有研究在 O-RAN Split 7.2 系统中用商用手机和商用 O-RU 端到端演示基于 SRS 的 AoA 与 ToF 提取。本库 2026-12-11 的相关条目使用 5G 上行 SRS 导频做多站无人机感知。

## Images
![AoA and ToF estimation system using 5G SRS | 基于 5G SRS 的 AoA 与 ToF 估计系统](https://arxiv.org/html/2612.36860v1/system_tof_aoa_estimation.png)
![AoA estimates over time under angle variation | 角度变化下的 AoA 时间序列估计](https://arxiv.org/html/2612.36860v1/aoa_tracking_timeseries.png)
