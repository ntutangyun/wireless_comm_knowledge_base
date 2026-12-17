---
id: 2026-12-17_arxiv-leo-satellite-ris-doa-tracking-eclipse-aware-control
date_published: 2026-12-13
date_found: 2026-12-17
type: academic-paper
technology: satellite
title_en: "Energy-Efficient LEO Satellite-RIS Communications via Joint DoA Tracking and Eclipse-Aware Control"
title_zh: "通过联合波达方向跟踪与日蚀感知控制实现节能的 LEO 卫星-RIS 通信"
url: "https://arxiv.org/abs/2612.20997"
source_quality: partial
topics: [reconfigurable intelligent surface, Ka-band, DoA tracking, eclipse battery, Lyapunov optimization, solar-powered RIS, LEO downlink]
topic_primary: leo-constellations
topics_secondary: [sat-direct-device]
novelty_score: 3
---

## Summary (EN)

This paper (arXiv 2612.20997, submitted 13 Dec 2026, Universidad Miguel Hernandez de Elche) looks at a Ka-band LEO downlink to a shadowed ground terminal that is helped by a solar-powered rooftop reconfigurable intelligent surface (RIS). Because a LEO satellite sweeps across the sky quickly, the direction of arrival (DoA) at the RIS drifts; the RIS must refresh its PIN-diode phases to keep the reflected beam aligned, but each refresh costs pilot time and switching energy. Updating slowly saves RIS energy but misaligns the beam, which forces the satellite to raise transmit power and strains its battery during eclipse.

The paper treats three decisions jointly: the DoA update period, how many RIS elements to keep active (a centred subarray), and the satellite's transmit power under both the RIS battery and the satellite battery. The model combines three-dimensional orbital slew kinematics, planar-array beamwidth scaling with static near-field focusing, measured PIN-diode power figures and coupled battery budgets; Doppler shifts of the LEO link are assumed pre-compensated at satellite and terminal following 3GPP NTN procedures.

