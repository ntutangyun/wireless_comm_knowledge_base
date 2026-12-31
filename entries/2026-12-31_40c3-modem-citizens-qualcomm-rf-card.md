---
id: 2026-12-31_40c3-modem-citizens-qualcomm-rf-card
date_published: 2026-12-29
date_found: 2026-12-31
type: industry-news
technology: cellular
title_en: "40C3 talk: reading and rebuilding a Qualcomm modem's carrier-aggregation configuration on a OnePlus 15"
title_zh: "40C3 演讲：解读并重建一部 OnePlus 15 上高通调制解调器的载波聚合配置"
url: "https://media.ccc.de/v/40c3-3915-modem-citizens-unleashing-qualcomm-s-hidden-rf-capabilities"
source_quality: full
topics: [carrier-aggregation, LTE, 5G-NR, Qualcomm, RF-front-end, SDR, 40C3]
topic_primary: 5g-nr
topics_secondary: [4g-lte, cellular-spectrum, cellular-security]
novelty_score: 3
cover: "assets/2026-12-31_40c3-modem-citizens-qualcomm-rf-card/lte-ca-sets.png"
cover_kind: figure
---

## Summary (EN)
At the 40th Chaos Communication Congress on 29 December 2026, Thomas Roos (Roosted) presented "Modem Citizens: Unleashing Qualcomm's Hidden RF Capabilities". This write-up rests on the talk page and on slides seen in sampled frames of the official recording; the spoken audio was not transcribed, and no independent test or vendor response was found.

According to the talk page, the speaker bought a Chinese-market OnePlus 15 that listed the bands used in Europe but combined few of them. Which carrier aggregation and dual connectivity combinations a phone supports is set by proprietary "RF Card" configurations. He reverse-engineered them, with AI assistance, and built software to decode, modify and rebuild them. He reports going from spending most of the day on a single 20 MHz LTE carrier to regularly combining 130 MHz of 4G and 5G spectrum, and from one or two simultaneous carriers to four in testing. He says many missing combinations do not seem to be deliberately disabled but were not needed for the Chinese market.

The slides give counts. The phone's China card decodes to 56 LTE carrier-aggregation sets, its global card to 427, and a card labelled "Germany-37" to 262. Of 468 sets in a German profile, the three match 20, 104 and 203 exactly. A solver model over 2,420 German-profile LTE and NR scenarios gives 188, 235 and 258 Mbit/s; these are modelled rates, not measurements.

A later part shows the same phone's radio used for raw I/Q capture and transmission, with an Android app whose screens include a spectrum view, LoRaWAN and DECT. The talk page says the tools will be released as open source. On the day of this entry the repository named on the closing slide held only a README saying the code would follow.

## Summary (ZH)
在 2026 年 12 月 29 日的第 40 届混沌通信大会上，Thomas Roos（Roosted）作了题为《Modem Citizens：释放高通隐藏的射频能力》的演讲。本条目依据演讲页面以及从官方录像抽帧看到的幻灯片撰写；没有转写演讲语音，也未找到独立测试或厂商回应。

演讲页面介绍，演讲者买了一部中国版 OnePlus 15，纸面上支持欧洲所用频段，但能组合起来的很少。手机支持哪些载波聚合与双连接组合，由高通私有的“RF Card”配置决定。他借助 AI 逆向分析了这些配置，并编写了解码、修改和重建它们的软件。他称，手机从一天大部分时间只用一个 20 MHz LTE 载波，变为经常组合 130 MHz 的 4G 与 5G 频谱；测试中的同时载波数从一到两个增至四个。他认为许多缺失组合看起来并非有意禁用，只是中国市场用不到。

幻灯片给出了计数。手机的中国版卡解码出 56 个 LTE 载波聚合组合集，全球版卡为 427 个，标为“Germany-37”的卡为 262 个。在德国场景的 468 个组合集中，三者精确匹配数分别为 20、104 和 203。对 2,420 个德国场景的 LTE 与 NR 情形，一个求解器模型给出 188、235 和 258 Mbit/s；这些是模型推算值，不是实测值。

演讲后段展示了用同一手机的射频做原始 I/Q 采集和发射，配套 Android 应用的界面包括频谱图、LoRaWAN 和 DECT。演讲页面称工具将开源。在本条目撰写当天，结束页给出的代码仓库只有一个说明代码稍后发布的 README。

