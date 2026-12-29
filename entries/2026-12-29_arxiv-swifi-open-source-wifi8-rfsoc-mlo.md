---
id: 2026-12-29_arxiv-swifi-open-source-wifi8-rfsoc-mlo
date_published: 2026-12-28
date_found: 2026-12-29
type: academic-paper
technology: wifi
title_en: "SWiFi: An Open-Source Wi-Fi 8 System Compiled with Siderix"
title_zh: "SWiFi：用 Siderix 编译生成的开源 Wi-Fi 8 系统"
url: "https://arxiv.org/abs/2612.44380"
source_quality: full
topics: [Wi-Fi 8, 802.11bn, Wi-Fi 7, MLO, FPGA, RFSoC, open-source, 802.11bf, WPA3]
topic_primary: wifi8-uhr
topics_secondary: [mlo, sensing-csi]
novelty_score: 4
cover: "https://arxiv.org/html/2612.44380v1/teaser.png"
cover_kind: figure
---

## Summary (EN)
Wuqiong Zhao and Xinyu Zhang (University of California San Diego; arXiv cs.NI, submitted 28 Dec 2026) present SWiFi, an open-source standalone dual-band multi-link operation (MLO) Wi-Fi 8 system on a single AMD RFSoC 4x2 board with an external direct-RF front-end. It is built with Siderix, which the authors describe as an automated software-to-hardware compilation and verification framework: the FPGA fabric (IEEE 802.11a/b/g/n/ax/be and P802.11bn PHYs, low-MAC, a 100 GbE data plane that bypasses the CPU, inline WPA3 encryption and 802.11bf channel state information export) is compiled from one executable Rust specification without hand-written protocol RTL. ARM Linux runs the high-MAC, control and sensing processing.

The Wi-Fi 8 parts have a stated verification level. The paper lists P802.11bn UHR as verified by RTL co-simulation plus 802.11be-compatible over-the-air operation; the live tests use an unmodified commercial Wi-Fi 7 smartphone (OnePlus 13) inside an RF anechoic chamber. The design includes table-driven support for distributed RU, enhanced long range, non-primary channel access, coordinated spatial reuse power backoff and packet duplication across links (UHR-DUP).

Reported over-the-air results at 160 MHz, one spatial stream, with WPA3: 1125.6 Mb/s UDP and 667.3 Mb/s TCP downlink; uplink UDP reaches 439.2 Mb/s on an open network and 365.8 Mb/s with WPA3. In a dual-band 80+20 MHz test, striping across both links adds 20.7% TCP throughput in line of sight and 67.3% in the non-line-of-sight setting. Under a controlled 5 GHz fade at 70 Mb/s UDP, a single 5 GHz link blacks out for 2.4 s, Wi-Fi 7 reactive steering shows a 0.4 s failover gap, and UHR-DUP shows no blackout with 1.2% total loss. Loaded round-trip time at 800 Mb/s UDP is 3.15 ms median and 7.05 ms p99.

The authors release hardware artifacts, build flows and system software at github.com/siderix/swifi.

## Summary (ZH)
Wuqiong Zhao 与 Xinyu Zhang（加州大学圣迭戈分校；arXiv cs.NI，2026 年 12 月 28 日提交）提出 SWiFi：一个开源、独立运行的双频多链路（MLO）Wi-Fi 8 系统，部署在单块 AMD RFSoC 4x2 板卡上，外接直接射频前端。系统用 Siderix 构建，作者称其为软件到硬件的自动编译与验证框架：FPGA 逻辑部分（IEEE 802.11a/b/g/n/ax/be 与 P802.11bn PHY、低层 MAC、绕过 CPU 的 100 GbE 数据面、内联 WPA3 加密、802.11bf 信道状态信息导出）由一份可执行的 Rust 规格编译得到，不手写协议 RTL。高层 MAC、控制与感知处理运行在 ARM Linux 上。

Wi-Fi 8 部分的验证程度论文有明确说明：P802.11bn UHR 通过 RTL 协同仿真以及与 802.11be 兼容的空口运行来验证；实测使用未改动的商用 Wi-Fi 7 手机（OnePlus 13），在射频暗室内进行。设计以查表方式支持分布式 RU、增强长距离、非主信道接入、协调空间复用功率回退以及跨链路分组复制（UHR-DUP）。

