---
id: 2026-12-11_arxiv-fuse-multistatic-uav-detection-localization-velocity-5g-uplink-srs-pilots
date_published: 2026-12-08
date_found: 2026-12-11
technology: cellular
type: academic-paper
title_en: "Multistatic UAV Detection, Localization, and Velocity Estimation from 5G Uplink Pilots"
title_zh: "基于 5G 上行导频的多基地无人机检测、定位与速度估计"
url: "https://arxiv.org/abs/2612.13886"
source_quality: full
topics: [ISAC, uplink-sensing, SRS, UAV-detection, multistatic, distributed-ISAC, localization, digital-twin]
topic_primary: 6g-vision
topics_secondary: [cellular-ai, 5g-nr]
novelty_score: 3
cover: "https://arxiv.org/html/2612.13886v1/x1.png"
cover_kind: figure
---

## Summary (EN)

The paper studies passive detection of an unmanned aerial vehicle (UAV) by a cellular base station (BS) that reuses the uplink sounding reference signals (SRS) already sent by connected user equipments (UEs), so no dedicated sensing waveform or radar is needed. Each UE gives the BS a different bistatic view of the UAV. The difficulty is that channel estimates exported by a standard receiver carry timing, phase, gain and frequency-reference residuals that differ across UEs and SRS occasions, and the UAV echo is weak on every individual link, so thresholding each link before combining can discard it.

The authors present FUSE, a BS receiver that uses each UE's line-of-sight path to restore slow-time coherence and then combines geometrically consistent evidence from all UEs before applying a detection threshold. Position follows from the BS arrival direction and the fused bistatic range; the transverse velocity comes from the rate of change of the BS arrival angle (avoiding reflected-path Doppler bias); a radial component is added only from Doppler measurements that pass consistency checks. The signal model uses interleaved SRS combs, least-squares channel estimation with linear interpolation, and a uniform planar array at the BS.

Two evaluations are reported. In a statistical channel, FUSE localises the UAV within 10 m in 98 of 100 trials, with one false declaration in 100 target-free scenes, and meets both the 10 m position and 5 m/s velocity limits in 96 of 100 trials, against at most 11 of 40 for detection before fusion. In a Wireless InSite urban digital twin of the Kalasatama district in Helsinki, FUSE declares 40 of 42 coherent processing intervals, all within 10 m, with median position and velocity errors of 1.6 m and 1.6 m/s on the declared intervals. The paper compares against synchronisation, detect-then-fuse, CFAR with clustering, TDOA/AoA+TDOA and MUSIC+EKF variants adapted to its data; receiver impairments such as jitter, phase and AGC values are assumed rather than measured, and a stress case is also tested. All results are simulation-based.

## Summary (ZH)

本文研究蜂窝基站（BS）如何利用已连接用户设备（UE）发送的上行探测参考信号（SRS）被动检测无人机（UAV），无需专用感知波形或雷达。每个 UE 都为基站提供了对无人机的不同双基地视角。难点在于，标准接收机导出的信道估计带有因 UE 和 SRS 时机而异的定时、相位、增益和频率参考残差，而无人机回波在每条链路上都很弱，因此在合并之前对每条链路单独设定门限可能会丢失目标。

作者提出了 FUSE 基站接收机：利用每个 UE 的视距路径恢复慢时间相干性，然后在应用检测门限之前合并来自所有 UE 的几何一致证据。位置由基站到达方向与融合后的双基地距离得到；横向速度由基站到达角的变化率得到（避免反射路径多普勒偏差）；仅当多普勒测量通过一致性检验时才补充径向分量。信号模型采用交错的 SRS 梳状结构、带线性插值的最小二乘信道估计，以及基站端的均匀平面阵列。

论文给出两类评估。在统计信道中，FUSE 在 100 次试验中的 98 次将无人机定位在 10 m 以内，100 个无目标场景中有 1 次误报，并在 100 次试验中的 96 次同时满足 10 m 位置和 5 m/s 速度限值，而先检测后融合的方法最多只有 40 次中的 11 次。在赫尔辛基 Kalasatama 区的 Wireless InSite 城市数字孪生中，FUSE 在 42 个相干处理间隔中声明了 40 个，全部在 10 m 以内，已声明间隔的位置和速度误差中位数均为 1.6 m 和 1.6 m/s。论文与针对其数据改编的同步、先检测后融合、CFAR 加聚类、TDOA/AoA+TDOA 以及 MUSIC+EKF 等方法进行了比较；抖动、相位和 AGC 等接收机非理想参数为假设值而非实测值，并测试了一个压力场景。所有结果均基于仿真。

## Key technical points (EN)

- Sensing uses existing uplink SRS from multiple UEs; interleaved combs avoid collisions; the unambiguous delay window is limited by the comb spacing and the receiver does not remove that ambiguity.
- UE line-of-sight path restores slow-time coherence across SRS occasions despite per-UE timing, phase, gain and frequency-reference residuals.
- Fusion before detection: geometrically consistent evidence from all UE links is combined ahead of the threshold.
- The transverse velocity comes from the rate of change of the BS arrival angle (avoiding reflected-path Doppler bias); a radial component is added only from Doppler measurements that pass consistency checks.
- Statistical channel: 98/100 within 10 m, 1 false declaration in 100 target-free scenes, 96/100 meeting 10 m and 5 m/s, versus at most 11/40 for detect-then-fuse.
- Urban digital twin (Helsinki Kalasatama, ray tracing): 40/42 CPIs declared, all within 10 m; median position error 1.6 m and velocity error 1.6 m/s.
- Limit: the 42 digital-twin intervals are not independent: route R8 resamples route R1.

## Key technical points (ZH)

- 感知使用多个 UE 已有的上行 SRS；交错梳状结构避免冲突；无模糊时延窗口受梳间隔限制，接收机并不消除该模糊。
- 尽管各 UE 存在定时、相位、增益和频率参考残差，UE 的视距路径仍可恢复各 SRS 时机间的慢时间相干性。
- 先融合后检测：在门限判决前合并来自所有 UE 链路的几何一致证据。
- 横向速度由基站到达角的变化率得到（避免反射路径多普勒偏差）；仅当多普勒测量通过一致性检验时才补充径向分量。
- 统计信道：100 次中 98 次定位在 10 m 内，100 个无目标场景 1 次误报，96 次同时满足 10 m 与 5 m/s，先检测后融合最多为 40 次中的 11 次。
- 城市数字孪生（赫尔辛基 Kalasatama，射线追踪）：声明 42 个 CPI 中的 40 个，全部在 10 m 以内；位置误差中位数 1.6 m，速度误差中位数 1.6 m/s。
- 局限：42 个数字孪生时段并非相互独立：路线 R8 是对路线 R1 的重采样。

## Why it matters / what's new (EN)

The paper notes that none of the compared methods was designed for the channel estimates a standard BS exports from uplink SRS; it works from those estimates and explicitly models the per-UE offsets that make naive multi-link combining fail. Its main claim is that fusing before detecting recovers weak echoes that per-link detection loses. The evidence is simulation and a ray-traced twin with assumed impairments, so over-the-air performance is not shown.

## Why it matters / what's new (ZH)

论文指出，所比较的方法均非针对标准基站从上行 SRS 导出的信道估计而设计；本文基于这些估计，并显式建模了使朴素多链路合并失效的各 UE 偏差。其主要论点是先融合后检测能够恢复逐链路检测所丢失的弱回波。证据来自仿真和采用假设非理想参数的射线追踪孪生场景，未展示空口实测性能。

## Images

None.
