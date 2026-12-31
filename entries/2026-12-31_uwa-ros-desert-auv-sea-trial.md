---
id: 2026-12-31_uwa-ros-desert-auv-sea-trial
date_published: 2026-05-22
date_found: 2026-12-31
type: academic-paper
technology: underwater
title_en: "Sea Trial Validation of the ROS-DESERT Middleware with Autonomous Underwater Vehicles"
title_zh: "ROS-DESERT 中间件与自主水下航行器的海试验证"
url: "https://arxiv.org/abs/2605.23553"
source_quality: full
topics: [UWA-systems, DESERT, ROS, AUV, sea-trial]
topic_primary: uwa-systems
topics_secondary: [uwa-networking, uwa-channel]
novelty_score: 3
cover: "https://arxiv.org/html/2605.23553v1/images/vehicle_2.jpg"
cover_kind: figure
---

## Summary (EN)
Davide Cosimo, Davide Costa, Filippo Campagnaro, Michele Zorzi and co-authors (University of Pisa, University of Padua and the Italian Navy's support and experimentation centre) present a software architecture that connects a ROS 2 application layer to the DESERT Underwater networking framework through the rmw_desert middleware, with a bridge to the ROS 1 controllers of the vehicles. The manuscript states it has been submitted to the IEEE Journal of Oceanic Engineering.

As a use case, a leader autonomous underwater vehicle (AUV) measures the sound-speed profile, picks the depth of minimum sound speed and tells a follower to move there. The stack was tried off the Gulf of La Spezia on 19 November 2025, in water about 108 m deep, with three platforms: a leader AUV, a follower AUV and a surface buoy.

In each trial the follower sent 100 packets of 64 bytes at its starting depth and 100 more after repositioning. The paper's results table lists, for starting separations of 120, 265, 1,030 and 960 m, 98, 78, 15 and 9 packets received before and 59, 35, 17 and 15 after. The authors write that the gain appears near 1 km and that differences are negligible at shorter range; note that the table as printed shows fewer packets received after repositioning at 120 m and 265 m. The table caption also says trial 1 was not completed, while four rows of data are listed.

## Summary (ZH)
比萨大学、帕多瓦大学及意大利海军支援与试验中心的 Davide Cosimo、Davide Costa、Filippo Campagnaro、Michele Zorzi 等提出一套软件架构：通过 rmw_desert 中间件把 ROS 2 应用层接到 DESERT Underwater 组网框架上，并桥接航行器原有的 ROS 1 控制器。稿件注明已投 IEEE Journal of Oceanic Engineering。

示例用法是：领航自主水下航行器（AUV）测量声速剖面，选出声速最小的深度，并指令跟随器移到该深度。系统于 2025 年 11 月 19 日在拉斯佩齐亚湾外水深约 108 m 的海域试验，共三个平台：领航 AUV、跟随 AUV 和水面浮标。

每次试验中，跟随器先在初始深度发送 100 个 64 字节数据包，调整深度后再发 100 个。论文结果表给出：初始间距 120、265、1030、960 m 时，调整前收到 98、78、15、9 个，调整后收到 59、35、17、15 个。作者称增益出现在约 1 km 处、较近距离差异可忽略；需要注意，按表中数字，120 m 和 265 m 处调整后收到的包反而更少。表题还称第 1 次试验未完成，但表中列出了四行数据。

## Key technical points (EN)
- Link: acoustic, underwater; EvoLogics modems in the 18-34 kHz band (26 kHz centre used for modelling), source level 187 dB re µPa.
- Range: initial horizontal separations of 120 m to 1,030 m; vehicles drifted without positioning once submerged, so these are starting values. Depth search limited to 40 m.
- Test environment: sea trial (Sea State 2), plus a DESERT/WOSS simulation that reproduces the measured conditions.
- Stack in the trial: TDMA with three slots per frame, static routing, UDP.
- Measured end-to-end packet delay was about 1.5 s in the trial at 960 m.
- In the simulation (not at sea), packet error rate at 1,000 m and 2,000 m falls by more than 95% with depth optimisation, and by about 74% at 1,500 m.

## Key technical points (ZH)
- 链路：水下声学；EvoLogics 调制解调器，18–34 kHz 频段（建模用中心频率 26 kHz），声源级 187 dB re µPa。
- 距离：初始水平间距 120–1030 m；潜入水下后没有定位、航行器会漂移，故为初始值。深度搜索限于 40 m。
- 测试环境：海试（海况 2），外加按实测条件复现的 DESERT/WOSS 仿真。
- 海试协议栈：每帧三个时隙的 TDMA、静态路由、UDP。
- 960 m 那次试验实测端到端包时延约 1.5 s。
- 仿真（非海试）中，深度优化使 1000 m 和 2000 m 处误包率降低超过 95%，1500 m 处约降低 74%。

## Why it matters / what's new (EN)
It documents an open networking stack running ROS applications over acoustic modems on vehicles at sea. The depth-adaptation evidence is small: a few trials on one day, no heading control (the authors say transducer orientation affected reception), and mixed packet counts in the table. The sea results should be kept apart from the simulated error-rate reductions.

## Why it matters / what's new (ZH)
它记录了一套开放组网协议栈在海上航行器的水声调制解调器上承载 ROS 应用。深度自适应方面的证据有限：仅一天内的少数几次试验，未控制航向（作者称换能器朝向影响接收），表中收包数有升有降。海试结果应与仿真得出的误包率降幅分开看待。

## Images
![Leader AUV with CTD probe and acoustic modem | 带 CTD 探头与水声调制解调器的领航 AUV](https://arxiv.org/html/2605.23553v1/images/vehicle_2.jpg)
![Modelled transmission loss from the measured sound-speed profile | 基于实测声速剖面建模的传播损失](https://arxiv.org/html/2605.23553v1/TransmissionLoss.png)
![Simulated packet error rate with and without depth optimisation | 有无深度优化的仿真误包率](https://arxiv.org/html/2605.23553v1/PER.png)
