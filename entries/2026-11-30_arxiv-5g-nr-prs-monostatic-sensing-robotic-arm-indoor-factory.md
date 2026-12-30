---
id: 2026-11-30_arxiv-5g-nr-prs-monostatic-sensing-robotic-arm-indoor-factory
date_published: 2026-11-04
date_found: 2026-11-30
type: academic-paper
technology: cellular
title_en: "5G NR Sensing of Robotic Arm Motion in Indoor Factory Environments"
title_zh: "室内工厂环境中的 5G NR 机械臂运动感知"
url: "https://arxiv.org/abs/2611.28053"
source_quality: full
topics: [5G-NR, ISAC, PRS, 3GPP-InF, TR-38.901, robotic-arm, monostatic-sensing, quasi-deterministic-channel]
topic_primary: 6g-vision
topics_secondary: [6g-vision]
novelty_score: 3
cover: "https://arxiv.org/html/2611.28053v1/figures/roboticArmFigure.png"
cover_kind: figure
---

## Summary (EN)

Neeraj Varshney, Anuraag Bodi, Steve Blandino, Jian Wang, Camillo Gentile and Nada Golmie evaluate monostatic integrated sensing and communication (ISAC) with 5G NR Positioning Reference Signals (PRS) for tracking an articulated robotic arm in the 3GPP Indoor Factory (InF) scenarios. The paper builds on a measurement-derived, part-specific quasi-deterministic (QD) channel model of a robotic arm, created from RF, camera and LiDAR measurements and a digital twin, and adds hierarchical kinematic transformations so arbitrary, mechanically consistent motion profiles can be generated. The time-varying arm response is superposed on the standardised 3GPP InF background channel (TR 38.901); the authors state this is not presented as a replacement for or extension of the 3GPP InF model.

The sensing chain uses downlink PRS on a CP-OFDM waveform: least-squares channel estimates, an inverse FFT to range profiles, slow-time mean subtraction to remove static clutter, and a Doppler FFT to form range-Doppler maps. A stop in motion collapses Doppler energy towards the zero-Doppler bin, which the paper presents as an indicator for motion-seizure fault detection. The evaluation is a single representative transmission-reception point (TRP) from the 18-TRP 3GPP ISAC InF layout, with communication traffic not considered.

Results are given for sparse-clutter (InF-SH) and dense-clutter (InF-DH) halls. The authors conclude that when detection occurs, estimation errors are low, and that the dominant limit is sensing-link availability under blockage and directional antenna gain. They point to improved beamforming, spatial diversity and multi-TRP cooperation as needed for reliable industrial sensing. Their simulators are cited as open-source software, QDRArm and 5GNRad, linked to NIST's usnistgov GitHub repositories.

## Summary (ZH)

Neeraj Varshney、Anuraag Bodi、Steve Blandino、Jian Wang、Camillo Gentile 与 Nada Golmie 评估在 3GPP 室内工厂（InF）场景中，利用 5G NR 定位参考信号（PRS）的单站（monostatic）通感一体（ISAC）对关节式机械臂的跟踪。论文基于此前由射频、摄像头与激光雷达测量及数字孪生构建的、源自测量的分部件准确定性（QD）机械臂信道模型，并加入分层运动学变换，以生成任意且力学上自洽的运动轨迹。随时间变化的机械臂响应被叠加到标准化的 3GPP InF 背景信道（TR 38.901）上；作者声明这并非对 3GPP InF 模型的替代或扩展。

感知链路使用 CP-OFDM 波形上的下行 PRS：最小二乘信道估计、逆 FFT 得到距离像、慢时间均值相减以去除静态杂波，再做多普勒 FFT 形成距离-多普勒图。运动停止会使多普勒能量向零多普勒单元集中，论文将其作为运动卡停故障检测的指示。评估采用 18 个 TRP 的 3GPP ISAC InF 布局中的单个代表性收发点（TRP），不考虑通信业务。

结果分别给出稀疏杂波（InF-SH）与密集杂波（InF-DH）厂房的情形。作者的结论是：一旦检测到目标，估计误差较低；主要限制是遮挡与定向天线增益下的感知链路可用性。他们指出可靠的工业感知需要改进波束赋形、空间分集与多 TRP 协作。其仿真器被引用为开源软件 QDRArm 与 5GNRad，链接指向 NIST 的 usnistgov GitHub 仓库。

