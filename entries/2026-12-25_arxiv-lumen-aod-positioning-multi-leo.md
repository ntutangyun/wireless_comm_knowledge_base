---
id: 2026-12-25_arxiv-lumen-aod-positioning-multi-leo
date_published: 2026-12-21
date_found: 2026-12-25
type: academic-paper
technology: satellite
title_en: "LUMEN: Learned Uncertainty-Aware Manifold Estimation for Satellite Positioning in Massive MIMO Multi-LEO Networks"
title_zh: "LUMEN：多低轨卫星大规模 MIMO 网络中带不确定度估计的学习型角度定位"
url: "https://arxiv.org/abs/2612.33994"
source_quality: full
topics: [LEO, positioning, massive-MIMO, AOD, deep-learning, NTN]
topic_primary: leo-constellations
topics_secondary: [sat-ai]
novelty_score: 3
cover: "assets/2026-12-25_arxiv-lumen-aod-positioning-multi-leo/cover.png"
cover_kind: screenshot
---

## Summary (EN)
Jalali, Darabi (JuliaSpace) and Devroye (University of Illinois Chicago) (arXiv 21 Dec 2026) locate a user terminal from downlink angles of departure (AODs) from several massive-MIMO LEO satellites, which needs no clock synchronisation. Satellite positions and orientations and the terminal altitude are assumed known.

A lightweight neural network trained on single-satellite data estimates each AOD and its variance, combining a convolutional localiser with unrolled Newton steps. A Gauss-Newton method on the Earth's surface then fuses the estimates with their uncertainties into a position and a 95% confidence ellipse.

For simulations of the full receive chain (2 GHz, 200 km altitude, 24×24 satellite arrays), the abstract reports that LUMEN stays within 4% of the position error bound down to -30 dB SNR, extends the operating range by 14 dB over subspace estimation, matches likelihood grid search, and generalises to new constellations without retraining.

## Summary (ZH)
JuliaSpace 的 Jalali、Darabi 与伊利诺伊大学芝加哥分校的 Devroye（arXiv 2026 年 12 月 21 日）利用多颗大规模 MIMO 低轨卫星的下行离开角（AOD）对终端定位，无需时钟同步。卫星位置与姿态以及终端高度假定已知。

一个用单星数据训练的轻量神经网络同时估计各 AOD 及其方差，结构为卷积定位器加展开式牛顿迭代；随后在地球表面上用高斯-牛顿法按不确定度融合，给出位置及 95% 置信椭圆。

对完整接收链路的仿真（2 GHz、轨道高度 200 km、卫星端 24×24 阵列），摘要称 LUMEN 在低至 -30 dB SNR 时与定位误差界相差不超过 4%，工作范围比子空间估计扩展 14 dB，精度与似然网格搜索相当，且无需重训即可适应新星座。

## Key technical points (EN)
- Position RMSE with four satellites at 0 / -35 / -40 dB: 6.48 m / 385 m / 983 m, against a bound of 6.25 m / 353 m / 629 m; the ESPRIT-based two-step baseline gives 8.32 m / 2.6 km / 27 km.
- At -40 dB the 95% ellipse contains the terminal in 97% of trials.
- The shared estimator has 33,945 parameters and needs about 10^6 multiply-accumulate operations per satellite, excluding delay search and decompositions.
- With unknown 5° array phase errors, retraining with random phase errors improves accuracy over grid search by 13% at 0 dB.
- Future work listed: multipath, orbital uncertainties, array and orientation errors, and more efficient delay estimation.

## Key technical points (ZH)
- 四颗卫星在 0 / -35 / -40 dB 下的定位 RMSE 为 6.48 m / 385 m / 983 m，对应误差界 6.25 m / 353 m / 629 m；基于 ESPRIT 的两步基线为 8.32 m / 2.6 km / 27 km。
- -40 dB 时 95% 置信椭圆在 97% 的试验中包含终端真实位置。
- 共享估计器含 33,945 个参数，每颗卫星约需 10^6 次乘加运算（不含时延搜索与分解）。
- 存在未知的 5° 阵列相位误差时，用随机相位误差重训后，0 dB 下精度比网格搜索提高 13%。
- 作者列出的后续工作：多径、轨道不确定性、阵列与姿态误差，以及更高效的时延估计。

## Why it matters / what's new (EN)
The learned part mainly serves to judge how reliable each angle estimate is, so that ambiguous (sidelobe) estimates get less weight and the confidence region widens when the position estimate degrades. All results are simulated.

## Why it matters / what's new (ZH)
学习部分的主要作用是判断每个角度估计有多可靠，从而降低模糊（旁瓣）估计的权重，并在定位变差时让置信区域随之扩大。全部结果来自仿真。

## Images
None.
