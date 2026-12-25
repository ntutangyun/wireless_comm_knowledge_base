---
id: 2026-12-25_arxiv-ofdm-leo-doppler-compensation-when-needed
date_published: 2026-12-23
date_found: 2026-12-25
type: academic-paper
technology: satellite
title_en: "An Analytical Framework for Doppler Compensation in OFDM LEO Satellite Communications"
title_zh: "OFDM 低轨卫星通信多普勒补偿解析框架：何时需要补偿、多久更新一次估计"
url: "https://arxiv.org/abs/2612.38602"
source_quality: full
topics: [LEO, OFDM, Doppler, ICI, sub-THz, constellation-design]
topic_primary: leo-constellations
topics_secondary: [sat-direct-device]
novelty_score: 3
cover: "https://arxiv.org/html/2612.38602v1/Doppler_mag_vs_elev.png"
cover_kind: figure
---

## Summary (EN)
Ramezani, Kang, Sung, Petrov and Björnson (arXiv 23 Dec 2026) ask when an OFDM LEO satellite link needs Doppler compensation at all, and how often the Doppler estimate has to be refreshed when it does. The study is analytical with numerical evaluation; the system model has a single-antenna satellite and a single-antenna ground user.

The authors derive a lower bound on per-subcarrier SINR under Doppler-induced inter-carrier interference and from it an approximate closed form for the largest uncompensated Doppler shift that still meets a target SINR. Because the Doppler magnitude falls monotonically as elevation rises, this threshold marks a "Doppler-safe" part of each satellite pass where compensation can be omitted. Outside it, they give a sufficient interval between Doppler estimate updates under a residual-Doppler limit, and they extend the result to a lower bound on the number of satellites per orbital plane needed for continuous Doppler-safe operation through handovers.

In their examples (1000 km altitude, 53° inclination), the update interval around 100 GHz ranges from 1.4 s (120 kHz subcarrier spacing, 10 dB SINR target) to 18 s (960 kHz, 5 dB), many 10 ms radio frames.

## Summary (ZH)
Ramezani、Kang、Sung、Petrov 与 Björnson（arXiv 2026 年 12 月 23 日）研究 OFDM 低轨卫星链路究竟在什么时候需要多普勒补偿，以及需要时多普勒估计要多久更新一次。研究为解析推导加数值评估；系统模型中卫星和地面用户均为单天线。

作者推导了多普勒引起的子载波间干扰下每子载波 SINR 的下界，并由此得到在满足目标 SINR 的前提下可不补偿的最大多普勒频移的近似闭式。由于多普勒幅值随仰角升高单调下降，该门限划出了每次过境中可省去补偿的“多普勒安全”区段。在该区段之外，论文给出在残余多普勒约束下多普勒估计更新的充分间隔，并进一步推出经星间切换保持持续多普勒安全运行所需的每轨道面卫星数下界。

在其算例中（轨道高度 1000 km、倾角 53°），100 GHz 附近的更新间隔从 1.4 秒（子载波间隔 120 kHz、SINR 目标 10 dB）到 18 秒（960 kHz、5 dB），相当于许多个 10 ms 无线帧。

## Key technical points (EN)
- Higher carrier frequency raises the boundary elevation angle and lowers the Doppler-safe probability; larger subcarrier spacing does the opposite.
- At 80 GHz with 240 kHz spacing and 12 orbital planes (5 dB SINR threshold), about 49 satellites per plane (588 in total) are required, under identical zenith-pass geometry and negligible overlap between planes' safe intervals.
- In the regime studied, halving the subcarrier spacing while doubling the number of planes leaves the required satellites per plane unchanged.
- The authors caution that lower carrier frequencies or wider spacing are not automatically preferable: path loss, availability, beam management and the ICI/ISI trade-off also matter.

## Key technical points (ZH)
- 载频越高，边界仰角越大、多普勒安全概率越低；子载波间隔越大则相反。
- 80 GHz、子载波间隔 240 kHz、12 个轨道面（SINR 门限 5 dB）时，每面约需 49 颗卫星（共 588 颗），前提是各面过境几何相同（天顶过境）且各面安全区间重叠可忽略。
- 在所研究的区间内，子载波间隔减半而轨道面数加倍时，每面所需卫星数不变。
- 作者提醒：更低载频或更宽子载波间隔并非天然更优，路径损耗、可用性、波束管理以及 ICI/ISI 权衡同样需要考虑。

## Why it matters / what's new (EN)
The work treats Doppler compensation as something needed only over part of a pass, and links OFDM numerology to update cadence and constellation density.

## Why it matters / what's new (ZH)
该工作把多普勒补偿视为只在过境的部分时段才需要的操作，并把 OFDM 参数集与估计更新节奏、星座密度联系起来。

## Images
![Doppler shift magnitude versus elevation angle | 多普勒频移幅值随仰角的变化](https://arxiv.org/html/2612.38602v1/Doppler_mag_vs_elev.png)
![Geometry of the LEO system model | 低轨卫星系统几何模型](https://arxiv.org/html/2612.38602v1/system_model.png)
