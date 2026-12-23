---
id: 2026-12-16_arxiv-coopercast-c-v2x-pc5-cooperative-perception-scheduler
date_published: 2026-12-12
date_found: 2026-12-16
technology: cellular
type: academic-paper
title_en: "CooperCast: Coordinating C-V2X Direct Communication for Cooperative Perception"
title_zh: "CooperCast：为协同感知协调 C-V2X 直连通信"
url: "https://arxiv.org/abs/2612.20277"
source_quality: full
topics: [C-V2X, PC5, cooperative perception, sidelink, scheduling, Cohda MK6, connected vehicles]
topic_primary: 5g-nr
topics_secondary: [cellular-ai]
novelty_score: 4
cover: "https://arxiv.org/html/2612.20277v1/Fig_intro.png"
cover_kind: figure
---

## Summary (EN)

This paper (arXiv 2612.20277, submitted 12 Dec 2026, University of California Riverside) studies cooperative perception, where connected vehicles share sensor data over Cellular V2X (C-V2X) direct (PC5) links. The authors first measure existing cooperative-perception systems on commercial radios: four Cohda MK6 C-V2X radios (3GPP Release 15 C-V2X) fed with pre-recorded traces from public cooperative-perception datasets, plus a USRP B210 monitoring channel occupancy. They report that those systems retain only 0.34% to 9.08% of their perception gain over PC5, with packet loss above 90%, which they attribute to redundant data and poor channel utilization (collisions and silent periods).

CooperCast is their network-application co-design. A distributed, visibility-aware joint scheduler decides what to share, who shares it and when to transmit, prioritizing informative features, using lightweight visibility metadata exchanged between vehicles. Because the commercial radios select transmission subframes internally and expose no explicit time-frequency control, CooperCast coordinates when vehicles hand packets to the radio.

It was implemented on commercial C-V2X radios mounted on vehicles and evaluated while driving, in an outdoor field testbed of three vehicle OBUs and one RSU with a 150 m collaborative region. The paper reports bandwidth demand reduced to 0.16 Mbps, a 115 to 462 times reduction over state-of-the-art methods, nearly 5 times the perception gain of the best baseline, 94.28% lower packet loss than a state-of-the-art baseline, an average scheduling time of 1.3 ms and end-to-end latency of 58.4 ms.

## Summary (ZH)

本文（arXiv 2612.20277，2026 年 12 月 12 日提交，加州大学河滨分校）研究协同感知：联网车辆通过蜂窝 V2X（C-V2X）直连（PC5）链路共享传感器数据。作者首先在商用无线电上测量了现有协同感知系统：使用四台 Cohda MK6 C-V2X 无线电（3GPP Release 15 C-V2X），输入公开协同感知数据集的预录轨迹，并用一台 USRP B210 监测信道占用。结果表明，这些系统通过 PC5 仅保留了 0.34% 至 9.08% 的感知增益，丢包率超过 90%，作者将此归因于数据冗余和信道利用率低（碰撞与空闲期）。

CooperCast 是其网络与应用协同设计。一个分布式、可见性感知的联合调度器决定共享什么、由谁共享以及何时发送，优先传输信息量大的特征，并使用车辆间交换的轻量可见性元数据。由于商用无线电内部自行选择发送子帧，且不向用户空间暴露显式的时频控制，CooperCast 通过协调车辆何时将数据包交给无线电来实现调度。

该系统在装有商用 C-V2X 无线电的车辆上实现，并在行驶中评估，室外现场测试床包含三个车载单元（OBU）和一个路侧单元（RSU），协同区域为 150 m。论文报告带宽需求降至 0.16 Mbps，相比最先进方法降低 115 至 462 倍，感知增益接近最佳基线的 5 倍，丢包率比最先进基线降低 94.28%，平均调度时间 1.3 ms，端到端时延 58.4 ms。

## Key technical points (EN)

- Measurement finding: three state-of-the-art cooperative-perception systems tested over PC5 keep 0.34% to 9.08% of their perception gain, with packet loss above 90%.
- Causes named by the authors: redundant data, resource-block collisions and silence periods under uncoordinated transmissions.
- Scheduler: joint data-network decision of what, who and when, with visibility-aware feature selection; scheduling time grows roughly linearly to 12.4 ms on average (13.8 ms at the 90th percentile) at 25 vehicles, below the 100 ms frame interval.
- Radio constraint: commercial C-V2X radios choose subframes internally, so CooperCast shapes the order and timing of packets handed to the radio rather than explicit resource-block selection; the authors note that chipset-level APIs or an SDR-based C-V2X stack would allow finer control.
- Field testbed: three OBUs plus one RSU at an outdoor intersection, Cohda MK6 radios (20 dBm, 5 dBi antennas, 20 MHz channel, event-flow mode), laptops with RTX 4060 GPUs.
- Headline results: 0.16 Mbps bandwidth, 115 to 462 times lower than SoTA methods, nearly 5 times the perception gain of the best baseline, 94.28% packet-loss reduction against a SoTA baseline, 1.3 ms scheduling, 58.4 ms end-to-end latency.
- Scope limit stated in the discussion: scheduling is within a single collaborative region.

## Key technical points (ZH)

- 测量发现：三个最先进的协同感知系统在 PC5 上仅保留 0.34% 至 9.08% 的感知增益，丢包率超过 90%。
- 作者指出的原因：未协调发送下的数据冗余、资源块碰撞和空闲期。
- 调度器：数据与网络联合决策共享什么、谁共享、何时发送，并进行可见性感知的特征选择；多达 25 辆车时调度时间大致线性增长至平均 12.4 ms（第 90 百分位 13.8 ms），低于 100 ms 的帧间隔。
- 无线电约束：商用 C-V2X 无线电内部自行选择子帧，因此 CooperCast 调整的是交给无线电的数据包顺序与时机，而非显式选择资源块；作者指出，芯片级 API 或基于 SDR 的 C-V2X 协议栈可实现更精细的控制。
- 现场测试床：室外路口的三个 OBU 加一个 RSU，Cohda MK6 无线电（20 dBm、5 dBi 天线、20 MHz 信道、事件流模式），笔记本配备 RTX 4060 GPU。
- 主要结果：带宽 0.16 Mbps，比最先进方法低 115 至 462 倍，感知增益接近最佳基线的 5 倍，丢包率比最先进基线降低 94.28%，调度 1.3 ms，端到端时延 58.4 ms。
- 讨论部分声明的范围限制：调度限于单个协同区域内。

## Why it matters / what's new (EN)

The paper documents, on commercial radios rather than simulation, how little of a cooperative-perception system's gain survives over C-V2X PC5, and reports a scheduler that works within what current radios expose. The authors claim it is the first deployable cooperative-perception system with state-of-the-art accuracy over commercial off-the-shelf C-V2X direct communication (their claim). The field evaluation uses a four-node testbed; the authors report scheduling time for up to 25 vehicles, and the discussion states scheduling is limited to a single collaborative region.

## Why it matters / what's new (ZH)

本文在商用无线电而非仿真上记录了协同感知系统的增益在 C-V2X PC5 上所剩无几的情况，并给出一个在现有无线电所开放能力范围内工作的调度器。作者声称这是首个在商用现货 C-V2X 直连通信上实现最先进精度的可部署协同感知系统（作者自述）。现场评估使用四节点测试床；作者报告了最多 25 辆车时的调度时间，并在讨论中说明调度限于单个协同区域。

## Images

None.
