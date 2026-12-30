---
id: 2026-12-30_40c3-qosmo-gsm-baseband-dsp-emulation
date_published: 2026-12-30
date_found: 2026-12-30
type: industry-news
technology: cellular
title_en: "40C3 talk: running a real GSM phone's baseband DSP ROM unmodified in emulation (qosmo)"
title_zh: "40C3 演讲：在仿真环境中原样运行真实 GSM 手机基带 DSP ROM（qosmo）"
url: "https://events.ccc.de/congress/2026/hub/event/40c3-3179-emulating-the-baseband/"
source_quality: full
topics: [GSM, baseband, emulation, OsmocomBB, QEMU, DSP, open-source]
topic_primary: cellular-security
novelty_score: 4
cover: "https://opengraph.githubassets.com/5ca095b5ab93c3ee86714b56fab31ee6b66a26c341c584bd40f243cdef6899e4/bbaranoff/qosmo"
cover_kind: share
---

## Summary (EN)
Bastien Baranoff's talk "Emulating the baseband" (40th Chaos Communication Congress, scheduled 30 December 2026) describes an emulator for the TI Calypso GSM baseband. A Calypso baseband has an ARM processor running the protocol stack, which OsmocomBB has provided as free software since 2010, and a TMS320C54x DSP running the physical layer from an undocumented mask ROM. This project emulates the DSP closely enough to run the original ROM, next to a QEMU Calypso machine running OsmocomBB's unmodified layer 1. This write-up is based on the talk abstract and the project's README, not on the delivered talk.

The talk page says the bench completes attach, SMS in both directions, USSD and a voice call with A5 encryption, with nothing on air. In the 4 October run it reports 33 layer-1 functions handled by the chain, 1 degraded and 1 not handled (frequency hopping, out of scope). The DSP ROM does FCCH detection, SCH decoding, all downlink channel decoding, speech decoding and A5; RACH, FACCH/SACCH on TCH, uplink speech and uplink A5 are still encoded on the host side in the full system. The emulated DSP processes a 4.62 ms TDMA frame in 4.61 ms on a laptop.

The author states the limits: the emulated core passes 150 of TI's 230 worked instruction examples (58 fail and 22 do not assemble yet), so every statement about what the ROM does is conditional on that. Most of the emulator code was written with an AI assistant, and the author says correctness is judged by the unmodified ROM, the unmodified OsmocomBB stack, bit-by-bit comparison of ROM and host encoders, and the end-to-end bench. The ROM dump is not redistributed.

## Summary (ZH)
Bastien Baranoff 的演讲《Emulating the baseband》（第 40 届混沌通信大会，排期为 2026 年 12 月 30 日）介绍了一个 TI Calypso GSM 基带的仿真器。Calypso 基带包含运行协议栈的 ARM 处理器（OsmocomBB 自 2010 年起提供其自由软件实现），以及从无公开文档的掩膜 ROM 运行物理层的 TMS320C54x DSP。该项目对 DSP 的仿真精细到可以运行原始 ROM，与运行 OsmocomBB 原版第 1 层的 QEMU Calypso 机器并行工作。本条目依据演讲摘要和项目 README，而非现场演讲内容。

演讲页面称，该测试台在无任何空口发射的情况下完成了附着、双向短信、USSD 和带 A5 加密的语音呼叫。10 月 4 日的运行报告显示，链路处理了 33 项第 1 层功能，1 项降级，1 项未处理（跳频，不在范围内）。DSP ROM 完成 FCCH 检测、SCH 解码、全部下行信道解码、语音解码和 A5；在完整系统中，RACH、TCH 上的 FACCH/SACCH、上行语音和上行 A5 仍由主机侧编码。仿真 DSP 在笔记本电脑上用 4.61 ms 处理一个 4.62 ms 的 TDMA 帧。

作者说明了局限：仿真内核通过了 TI 230 个指令示例中的 150 个（58 个失败，22 个尚无法汇编），因此所有关于“ROM 做了什么”的论断都以此为前提。仿真器代码大部分借助 AI 助手编写，作者称正确性由原版 ROM、原版 OsmocomBB 协议栈、ROM 与主机编码器逐比特对比以及端到端测试台来判定。ROM 转储不随项目分发。

## Key technical points (EN)
- The ARM firmware can be run under gdb through QEMU, and the DSP has its own shell to stop it, step through the ROM and dump the decoded ARM–DSP shared memory.
- One result the author reports: the ROM hard-codes a 191-sample SB window, which explains the "magic 23" margin marked as a FIXME in OsmocomBB since April 2010.
- The README lists known issues with the external DSP: a bad-frame flag on every speech frame (the ROM reports roughly 3 to 20% bit errors) and occasional loss of signal during a call.
- A gr-gsm based layer 1 is available as an alternative to the DSP ROM path.
- The author says the lab ships as a bootable ISO and Docker images, with srsRAN (4G over ZeroMQ, CS fallback to the 2G core) and a multi-operator SS7 setup.

## Key technical points (ZH)
- ARM 固件可通过 QEMU 在 gdb 下运行；DSP 有独立的命令行，可暂停、在 ROM 中单步执行，并导出解码后的 ARM–DSP 共享内存。
- 作者报告的一项结果：ROM 中写死了 191 个采样的 SB 窗口，这解释了 OsmocomBB 中自 2010 年 4 月起标为 FIXME 的“神秘数字 23”。
- README 列出了外部 DSP 模式下的已知问题：每个语音帧都带坏帧标志（ROM 报告约 3% 至 20% 的比特错误），通话中偶发信号丢失（LOS）。
- 除 DSP ROM 路径外，还可选用基于 gr-gsm 的第 1 层。
- 作者称实验环境以可启动 ISO 和 Docker 镜像发布，含 srsRAN（经 ZeroMQ 的 4G，CS 回落到 2G 核心网）和多运营商 SS7 配置。

## Why it matters / what's new (EN)
The author's case is that 2G is still carried in tunnels, mines, railways (GSM-R) and most fallback paths, while its baseband has stayed a black box; with this setup the DSP can be observed without hardware or a licence and each claim checked against a public ROM dump and public source.

## Why it matters / what's new (ZH)
作者的理由是：2G 仍在隧道、矿山、铁路（GSM-R）和多数回落路径中承载业务，而其基带长期是黑盒；借助该环境，无需硬件和无线电执照即可观察 DSP，并可对照公开的 ROM 转储和公开源码核对每一项论断。

## Images
None.