The authors derive a marginal-rate stopping law for the optimal update period, show an aperture-drift ceiling (near zenith, activating fewer RIS elements can raise energy efficiency because a larger panel's narrow beam slips off the moving satellite), and design a real-time fractional Lyapunov drift-plus-penalty controller with an exact one-dimensional global update and strong queue stability. In multi-pass simulations across sunlit, eclipse and cloudy conditions, they report higher energy efficiency than full-panel and fixed-tracking baselines. Zero outage is reported in the nominal ten-pass benchmark and for RIS irradiance of 0.85 times nominal or more; under severe overcast (0.5 times) outage is not zero but is cut by more than half against EB-Joint (19.0% vs. 45.5%). Static energy efficiency is capped at N*=9216 active elements (about 9.07 Mbits/J) even with no orbital motion, and the controller runs in about 14 to 16 ms per frame in Python. In the ten-pass dual-battery benchmark (Table III, five seeds, 316 frames per run) the proposed controller reaches 5.54 Mbits/J with 0.0% outage and no dropped frames, against 5.70 Mbits/J and 10.4% outage (32 to 33 dropped frames per run) for EB-Joint.

## Summary (ZH)

本文（arXiv 2612.20997，2026 年 12 月 13 日提交，埃尔切米格尔·埃尔南德斯大学）研究由屋顶太阳能供电的可重构智能表面（RIS）辅助的 Ka 频段 LEO 下行链路，目标为被遮挡的地面终端。由于 LEO 卫星在天空中快速移动，RIS 处的波达方向（DoA）不断漂移；RIS 必须刷新其 PIN 二极管相位以保持反射波束对准，但每次刷新都会消耗导频时间和开关能量。更新慢则节省 RIS 能量，却会导致波束失准，迫使卫星提高发射功率并在日蚀期间加重电池负担。

论文联合处理三个决策：DoA 更新周期、保持激活的 RIS 单元数（居中的子阵列），以及在 RIS 电池与卫星电池双重约束下的卫星发射功率。模型结合了三维轨道扫角运动学、含静态近场聚焦的平面阵波束宽度缩放、实测 PIN 二极管功耗以及耦合的电池预算；LEO 链路的多普勒频移假定按 3GPP NTN 流程在卫星与终端处预补偿。

作者推导了最优更新周期的边际速率停止律，给出孔径-漂移上限（接近天顶时，激活更少的 RIS 单元反而可提高能效，因为大面板的窄波束会偏离移动中的卫星），并设计了实时分式 Lyapunov 漂移加惩罚控制器，具有精确的一维全局更新和强队列稳定性。在日照、日蚀和多云条件下的多轨道仿真中，作者报告其能效高于全面板和固定跟踪基线。名义十轨道基准以及 RIS 辐照度不低于名义值 0.85 倍时，中断为零；严重阴天（0.5 倍）下中断并不为零，但相对 EB-Joint 降低一半以上（19.0% 对 45.5%）。即使没有轨道运动，静态能效也被限制在 N*=9216 个激活单元（约 9.07 Mbits/J）；控制器在 Python 中每帧约 14 至 16 毫秒。在十轨道双电池基准（表 III，五种子、每次 316 帧）中，所提控制器达到 5.54 Mbits/J、中断 0.0% 且无丢帧，而 EB-Joint 为 5.70 Mbits/J、中断 10.4%（每次运行丢 32 至 33 帧）。

## Key technical points (EN)

- Setting: Ka-band LEO satellite downlink, direct path blocked by buildings, solar-powered rooftop RIS (UPA of PIN-diode cells) in the path, satellite at about 550 km moving at about 7.6 km/s (figures from the paper's introduction).
- Decision variables per frame: DoA update period, active subarray size, and satellite RF transmit power; the controller adds energy-price terms for both batteries, with a higher satellite-battery barrier in eclipse.
- Theorem 1: weighted energy efficiency is strictly quasiconcave in the update period, with a marginal-rate rule (refresh the DoA estimate when the drifting instantaneous rate falls to the holding power times the cycle-average energy efficiency).
- Theorem 2: under orbital slew, SNR versus active aperture has a finite ceiling, so partial-subarray activation can beat the full panel near zenith.
- Theorem 3: the mixed-integer subproblem per frame reduces to an exact one-dimensional global optimization; strong queue stability and long-term solar balance are proved.
- Compute cost stated: about 14-16 ms per frame in Python, under 0.4% of a 10 s frame.
- Baselines: EB-Joint (no battery awareness), FR-Adapt (full panel), FS-Full (full panel, slow updates) and FF-Full (full panel, fast updates).
- Evidence is simulation; the model is validated against Monte Carlo trials of a 2D Dirichlet kernel and a 25 m near-field 2-bit RIS. Read coverage: abstract, introduction, system model, controller, theorems and the results section (Table III and Fig. 4).

## Key technical points (ZH)

- 场景：Ka 频段 LEO 卫星下行，直射路径被建筑遮挡，路径中有屋顶太阳能供电 RIS（PIN 二极管单元的均匀平面阵），卫星轨道约 550 km、速度约 7.6 km/s（数字来自论文引言）。
- 每帧决策变量：DoA 更新周期、激活子阵列大小和卫星射频发射功率；控制器为两个电池加入能量价格项，日蚀期间卫星电池的屏障更高。
- 定理 1：加权能效关于更新周期严格拟凹，并给出边际速率规则（当漂移中的瞬时速率降到保持功率乘以周期平均能效时刷新 DoA 估计）。
- 定理 2：在轨道扫角下，SNR 随激活孔径存在有限上限，因此接近天顶时部分子阵列激活可优于整个面板。
- 定理 3：每帧混合整数子问题可化为精确的一维全局优化；证明了强队列稳定性和长期太阳能平衡。
- 文中给出的计算开销：Python 中每帧约 14-16 毫秒，不到 10 秒帧长的 0.4%。
- 基线：EB-Joint（无电池感知）、FR-Adapt（全面板）、FS-Full（全面板、慢更新）和 FF-Full（全面板、快更新）。
- 证据来自仿真；模型对照 2D Dirichlet 核和 25 m 近场 2 比特 RIS 的蒙特卡洛试验进行了验证。阅读范围：摘要、引言、系统模型、控制器、定理和结果部分（表 III 与图 4）。

## Why it matters / what's new (EN)

The paper couples two energy budgets that are usually treated separately, the satellite battery across eclipse and a solar-powered ground RIS, and shows the optimal RIS update rate and active aperture depend on where the satellite is in its pass. The authors state that no prior work combines orbital angular slew, planar beamwidth narrowing, PIN-diode holding and switching power and coupled satellite-RIS batteries in a controller with formal guarantees (their claim, not independently checked here). The result rests on simulation and a simplified Ka-band cloud and DoA-noise model; no hardware is reported.

## Why it matters / what's new (ZH)

本文把通常分开处理的两个能量预算耦合起来：跨日蚀的卫星电池与太阳能供电的地面 RIS，并表明最优的 RIS 更新速率与激活孔径取决于卫星在其过境轨迹上的位置。作者称此前没有工作在带有形式化保证的控制器中同时考虑轨道角速度、平面波束变窄、PIN 二极管保持与开关功耗以及耦合的卫星-RIS 电池（作者自述，此处未独立核实）。结果基于仿真及简化的 Ka 频段云衰减与 DoA 噪声模型，未报告硬件实验。

## Images

None.
