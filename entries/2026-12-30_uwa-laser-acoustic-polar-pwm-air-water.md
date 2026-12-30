---
id: 2026-12-30_uwa-laser-acoustic-polar-pwm-air-water
date_published: 2026-11-01
date_found: 2026-12-30
type: academic-paper
technology: underwater
title_en: "Performance optimization method of laser-induced acoustic communication based on polar codes and PWM"
title_zh: "基于极化码和PWM的激光致声通信性能优化方法"
url: "https://doi.org/10.13682/j.issn.2095-6533.2026.06.002"
source_quality: full
topics: [cross-medium, air-to-water, laser-induced-acoustic, polar-code, PWM]
topic_primary: cross-medium-links
novelty_score: 2
cover: "assets/2026-12-30_uwa-laser-acoustic-polar-pwm-air-water/cover.png"
cover_kind: screenshot
---

## Summary (EN)
Zhao Guikan, Sun Yang, Yang Xinghai, Wang Ruikun and Guo Ying (Qingdao University of Science and Technology) address bit errors caused by inter-pulse interference in air-to-water laser-induced acoustic communication with high-repetition-rate pulsed lasers (Journal of Xi'an University of Posts and Telecommunications, vol. 31 no. 6, issue dated November 2026).

Data are polar-coded and carried by pulse-width modulation realised as a mapping between the number of laser pulses and an equivalent pulse width; the receiver processes the hydrophone signal, decides pulse widths and decodes.

The hardware experiment is a tank test: a 1064 nm pulsed laser (up to 10 mJ, 10 to 50 kHz repetition) fired at the surface of a 160 cm by 50 cm tank with 50 cm water depth, received by a hydrophone (2 to 200 kHz). The coding comparisons (bit error rate and spectral efficiency against SNR) are MATLAB simulations over an AWGN channel model.

## Summary (ZH)
青岛科技大学赵桂侃、孙洋、杨星海、王瑞坤、郭瑛针对高重复频率脉冲激光在空—水激光致声通信中脉冲间干扰引起的误码问题开展研究（《西安邮电大学学报》第 31 卷第 6 期，2026 年 11 月）。

信息先经极化码编码，再通过脉冲数量与等效脉宽的映射实现脉冲宽度调制；接收端处理水听器信号、判决脉宽后译码。

硬件实验为水槽试验：1064 nm 脉冲激光器（单脉冲能量最大 10 mJ，重复频率 10–50 kHz）向长 160 cm、宽 50 cm、水深 50 cm 的水箱水面发射，由频带 2–200 kHz 的水听器接收。编码方案对比（误码率、频谱效率随信噪比变化）为 AWGN 信道模型下的 MATLAB 仿真。

## Key technical points (EN)
- Link: air-to-water, laser-induced (thermoelastic) sound received under water.
- Test environment: tank (50 cm water depth) for the hardware link; coding gains from AWGN simulation.
- Simulated spectral efficiency at 10 dB SNR: 3.46 bit/s/Hz against 1.73 bit/s/Hz for PWM alone.
- With CRC-aided decoding, the SNR at which coding gain sets in moves from 14 dB to 8 dB (simulation).

## Key technical points (ZH)
- 链路：空对水，激光热膨胀致声、水下接收。
- 测试环境：硬件链路为水箱试验（水深 50 cm）；编码增益来自 AWGN 仿真。
- 仿真中信噪比 10 dB 时频谱效率 3.46 bit/s/Hz，单一 PWM 为 1.73 bit/s/Hz。
- 引入 CRC 辅助后，获得有效编码增益的起始信噪比由 14 dB 降至 8 dB（仿真）。

## Why it matters / what's new (EN)
It combines polar coding with a PWM scheme for laser-generated underwater sound. The evidence for the gains is simulation; the tank experiment supplies the physical signal and shows the transmission chain.

## Why it matters / what's new (ZH)
该工作将极化编码与激光致声的 PWM 方案结合。增益证据来自仿真；水箱实验提供物理信号并展示收发链路。

## Images
None.
