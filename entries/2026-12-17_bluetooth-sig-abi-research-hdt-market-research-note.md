---
id: 2026-12-17_bluetooth-sig-abi-research-hdt-market-research-note
date_published: 2026-12-16
date_found: 2026-12-17
type: industry-news
technology: bluetooth
title_en: "Bluetooth SIG publishes ABI Research market note on High Data Throughput (HDT): five PHY rates, shipment forecasts and use-case outlook"
title_zh: "蓝牙技术联盟发布 ABI Research 关于高数据吞吐（HDT）的市场研究简报：五档 PHY 速率、出货预测与用例展望"
url: "https://www.bluetooth.com/bluetooth-resources/hdt-mrn/"
source_quality: full
topics: [BLE, HDT, Core-7.0, market-forecast, LE-Audio, lossless-audio, smart-glasses, edge-AI, industrial-IoT]
topic_primary: bt-le
topics_secondary: [bt-le-audio]
novelty_score: 2
cover: "https://www.bluetooth.com/wp-content/uploads/2026/12/HDT_MRN_SocialCards_1200x628.png"
cover_kind: share
---

## Summary (EN)

On 16 December 2026 the Bluetooth SIG posted a 14-page "Market Research Note" on High Data Throughput (HDT), authored by Andrew Zignani, senior research director at ABI Research (PDF linked from the SIG resources page). Sections are: executive summary, market context, what high data throughput brings to Bluetooth technology, key use cases, and why HDT is the new foundation. The note describes HDT as introduced in Bluetooth Core 7.0, as a new LE PHY (after LE 1M, LE 2M/Coded and the Core 6.0 2BT PHY for Channel Sounding) with higher-order modulation, forward error correction and puncturing, plus new packet formats and link-layer updates for adaptive modulation and link adaptation.

Technical statements in the note: HDT supports five bitrates, with 2, 3 and 4 Mbps mandatory and 6 and 7.5 Mbps optional, described as nearly 4x the 2 Mbps LE 2M maximum; selecting among rates according to conditions is presented as a reliability mechanism; the note gives an illustrative firmware update shortening from 20 seconds to 5 seconds. It says HDT does not currently define a new lossless audio codec, that SIG work on one is ongoing, and that completion is expected sometime in 2027.

Market figures attributed to ABI Research: Bluetooth LE devices projected at over 5.6 billion annual shipments in 2026, rising to nearly nine billion by 2031; LE-only devices growing fastest (22 percent CAGR 2026-2031, over 5.7 billion annual shipments by 2031); installed base of Bluetooth devices nearly 26 billion by 2031; by 2031 over 813 million headsets, 136 million speakers, 138 million voice-control front ends and 37 million hearing aids shipping annually; commercial building automation and security devices at 218 million annual shipments and asset management / location services at 550 million (24 percent CAGR 2026-2030) by 2030; Bluetooth smart glasses over 78 million annual shipments by 2031 (41 percent CAGR 2026-2031).

Use-case sections cover enhanced wireless audio (lossless, high-resolution, multi-channel, spatial), commercial and industrial IoT (faster sensor data collection, image transfer for retail shelf cameras and signage, conceptual cable removal for robotics), smart glasses and personal AI devices (offloading compute and inference to smartphones), everyday IoT (wearables, firmware updates, peripherals), and a closing section on edge AI. Several statements are qualified in the note as conceptual or hard to predict (adoption timing and scale per market).

## Summary (ZH)

2026 年 12 月 16 日，蓝牙技术联盟发布了一份 14 页的“市场研究简报”，主题为高数据吞吐（HDT），作者为 ABI Research 高级研究总监 Andrew Zignani（PDF 链接见联盟资源页）。章节包括：执行摘要、市场背景、高数据吞吐为蓝牙带来什么、主要用例，以及为何 HDT 是新的基础。简报称 HDT 随蓝牙 Core 7.0 引入，是一种新的 LE PHY（此前有 LE 1M、LE 2M/Coded，以及 Core 6.0 面向信道探测的 2BT PHY），采用更高阶调制、前向纠错与打孔，并配以新的数据包格式和链路层更新，支持自适应调制与链路自适应。

