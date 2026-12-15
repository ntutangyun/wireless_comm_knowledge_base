---
id: 2026-12-15_nearlink-techtimes-freebuds-pro-5-lossless-limited-to-huawei-phones
date_published: 2026-11-22
date_found: 2026-12-15
type: industry-news
technology: nearlink
title_en: "TechTimes on FreeBuds Pro 5: NearLink lossless (up to 4.6 Mbps, L2HC 5.0) listed by Huawei's support page for Mate 80 series and Mate X7 only"
title_zh: "TechTimes 谈 FreeBuds Pro 5：华为支持页称星闪无损（最高 4.6 Mbps、L2HC 5.0）仅限 Mate 80 系列与 Mate X7"
url: "https://www.techtimes.com/articles/331281/20261122/huawei-nearlink-earbuds-still-reserve-lossless-audio-huawei-phones-mate-x8-launch-nears.htm"
source_quality: full
topics: [NearLink, SparkLink, NearLink-audio, L2HC, lossless-audio, FreeBuds-Pro-5, Kirin-A3, LDAC, HarmonyOS]
topic_primary: nearlink-sle
topics_secondary: []
novelty_score: 2
---

## Summary (EN)
TechTimes (author Benjamin Eddie, 2026-11-22) examines which phones can use the NearLink audio path of Huawei's FreeBuds Pro 5, which debuted in China on 2025-11-25. It reads Huawei's support page as listing NearLink audio and "up to 4.6 Mbps" lossless (L2HC 5.0) as working with the "Mate 80 series and Mate X7" only, with no other phone models named. For other non-Huawei phones the article says the earbuds fall back to ordinary Bluetooth, and that Huawei has not published a list of non-Huawei phones that support the NearLink path.

