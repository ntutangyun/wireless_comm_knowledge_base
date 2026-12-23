---
id: 2026-12-23_arxiv-rfsoc-ue-open-source-self-contained-5g-ue
date_published: 2026-12-20
date_found: 2026-12-23
technology: cellular
type: academic-paper
title_en: "RFSoC-UE: An Open-Source Self-Contained 5G UE"
title_zh: "RFSoC-UE：开源的单板自包含 5G 用户终端"
url: "https://arxiv.org/abs/2612.33688"
source_quality: full
topics: [5G NR, UE, RFSoC, FPGA, OpenAirInterface, O-RAN, testbed]
topic_primary: 5g-nr
topics_secondary: [open-ran]
novelty_score: 4
cover: "https://arxiv.org/html/2612.33688v1/RFSoC-UE_v10.0_Fig6b.png"
cover_kind: figure
---

## Summary (EN)

The author presents RFSoC-UE, a 5G New Radio user equipment that puts the radio transceiver, downlink and uplink baseband processing, the OpenAirInterface (OAI) protocol stack and IP applications on a single RFSoC 4×2 board, with no external baseband computer. The motivation given is that experimental research often needs programmability at both ends of the radio link, while commercial UEs offer little access to their PHY and MAC, and host-based software UEs must stream I/Q samples to a computer continuously.

Processing is split across the chip according to computational load, timing and programmability: streaming PHY and time-critical MAC operations in the programmable logic, downlink job dispatch in bare-metal firmware on the Arm Cortex-R5F cores, and MAC policies and upper layers in OAI on the Cortex-A53 cores under Linux. The paper also describes an AI-assisted development pipeline in which an AI coding agent implements selected PHY and MAC functions in hardware, with OAI kept as an executable reference for verification. The design supports 40 and 100 MHz channels in band n78 with the same FPGA bitstream, one transmit and one receive chain and one spatial layer.

The evaluation uses a standalone 5G network with an OAI central unit, a modified OAI distributed unit and a commercial Benetel O-RAN radio unit, with antennas inside a Faraday cage and an external 10 MHz reference. At 40 MHz, mean single-layer TCP throughput is 132.9 Mbit/s downlink and 26.2 Mbit/s uplink, against 124.8 and 25.9 Mbit/s for a commercial smartphone. At 100 MHz it is 184.3 and 56.4 Mbit/s, against 260.3 and 66.2 Mbit/s for the phone, which had receive diversity and received about 19 dB more power. Mean idle round-trip time at 40 MHz is 21.7 ms, against 20.9 ms for the phone and 27.5 ms for an OAI UE on a USRP X300. The X300-based OAI UE averaged 102.3/18.6 Mbit/s (downlink/uplink) at 40 MHz and 251.7/22.9 Mbit/s at 100 MHz, so at 100 MHz it was faster than RFSoC-UE on the downlink and slower on the uplink.

## Summary (ZH)

作者提出 RFSoC-UE：一种 5G NR 用户终端，把射频收发机、下行与上行基带处理、OpenAirInterface（OAI）协议栈以及 IP 应用全部放在一块 RFSoC 4×2 板卡上，无需外部基带计算机。文中给出的动机是：实验研究常需要无线链路两端都可编程，而商用终端几乎不开放 PHY 与 MAC，基于主机的软件终端又必须持续向计算机传输 I/Q 采样。

处理任务按计算量、时序要求和可编程需求在芯片内划分：流式 PHY 与时间关键的 MAC 操作放在可编程逻辑中；下行任务分派由 Arm Cortex-R5F 核上的裸机固件完成；MAC 策略和高层协议由 Cortex-A53 核上 Linux 中的 OAI 承担。论文还描述了一条 AI 辅助开发流程：由 AI 编码智能体把部分 PHY 和 MAC 功能实现为硬件，并以 OAI 作为可执行参考进行验证。该设计用同一 FPGA 比特流支持 n78 频段的 40 与 100 MHz 信道，单发单收、单空间层。

