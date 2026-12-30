---
id: 2026-12-30_arxiv-connected-physical-ai-beyond-6g-vision
date_published: 2026-12-27
date_found: 2026-12-30
type: academic-paper
technology: edge-ai
title_en: "Connected Physical AI Systems: Why Robots at Scale Need Beyond 6G Wireless"
title_zh: "互联物理 AI 系统：规模化机器人为何需要超 6G 无线（愿景论文）"
url: "https://arxiv.org/abs/2612.43990"
source_quality: full
topics: [physical-AI, B6G, ISAC, split-inference, robotics]
topic_primary: edge-orchestration
topics_secondary: [compute-offloading, edge-ai-networking]
novelty_score: 2
cover: "https://arxiv.org/html/2612.43990v1/fig_system_architecture.png"
cover_kind: figure
---

## Summary (EN)
Haris Gacanin (RWTH Aachen University) argues in a vision paper (arXiv, 27 Dec 2026) that beyond-6G (B6G) radio access, integrating communications, sensing and computing, is what fleets of robots need in order to run Physical AI. The link in question is the B6G radio between heterogeneous autonomous guided vehicles (hAGVs) and edge servers, plus short-range links among the vehicles and machines; the paper is a proposal of research directions, not an evaluation of them.

It names four limitations: deterministic connectivity, spatio-temporal sensing alignment, computing efficiency, and teaching and training in real time. The argument is that vision-language-action and world models are too large to run entirely on battery-powered vehicles, while their control loops are too time-critical to depend on a remote server over an unreliable link.

The proposed directions are deterministic access that treats control, sensor and bulk traffic as separate task-aware flows; connected embodied sensing and computing (eISAC); embodied on-device learning on each vehicle with slower, larger learning at the edge, coordinated by an AI-programmable learning controller; and spatial computing that builds a shared live model of the site. A construction site and a production hall set in 2036 serve as examples, and the author describes a small testbed built on software-defined radios.

## Summary (ZH)
Haris Gacanin（亚琛工业大学）在一篇愿景论文（arXiv，2026 年 12 月 27 日）中提出，机器人机群运行物理 AI，需要融合通信、感知与计算的超 6G（B6G）无线接入。所讨论的链路是异构自主导引车（hAGV）与边缘服务器之间的 B6G 无线链路，以及车辆与机器之间的短距链路；论文提出的是研究方向，并未对这些方向做评估。

论文列出四项限制：确定性连接、时空感知对齐、计算效率，以及实时示教与训练。其论点是：视觉-语言-动作模型和世界模型过大，无法完全在电池供电的车辆上运行，而控制环路对时间过于敏感，又不能依赖经由不可靠链路访问的远端服务器。

提出的方向包括：把控制、传感和批量数据作为不同任务感知流分别对待的确定性接入；互联具身感知与计算（eISAC）；每台车上的具身端侧学习配合边缘上更慢、更大的学习，由 AI 可编程学习控制器协调；以及构建现场共享实时模型的空间计算。论文以设定在 2036 年的建筑工地和生产车间为例，作者还介绍了一个基于软件无线电的小型测试床。

## Key technical points (EN)
- Requirements quoted in the paper: control latency of 1-10 ms at 99.9999% reliability for up to 2,000 mobile robots per km2; sensor data within 10-50 ms; a new command every 20 ms (50 Hz) in vision-language-action control loops.
- One vision-language-action inference takes 73 ms on a desktop GPU and 86 ms when offloaded over wireless (a figure the paper cites from other work).
- Proposed radio design: sub-6 GHz for robust coverage and a companion control link, FR3 (7-24 GHz) for most vehicle traffic, mmWave for short-range bulk transfers; control messages in reserved slots, duplicated on a short-range link against blockage.
- Testbed described by the author: software-defined radios with up to 1 GHz of processed bandwidth and a hardware MAC, with a measured station-to-station round trip below 1 ms.
- From the author's earlier measurements on a vehicle: sending only detection results needed 43.8 kb/s, adding a compressed video stream raised this to 1.05 Mb/s.

## Key technical points (ZH)
- 论文引述的需求：每平方公里最多 2,000 台移动机器人时，控制时延 1-10 ms、可靠性 99.9999%；传感数据 10-50 ms 内到达；视觉-语言-动作控制环每 20 ms（50 Hz）下发一条新指令。
- 一次视觉-语言-动作推理在台式 GPU 上需 73 ms，经无线卸载时需 86 ms（论文引自其他工作的数字）。
- 建议的无线设计：Sub-6 GHz 提供稳健覆盖并承载伴随控制链路，FR3（7-24 GHz）承载大部分车辆流量，毫米波用于短距批量传输；控制消息放在预留时隙中，并在短距链路上复制发送以应对遮挡。
- 作者介绍的测试床：软件无线电处理带宽最高 1 GHz，MAC 由硬件实现，实测站点间往返时间低于 1 ms。
- 作者此前在车辆上的测量：只发送检测结果需 43.8 kb/s，加上压缩视频流后升至 1.05 Mb/s。

## Why it matters / what's new (EN)
The paper argues that where communication, computing and sensing run (on the vehicle, at the edge or in the cloud) is the central design question at fleet scale. Its own lessons so far: guaranteed latency matters more than throughput, data selection belongs on the vehicle, and failures arising from many correct local decisions can only be seen and fixed by learning at the edge. It is a position statement; the full-scale system cannot be built with today's platforms, as the author notes.

## Why it matters / what's new (ZH)
论文认为，在机群规模下，通信、计算与感知运行在何处（车上、边缘还是云端）是核心设计问题。作者目前的经验是：有保证的时延比吞吐量更重要；数据筛选应放在车辆上；由许多各自正确的本地决策造成的故障，只能通过边缘侧学习来发现和修复。这是一篇立场性论述；作者指出，以当今的平台还无法建成全尺寸系统。

## Images
![Connected Physical AI architecture from fleet over radio access to edge computing | 从机群经无线接入到边缘计算的互联物理 AI 架构](https://arxiv.org/html/2612.43990v1/fig_system_architecture.png)
![Fully connected Physical AI systems on a construction site | 建筑工地上的全连接物理 AI 系统](https://arxiv.org/html/2612.43990v1/fig_construction_site.png)