The article cites the following figures, linking each to a source: L2HC 5.0 lossless "up to 4.6 Mbps" at 96 kHz 24-bit (Huawei support page, HuaweiCentral); LDAC "up to 990 kbps" (Huawei support page, requires LDAC on the phone); a NearLink E2.0 physical rate of "16 Mbps" (HuaweiCentral, described as Huawei's claim); the FreeBuds Pro 4 capped at "2.3 Mbps" (Mac4Ever). On iOS, it says most shared features work through the AI Life or HUAWEI Audio Connect apps, but proximity-pairing prompts are not available in AI Life and "Hi-Res certification is not available". On Android, Hi-Res certification through HUAWEI Audio Connect applies only when the phone supports LDAC. The article's own arithmetic notes that 96,000 x 24 x 2 = 4.608 Mbps of uncompressed stereo, so the 4.6 Mbps mode leaves little room for compression.

It labels the "220%" improvement (attributed to a new AI model, HuaweiCentral) and the "up to 40%" lower power use (compared with "traditional solutions", attributed to Mail.ru) as Huawei marketing figures with no stated baseline or explanation. It reports that a GSMArena reviewer "lacked a compatible device", so NearLink went untested there. It also notes that a Huawei support page calls the FreeBuds Pro 3 the "first-ever" Bluetooth earphone supporting NearLink, which it says conflicts with the Pro 5's "first NearLink Audio earphones" marketing. The same article cites CVE-2025-54648 in the NearLink stack's SSAP module; see the KB entry on the August 2025 Huawei bulletin.

## Summary (ZH)
TechTimes（作者 Benjamin Eddie，2026-11-22）梳理了哪些手机能使用华为 FreeBuds Pro 5（2025-11-25 在中国首发）的星闪音频通路。文章称华为支持页将星闪音频及"最高 4.6 Mbps"无损（L2HC 5.0）列为仅适用于"Mate 80 系列与 Mate X7"，未列出其他手机型号。对于其他非华为手机，文章称耳机回退到普通蓝牙，且华为未公布支持星闪通路的非华为手机清单。

文章引用了以下数字，并逐一链接来源：L2HC 5.0 无损"最高 4.6 Mbps"（96 kHz、24 bit；华为支持页、HuaweiCentral）；LDAC"最高 990 kbps"（华为支持页，要求手机支持 LDAC）；星闪 E2.0 物理速率"16 Mbps"（HuaweiCentral，称为华为的说法）；FreeBuds Pro 4 上限"2.3 Mbps"（Mac4Ever）。在 iOS 上，文章称多数共享功能可通过 AI Life 或 HUAWEI Audio Connect 应用使用，但 AI Life 不提供靠近配对提示，且"不提供 Hi-Res 认证"；在 Android 上，通过 HUAWEI Audio Connect 的 Hi-Res 认证仅在手机支持 LDAC 时适用。文章自行计算：96,000 x 24 x 2 = 4.608 Mbps 的未压缩立体声，因此 4.6 Mbps 模式几乎没有压缩余量。

文章将"220%"提升（归因于新的 AI 模型，来源 HuaweiCentral）和功耗"最高降低 40%"（与"传统方案"相比，来源 Mail.ru）称为华为的营销数字，未给出基线或说明。文章称 GSMArena 评测者"缺少兼容设备"，因此未测试星闪。文章还指出华为一个支持页称 FreeBuds Pro 3 为首款支持星闪的蓝牙耳机（原文 "first-ever"），与 Pro 5 的"首款星闪音频耳机"宣传存在冲突。该文同时引用了星闪协议栈 SSAP 模块的 CVE-2025-54648，详见知识库中关于华为 2025 年 8 月安全公告的条目。

## Key technical points (EN)
- Huawei support page, as read by the article: NearLink audio and "up to 4.6 Mbps" lossless (L2HC 5.0) work with the "Mate 80 series and Mate X7" only.
- Figures cited with sources: L2HC 5.0 up to 4.6 Mbps at 96 kHz 24-bit; LDAC up to 990 kbps; NearLink E2.0 physical rate 16 Mbps (HuaweiCentral); FreeBuds Pro 4 capped at 2.3 Mbps (Mac4Ever).
- iOS: no Hi-Res certification and no proximity-pairing prompts in AI Life; Android: Hi-Res certification via HUAWEI Audio Connect only if the phone supports LDAC.
- Article's arithmetic: 96 kHz x 24 bit x 2 channels = 4.608 Mbps uncompressed, leaving little room for compression in the 4.6 Mbps mode.
- Radio detail given: dual-band antenna on 2.4 GHz and 5.8 GHz, switching to the less congested band; Kirin A3 audio chip.
- No independent test of the NearLink path is cited: the GSMArena reviewer lacked a compatible device.

## Key technical points (ZH)
- 华为支持页（据文章解读）：星闪音频及"最高 4.6 Mbps"无损（L2HC 5.0）仅适用于"Mate 80 系列与 Mate X7"。
- 带来源的引用数字：L2HC 5.0 最高 4.6 Mbps（96 kHz、24 bit）；LDAC 最高 990 kbps；星闪 E2.0 物理速率 16 Mbps（HuaweiCentral）；FreeBuds Pro 4 上限 2.3 Mbps（Mac4Ever）。
- iOS：无 Hi-Res 认证，AI Life 中无靠近配对提示；Android：仅当手机支持 LDAC 时才适用 HUAWEI Audio Connect 的 Hi-Res 认证。
- 文章自行计算：96 kHz x 24 bit x 2 声道 = 4.608 Mbps（未压缩），4.6 Mbps 模式几乎没有压缩余量。
- 文中给出的射频信息：2.4 GHz 与 5.8 GHz 双频天线，切换到较空闲的频段；麒麟 A3 音频芯片。
- 文中未引用对星闪通路的独立测试：GSMArena 评测者缺少兼容设备。

## Why it matters / what's new (EN)
The earlier KB entry 2026-05-30_huawei-starlink-e2-audio-lossless (date_published 2025-11-25) describes the same earbuds and lists the phones that get E2.0 audio. This entry adds a third-party reading of Huawei's own support-page wording on which phones the lossless mode is listed for, plus the platform limits on iOS and Android, and the absence of independent NearLink testing in the sources the article cites. It is an English-language secondary article that relays Huawei and press figures; the figures above remain the cited sources' claims, not measurements by this KB.

## Why it matters / what's new (ZH)
知识库此前的条目 2026-05-30_huawei-starlink-e2-audio-lossless（date_published 为 2025-11-25）介绍了同一款耳机，并列出获得 E2.0 音频的手机。本条补充了第三方对华为支持页措辞的解读（无损模式列出了哪些手机）、iOS 与 Android 上的平台限制，以及文章所引来源中缺少对星闪通路的独立测试。本文是转述华为及媒体数字的英文二手文章；上述数字仍是所引来源的说法，并非本知识库的测量结果。

## Images
![FreeBuds Pro 5 (Huawei.com, via TechTimes) | FreeBuds Pro 5（华为官网图，TechTimes 转载）](https://d.techtimes.com/en/full/478943/huawei-freebuds-pro-5.png?w=836&f=5e27e1d4e1b79567f0cd0f1cb5ef92ef)
