---
id: 2026-12-25_arxiv-rfdiorama-fpga-channel-emulator-live-5g
date_published: 2026-12-24
date_found: 2026-12-25
type: academic-paper
technology: cellular
title_en: "FPGA-Accelerated Channel Emulation for End-to-End Wireless Digital Twins: From Ray-Traced CIRs to Live 5G KPIs"
title_zh: "用于端到端无线数字孪生的 FPGA 加速信道仿真：从射线追踪 CIR 到实时 5G 链路指标（硬件在环）"
url: "https://arxiv.org/abs/2612.41162"
source_quality: full
topics: [5G-NR, digital-twin, channel-emulation, FR2, beam-steering, OpenAirInterface]
topic_primary: 5g-nr
topics_secondary: [6g-vision]
novelty_score: 3
cover: "https://arxiv.org/html/2612.41162v1/fig1.png"
cover_kind: figure
---

## Summary (EN)
Iye and co-authors (Kozo Keikaku Engineering and Tokyo University of Science, arXiv 24 Dec 2026; submitted to the IEEE) built a hardware-in-the-loop wireless digital twin that replays ray-traced channels on a live 5G link without modifying base station or UE software. Their external emulator, RFDiorama, uses an FPGA on a USRP X410 to convolve uplink and downlink signals with time-varying channel impulse responses (CIRs), shortening the CIR update interval from the 100 ms of their earlier CPU-based platform to 200 µs.

The case study is a bus blocking the direct path to a vehicle at Shibuya Scramble Crossing in Tokyo. The network uses an OpenAirInterface gNB with 100 MHz SISO links; FR1 (band n77) uses a commercial UE module, while FR2 (band n257, about 28 GHz) is modelled by ray tracing and carried through the emulator at a 2.65 GHz intermediate frequency to an OAI UE. Each configuration was replayed ten times. The channel is emulated, not measured over the air.

In FR2 the modelled path gain fell more than 20 dB below its pre-blockage level for about 1 s with both beam steering strategies. When the beam followed the vehicle's position, the gNB reported 7 to 10 s without a synchronized UE in every replay; with an idealized strongest-path steering, only two replays showed a loss of synchronization of at least 3 s.

## Summary (ZH)
Iye 等人（构造计画研究所与东京理科大学，arXiv 2026 年 12 月 24 日；已投稿 IEEE）搭建了硬件在环无线数字孪生：在不修改基站和终端软件的情况下，把射线追踪得到的信道回放到实时 5G 链路上。其外置仿真器 RFDiorama 用 USRP X410 上的 FPGA 将上下行信号与时变信道冲激响应（CIR）做卷积，CIR 更新间隔从其早期基于 CPU 平台的 100 ms 缩短到 200 µs。

案例是东京涩谷十字路口一辆公交车遮挡到某车辆的直射径。网络使用 OpenAirInterface gNB 和 100 MHz SISO 链路；FR1（n77 频段）使用商用终端模组，FR2（n257 频段，约 28 GHz）由射线追踪建模，波形在 2.65 GHz 中频上经仿真器送到 OAI UE。每种配置回放十次。信道为仿真回放，并非空口实测。

在 FR2 中，两种波束指向策略下建模路径增益都比遮挡前低 20 dB 以上，持续约 1 秒。波束跟随车辆位置时，gNB 在每次回放中都报告 7 至 10 秒没有同步终端；采用理想化的最强径指向时，只有两次回放出现不少于 3 秒的失步。

## Key technical points (EN)
- The FPGA design supports bidirectional 2x2 MIMO with 24 complex taps per link (eight directional links, verified); the live tests used one gNB and one UE in SISO.
- 24 of 376 delay taps are kept, retaining 99.2% of CIR energy in FR1 and 99.7% in FR2.
- With strongest-path steering, at 19 s median RSRP was within 1 dB of its pre-blockage level while the median downlink rate was about one tenth of its earlier 106 Mb/s.
- In FR1 the peak drop was about 23 dB with 0.29 s below the 20 dB threshold; the fade was barely visible in one-second RSRP reports.
- The authors note limits: precomputed CIRs, one gNB and one UE, one-second KPI reports, and no additional protocol traces to diagnose radio link failure.

## Key technical points (ZH)
- FPGA 设计支持双向 2x2 MIMO、每条链路 24 个复数抽头（八条定向链路均已验证）；实时测试使用单 gNB、单终端的 SISO。
- 从 376 个时延抽头中保留 24 个，FR1 保留 99.2% 的 CIR 能量，FR2 保留 99.7%。
- 最强径指向下，第 19 秒时 RSRP 中位数与遮挡前相差不到 1 dB，而下行速率中位数仅约为此前 106 Mb/s 的十分之一。
- FR1 中峰值下降约 23 dB，低于 20 dB 门限的时间为 0.29 秒；该衰落在每秒一次的 RSRP 报告中几乎看不出来。
- 作者指出的局限：CIR 预先计算、单 gNB 单终端、指标每秒上报一次，且缺少用于诊断无线链路失败的协议跟踪。

## Why it matters / what's new (EN)
The authors' point is that received power alone can overstate link recovery: the data rate stayed low after RSRP had returned. They suggest comparing beam steering strategies by how often synchronization is lost and how long the rate stays below a service's minimum.

## Why it matters / what's new (ZH)
作者的要点是：仅看接收功率会高估链路恢复程度——RSRP 已恢复时数据速率仍然很低。他们建议用失步次数以及速率低于业务下限的持续时间来比较波束指向策略。

## Images
![Replaying a simulated traffic event on physical radios before a field trial | 外场试验前在实体无线设备上回放仿真交通事件](https://arxiv.org/html/2612.41162v1/fig1.png)
![Emulation architecture with scenario generator, FPGA channel emulator and 5G network | 场景生成器、FPGA 信道仿真器与 5G 网络的整体架构](https://arxiv.org/html/2612.41162v1/fig2.png)
