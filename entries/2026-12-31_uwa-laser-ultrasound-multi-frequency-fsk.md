---
id: 2026-12-31_uwa-laser-ultrasound-multi-frequency-fsk
date_published: 2026-11-04
date_found: 2026-12-31
type: academic-paper
technology: underwater
title_en: "Superimposed multi-frequency FSK for laser-generated ultrasound air–water communication: design and rate-reliability analysis"
title_zh: "激光致超声空—水通信的多频叠加 FSK：设计与速率—可靠性分析"
url: "https://doi.org/10.1088/2631-8695/aeb852"
source_quality: abstract_only
topics: [cross-medium, photoacoustic, laser-ultrasound, FSK, tank]
topic_primary: cross-medium-links
topics_secondary: [uwa-phy]
novelty_score: 3
cover: "assets/2026-12-31_uwa-laser-ultrasound-multi-frequency-fsk/cover.png"
cover_kind: screenshot
---

## Summary (EN)
Guangyao Zhang, Yang Zhao, Yingnan Chen and Zhiquan Zhou report in Engineering Research Express a modulation scheme for air-to-water links made by laser-generated ultrasound. The authors note that the rate of such links is constrained by the laser repetition rate, the broadened pulse response and the one-frequency-per-symbol mapping of conventional FSK.

In their scheme the modulation frequency is the laser pulse-repetition frequency (PRF). Several PRF patterns are activated within one symbol interval and decoded by parallel correlation, with eight candidate PRFs. It was evaluated with a Q-switched Nd:YAG laser and a DFB-FL hydrophone in an acoustically lined water tank.

Information throughput rose from 41.7 bit/s for the matched single-frequency 8FSK baseline to 53.8 bit/s with three frequencies superposed, about 29.0% more, while the label-based bit error rate rose from 2.8% to 7.9%. At higher superposition orders, longer average symbol duration and more correlation leakage offset the gain. Only the abstract was read for this entry.

## Summary (ZH)
Guangyao Zhang、Yang Zhao、Yingnan Chen 和 Zhiquan Zhou 在 Engineering Research Express 上报道了一种用于激光致超声空—水链路的调制方案。作者指出，这类链路的速率受限于激光重复频率、展宽的脉冲响应，以及常规 FSK 每个符号只映射一个频率。

方案中的调制频率是激光脉冲重复频率（PRF）：一个符号区间内同时启用多种 PRF 图样，用并行相关解调，候选 PRF 共 8 个。实验用调 Q Nd:YAG 激光器和 DFB-FL 水听器在带吸声内衬的水槽中完成。

信息吞吐从匹配的单频 8FSK 基线 41.7 bit/s 提高到三频叠加的 53.8 bit/s，增加约 29.0%；同时基于标签的误码率从 2.8% 升至 7.9%。叠加阶数更高时，平均符号时长变长、相关泄漏增多，抵消了增益。本条目仅阅读了摘要。

## Key technical points (EN)
- Medium: photoacoustic downlink, laser in air to acoustic signal in water.
- Band: the modulation frequencies are laser pulse-repetition frequencies; their values are not in the abstract.
- Range and depth: not stated in the abstract.
- Test environment: acoustically lined water tank.
- 41.7 bit/s (8FSK, error 2.8%) versus 53.8 bit/s (three superposed frequencies, error 7.9%).
- The authors see potential use for low-rate command, status and control links to underwater nodes.

## Key technical points (ZH)
- 介质：光声下行链路，空中激光到水中声信号。
- 频段：调制频率即激光脉冲重复频率；摘要未给出具体数值。
- 距离与深度：摘要未给出。
- 测试环境：带吸声内衬的水槽。
- 41.7 bit/s（8FSK，误码率 2.8%）对 53.8 bit/s（三频叠加，误码率 7.9%）。
- 作者认为可用于对水下节点的低速指令、状态和控制链路。

## Why it matters / what's new (EN)
A measured rate-reliability trade-off for laser-to-water downlinks, in tens of bit/s. It is a tank result without stated range, so it does not say how the scheme behaves with depth or a moving surface. The knowledge base already holds a related laser-acoustic coding study (2026-12-30_uwa-laser-acoustic-polar-pwm-air-water).

## Why it matters / what's new (ZH)
给出了激光对水下行链路在几十 bit/s 量级上的实测速率—可靠性取舍。这是未给出距离的水槽结果，无法说明方案随深度或起伏水面的表现。知识库中已有相关的激光致声编码研究（2026-12-30_uwa-laser-acoustic-polar-pwm-air-water）。

## Images
None.
