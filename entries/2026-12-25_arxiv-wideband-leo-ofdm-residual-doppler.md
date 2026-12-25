---
id: 2026-12-25_arxiv-wideband-leo-ofdm-residual-doppler
date_published: 2026-12-19
date_found: 2026-12-25
type: academic-paper
technology: satellite
title_en: "Performance Analysis of Wideband LEO Satellite Systems Under Residual Doppler Effect"
title_zh: "残余多普勒下的宽带低轨卫星系统性能分析：偏离带心越远干扰越强"
url: "https://arxiv.org/abs/2612.32419"
source_quality: full
topics: [LEO, OFDM, Doppler, ICI, Ka-band, performance-analysis]
topic_primary: leo-constellations
topics_secondary: []
novelty_score: 3
cover: "https://arxiv.org/html/2612.32419v1/Figures/SM_all4.jpg"
cover_kind: figure
---

## Summary (EN)
Humadi, Karabulut-Kurt and Di Renzo (arXiv 19 Dec 2026) point out that in a wideband OFDM LEO downlink, even ideal per-user Doppler compensation at the carrier frequency leaves a residual offset that grows with distance from the band centre, producing inter-carrier interference that is uneven across the band.

They introduce a coordinate system aligned with the satellite ground track that keeps the statistical dependence between the instantaneous and minimum satellite-user central angles, derive the carrier-to-interference (C/I) distribution under Nakagami fading for an Earth-fixed beam, and find the user in the cell with the largest residual Doppler together with its ergodic spectral efficiency. Monte Carlo simulation is used to validate the expressions.

With a 600 km orbit, 20 GHz carrier, 1 GHz bandwidth and 4096-point DFT, the residual Doppler makes the link interference-limited at high SNR, so spectral efficiency saturates.

## Summary (ZH)
Humadi、Karabulut-Kurt 与 Di Renzo（arXiv 2026 年 12 月 19 日）指出，在宽带 OFDM 低轨下行链路中，即便在载频处对每个用户做理想多普勒补偿，仍会残留随偏离带心距离而增大的频偏，使子载波间干扰在频带内分布不均。

他们引入与卫星星下点轨迹对齐的坐标系，保留瞬时与最小星地地心角之间的统计相关性，在 Nakagami 衰落和地面固定波束下推导载干比（C/I）分布，并找出小区内残余多普勒最大的用户及其遍历频谱效率；解析式用蒙特卡洛仿真验证。

在轨道高度 600 km、载频 20 GHz、带宽 1 GHz、4096 点 DFT 的设置下，残余多普勒使链路在高 SNR 时进入干扰受限状态，频谱效率趋于饱和。

## Key technical points (EN)
- With a 3° cell angular radius and the track crossing the cell, median C/I is 66.8 dB at the centre subcarrier and degrades by 27.6 dB at subcarrier N/4 and 32.0 dB at the band edge.
- For the maximum-Doppler user (5° cell), curves stay very close to the Doppler-free reference up to about 20 dB SNR; at 40 dB the three track configurations reach 10.15, 9.86 and 9.31 bit/s/Hz against 12.85 without residual Doppler.
- At the edge subcarrier the loss at 40 dB SNR is 4.5 to 5.5 bit/s/Hz.
- Shrinking the cell substantially alleviates the degradation only while the satellite is near its closest approach to the cell.

## Key technical points (ZH)
- 小区角半径 3°、轨迹穿过小区时，中心子载波的 C/I 中位数为 66.8 dB，在第 N/4 子载波下降 27.6 dB，在带边下降 32.0 dB。
- 对多普勒最大的用户（小区 5°），约 20 dB SNR 以下曲线非常接近无多普勒参考；40 dB 时三种轨迹配置的频谱效率为 10.15、9.86、9.31 bit/s/Hz，无残余多普勒时为 12.85。
- 带边子载波在 40 dB SNR 下的损失为 4.5 至 5.5 bit/s/Hz。
- 只有在卫星接近该小区最近点时，缩小小区才能明显缓解性能下降。

## Why it matters / what's new (EN)
The analysis isolates the frequency-dependent part of Doppler that a single carrier-frequency correction cannot remove, and concludes that cell size should be coordinated with pass geometry rather than fixed once for a constellation.

## Why it matters / what's new (ZH)
该分析单独刻画了仅靠载频处校正无法消除的频率相关多普勒部分，结论是小区大小应与过境几何协同确定，而不是对整个星座一次性固定。

## Images
![Network geometry and track-aligned coordinates | 网络几何与轨迹对齐坐标系](https://arxiv.org/html/2612.32419v1/Figures/SM_all4.jpg)
![C/I distribution with the ground track through the cell centre | 星下点轨迹过小区中心时的 C/I 分布](https://arxiv.org/html/2612.32419v1/CDF_CI_vs_threshold__delta_0_n_0_1024_2047_phi_3_m3.png)
