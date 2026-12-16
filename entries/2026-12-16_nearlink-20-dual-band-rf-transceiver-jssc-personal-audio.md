---
id: 2026-12-16_nearlink-20-dual-band-rf-transceiver-jssc-personal-audio
date_published: 2026-12-01
date_found: 2026-12-16
type: academic-paper
technology: nearlink
title_en: "A NearLink 2.0 Compliant Dual-Band RF Transceiver for Smart Wireless Personal Audio Applications (IEEE JSSC)"
title_zh: "面向智能无线个人音频的符合星闪2.0的双频射频收发机（IEEE JSSC）"
url: "https://doi.org/10.1109/jssc.2026.3745052"
source_quality: "abstract_only (IEEE Xplore full text gated; abstract read from the OpenAlex record, authors, affiliations, venue and issue from Crossref; date_published is the December 2026 issue month; Crossref record created 2026-10-30, likely early access)"
topics: [NearLink, SparkLink, SLE, RF transceiver, 12-nm CMOS, digital polar transmitter, ADPLL, personal audio]
topic_primary: nearlink-sle
topics_secondary: []
novelty_score: 4
---

## Summary (EN)

"A NearLink 2.0 Compliant Dual-Band RF Transceiver for Smart Wireless Personal Audio Applications" appears in the IEEE Journal of Solid-State Circuits, vol. 61, no. 12 (December 2026), pp. 7061-7073. Crossref lists twelve authors, the first nine affiliated with Huawei Technologies (Shenzhen) and the last three with HiSilicon Technologies (Shanghai). The abstract describes a NearLink 2.0-compliant transceiver for smart wireless personal audio, fabricated in a 12-nm CMOS process, with an active die area of 2.2 mm2, supporting both the 2.4 GHz and the 5.1-5.8 GHz bands.

On the receive side, the abstract says the design uses a lower intermediate frequency (IF) down-conversion architecture with an IF stage shared across both bands. It reports receiver figures of merit (FoM) of 188.7 dB in the 2.4 GHz band, which the authors say exceeds the state of the art by more than 4 dB, and 185.2 dB in the 5 GHz band. The transmitter is a digital polar design built around a switched-capacitor digital power amplifier (SCDPA).

The abstract reports a 30.9% TX system power efficiency at 2.4 GHz, with an error vector magnitude (EVM) of 3.3% in Bluetooth (BT) EDR3 mode and 3.64% in 16-QAM NearLink 2.0 mode (16 Mb/s), without digital pre-distortion (DPD). Phase and frequency synthesis comes from an all-digital phase-locked loop (ADPLL) with a divider-less architecture and two digitally controlled oscillators (DCOs), one per band. The abstract also describes a LO-synchronization scheme that removes a phase-dependent DC offset which the authors attribute to PLL divider leakage in the 2.4 GHz receive chain.

Only the abstract and bibliographic record were available to this scout; the paper body (measurement setup, comparison tables) was not read.

## Summary (ZH)

《A NearLink 2.0 Compliant Dual-Band RF Transceiver for Smart Wireless Personal Audio Applications》刊于《IEEE Journal of Solid-State Circuits》第61卷第12期（2026年12月），第7061-7073页。Crossref列出12位作者，前9位隶属华为技术（深圳），后3位隶属海思半导体（上海）。摘要介绍了一款面向智能无线个人音频、符合星闪2.0的收发机，采用12纳米CMOS工艺，有源面积2.2 mm2，支持2.4 GHz与5.1-5.8 GHz两个频段。

接收机方面，摘要称其采用低中频（IF）下变频架构，两个频段共用同一级中频电路；报告的接收机品质因数（FoM）在2.4 GHz频段为188.7 dB（作者称比现有最佳水平高出4 dB以上），在5 GHz频段为185.2 dB。发射机为数字极坐标架构，核心是开关电容数字功率放大器（SCDPA）。

摘要报告：2.4 GHz下发射系统功率效率为30.9%；在不使用数字预失真（DPD）的情况下，蓝牙（BT）EDR3模式的误差矢量幅度（EVM）为3.3%，16-QAM星闪2.0模式（16 Mb/s）为3.64%。相位与频率综合由无分频器结构的全数字锁相环（ADPLL）提供，配有两个数控振荡器（DCO），两个频段各一个。摘要还介绍了一种本振（LO）同步方案，用于消除作者归因于PLL分频器泄漏、出现在2.4 GHz接收链路中的相位相关直流偏移。

本次仅获得摘要与文献记录，未阅读论文正文（测量装置、对比表）。

## Key technical points (EN)

- **Venue and authors**: IEEE JSSC vol. 61 no. 12, Dec 2026, pp. 7061-7073; Huawei Technologies and HiSilicon Technologies authors (Crossref).
- **Process and area**: 12-nm CMOS, 2.2 mm2 active die area.
- **Bands**: 2.4 GHz and 5.1-5.8 GHz; target application is smart wireless personal audio.
- **Receiver**: lower-IF down-conversion with an IF stage shared across both bands; FoM 188.7 dB (2.4 GHz, above the state of the art by more than 4 dB per the authors) and 185.2 dB (5 GHz).
- **Transmitter**: digital polar architecture with a switched-capacitor digital power amplifier; 30.9% TX system power efficiency at 2.4 GHz.
- **Modulation quality**: EVM 3.3% in BT-EDR3 mode and 3.64% in 16-QAM NearLink 2.0 mode (16 Mb/s), without DPD.
- **Synthesis**: divider-less ADPLL with two DCOs; a LO-synchronization scheme removes the DC offset the authors attribute to PLL divider leakage in the 2.4 GHz RX chain.

## Key technical points (ZH)

- **刊物与作者**：IEEE JSSC第61卷第12期，2026年12月，第7061-7073页；作者来自华为技术与海思半导体（Crossref）。
- **工艺与面积**：12纳米CMOS，有源面积2.2 mm2。
- **频段**：2.4 GHz与5.1-5.8 GHz；目标应用为智能无线个人音频。
- **接收机**：低中频下变频，两个频段共用中频级；FoM为188.7 dB（2.4 GHz，作者称比现有最佳水平高出4 dB以上）和185.2 dB（5 GHz）。
- **发射机**：数字极坐标架构，采用开关电容数字功率放大器；2.4 GHz下发射系统功率效率30.9%。
- **调制质量**：不使用DPD时，BT-EDR3模式EVM为3.3%，16-QAM星闪2.0模式（16 Mb/s）为3.64%。
- **频率综合**：无分频器ADPLL配两个DCO；LO同步方案消除作者归因于PLL分频器泄漏的2.4 GHz接收链路直流偏移。

## Why it matters / what's new (EN)

Most NearLink academic items in this KB so far address higher-layer topics (scheduling, ranging, traffic classification, measurement). This paper is, in this KB, the first entry on the radio front-end circuit of a NearLink 2.0 device: it gives circuit-level figures (receiver FoM, transmitter efficiency, EVM in both BT-EDR3 and NearLink 2.0 16-QAM modes) for a dual-band transceiver aimed at audio. The abstract does not name a product, and nothing here should be read as saying the design ships in any particular device.

## Why it matters / what's new (ZH)

本知识库此前收录的星闪学术条目多涉及较高层的主题（调度、测距、流量分类、测量）。本文是本知识库中首篇关于星闪2.0设备射频前端电路的条目：给出了面向音频的双频收发机的电路级指标（接收机FoM、发射机效率，以及BT-EDR3与星闪2.0 16-QAM两种模式下的EVM）。摘要未提及具体产品，不应理解为该设计已用于任何特定设备。

## Images

None.