论文报告的 160 MHz、单空间流、WPA3 空口结果：下行 UDP 1125.6 Mb/s、TCP 667.3 Mb/s；上行 UDP 在开放网络下为 439.2 Mb/s，WPA3 下为 365.8 Mb/s。双频 80+20 MHz 测试中，双链路条带化在视距下使 TCP 吞吐提升 20.7%，在非视距设置下提升 67.3%。在 70 Mb/s UDP、5 GHz 受控衰落条件下，单条 5 GHz 链路中断 2.4 s，Wi-Fi 7 反应式引导出现 0.4 s 的切换空档，UHR-DUP 无中断、总丢包 1.2%。800 Mb/s UDP 负载下往返时延中位数 3.15 ms、p99 为 7.05 ms。

作者在 github.com/siderix/swifi 公开硬件产物、构建流程与系统软件。

## Key technical points (EN)
- One RFSoC (xczu48dr): Link 0 on 5 GHz at 20-160 MHz; Link 1 on 2.4 GHz (20-40 MHz) or 5 GHz (20-80 MHz), plus an 802.11b DSSS receiver.
- Microsecond-critical processing, medium access, encryption and bulk forwarding run in FPGA logic; the control plane is a single user-space Rust binary on ARM Linux.
- Post-route on the full SoC: 62.8% of LUTs, 38.6% of DSP slices, timing closed at 250 MHz.
- MLO policies in hardware: steer, stripe (STR) and UHR-DUP mirroring over one shared 256-bit BlockAck scoreboard.
- CSI export is lower priority than data reception: when the host falls behind, hardware drops CSI snapshots instead of stalling; 1.36 million snapshots were exported with zero datapath stalls.
- The authors report that Google Gemini, Claude Code and ChatGPT Codex were used in the development and verification flow alongside Siderix.

## Key technical points (ZH)
- 单颗 RFSoC（xczu48dr）：链路 0 为 5 GHz、20-160 MHz；链路 1 为 2.4 GHz（20-40 MHz）或 5 GHz（20-80 MHz），并带一个 802.11b DSSS 接收机。
- 微秒级处理、信道接入、加密与大流量转发在 FPGA 逻辑中完成；控制面是运行在 ARM Linux 上的单个用户态 Rust 程序。
- 整个 SoC 布局布线后：LUT 占用 62.8%，DSP 占用 38.6%，250 MHz 时序收敛。
- 硬件实现的 MLO 策略：引导、条带化（STR）与 UHR-DUP 镜像，共用一个 256 位 BlockAck 记分板。
- CSI 导出优先级低于数据接收：主机处理不及时，硬件丢弃 CSI 快照而不阻塞数据通路；导出 136 万个快照期间数据通路零停顿。
- 作者说明，开发与验证流程中在 Siderix 之外还使用了 Google Gemini、Claude Code 和 ChatGPT Codex。

## Why it matters / what's new (EN)
The paper positions SWiFi against existing open platforms: host-based SDRs cannot meet the 16 µs SIFS deadline at wideband Wi-Fi 7/8 rates, and it describes FPGA testbeds such as OpenWiFi and WARP as confined to 802.11a/g/n. It reports porting OpenWiFi to the same board and comparing the two at 20 MHz with the same handset. The same authors' 5G radio unit built with Siderix is in this KB as `2026-12-09_arxiv-soru-open-source-5g-o-ru-rfsoc-rust-siderix-conformance-670mbps`.

## Why it matters / what's new (ZH)
论文对现有开放平台的定位是：基于主机的 SDR 无法在宽带 Wi-Fi 7/8 速率下满足 16 µs 的 SIFS 时限；OpenWiFi、WARP 等 FPGA 测试床仍限于 802.11a/g/n。作者称已将 OpenWiFi 移植到同一板卡上，并用同一手机做 20 MHz 对比测试。同一组作者用 Siderix 构建的 5G 射频单元已收录于本知识库：`2026-12-09_arxiv-soru-open-source-5g-o-ru-rfsoc-rust-siderix-conformance-670mbps`。

## Images
![SWiFi overview: web dashboard, hardware prototype and headline capabilities (Figure 1 of the paper) | SWiFi 总览：网页控制台、硬件原型与主要能力（论文图 1）](https://arxiv.org/html/2612.44380v1/teaser.png)