## Key technical points (EN)

- Configuration: 4 GHz carrier, 100 MHz bandwidth, 30 kHz subcarrier spacing, PRS comb size 2 with 2 symbols per occasion, coherent processing interval of 128 PRS occasions (128 ms); TRP at 8 m height with an 8x8 dual-polarised (+/-45 degree) array, 0.5 lambda spacing, 8 dBi element gain and 65 degree half-power beamwidth, analog beamforming. The arm sits about 1 m above ground, inside the clutter layer.
- Scenarios (TR 38.901 InF): InF-SH is a 300 m x 150 m x 10 m hall with 50 m inter-site distance, 10 m clutter size, 20 percent density and 2 m effective clutter height; InF-DH is 120 m x 60 m x 10 m with 20 m inter-site distance, 2 m clutter size, 60 percent density and 6 m effective clutter height.
- Detection: in InF-SH, requiring detection probability of at least 90 percent limits effective coverage to 13.34 m around the TRP; InF-DH does not meet that requirement. In InF-DH the abstract reports detection probability of roughly 10 percent even with the arm directly beneath the TRP. The InF-SH map shows a "butterfly" pattern that the authors attribute to the 8x8 array with analog beamforming and fixed vertical tilt, which leaves gain lobes and nulls in azimuth.
- Doppler example over a 10 s motion: the base and shoulder stay at 0 Hz and the forearm reaches about +/-4 Hz; with 512 and 1024 slow-time observations (0.5 ms spacing) 7 and 4 of 78 time steps were missed detections.
- Velocity RMSE and 3D position RMSE are computed only for detected realisations; they are low and spatially uniform near the TRP in InF-SH and concentrated near the TRP in InF-DH, where most of the area is dominated by missed detections.

## Key technical points (ZH)

- 配置：载频 4 GHz，带宽 100 MHz，子载波间隔 30 kHz，PRS comb 大小 2、每次出现 2 个符号，相干处理间隔为 128 次 PRS 出现（128 ms）；TRP 高 8 m，8x8 双极化（+/-45 度）阵列，间距 0.5 lambda，阵元增益 8 dBi、半功率波束宽度 65 度，模拟波束赋形。机械臂距地面约 1 m，位于杂波层内。
- 场景（TR 38.901 InF）：InF-SH 为 300 m x 150 m x 10 m 的厂房，站间距 50 m，杂波尺寸 10 m，密度 20%，有效杂波高度 2 m；InF-DH 为 120 m x 60 m x 10 m，站间距 20 m，杂波尺寸 2 m，密度 60%，有效杂波高度 6 m。
- 检测：InF-SH 中若要求检测概率不低于 90%，有效覆盖仅为 TRP 周围 13.34 m；InF-DH 达不到该要求。摘要报告 InF-DH 中即便机械臂位于 TRP 正下方，检测概率也仅约 10%。InF-SH 的图中出现“蝴蝶”形图案，作者将其归因于 8x8 阵列、模拟波束赋形与固定垂直下倾，使方位上出现增益波瓣与零陷。
- 10 s 运动的多普勒示例：底座与肩部保持 0 Hz，前臂达到约 +/-4 Hz；采用 512 与 1024 个慢时间观测（间隔 0.5 ms）时，78 个时间步中分别有 7 个与 4 个漏检。
- 速度 RMSE 与三维位置 RMSE 仅对检测成功的样本计算；InF-SH 中靠近 TRP 处误差较低且空间上较均匀，InF-DH 中低误差区域集中在 TRP 附近，其余大部分区域以漏检为主。

## Why it matters / what's new (EN)

This adds an industrial, articulated-target data point to the KB's NR ISAC material: the study quantifies how detection availability, not estimation accuracy, limits monostatic PRS sensing in the standardised InF scenarios. All numbers come from simulation with a single TRP, no communication traffic and one 4 GHz / 100 MHz configuration; the paper leaves multi-TRP fusion out of scope.

## Why it matters / what's new (ZH)

这为 KB 中的 NR ISAC 内容增加了一个工业场景、关节式目标的数据点：研究量化了在标准化 InF 场景中，限制单站 PRS 感知的是检测可用性而非估计精度。所有数字均来自单 TRP、不含通信业务、4 GHz / 100 MHz 单一配置的仿真；多 TRP 融合不在论文范围内。

## Images

None.
