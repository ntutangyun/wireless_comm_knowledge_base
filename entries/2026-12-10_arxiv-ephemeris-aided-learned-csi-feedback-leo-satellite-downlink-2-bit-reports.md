---
id: 2026-12-10_arxiv-ephemeris-aided-learned-csi-feedback-leo-satellite-downlink-2-bit-reports
date_published: 2026-12-09
date_found: 2026-12-10
type: academic-paper
technology: satellite
title_en: "Feeding Back Only What the Orbit Cannot Predict: Ephemeris-Aided Learned CSI Feedback for LEO Satellite Downlinks"
title_zh: "只反馈轨道无法预测的部分：面向低轨卫星下行链路的星历辅助学习型 CSI 反馈"
url: "https://arxiv.org/abs/2612.14136"
source_quality: abstract_only
topics: [LEO, CSI feedback, ephemeris, multi-user precoding, WMMSE, recurrent network, feedback delay]
topic_primary: leo-constellations
topics_secondary: []
novelty_score: 3
---

## Summary (EN)

A paper posted to arXiv on 9 December 2026 (eess.SP) addresses channel state information (CSI) for multi-user precoding from a low-Earth-orbit satellite, where the channel changes within the feedback delay of several milliseconds. The authors argue that most of this CSI is predictable from the orbit: for a geometry-based multipath model they prove that each channel equals the line-of-sight steering vector, known from the ephemeris and the user location, times a complex gain, with a relative residual energy below 10^-4 for 16 antennas and scatterers within 200 m. Because linear precoding ignores the phase of that gain, only its magnitude (the envelope) has to be reported.

In the proposed ephemeris-aided, delay-aware scheme, each user sends a few learned bits, an on-board recurrent network converts the delayed reports into envelope estimates, and an unrolled weighted minimum mean-square error (WMMSE) precoder uses the ephemeris steering vectors. For a 14 GHz, 600 km, 4-user downlink, 2-bit reports every 5 ms reach 99.2% of the perfect-CSI WMMSE sum rate, whereas predictors fed with 1.02 Mbit/s of CSI per user stay below zero-feedback ephemeris precoding. An interpretability analysis finds that nearly co-directional users limit the sum rate, and that the proposed precoder suppresses their interference by 9 to 12 dB more than a terrestrial end-to-end design retrained for LEO.

This entry is based on the abstract only; the full text was not available as HTML.

## Summary (ZH)

2026 年 12 月 9 日发布于 arXiv（eess.SP）的一篇论文讨论低轨卫星多用户预编码所需的信道状态信息（CSI）：信道在数毫秒的反馈时延内就会变化。作者认为这部分 CSI 大多可由轨道预测：对基于几何的多径模型，他们证明每个信道等于由星历和用户位置已知的视距导向矢量乘以一个复增益，在 16 根天线、散射体位于 200 m 以内时，相对残差能量低于 10^-4。由于线性预编码忽略该增益的相位，只需上报其幅度（包络）。

所提星历辅助、时延感知方案中，每个用户发送少量学习得到的比特，星上循环网络把延迟的上报转换为包络估计，展开的加权最小均方误差（WMMSE）预编码器使用星历导向矢量。在 14 GHz、600 km、4 用户下行场景中，每 5 ms 一次的 2 比特上报可达到理想 CSI 下 WMMSE 和速率的 99.2%，而每用户输入 1.02 Mbit/s CSI 的预测器仍低于零反馈的星历预编码。可解释性分析发现，近乎同向的用户限制了和速率，且所提预编码器对其干扰的抑制比针对低轨重新训练的地面端到端设计多 9 至 12 dB。

本条目仅基于摘要；全文无 HTML 版本。

## Key technical points (EN)

- **Channel structure:** channel = ephemeris-known line-of-sight steering vector x complex gain; relative residual energy below 10^-4 (16 antennas, scatterers within 200 m), as proven for the paper's geometry-based model.
- **Feedback:** only the gain envelope is reported, as a few learned bits per user; an on-board recurrent network handles the feedback delay.
- **Precoder:** unrolled WMMSE using ephemeris steering vectors.
- **Reported result:** 14 GHz, 600 km, 4 users: 2-bit reports every 5 ms give 99.2% of perfect-CSI WMMSE sum rate.

## Key technical points (ZH)

- **信道结构：** 信道 = 星历已知的视距导向矢量 x 复增益；在论文的几何模型下证明相对残差能量低于 10^-4（16 天线，散射体 200 m 内）。
- **反馈：** 每用户仅以少量学习比特上报增益包络；星上循环网络处理反馈时延。
- **预编码：** 使用星历导向矢量的展开式 WMMSE。
- **报告结果：** 14 GHz、600 km、4 用户：每 5 ms 2 比特上报达到理想 CSI 下 WMMSE 和速率的 99.2%。

## Why it matters / what's new (EN)

The paper's stated point is that orbit knowledge can replace most of the CSI feedback that terrestrial-style designs would send. Results are from the authors' simulations as given in the abstract; no over-the-air measurement is stated.

## Why it matters / what's new (ZH)

论文的核心主张是轨道信息可以取代地面式设计所需的大部分 CSI 反馈。结果来自摘要所述的作者仿真，未说明空口实测。
