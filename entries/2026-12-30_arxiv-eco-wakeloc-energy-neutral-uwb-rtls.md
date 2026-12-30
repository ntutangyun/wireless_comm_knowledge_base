---
id: 2026-12-30_arxiv-eco-wakeloc-energy-neutral-uwb-rtls
date_published: 2026-01-06
date_found: 2026-12-30
type: academic-paper
technology: uwb
title_en: "Eco-WakeLoc: An Energy-Neutral and Cooperative UWB Real-Time Locating System"
title_zh: "Eco-WakeLoc：能量中性的协作式 UWB 实时定位系统"
url: "https://arxiv.org/abs/2601.03171"
source_quality: full
topics: [UWB, UWB-ranging, RTLS, wake-up-radio, TDoA, energy-harvesting]
topic_primary: uwb-ranging
topics_secondary: []
novelty_score: 3
cover: "assets/2026-12-30_arxiv-eco-wakeloc-energy-neutral-uwb-rtls/hardware.png"
cover_kind: figure
---

## Summary (EN)
Silvano Cortesi, Lukas Schulthess, Davide Plozza, Christian Vogt and Michele Magno (ETH Zurich) present a UWB real-time locating system whose anchors and tags stay asleep until a wake-up radio calls them, and which runs on indoor solar harvesting. The arXiv version was submitted on 6 January 2026; the paper is marked as accepted by the IEEE Sensors Journal.

The node combines a Qorvo DWM3000 UWB module with an 868 MHz wake-up radio module (WAKEMOD), a low-power microcontroller, a solar cell and a 35 mAh battery. An active tag wakes nearby anchors, ranges with them and computes its own position; passive tags reuse the same messages to localize by time difference of arrival (TDoA). An additive-increase/multiplicative-decrease (AIMD) scheduler adapts each tag's localization rate to the energy it harvests.

In a controlled 8.6 m × 7.6 m room with five anchors, the authors report average 3D errors of 21.89 cm for active tags (Levenberg-Marquardt trilateration) and 25.70 cm for passive tags (cooperative TDoA). One localization costs 3.22 mJ for an active tag, 951 µJ for a passive tag and 353 µJ for an anchor. On a quadruped robot with nine anchors, active-tag average accuracy is 43 cm with outliers excluded. In one-year simulations starting from empty batteries, tags average up to 2031 localizations per day (AIMD, 100-tag deployment) and keep over 7% battery charge.

## Summary (ZH)
Silvano Cortesi、Lukas Schulthess、Davide Plozza、Christian Vogt 与 Michele Magno（苏黎世联邦理工学院）提出一套 UWB 实时定位系统：锚节点与标签平时休眠，由唤醒无线电唤起，并依靠室内太阳能采集供电。arXiv 版本提交于 2026 年 1 月 6 日；论文标注已被 IEEE Sensors Journal 录用。

节点由 Qorvo DWM3000 UWB 模块、868 MHz 唤醒无线电模块（WAKEMOD）、低功耗微控制器、太阳能电池和 35 mAh 电池组成。主动标签唤醒附近锚节点、与之测距并自行解算位置；被动标签复用同一组消息，用到达时间差（TDoA）定位。一个加性增、乘性减（AIMD）调度器按采集到的能量调整每个标签的定位频率。

在布设五个锚节点的 8.6 m × 7.6 m 受控房间中，作者报告主动标签（Levenberg-Marquardt 三边定位）平均三维误差 21.89 cm，被动标签（协作 TDoA）为 25.70 cm。单次定位能耗：主动标签 3.22 mJ，被动标签 951 µJ，锚节点 353 µJ。在九个锚节点、四足机器人搭载的实地测试中，剔除离群值后主动标签平均精度 43 cm。在电池从零电量起步的一年期仿真中，标签每天平均定位次数最高达 2031 次（AIMD，100 标签部署），并保有超过 7% 的电量。

## Key technical points (EN)
- Protocol (based on the authors' earlier WAKELOC): wake-up call, poll, staggered anchor responses with carrier-frequency-offset-corrected single-sided two-way ranging (N+1 messages for N anchors), then a final broadcast of the active tag's position, which passive tags need for TDoA.
- Node deep-sleep power with the wake-up radio listening is 7.84 µW; a localization takes 84.52 ms for an active tag and 34.18 ms for a passive tag.
- Microcontroller cost: the Levenberg-Marquardt multilateration solver averages 1.86 ms against 14.98 ms for the optimal (Larsson) solver, whose mean error is 21.68 cm against 21.89 cm.
- Passive TDoA using the active tag's ground-truth position averaged 33.05 cm, versus 25.66-25.70 cm when using the active tag's estimated position.
- On the robot, passive-tag median error with outliers excluded is 0.43-0.46 m, but the averages are several metres; the authors attribute this to the active tag's less accurate positions and non-line-of-sight conditions.
- Simulation: 89 anchors over 6382 m² with 5, 20 or 100 tags. AIMD averages 634, 1173 and 2031 localizations per tag per day; a constant-rate scheme stays at 180 with 100 tags.
- Under the lowest-light harvesting profile (3.59 µW average), all tags and anchors discharged completely early in the year.

## Key technical points (ZH)
- 协议（基于作者此前的 WAKELOC）：唤醒呼叫、Poll、各锚节点错时应答，采用载波频偏校正的单边双向测距（N 个锚节点共 N+1 条消息），最后广播主动标签的位置，供被动标签做 TDoA。
- 节点在唤醒无线电监听状态下的深度睡眠功耗为 7.84 µW；一次定位耗时主动标签 84.52 ms、被动标签 34.18 ms。
- 微控制器开销：Levenberg-Marquardt 多边定位求解平均 1.86 ms，最优（Larsson）求解器为 14.98 ms；两者平均误差分别为 21.89 cm 与 21.68 cm。
- 被动 TDoA 使用主动标签的真值位置时平均误差 33.05 cm，使用主动标签的估计位置时为 25.66-25.70 cm。
- 机器人实测中，剔除离群值后被动标签的中位误差为 0.43-0.46 m，但平均误差达数米；作者归因于主动标签位置不够准确以及非视距条件。
- 仿真：6382 m² 内 89 个锚节点，5、20 或 100 个标签。AIMD 下每标签每天平均定位 634、1173、2031 次；固定速率方案在 100 标签时为 180 次。
- 在最弱光照采集曲线下（平均 3.59 µW），所有标签和锚节点在年初不久即完全耗尽电量。

## Why it matters / what's new (EN)
The paper joins wake-up radio signalling, passive-tag reuse of ranging messages and energy-aware scheduling in one hardware design with measured energy figures, so that anchors need no wired power. The long-term energy-neutrality result comes from simulation driven by measured power figures and indoor light data, and depends on the lighting: the darkest profile could not sustain even sleep and battery self-discharge.

## Why it matters / what's new (ZH)
该论文把唤醒无线电信令、被动标签复用测距消息和能量感知调度整合进一个硬件设计，并给出实测能耗，使锚节点无需有线供电。长期能量中性的结论来自以实测功耗和室内光照数据驱动的仿真，且取决于光照条件：最暗的采集曲线连睡眠功耗和电池自放电都无法维持。

## Images
![Block diagram and photo of the sensor node | 传感节点框图与实物照片](assets/2026-12-30_arxiv-eco-wakeloc-energy-neutral-uwb-rtls/hardware.png)
![Localization message exchange for active tag, anchors and passive tag | 主动标签、锚节点与被动标签的定位消息时序](assets/2026-12-30_arxiv-eco-wakeloc-energy-neutral-uwb-rtls/protocol.png)