## Key technical points (EN)
- Device and firmware named on the slides: OnePlus 15, modem labelled X85, firmware MPSS.DE.9.0-01805.10; the phone's own RF cards 0305 and 0313.
- Decoded LTE CA sets (slide): China 56, global 427, Germany-37 262. Exact matches among 468 German-profile LTE CA sets: 20, 104, 203.
- Solver model, 2,420 German-profile scenarios (slide): 188, 235, 258 Mbit/s; the slide also marks "+9.6%" for Germany-37.
- Slides on a band 3 / band 8 / band 32 combination show per-band figures of 41 Mbit/s (B32) and 75 Mbit/s (B3), then 74 and 58 Mbit/s in a later step; the conditions could not be read from the slides alone.
- Receiver tuning sweep (slide, 24 December): 330 tuning points from 293 to 6,579 MHz.
- I/Q figures on slides: 100 MHz receive in n78 at 122.88 MS/s (492 MB/s), with 61.44 MS/s (246 MB/s) in USB 3 trials; 2 receive and 1 transmit at 20 MHz.
- A test tone at 869.525 MHz: 26 dBm requested, 9.1 dBm (about 8 mW) estimated against four band n8 references.

## Key technical points (ZH)
- 幻灯片标明的设备与固件：OnePlus 15，调制解调器标注为 X85，固件 MPSS.DE.9.0-01805.10；手机自带的 RF card 0305 与 0313。
- 解码出的 LTE CA 组合集（幻灯片）：中国版 56、全球版 427、Germany-37 262。在德国场景 468 个 LTE CA 组合集中的精确匹配数：20、104、203。
- 求解器模型、2,420 个德国场景（幻灯片）：188、235、258 Mbit/s；幻灯片还为 Germany-37 标注“+9.6%”。
- 关于频段 3 / 8 / 32 组合的幻灯片先显示各频段数值 41 Mbit/s（B32）和 75 Mbit/s（B3），后一步为 74 和 58 Mbit/s；仅凭幻灯片无法读出测试条件。
- 接收调谐扫描（幻灯片，12 月 24 日）：293 至 6,579 MHz 共 330 个调谐点。
- 幻灯片上的 I/Q 数据：n78 内 100 MHz 接收，122.88 MS/s（492 MB/s），USB 3 试验中为 61.44 MS/s（246 MB/s）；20 MHz 下 2 收 1 发。
- 869.525 MHz 测试单音：请求 26 dBm，对照四个 n8 参考估计为 9.1 dBm（约 8 mW）。

## Why it matters / what's new (EN)
The talk shows, on one handset and by one researcher's account, that the band combinations a phone uses can be limited by its shipped configuration rather than by its band list. It also reports access to raw radio samples on a consumer modem. All of this is the speaker's claim; the modification tooling had not been published when this entry was written, so it could not be checked.

## Why it matters / what's new (ZH)
按一位研究者在一部手机上的说法，该演讲表明手机实际使用的频段组合可能受出厂配置限制，而不仅取决于其支持频段列表。演讲还报告了在消费级调制解调器上获取原始射频采样。以上均为演讲者的说法；撰写本条目时修改工具尚未发布，无法核验。

## Images
![Slide: decoded LTE CA carrier sets for the China, global and Germany-37 cards (40C3 recording, CC BY 4.0) | 幻灯片：中国版、全球版与 Germany-37 卡解码出的 LTE CA 组合集（40C3 录像，CC BY 4.0）](assets/2026-12-31_40c3-modem-citizens-qualcomm-rf-card/lte-ca-sets.png)
![Slide: RF paths for a B3 + B8 + B32 combination with per-band rates (40C3 recording, CC BY 4.0) | 幻灯片：B3 + B8 + B32 组合的射频通路与各频段速率（40C3 录像，CC BY 4.0）](assets/2026-12-31_40c3-modem-citizens-qualcomm-rf-card/b32-b3-b8-paths.png)
![Slide: band combinations in the OnePlus 15's own RF cards (40C3 recording, CC BY 4.0) | 幻灯片：OnePlus 15 自带 RF card 中的频段组合（40C3 录像，CC BY 4.0）](assets/2026-12-31_40c3-modem-citizens-qualcomm-rf-card/oneplus15-rf-cards.png)
![Slide: I/Q receive bandwidth and sample rates in band n78 (40C3 recording, CC BY 4.0) | 幻灯片：n78 频段的 I/Q 接收带宽与采样率（40C3 录像，CC BY 4.0）](assets/2026-12-31_40c3-modem-citizens-qualcomm-rf-card/iq-bandwidth.png)
