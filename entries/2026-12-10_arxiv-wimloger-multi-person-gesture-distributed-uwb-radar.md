---
id: 2026-12-10_arxiv-wimloger-multi-person-gesture-distributed-uwb-radar
date_published: 2026-12-08
date_found: 2026-12-10
type: academic-paper
technology: uwb
title_en: "WiMLoGeR: Spatially Resolved Multi-Person Gesture Recognition with Distributed Radar"
title_zh: "WiMLoGeR：基于分布式雷达的空间分辨多人手势识别"
url: "https://arxiv.org/abs/2612.14047"
source_quality: full
topics: [UWB, UWB-radar, gesture-recognition, distributed-radar, channel-impulse-response, sim-to-real, Qorvo-DWM3001CDK, 802.15.4z]
topic_primary: uwb-radar
topics_secondary: [uwb-ranging]
novelty_score: 3
cover: "https://arxiv.org/html/2612.14047v1/overviewFig_v2_niru.png"
cover_kind: figure
---

## Summary (EN)

The paper (University of Maryland, IIIT Delhi and IIT Madras authors; Aritrik Ghosh, Vijay Kumar Singh, Mukulika Maity et al.; arXiv eess.SY) presents WiMLoGeR, a camera-free distributed radar for recognising the gestures of several people at once and attributing each gesture to a spatial zone, without localising or tracking individuals. It is built from commodity UWB modules: each node is a Qorvo DWM3001CDK board (DW3110 transceiver, nRF52833 microcontroller) running custom firmware that schedules transmissions and reads the channel impulse response (CIR) of every received frame, and receivers stream the CIRs over USB to a Raspberry Pi 3 B+. The seven-node deployment costs about $312 in total, according to the paper.

The radios use IEEE 802.15.4z HRP channel 5 (6489.6 MHz centre, 499.2 MHz bandwidth) at 100 frames per second per link, giving 0.30 m of path length per CIR tap and a Doppler range of ±50 Hz. A geometry-aware placement step chooses node positions and derives the tessellated zones that the transmitter-receiver pairs can tell apart; a zone-conditioned, Doppler-aware neural beamformer fuses the per-link range-Doppler maps. Training uses only physics-based electromagnetic simulation (HFSS-based, with both a 77 GHz FMCW radar and a UWB pulse matching the module simulated), then a sim-to-real transformation converts the simulated data to resemble measured data. Test rooms used 9 links (Room 1) and 12 links (Room 2, furnished).

In simulation the system reaches F1 scores of 96-100% at unseen positions. In real rooms with up to four people gesturing at once it reaches an F1 of 71% zero-shot, with no labeled real-world data, and 91% with eight labeled samples per gesture. The authors state they will open-source the multi-person UWB gesture dataset (real rooms and their simulations).

## Summary (ZH)

论文（作者来自马里兰大学、IIIT Delhi 和 IIT Madras；Aritrik Ghosh、Vijay Kumar Singh、Mukulika Maity 等；arXiv eess.SY）提出 WiMLoGeR：一种无需摄像头的分布式雷达，可同时识别多人的手势，并把每个手势归属到某个空间区域，而无需对个人定位或跟踪。系统由商用 UWB 模块构成：每个节点是一块 Qorvo DWM3001CDK 板（DW3110 收发器、nRF52833 微控制器），运行自定义固件来调度发射并读取每个接收帧的信道冲激响应（CIR），接收端通过 USB 把 CIR 传给 Raspberry Pi 3 B+。据论文，七节点部署总成本约 312 美元。

无线电采用 IEEE 802.15.4z HRP 信道 5（中心频率 6489.6 MHz，带宽 499.2 MHz），每条链路 100 帧/秒，每个 CIR 抽头对应 0.30 m 路径长度，多普勒范围 ±50 Hz。几何感知的布局步骤选定节点位置，并推导出收发对能够区分的镶嵌区域；以区域为条件、感知多普勒的神经波束成形器融合各链路的距离-多普勒图。训练只使用基于物理的电磁仿真（基于 HFSS，同时仿真 77 GHz FMCW 雷达和与该模块匹配的 UWB 脉冲），再通过仿真到实测的变换使仿真数据贴近实测数据。测试房间使用 9 条链路（房间 1）和 12 条链路（房间 2，带家具）。

仿真中，未见位置的 F1 达到 96%-100%。在真实房间中，最多四人同时做手势时，零样本（不使用任何真实标注数据）的 F1 为 71%，每种手势使用 8 个标注样本时为 91%。作者表示将开源该多人 UWB 手势数据集（真实房间及其仿真）。

## Key technical points (EN)

- Hardware: seven Qorvo DWM3001CDK nodes, 100 frames/s per link, 64-tap CIR window at about 1.0 ns spacing (0.30 m per tap); nodes are synchronised by a beacon that every transmitter must hear.
- Zones: placement is optimised so transmitter-receiver pairs resolve tessellated zones; the beamformer is conditioned on the zone definitions and the node coordinates.
- Training: simulation only, plus a sim-to-real transformation; online test-time adaptation was explored but its benefit is described as currently limited. Using geometric initialisation instead of learned link weights drops F1 to 51.3% in the ablation.
- Stated limits: 500 MHz bandwidth limits how close two gestures can be and still be separated; a person carrying large metal objects can dominate the returns of their zone; a few labeled real trials are still needed for high accuracy; the beacon must be in line of sight of all transmitters (or a wired clock used).

## Key technical points (ZH)

- 硬件：七个 Qorvo DWM3001CDK 节点，每条链路 100 帧/秒，64 抽头 CIR 窗口、间隔约 1.0 ns（每抽头 0.30 m）；节点由信标同步，所有发射端都必须能收到信标。
- 区域：优化布局使收发对能分辨镶嵌区域；波束成形器以区域定义和节点坐标为条件。
- 训练：仅用仿真加仿真到真实的变换；论文也探索了在线测试时自适应，但其收益目前有限。消融实验中，用几何初始化代替学习得到的链路权重会使 F1 降至 51.3%。
- 论文自述的局限：500 MHz 带宽限制了两个手势靠多近仍可区分；携带大型金属物体的人会主导其所在区域的回波；要达到高精度仍需少量真实标注试验；信标须与所有发射端视距可达（或改用有线时钟）。

## Why it matters / what's new (EN)

This paper treats several off-the-shelf UWB boards as a distributed radar for simultaneous multi-person gesture recognition with zone attribution, and trains it without real gesture data. In real rooms the zero-shot F1 is 71% against 96-100% in simulation; the authors note that a few labeled real trials per gesture are still needed for high accuracy, reaching 91% with eight labeled samples per gesture.

## Why it matters / what's new (ZH)

本文把多块现成的 UWB 开发板当作分布式雷达，用于多人同时手势识别并归属到区域，并且无需真实手势数据即可训练。在真实房间中零样本 F1 为 71%，仿真中为 96%-100%；作者指出要达到高精度仍需每种手势少量真实标注试验，每种手势 8 个标注样本时可达 91%。
