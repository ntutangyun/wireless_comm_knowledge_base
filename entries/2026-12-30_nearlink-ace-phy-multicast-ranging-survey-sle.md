---
id: 2026-12-30_nearlink-ace-phy-multicast-ranging-survey-sle
date_published: 2026-12-21
date_found: 2026-12-30
type: academic-paper
technology: nearlink
title_en: "Key Physical-Layer Technologies for Low-Power Short-Range Wireless Communications (Applied and Computational Engineering)"
title_zh: "低功耗短距无线通信的关键物理层技术（Applied and Computational Engineering）"
url: "https://doi.org/10.54254/2755-2721/2027.40386"
source_quality: full
topics: [SparkLink Low Energy, BLE, ZigBee, UWB, physical layer, NACK-only multicast, ISAC, reference sequences]
topic_primary: nearlink-sle
topics_secondary: []
novelty_score: 1
cover: "assets/2026-12-30_nearlink-ace-phy-multicast-ranging-survey-sle/fig1.png"
cover_kind: figure
---

## Summary (EN)

Xiongjie Lin (Wuhan Textile University) published this paper online on 21 December 2026 in Applied and Computational Engineering (EWA Publishing, vol. 296, pages 161-173). It reviews the physical layer of four low-power short-range technologies, BLE, ZigBee, SparkLink SLE and UWB, along two lines: reliable multicast transmission, and physical-layer sensing measurement. The author describes the comparison as qualitative and semi-quantitative.

For multicast, the paper analyses NACK-only feedback, in which a receiver stays silent when decoding succeeds and sends a NACK on group-common uplink resources when it fails, with the retransmission window bounded below by the sum of propagation, decoding and NACK transmission delays. For measurement, it compares dedicated measurement frames with reused synchronization frames, and m-sequences with Zadoff-Chu (ZC) sequences.

The author concludes that NACK-only feedback removes most of the uplink load of large-scale multicast, at the price of NACK loss and no identification of which node failed; that dedicated frames are more accurate at the cost of extra time slots; and that m-sequences suit single-carrier systems while ZC sequences suit OFDM multi-carrier systems. The paper states that SparkLink SLE, which it describes as supporting both NACK-only multicast retransmission and dedicated sensing measurement frames at the physical layer, starts from an advantageous position for integrated sensing and communication in industrial IoT. The paper presents no simulation or measurement results of its own.

## Summary (ZH)

武汉纺织大学的 Xiongjie Lin 于 2026 年 12 月 21 日在 Applied and Computational Engineering（EWA Publishing，第 296 卷，第 161-173 页）在线发表本文。论文综述了四种低功耗短距技术（BLE、ZigBee、星闪 SLE 与 UWB）的物理层，主线有二：可靠组播传输与物理层感知测量。作者称所做比较为定性和半定量比较。

组播方面，论文分析了仅 NACK（NACK-only）反馈：接收节点译码成功时保持静默，译码失败时在组公共上行资源上发送 NACK；重传窗口的下限为传播时延、译码时延与 NACK 传输时延之和。测量方面，论文比较了专用测量帧与复用同步帧，以及 m 序列与 Zadoff-Chu（ZC）序列。

作者的结论是：仅 NACK 反馈消除了大规模组播中的大部分上行负载，代价是存在 NACK 丢失且无法识别失败节点；专用帧精度更高，但需额外时隙；m 序列适合单载波系统，ZC 序列适合 OFDM 多载波系统。论文称星闪 SLE 在物理层同时支持仅 NACK 组播重传和专用感知测量帧，因而在工业物联网通感一体场景中处于有利的起点。论文没有给出作者自己的仿真或实测结果。

## Key technical points (EN)