评估在一个 5G 独立组网中进行：OAI CU、修改过的 OAI DU 和商用 Benetel O-RAN 射频单元，天线置于法拉第笼内，并使用外部 10 MHz 参考。40 MHz 下，单层 TCP 平均吞吐为下行 132.9 Mbit/s、上行 26.2 Mbit/s，商用智能手机为 124.8 与 25.9 Mbit/s。100 MHz 下为 184.3 与 56.4 Mbit/s，手机为 260.3 与 66.2 Mbit/s；手机具有接收分集，且接收功率高约 19 dB。40 MHz 下平均空闲往返时延为 21.7 ms，手机为 20.9 ms，基于 USRP X300 的 OAI 终端为 27.5 ms。基于 X300 的 OAI 终端在 40 MHz 下平均为 102.3/18.6 Mbit/s（下行/上行），在 100 MHz 下为 251.7/22.9 Mbit/s，即 100 MHz 时下行高于 RFSoC-UE、上行低于 RFSoC-UE。

## Key technical points (EN)

- Single RFSoC 4×2 (XCZU48DR) board; standalone 5G NR, n78 TDD, 30 kHz SCS; 40 MHz (106 PRBs) and 100 MHz (273 PRBs).
- Downlink: blind PDCCH decoding, up to 256-QAM, HARQ soft combining, two LDPC decoders; uplink: MAC PDU assembly in hardware, up to 64-QAM.
- FPGA use: 262,182 LUTs (61.65%), 92.60% of CLBs occupied.
- In a 900 s acceptance run, two of 628,691 grants arrived late and were rejected; the other 628,689 gave results identical to OAI.
- With 200 Mbit/s offered downlink at 100 MHz for 600 s, goodput was 199.94 Mbit/s against 177.84 Mbit/s for the phone; the author notes that socket buffer sizes differed between receivers.
- Under TCP download at 100 MHz, mean RTT was 73.9 ms, nearly twice that of either baseline.
- Stated limits: one spatial layer, external 10 MHz reference, a stationary single-cell Faraday-cage setup, other gNB implementations untested.
- Source code released at github.com/int-lab/rfsoc-ue-public.

## Key technical points (ZH)

- 单块 RFSoC 4×2（XCZU48DR）板卡；5G NR 独立组网，n78 TDD，30 kHz 子载波间隔；40 MHz（106 PRB）与 100 MHz（273 PRB）。
- 下行：PDCCH 盲解码、最高 256-QAM、HARQ 软合并、两个 LDPC 译码器；上行：硬件组装 MAC PDU、最高 64-QAM。
- FPGA 占用：262,182 个 LUT（61.65%），CLB 占用 92.60%。
- 900 秒验收运行中，628,691 个授权里有两个迟到被拒绝；其余 628,689 个的结果与 OAI 完全一致。
- 100 MHz 下持续 600 秒、下行注入 200 Mbit/s 时，有效吞吐为 199.94 Mbit/s，手机为 177.84 Mbit/s；作者指出各接收端的套接字缓冲区大小不同。
- 100 MHz TCP 下载期间平均 RTT 为 73.9 ms，接近两个基线的两倍。
- 文中列出的局限：单空间层、依赖外部 10 MHz 参考、静止的单小区法拉第笼环境、未与其他 gNB 实现测试。
- 源码发布于 github.com/int-lab/rfsoc-ue-public。

## Why it matters / what's new (EN)

The paper reports an open, board-level 5G UE whose protocol stack can be modified in software while the time-critical lower layers run in FPGA logic, with released source code and over-the-air measurements against a commercial smartphone. It gives the KB a UE-side experimental platform built on OAI.

## Why it matters / what's new (ZH)

论文报告了一个开放的板级 5G 终端：协议栈可在软件中修改，时间关键的底层在 FPGA 逻辑中运行，并公开源码、给出与商用手机对比的空口实测。它为知识库补充了一个基于 OAI 的终端侧实验平台。

## Images
![Over-the-air testbed: RFSoC 4x2 board beside the radio unit and Faraday cage | 空口测试床：RFSoC 4x2 板卡与射频单元、法拉第笼](https://arxiv.org/html/2612.33688v1/RFSoC-UE_v10.0_Fig6b.png)