简报中的技术表述：HDT 支持五档比特率，其中 2、3、4 Mbps 为必选，6 与 7.5 Mbps 为可选，称接近 LE 2M 最高 2 Mbps 的 4 倍；按环境条件选择速率被作为可靠性机制介绍；并举例说明固件升级可由 20 秒缩短到 5 秒。简报称 HDT 目前尚未定义新的无损音频编解码器，联盟正在开展相关工作，预计 2027 年内完成。

归于 ABI Research 的市场数据：蓝牙 LE 设备 2026 年年出货量预计超过 56 亿，到 2031 年接近 90 亿；纯 LE 设备增长最快（2026-2031 年复合增长率 22%，2031 年年出货量超过 57 亿）；蓝牙设备安装基数到 2031 年接近 260 亿；2031 年每年出货超过 8.13 亿副耳机、1.36 亿台音箱、1.38 亿个语音控制前端和 3700 万台助听器；到 2030 年，商用楼宇自动化与安防设备年出货 2.18 亿，资产管理与定位服务设备年出货 5.5 亿（2026-2030 年复合增长率 24%）；到 2031 年蓝牙智能眼镜年出货超过 7800 万台（2026-2031 年复合增长率 41%）。

用例章节涵盖增强型无线音频（无损、高解析度、多声道、空间音频）、商用与工业物联网（更快的传感器数据采集、零售货架相机与电子标牌的图像传输、机器人领域的概念性去线缆）、智能眼镜与个人 AI 设备（将计算与推理卸载到智能手机）、日常物联网（可穿戴、固件升级、外设），以及关于边缘 AI 的结尾章节。简报中若干表述被注明为概念性，或各市场的采纳时间与规模难以预测。

## Key technical points (EN)

- **Author / format**: ABI Research (Andrew Zignani) market note, published by the SIG, 16 December 2026, 14 pages; marketing-grade analysis, not a specification.
- **HDT rates**: five bitrates; 2, 3, 4 Mbps mandatory; 6, 7.5 Mbps optional; "nearly 4x" LE 2M maximum.
- **Mechanisms named**: higher-order modulation with FEC and puncturing; new packet formats; link-layer adaptive modulation and link adaptation; multiple payloads per packet for some formats.
- **Audio**: no new lossless codec defined in HDT yet; SIG work ongoing, completion expected sometime in 2027.
- **Forecasts (ABI Research)**: BLE over 5.6B shipments in 2026 to nearly 9B in 2031; smart glasses over 78M by 2031 (41% CAGR); headsets 813M, speakers 136M, hearing aids 37M by 2031.
- **Compute offload framing**: the note discusses offloading compute and inference from smart glasses and similar devices to phones, which needs faster, more efficient links.

## Key technical points (ZH)

- **作者/形式**：ABI Research（Andrew Zignani）撰写的市场简报，由联盟发布，2026 年 12 月 16 日，共 14 页；属宣传性分析，并非规范文本。
- **HDT 速率**：五档比特率；2、3、4 Mbps 必选；6、7.5 Mbps 可选；约为 LE 2M 最高速率的“近 4 倍”。
- **提及的机制**：高阶调制配合 FEC 与打孔；新数据包格式；链路层自适应调制与链路自适应；部分格式可在一个数据包中承载多个负载。
- **音频**：HDT 尚未定义新的无损编解码器；联盟相关工作进行中，预计 2027 年内完成。
- **预测（ABI Research）**：BLE 出货 2026 年超过 56 亿，2031 年接近 90 亿；2031 年智能眼镜超过 7800 万台（复合增长率 41%）；耳机 8.13 亿、音箱 1.36 亿、助听器 3700 万。
- **算力卸载表述**：简报讨论将智能眼镜等设备的计算与推理卸载到手机，需要更快、更高效的链路。

## Why it matters / what's new (EN)

Adds a market-sizing view of HDT to the KB (the earlier HDT entries cover the adoption announcement, the draft spec, prototype silicon and calculated throughput). The PHY-level statements restate what the SIG and trade press had already reported; the new content is the ABI Research forecasts and the use-case framing. The forecasts are third-party projections relayed by the SIG and the note itself marks several use cases as conceptual.

## Why it matters / what's new (ZH)

这是知识库中提供 HDT 市场规模视角的材料（此前的 HDT 条目涵盖采纳公告、草案规范、原型芯片和理论吞吐计算）。其中 PHY 层表述与联盟及行业媒体此前报道一致；新增内容为 ABI Research 的预测与用例框架。预测为第三方推算并由联盟转发，简报本身也将若干用例标注为概念性。

## Images
None.
