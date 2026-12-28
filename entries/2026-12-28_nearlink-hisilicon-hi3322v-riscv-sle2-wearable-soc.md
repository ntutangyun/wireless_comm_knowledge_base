---
id: 2026-12-28_nearlink-hisilicon-hi3322v-riscv-sle2-wearable-soc
date_published: 2026-12-26
date_found: 2026-12-28
type: product
technology: nearlink
title_en: "HiSilicon presents Hi3322V, a RISC-V smart-wearable SoC with SparkLink SLE 2.0, Bluetooth 6.0 and a 50 GOPS NPU"
title_zh: "海思发布Hi3322V：集成星闪SLE 2.0、蓝牙6.0与50 GOPS NPU的RISC-V智能穿戴SoC"
url: "https://www.ithome.com/1/047/896.htm"
source_quality: full
topics: [NearLink, SparkLink, SLE, HiSilicon, Hi3322V, RISC-V, wearable-SoC, OpenHarmony]
topic_primary: nearlink-sle
topics_secondary: []
novelty_score: 3
cover: "https://img.ithome.com/newsuploadfiles/2026/12/81fa929d-0f4d-423d-9f34-f3d0c832fea1.png"
cover_kind: figure
---

## Summary (EN)

At the 2026 Shanghai HiSilicon Developer Conference in Wuhan on 26 December, Huawei's HiSilicon unit released the Hi3322V, a RISC-V chip for lightweight smart terminals, IT Home (IT之家) reports. HiSilicon's product page lists it as the Hi3322V100, a smart-wearable SoC with SparkLink 2.0 and Bluetooth 6.0 (BT/BLE dual mode).

The chip has two RISC-V LINX cores: a 266 MHz main core and a 64 MHz connectivity core. The main core can enter deep sleep while the connectivity core keeps the wireless link up. It also integrates a Nano NPU (200 MHz, 50 GOPS INT8), a HiFi3 audio DSP, an in-house 2.5D graphics engine and audio ADC/DAC.

The target uses named are smartwatches, AI speakers with screens, desktop calendar displays, small appliance screens and two-wheeler dashboards. HiSilicon says the chip costs less than US$2, compared with US$3 to 4 for comparable solutions on the market.

## Summary (ZH)

据IT之家报道，华为旗下上海海思12月26日在武汉举办的“2026上海海思开发者大会”上，发布面向轻智能终端的RISC-V芯片Hi3322V。海思官网将其列为Hi3322V100智能穿戴SoC，支持星闪2.0和蓝牙6.0（BT/BLE双模）。

芯片采用RISC-V LINX双核：主核266 MHz，连接核64 MHz。主核可深度睡眠，由连接核维持无线连接。芯片还集成Nano NPU（200 MHz，INT8算力50 GOPS）、HiFi3音频DSP、自研2.5D图形引擎以及音频ADC/DAC。

报道列举的目标场景为智能手表、带屏AI音箱、桌面日历屏、家电小屏和两轮车中控。海思称该芯片价格不到2美元，对标市场上3至4美元的方案。

## Key technical points (EN)

- **Wireless**: SparkLink 2.0 (IT Home: SLE 2.0) and BT/BLE Bluetooth 6.0. The conference slide gives a nominal SparkLink rate of 16 Mbps and lists decimetre-level ranging, for finding earbuds by distance.
- **AI**: Nano NPU, 50 GOPS INT8; keyword detection 1.1 ms against 2.91 ms for a reference CPU solution (HiSilicon figures).
- **Audio**: HiFi3 DSP, 300 MHz on the product page (the conference slide shows 266 MHz); noise reduction, echo cancellation, four-track mixing, low-power hardware wake-up.
- **Display**: 2.5D engine with 8x vector anti-aliasing, multi-layer compositing, Gaussian blur, JPEG/H.264 decoding; 2-lane MIPI-DSI or QSPI.
- **Software**: LiteOS and OpenHarmony; the HiDiTing platform adapts OpenHarmony 5.1.
- **Interfaces and package**: USB 2.0, CAN, UART, I2C, QSPI, SDIO, DVP camera; TEE; TFBGA 5.9 mm x 7.4 mm; -30 to +85 °C.
- **Module platform**: HiDiTing combines the Hi3322 SoC with the Hi2131 Cat1 modem and the Hi2871W GNSS chip.
- **Not given**: first device or availability date. PSA Certified's website already lists a Hi3322V100 series with a Level 2 certificate (date of issue printed as 12/01/2026).

## Key technical points (ZH)

- **无线**：星闪2.0（IT之家记为SLE 2.0）与BT/BLE蓝牙6.0。大会展示页给出星闪标称速率16 Mbps，并列出分米级测距（根据距离变化找耳机）。
- **AI**：Nano NPU，INT8算力50 GOPS；关键词检测耗时1.1 ms，参考CPU方案为2.91 ms（海思数据）。
- **音频**：HiFi3 DSP，官网标称300 MHz（大会展示页写为266 MHz）；降噪、回声消除、四轨混音、低功耗硬件唤醒。
- **显示**：2.5D图形引擎，支持矢量绘制8倍抗锯齿、多图层合成、高斯模糊、JPEG/H.264解码；2-Lane MIPI-DSI或QSPI。
- **软件**：支持LiteOS与OpenHarmony；HiDiTing平台适配OpenHarmony 5.1。
- **接口与封装**：USB 2.0、CAN、UART、I2C、QSPI、SDIO、DVP摄像头；内置TEE；TFBGA 5.9 mm × 7.4 mm；-30℃至+85℃。
- **模组平台**：HiDiTing由Hi3322 SoC、Hi2131 Cat1通信芯片和Hi2871W GNSS定位芯片组成。
- **未给出**：首发终端与供货时间。PSA Certified网站已列有Hi3322V100系列的Level 2认证（证书签发日期写作12/01/2026）。

## Why it matters / what's new (EN)

This is the Hi3322V's first appearance in this knowledge base. It puts SparkLink SLE 2.0 on a chip that also carries display, audio and NPU blocks, at a price HiSilicon states as under US$2. It was presented at the same conference where HiSilicon opened SparkLink Mesh to developers (2026-12-28_nearlink-hisilicon-sparklink-mesh-opened-to-developers); the reports do not say the Hi3322V supports that mesh.

## Why it matters / what's new (ZH)

这是Hi3322V首次进入本知识库。它将星闪SLE 2.0与显示、音频、NPU模块集成在一颗芯片上，海思称价格不到2美元。该芯片与星闪Mesh开放（2026-12-28_nearlink-hisilicon-sparklink-mesh-opened-to-developers）发布于同一场大会；报道并未说明Hi3322V支持该Mesh。

## Images
![HiSilicon conference slide summarising Hi3322V features | 海思大会展示页：Hi3322V功能一览](https://img.ithome.com/newsuploadfiles/2026/12/81fa929d-0f4d-423d-9f34-f3d0c832fea1.png)
![Hi3322V system block diagram | Hi3322V系统框图](https://img.ithome.com/newsuploadfiles/2026/12/2417589e-09ce-45dc-aa7e-3f99b015674f.png)
![HiDiTingV100 solution: Hi3322 with Cat1 and GNSS chips | HiDiTingV100解决方案：Hi3322搭配Cat1与GNSS芯片](https://img.ithome.com/newsuploadfiles/2026/12/8d2c3b9d-ce7e-437e-bd26-51d5632d09e1.png)