- The paper's table gives: BLE, 2.4 GHz, GFSK, 2 MHz; ZigBee, 2.4 GHz / 915 MHz / 868 MHz, O-QPSK, 0.3 / 1 / 2 MHz; SparkLink SLE, 2.4 GHz, GFSK / OFDM, selectable 1 / 2 / 4 MHz with built-in ISAC reference signals; UWB, 3.1-10.6 GHz, pulse modulation, no less than 500 MHz.
- The paper states that SparkLink SLE uses single-carrier transmission with Polar coding and reaches peak rates of 12 Mbps, and elsewhere that it can run in either GFSK single-carrier or OFDM multi-carrier mode.
- Multicast timing: the paper contrasts BLE's asynchronous advertising-event mechanism with SparkLink SLE's global time synchronization and scheduled multicast, retransmission and feedback instants; the stated cost is more synchronization overhead and tighter clock accuracy.
- Proposed design choices: NACK-only by default, with hybrid ACK/NACK restored by an upper-layer command for small-scale high-reliability control; reuse of synchronization sequences in steady state, switching to a dedicated long-sequence measurement frame on target motion, SNR degradation or a high-accuracy positioning demand.
- Reference sequences: ZC as the default, with an optional m-sequence interface for very low-computing-power terminals.
- Stated future work: coarse identification of the failed node through NACK coding and collision detection; a native ISAC multiplexing waveform; complexity-scalable sequence processing; adaptive choice of feedback mode, frame mode, sequence length and bandwidth.

## Key technical points (ZH)

- 论文表格给出：BLE，2.4 GHz，GFSK，2 MHz；ZigBee，2.4 GHz / 915 MHz / 868 MHz，O-QPSK，0.3 / 1 / 2 MHz；星闪 SLE，2.4 GHz，GFSK / OFDM，带宽可选 1 / 2 / 4 MHz，内置通感一体参考信号；UWB，3.1-10.6 GHz，脉冲调制，带宽不低于 500 MHz。
- 论文称星闪 SLE 采用单载波传输与 Polar 信道编码，峰值速率可达 12 Mbps；另一处又称其可工作于 GFSK 单载波或 OFDM 多载波模式。
- 组播时序：论文对比了 BLE 的异步广播事件机制与星闪 SLE 的全局时间同步、按时序表安排组播、重传和反馈时刻；所述代价是同步维护开销增加、节点时钟精度要求更高。
- 建议的设计选择：默认采用仅 NACK 反馈，小规模高可靠控制场景由高层指令恢复混合 ACK/NACK；稳态下复用同步序列，当检测到目标运动、信噪比下降或出现高精度定位需求时启用长训练序列的专用测量帧。
- 参考序列：默认用 ZC 序列，为极低算力的低成本终端保留可选的 m 序列接口。
- 作者列出的后续方向：通过 NACK 区分编码与碰撞检测粗略识别失败节点；原生通感复用波形；复杂度可伸缩的序列处理；反馈模式、帧模式、序列长度与带宽的自适应决策。

## Why it matters / what's new (EN)

It is a secondary analysis that places SparkLink SLE beside BLE, ZigBee and UWB on multicast feedback and measurement design. It appears in the same journal volume as the paper in KB entry 2026-12-17_nearlink-ace-short-range-phy-signal-processing-sle-ble-zigbee-uwb-nack-only (a different author, published 15 December), which covers the same four technologies and NACK-only multicast.

## Why it matters / what's new (ZH)

这是一篇二手分析性论文，从组播反馈与测量设计两方面把星闪 SLE 与 BLE、ZigBee、UWB 放在一起讨论。它与知识库条目 2026-12-17_nearlink-ace-short-range-phy-signal-processing-sle-ble-zigbee-uwb-nack-only 所收论文刊于同一期刊卷次（作者不同，该文发表于 12 月 15 日），两者都涉及这四种技术与仅 NACK 组播。

## Images
![Fig. 1 of the paper: physical-layer architecture with communication and sensing branches (CC BY 4.0) | 论文图1：含通信与感知两条支路的物理层架构（CC BY 4.0）](assets/2026-12-30_nearlink-ace-phy-multicast-ranging-survey-sle/fig1.png)
![Fig. 2 of the paper: flow of the NACK-only multicast retransmission mechanism (CC BY 4.0) | 论文图2：仅 NACK 组播重传机制流程（CC BY 4.0）](assets/2026-12-30_nearlink-ace-phy-multicast-ranging-survey-sle/fig2.png)
