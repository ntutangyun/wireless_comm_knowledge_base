---
id: 2026-12-29_arxiv-rainbow-fmcw-leo-bistatic-isac
date_published: 2026-12-25
date_found: 2026-12-29
type: academic-paper
technology: satellite
title_en: "A Chirp Never Sent: Virtual FMCW Sensing via Rainbow Beamforming for LEO Satellite ISAC"
title_zh: "从未发射过的啁啾：用彩虹波束赋形在低轨卫星通感一体中实现虚拟 FMCW 感知"
url: "https://arxiv.org/abs/2612.42124"
source_quality: full
topics: [LEO, ISAC, bistatic-sensing, beam-squint, true-time-delay]
topic_primary: leo-constellations
topics_secondary: [sat-direct-device]
novelty_score: 3
cover: "https://arxiv.org/html/2612.42124v1/ppt_arch.png"
cover_kind: figure
---

## Summary (EN)
Kim and Shin of Korea University (arXiv 25 Dec 2026) consider bistatic LEO integrated sensing and communications: a ground radar receiver uses echoes of a satellite's communication signal from aerial targets, and has no control over the waveform.

The proposed Rainbow-FMCW scheme combines two effects usually treated as wideband limitations. Rainbow beamforming uses true-time-delay elements and phase shifters so that beam squint points different frequencies in different directions, covering a wide sector at once. By changing only the phase shifters over the coherent processing interval, the receiver sweeps the narrow subband seen in each direction along a triangular trajectory, forming a virtual chirp. That chirp gives a delay-dependent phase progression, so FMCW-style range estimation works on an unmodified communication signal. A two-step estimator separates delay from Doppler.

The authors derive closed-form Fisher information showing that the sweep adds range information while preserving angle and velocity information at fixed received energy. In simulation, compared with static rainbow beamforming, the scheme lowers the position error bound by 42% or reaches the same bound with about half the bandwidth, and its position RMSE is up to 85% lower at the same transmit power.

## Summary (ZH)
高丽大学的 Kim 与 Shin（arXiv 2026 年 12 月 25 日）研究双基地低轨通感一体：地面雷达接收机利用卫星通信信号经空中目标反射的回波，且无法控制波形。

所提的 Rainbow-FMCW 方案利用了两种通常被视为宽带局限的效应。彩虹波束赋形借助真时延单元与移相器，使波束斜视把不同频率指向不同方向，从而同时覆盖宽扇区。接收机在相干处理时间内只改变移相器，使每个方向上看到的窄子带沿三角形轨迹扫频，形成虚拟啁啾。该啁啾带来随时延变化的相位递进，因而可以在不改动通信信号的前提下做 FMCW 式测距。两步估计器把时延与多普勒分离开。

作者推导了闭式 Fisher 信息，表明在接收能量固定时，扫频增加了距离信息，同时保留角度与速度信息。仿真中，与静态彩虹波束赋形相比，该方案使定位误差界降低 42%，或用约一半带宽达到同一误差界；在相同发射功率下定位均方根误差最多降低 85%。

## Key technical points (EN)
- The true-time-delay settings stay fixed; only the phase shifters are updated within the coherent processing interval.
- To reach the same position error bound, the authors report up to 96% less observation time than beam sweeping.
- The proposed estimator's position RMSE is within 0.1% of full maximum-likelihood search while needing over four orders of magnitude fewer operations.
- The authors state no additional bandwidth, observation time or hardware is needed relative to the rainbow receiver, and the satellite's waveform is unchanged.
- Part of the work has been submitted to IEEE ICC 2027; the results are analytical and simulated.

## Key technical points (ZH)
- 真时延单元的设置保持固定，相干处理时间内只更新移相器。
- 达到相同定位误差界时，作者报告所需观测时间比波束扫描最多减少 96%。
- 所提估计器的定位均方根误差与完整最大似然搜索相差在 0.1% 以内，运算量少四个数量级以上。
- 作者称相对彩虹接收机不需要额外带宽、观测时间或硬件，卫星波形保持不变。
- 部分内容已投稿 IEEE ICC 2027；结果为解析推导与仿真。

## Why it matters / what's new (EN)
Ranging is obtained entirely from the receive side: the receive beam schedule becomes a design variable for range accuracy, and the communication system is left as it is.

## Why it matters / what's new (ZH)
测距能力完全在接收端获得：接收波束调度成为影响测距精度的设计变量，通信系统保持原样。

## Images
![System architecture of Rainbow-FMCW for bistatic LEO ISAC | 双基地低轨通感一体 Rainbow-FMCW 系统架构](https://arxiv.org/html/2612.42124v1/ppt_arch.png)
