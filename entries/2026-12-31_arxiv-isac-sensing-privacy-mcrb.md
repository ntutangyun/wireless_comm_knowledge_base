---
id: 2026-12-31_arxiv-isac-sensing-privacy-mcrb
date_published: 2026-12-29
date_found: 2026-12-31
type: academic-paper
technology: cellular
title_en: "Sensing Privacy in ISAC: A General Design Framework Based on Misspecified CRB"
title_zh: "通感一体中的感知隐私：基于失配 CRB 的通用设计框架"
url: "https://arxiv.org/abs/2612.46737"
source_quality: full
topics: [ISAC, sensing-privacy, OFDM, AFDM, OTFS, 6G]
topic_primary: 6g-vision
topics_secondary: [cellular-security]
novelty_score: 2
cover: "https://arxiv.org/html/2612.46737v1/figures/system_model_four_targets.png"
cover_kind: figure
---

## Summary (EN)
Borui Du, Kaitao Meng, Kawon Han and Christos Masouros study a passive eavesdropper that uses a base station's direct signal as a reference and estimates targets from the echoes. Unlike the base station, the eavesdropper does not know the transmitted waveform and has to rebuild it from a noisy reference link without an accurate model of that link. The authors capture this with a misspecified Cramér–Rao bound (mCRB) for multi-target delay–Doppler estimation and compare it with the base station's ordinary bound.

They then shape the power of the data symbols over the time–frequency grid to maximise the worst-case ratio of the eavesdropper's bound to the base station's within a protected angular sector, under communication and sensing constraints and without needing the eavesdropper's exact position. In simulation at 70 GHz with four targets, optimised OFDM raises that ratio from −4.9 dB (uniform power) to 6.6 dB. AFDM and OTFS gain little because their modulation leaves less freedom to shape power.

The gain has a price: the authors report a higher signal-to-noise threshold before the base station acquires the targets and a lower communication rate. At high SNR the optimised OFDM allocation raises the eavesdropper's bounds by about 20 dB while the base station's rise by at most 1.6 dB. The authors attribute most of the gain to the different way the two receivers see coupling between targets.

## Summary (ZH)
Borui Du、Kaitao Meng、Kawon Han 与 Christos Masouros 研究一种无源窃听者：它以基站直达信号作参考，从回波中估计目标。与基站不同，窃听者并不知道发射波形，需要在缺少参考链路准确模型的情况下，从含噪参考链路重建波形。作者用多目标时延—多普勒估计的失配克拉美—罗界（mCRB）刻画这一点，并与基站的常规 CRB 对比。

随后他们在时频网格上调整数据符号功率，在通信与感知约束下、且无需知道窃听者确切位置的条件下，最大化受保护角度扇区内“窃听者界 / 基站界”的最差比值。在 70 GHz、四目标的仿真中，优化后的 OFDM 将该比值从均匀功率的 −4.9 dB 提高到 6.6 dB。AFDM 与 OTFS 因调制方式留给功率整形的自由度较小，增益有限。

增益需要付出代价：作者报告基站捕获目标所需的信噪比门限提高，通信速率下降。在高信噪比下，优化的 OFDM 分配使窃听者的界抬高约 20 dB，而基站的界最多抬高 1.6 dB。作者认为大部分增益来自两类接收机看到的目标间耦合不同。

## Key technical points (EN)
- Threat model: passive bistatic eavesdropper reconstructing its reference from a reference channel with diffuse non-line-of-sight scattering.
- Design variable: per-bin data power for OFDM, AFDM and OTFS.
- Simulation: 70 GHz carrier, 960 kHz subcarrier spacing, 64-QAM, four targets, 100 W transmit power.
- Result: worst-case regional privacy ratio −4.9 dB to 6.6 dB with optimised OFDM; analysis and simulation only.

## Key technical points (ZH)
- 威胁模型：无源双基地窃听者，经含漫射非视距散射的参考信道重建参考信号。
- 设计变量：OFDM、AFDM、OTFS 的逐格数据功率。
- 仿真：70 GHz 载频，960 kHz 子载波间隔，64-QAM，四个目标，发射功率 100 W。
- 结果：优化 OFDM 使区域最差隐私比从 −4.9 dB 提高到 6.6 dB；仅为分析与仿真。

## Why it matters / what's new (EN)
The authors argue that ISAC lets a passive eavesdropper estimate target parameters from intercepted echoes. This work treats the eavesdropper's need to rebuild the waveform as part of the privacy budget and uses only data power to widen the gap. No hardware measurement is reported.

## Why it matters / what's new (ZH)
作者指出，通感一体使无源窃听者可以从截获的回波中估计目标参数。该工作把窃听者必须重建波形这一点纳入隐私考量，仅靠数据功率分配拉大差距。文中没有硬件实测。

## Images
![System model: base station, user, four targets and a passive eavesdropper | 系统模型：基站、用户、四个目标与无源窃听者](https://arxiv.org/html/2612.46737v1/figures/system_model_four_targets.png)
![Simulated scenario with the protected sector | 带受保护扇区的仿真场景](https://arxiv.org/html/2612.46737v1/figures/fig3_scene_sectors_compact.png)
