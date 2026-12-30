---
id: 2026-12-30_uwa-256qam-long-range-lake-sea-trials
date_published: 2026-12-01
date_found: 2026-12-30
type: academic-paper
technology: underwater
title_en: "High-rate long-range 256QAM underwater acoustic communication via cascaded soft-information-guided Turbo equalization"
title_zh: "基于级联软信息引导 Turbo 均衡的高速远距离 256QAM 水声通信"
url: "https://doi.org/10.1093/nsr/nwag745"
source_quality: abstract_only
topics: [underwater-acoustic, 256QAM, turbo-equalization, polar-code, lake-trial, sea-trial]
topic_primary: uwa-phy
topics_secondary: [uwa-channel]
novelty_score: 4
cover: "https://mediasvc.eurekalert.org/Api/v1/Multimedia/425c9242-91cb-4a12-a709-f3b0884f8662/Rendition/low-res/Content/Public"
cover_kind: figure
---

## Summary (EN)
Haoci Zheng, Feng Tong and colleagues at Xiamen University report, in National Science Review, a receiver for horizontal long-range underwater acoustic communication with 256QAM. The figures below are taken from the publisher's press release (Science China Press, 10 December 2026, https://www.eurekalert.org/news-releases/1155420); the article PDF was not read.

The receiver has two stages. A frequency-domain pre-equalizer shortens the multipath spread, and a lower-complexity post-equalizer then recovers the signal using soft feedback from a polar-code decoder, which from the second iteration guides the correction of phase offsets between hydrophone channels and the cancellation of remaining interference. A phase-tracking loop handles residual drift.

Both field tests used a polar-coded 256QAM system on a 10 kHz carrier with 5 kHz bandwidth, at an effective rate of 17.32 kbps. In Fuxian Lake (12.22 km, average depth about 78 m, three-hydrophone array, SNR 11.3 to 21.1 dB, delay spread about 4 ms) and off Xiamen (5 km, average depth about 20 m, four-hydrophone array under a moored buoy, SNR 18.3 to 20.1 dB, multipath spread about 7 ms), all 10 data blocks in each test were recovered without bit errors.

## Summary (ZH)
厦门大学 Haoci Zheng、童峰（Feng Tong）等在《National Science Review》报告了一种面向水平远距离水声通信的 256QAM 接收机。下列数字取自出版方新闻稿（Science China Press，2026 年 12 月 10 日，https://www.eurekalert.org/news-releases/1155420），未阅读论文 PDF。

接收机分两级：频域预均衡器先缩短多径时延扩展，随后由复杂度较低的后均衡器利用极化码译码器的软反馈恢复信号；从第二次迭代起，软反馈用于校正各水听器通道之间的相位偏差并对消残余干扰，另有相位跟踪环处理残余漂移。

两次外场试验均采用极化码编码的 256QAM 系统，载频 10 kHz、带宽 5 kHz，有效速率 17.32 kbps。抚仙湖试验距离 12.22 km、平均水深约 78 m、三元水听器阵、信噪比 11.3–21.1 dB、多径时延扩展约 4 ms；厦门近海试验距离 5 km、平均水深约 20 m、锚系浮标下挂四元水听器阵、信噪比 18.3–20.1 dB、多径扩展约 7 ms。两次试验的 10 个数据块均无误码恢复。

## Key technical points (EN)
- Medium: acoustic; 10 kHz carrier, 5 kHz bandwidth; polar-coded 256QAM; 17.32 kbps effective rate.
- Test environment: lake (12.22 km, about 78 m average depth) and shallow sea (5 km, about 20 m average depth).
- Error result: 10 of 10 data blocks with zero bit errors in each test (25,600 information bits in the lake test).
- The release says none of the four mainstream methods compared recovered all 10 blocks in either test.

## Key technical points (ZH)
- 介质：声学；载频 10 kHz，带宽 5 kHz；极化码 256QAM；有效速率 17.32 kbps。
- 测试环境：湖试（12.22 km，平均水深约 78 m）与浅海试验（5 km，平均水深约 20 m）。
- 误码结果：两次试验的 10 个数据块均零误码（湖试共 25,600 个信息比特）。
- 新闻稿称，对比的四种主流方法在两次试验中均未能恢复全部 10 个数据块。

## Why it matters / what's new (EN)
According to the release, earlier 256QAM underwater studies were largely limited to short horizontal ranges or deep-sea vertical links with SNR above 35 dB and slight multipath; this work reports error-free blocks on horizontal links of 5 km and 12 km at much lower SNR. The evidence is 10 data blocks per site.

## Why it matters / what's new (ZH)
新闻稿称，此前的 256QAM 水声研究大多限于较短的水平距离，或信噪比高于 35 dB、多径轻微的深海垂直链路；本工作在低得多的信噪比下于 5 km 与 12 km 水平链路上实现了数据块无误码。其证据为每个场地 10 个数据块。

## Images
![Conceptual illustration of the communication system and receiver (Xiamen University) | 通信系统与接收机示意图（厦门大学）](https://mediasvc.eurekalert.org/Api/v1/Multimedia/425c9242-91cb-4a12-a709-f3b0884f8662/Rendition/low-res/Content/Public)
