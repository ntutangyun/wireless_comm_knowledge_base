---
id: 2026-12-30_40c3-jieli-bluetooth-speaker-reversing
date_published: 2026-12-28
date_found: 2026-12-30
type: industry-news
technology: bluetooth
title_en: "40C3 talk: reverse engineering a cheap JieLi-based Bluetooth speaker, from firmware extraction to custom flashing and its multi-speaker broadcast"
title_zh: "40C3 演讲：逆向一款廉价的杰理芯片蓝牙音箱——从固件提取、自定义刷写到多音箱广播模式"
url: "https://events.ccc.de/congress/2026/hub/event/40c3-3416-the-hitchhikers-guide-to-reversing-cheap-bluetooth-devices/"
source_quality: full
topics: [JieLi, JL701N, firmware-reverse-engineering, Auracast, broadcast-audio, 40C3]
topic_primary: bt-security
topics_secondary: [bt-le-audio]
novelty_score: 3
cover: "https://jielie.appsec.at/figures/kallsup/kallsup_green.png"
cover_kind: figure
---

## Summary (EN)

At the 40th Chaos Communication Congress on 28 December 2026, speakers georg and cluosh (SBA Research) gave the talk "The Hitchhikers Guide to Reversing Cheap Bluetooth Devices" (the published slides are titled "... Cheap Bluetooth Speakers"). The target is the IKEA KALLSUP, a portable 3 W Bluetooth speaker built on a chip from Zhuhai Jie Li Technology (JieLi). The talk abstract names the JL701N; the slides identify the part on the board as JL7016C8, a Bluetooth 5.3 audio SoC with MCU and DSP. According to the authors, these chips seem to be very common in cheap Bluetooth devices, and there is no official documentation for their custom DSP-like architecture. This entry is based on the talk page and the slides; the recording was not reviewed.

The slides report that the authors got the firmware out of the speaker, undid several layers of vendor obfuscation, recovered a memory and peripheral layout, and analysed the code with an existing Ghidra processor module (originally by kagaimiq, improved by Quarkslab) and with function matching against binaries built from the vendor SDK. They also report that flashing modified firmware and sound files works once the vendor's key file is reproduced, which they describe as basically an obfuscation layer.

On the radio side, the slides describe the speaker's multi-speaker mode as similar to Auracast, using the same underlying technologies, but not directly compatible. Speakers connect without an assistant, and broadcasting starts as soon as Bluetooth audio plays on the sending speaker. The authors can capture the broadcast but cannot yet decode it: the codec appears to be a modified variant rather than standard LC3, and reversing it is still in progress.

## Summary (ZH)

2026 年 12 月 28 日，在第 40 届混沌通信大会（40C3）上，演讲者 georg 与 cluosh（SBA Research）作了题为 "The Hitchhikers Guide to Reversing Cheap Bluetooth Devices" 的报告（公开的幻灯片标题为 "... Cheap Bluetooth Speakers"）。分析对象是宜家 KALLSUP：一款 3 W 便携蓝牙音箱，主控来自珠海杰理科技（JieLi）。演讲摘要称芯片为 JL701N；幻灯片将板上器件标识为 JL7016C8，是一颗集成 MCU 与 DSP 的蓝牙 5.3 音频 SoC。作者称这类芯片在廉价蓝牙设备中似乎非常常见，而其定制的类 DSP 架构没有官方文档。本条目依据演讲页面与幻灯片撰写，未查看录像。

幻灯片称，作者从音箱中取出了固件，解开了厂商的多层混淆，还原出内存与外设布局，并借助 现有的 Ghidra 处理器模块（最初由 kagaimiq 编写，Quarkslab 改进）以及与厂商 SDK 编译产物的函数匹配来分析代码。作者还称，复现出厂商的密钥文件后即可成功刷入修改过的固件和提示音；他们认为该密钥机制基本上只是一层混淆。

无线方面，幻灯片称该音箱的多音箱模式与 Auracast 类似、底层技术相同，但不直接兼容。音箱之间无需 assistant 即可连接，发送端音箱一旦播放蓝牙音频，广播随即开始。作者能够抓取该广播，但尚无法解码：所用编解码器似乎是某种修改版而非标准 LC3，相关逆向仍在进行中。

## Key technical points (EN)

- **Chip as listed in the slides**: 32-bit dual-core DSP at 160 MHz, 640 KB SRAM, 1 MB flash, Bluetooth 5.3.
- **Firmware**: a custom file system (JLFS) holding configuration, application and resource data; the vendor SDK is distributed as LLVM IR.
- **Disassembly quality**: using the ROM listing shipped in the SDK as ground truth, the authors report a 10% mismatch with the Ghidra definitions.
- **Multi-speaker mode**: on pairing, a speaker looks for a broadcast named br28_big_soundbox and plays it; no action is needed on the sending speaker.
- **Sniffing**: the slides point to the Zephyr-based Auracast Hackers Toolkit on an nRF52840 dongle.
- **Claim level**: the slides note that IKEA cannot update the speaker over the air and raise exploiting the Bluetooth stack only as a question; they report no Bluetooth stack vulnerability. No vendor response is mentioned.

## Key technical points (ZH)

- **幻灯片列出的芯片参数**：32 位双核 DSP，160 MHz，640 KB SRAM，1 MB flash，蓝牙 5.3。
- **固件**：定制文件系统（JLFS），包含配置、应用程序和资源数据；厂商 SDK 以 LLVM IR 形式分发。
- **反汇编质量**：以 SDK 自带的 ROM 反汇编清单为基准，作者称 Ghidra 指令定义有 10% 不一致。
- **多音箱模式**：配对操作后，音箱搜索名为 br28_big_soundbox 的广播并播放；发送端音箱无需任何操作。
- **抓包**：幻灯片指向运行在 nRF52840 dongle 上、基于 Zephyr 的 Auracast Hackers Toolkit。
- **结论层级**：幻灯片指出宜家无法对该音箱做 OTA 升级，对"能否利用蓝牙协议栈"仅以提问方式提出，未报告任何蓝牙协议栈漏洞；也未提及厂商回应。

## Why it matters / what's new (EN)

It is an independent, hands-on look inside a mass-market Bluetooth audio device whose broadcast mode is, by the authors' account, close to Auracast without being interoperable with it. It is a separate 40C3 talk from the one in 2026-12-29_40c3-fire-tv-alexa-remote-ble-microphone.

## Why it matters / what's new (ZH)

这是对一款大众市场蓝牙音频设备内部的独立实测分析；按作者的说法，其广播模式接近 Auracast 却无法互通。本报告与 2026-12-29_40c3-fire-tv-alexa-remote-ble-microphone 所收录的 40C3 演讲是两场不同的报告。

## Images

![The IKEA KALLSUP speaker analysed in the talk | 演讲分析的宜家 KALLSUP 音箱](https://jielie.appsec.at/figures/kallsup/kallsup_green.png)
