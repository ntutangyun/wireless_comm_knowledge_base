---
id: 2026-12-31_uwa-tarf-acoustic-radar-pool-channel
date_published: 2026-06-24
date_found: 2026-12-31
type: academic-paper
technology: underwater
title_en: "Empirical characterization of the Translational acoustic-RF communication channel"
title_zh: "声—射频转换（TARF）跨介质通信信道的实测表征"
url: "https://arxiv.org/abs/2606.25708"
source_quality: full
topics: [cross-medium, TARF, mmWave-radar, channel-model, OFDM]
topic_primary: cross-medium-links
topics_secondary: [uwa-channel]
novelty_score: 3
cover: "assets/2026-12-31_uwa-tarf-acoustic-radar-pool-channel/fig2.png"
cover_kind: figure
---

## Summary (EN)
Ann Pamela Mathew and V. V. Reddy (IIIT Bangalore) and S. L. Srinivas (Naval Science and Technological Laboratory, DRDO) study the channel of translational acoustic-RF (TARF) communication, in which an underwater loudspeaker makes the water surface vibrate and a millimetre-wave radar in the air reads the vibration. The authors state that statistical channel modelling of the whole cross-medium path, including the interface, has not been observed in the literature so far.

They define a signal model that sums surface waves from several arrival points, then test measured subcarrier amplitudes against five distributions (Rayleigh, Rician, Nakagami-m, Weibull and Rician-shadowed) and check linearity and time invariance. Experiments were done in a pool of 37 m by 135 m, 5 m deep.

Nakagami-m and Rician-shadowed gave the closest numerical fit, but probability plots still show considerable mismatch, and the authors conclude that no single classical model fits. They report that the channel deviates from linearity and varies in time, with the time-variation error growing with symbol index and with speaker depth, and they point to the need for channel adaptation.

## Summary (ZH)
班加罗尔国际信息技术学院的 Ann Pamela Mathew、V. V. Reddy 与 DRDO 海军科技实验室的 S. L. Srinivas 研究声—射频转换（TARF）通信的信道：水下扬声器使水面产生振动，空中的毫米波雷达读取该振动。作者称，对包括界面在内的整条跨介质路径做统计信道建模，此前在文献中尚未见到。

他们建立了把多个到达点激起的表面波叠加起来的信号模型，再用五种分布（Rayleigh、Rician、Nakagami-m、Weibull、Rician-shadowed）检验实测子载波幅度，并检验线性和时不变性。实验在 37 m × 135 m、水深 5 m 的水池中完成。

数值指标上 Nakagami-m 和 Rician-shadowed 拟合最好，但概率图仍显示明显偏差，作者结论是没有任何单一经典模型能完全匹配。他们报告信道偏离线性且随时间变化，时变误差随符号序号和扬声器深度增大，并指出需要信道自适应。

## Key technical points (EN)
- Medium: acoustic under water, read by radar in the air across the water surface.
- Band: OFDM over 100-200 Hz (32 subcarriers, 16 pilots, QPSK); TI AWR1642BOOST millimetre-wave FMCW radar.
- Range: radar about 0.5 m above the water; speaker depths varied from 50 cm to 80 cm.
- Test environment: pool (37 m x 135 m, 5 m deep); no open water.
- Each trial sends 15 OFDM symbols of 1 s with a 0.5 s cyclic prefix, carrying ASCII text.
- The paper reports channel statistics, not a data rate or bit error rate.

## Key technical points (ZH)
- 介质：水下声波，经水面由空中雷达读取。
- 频段：100–200 Hz 上的 OFDM（32 个子载波，16 个导频，QPSK）；TI AWR1642BOOST 毫米波 FMCW 雷达。
- 距离：雷达距水面约 0.5 m；扬声器深度 50–80 cm。
- 测试环境：水池（37 m × 135 m，水深 5 m），无开阔水域。
- 每次试验发送 15 个 1 s 的 OFDM 符号（循环前缀 0.5 s），承载 ASCII 文本。
- 论文给出信道统计特性，未报告速率或误码率。

## Why it matters / what's new (EN)
Receiver design for acoustic-to-radio links needs a channel model for the whole path. This study offers measurements saying the usual fading distributions are only approximate and that linear time-invariant assumptions do not hold well, at shallow depths in a pool and a very low band.

## Why it matters / what's new (ZH)
声—射频链路的接收机设计需要整条路径的信道模型。本研究以实测指出，常用衰落分布只是近似，线性时不变假设也不太成立；结论来自浅深度、水池环境和很低的频段。

## Images
![Underwater acoustic propagation and radar sensing in TARF | TARF 中的水下声传播与雷达感知](assets/2026-12-31_uwa-tarf-acoustic-radar-pool-channel/fig1.png)
![End-to-end TARF communication chain | 端到端 TARF 通信链路](assets/2026-12-31_uwa-tarf-acoustic-radar-pool-channel/fig2.png)
