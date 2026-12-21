---
id: 2026-12-21_arxiv-wiscout-radio-visual-digital-twin-onsite-wifi-deployment-planning
date_published: 2026-12-17
date_found: 2026-12-21
technology: wifi
type: academic-paper
title_en: "WiScout: A Radio-Visual Digital Twin for On-Site WiFi Deployment Planning"
title_zh: "WiScout：面向现场 WiFi 部署规划的无线电-视觉数字孪生"
url: "https://arxiv.org/abs/2612.28046"
source_quality: full
topics: [digital-twin, AP-placement, deployment-planning, RSSI-prediction, inverse-rendering]
topic_primary: ai-for-wifi
topics_secondary: []
novelty_score: 3
---

## Summary (EN)
WiScout (Shanghai Jiao Tong University; accepted at IEEE INFOCOM 2027 per the arXiv comments) is an on-site digital-twinning system for WiFi access point (AP) deployment planning. It runs on the monocular camera, inertial measurement unit (IMU) and WiFi interface of a base-model smartphone. During a guided walkthrough it progressively builds a metric-scale dense visual twin and plans successive trajectory segments according to visual and radio informativeness.

From the recovered geometry it learns a "relightable and AP-differentiable" radio twin: fixed scene geometry as a voxel signed distance function (0.25 m cells), spatially varying materials as a neural BSDF covering specular reflection and diffuse scattering, and AP configurations as differentiable variables. Material parameters and AP transmit powers are estimated from real WiFi RSSI measurements by surface-centric volumetric inverse rendering, so the twin predicts RSSI for unseen AP placements without retraining and supports gradient-based (Adam) deployment optimisation.

The evaluation is software-in-the-loop in three real indoor scenes (Doorway 10 m x 20 m with one AP, Corridor 20 m x 48 m with two APs, Lobby 30 m x 50 m with three APs), using ASUS RT-AC86U APs in the 5 GHz band and the sensing set of a Samsung Galaxy S21. The authors report mean trajectory and Chamfer distance errors of 0.19 m and 0.24 m, and a median unseen-AP RSSI error of 3.99 dB across scenes. In the Doorway case the full workflow yields a plan with nearly 100% coverage in about 12 min.

## Summary (ZH)
WiScout（上海交通大学；arXiv 备注称已被 IEEE INFOCOM 2027 接收）是一套面向 WiFi 接入点（AP）部署规划的现场数字孪生系统，仅依赖入门级智能手机的单目摄像头、惯性测量单元（IMU）和 WiFi 接口。在引导式巡走过程中，系统逐步构建公制尺度的稠密视觉孪生，并依据视觉与无线电信息量规划后续轨迹段。

基于恢复出的几何结构，系统学习一个“可重光照且对 AP 可微”的无线电孪生：固定场景几何用体素符号距离函数（0.25 m 网格）表示，空间变化的材料用同时刻画镜面反射与漫散射的神经 BSDF 表示，AP 配置作为可微变量。材料参数与 AP 发射功率通过表面中心的体渲染逆渲染，由真实 WiFi RSSI 测量估计；孪生无需重新训练即可预测未见 AP 位置下的 RSSI，并支持基于梯度（Adam）的部署优化。

评估采用软件在环方式，在三个真实室内场景中进行（Doorway 10 m x 20 m、1 个 AP；Corridor 20 m x 48 m、2 个 AP；Lobby 30 m x 50 m、3 个 AP），使用 5 GHz 频段的 ASUS RT-AC86U AP 以及 Samsung Galaxy S21 的传感配置。作者报告平均轨迹误差和 Chamfer 距离误差分别为 0.19 m 和 0.24 m，各场景未见 AP 的 RSSI 误差中位数为 3.99 dB。在 Doorway 场景中，完整流程约 12 分钟产出覆盖率接近 100% 的部署方案。

## Key technical points (EN)
- Visual twin: dense monocular SLAM (MASt3R-SLAM) alternating with trajectory planning; metric scale recovered by aligning the camera trajectory to the planned metric trajectory with the Umeyama algorithm. Without alignment the reported trajectory error exceeds 10 m in all three scenes; with it, below 0.3 m.
- Radio twin: voxel-SDF geometry + neural BSDF + differentiable AP configuration; trained with Adam for 10,000 iterations on an RTX 3090 in about 3-6 min.
- Radio-twin baselines: RFDT, Sionna, NeRF2, GSRF. WiScout has the lowest unseen-AP RSSI error in every scene (Doorway 2.45 dB, Corridor 5.93 dB, Lobby 3.99 dB). The authors report NeRF2 and GSRF errors up to 39.9 dB on unseen APs.
- RFDT and Sionna were given ground-truth LiDAR geometry plus GPT-4o material estimates.
- Deployment-planning baselines: AutoMS (simulated annealing) and AutoBS (PPO). End-to-end Doorway workflow: visual twinning 5 min, radio twinning 3 min, planning 4 min (about 12 min total); AutoBS and AutoMS planning takes 32 and 76 min.
- Joint path-planning ablation: 92.0% material-observation coverage and 0.371 m closest-AP distance, versus 84.6% and 1.445 m for visual-only planning.
- Limits stated by the authors: the evaluation replays recorded RSSI with rendered views rather than a human walking; app-based IMU navigation and human-in-the-loop execution are future work.

## Key technical points (ZH)
- 视觉孪生：稠密单目 SLAM（MASt3R-SLAM）与轨迹规划交替进行；通过 Umeyama 算法将相机轨迹对齐到规划的公制轨迹以恢复尺度。论文报告，无对齐时三个场景轨迹误差均超过 10 m，有对齐时低于 0.3 m。
- 无线电孪生：体素 SDF 几何 + 神经 BSDF + 可微 AP 配置；使用 Adam 训练 10,000 次迭代，在 RTX 3090 上约 3-6 分钟。
- 无线电孪生对比基线：RFDT、Sionna、NeRF2、GSRF。WiScout 在每个场景的未见 AP RSSI 误差最低（Doorway 2.45 dB、Corridor 5.93 dB、Lobby 3.99 dB）。作者报告 NeRF2 与 GSRF 在未见 AP 上误差最高达 39.9 dB。
- RFDT 与 Sionna 获得了真值 LiDAR 几何以及 GPT-4o 估计的材料。
- 部署规划基线：AutoMS（模拟退火）与 AutoBS（PPO）。Doorway 端到端流程：视觉孪生 5 分钟、无线电孪生 3 分钟、规划 4 分钟（合计约 12 分钟）；AutoBS 与 AutoMS 仅规划就分别需要 32 和 76 分钟。
- 联合路径规划消融：材料观测覆盖率 92.0%、最近 AP 距离 0.371 m；仅视觉规划为 84.6% 与 1.445 m。
- 作者自述的局限：评估使用渲染视图回放已记录的 RSSI，而非真人巡走；基于 App 的 IMU 导航与人在回路执行留作未来工作。

## Why it matters / what's new (EN)
The paper targets AP-placement planning with a phone-only sensing set and a gradient-based optimiser over a learned radio twin. It is a measurement- and simulation-driven planning tool rather than a protocol change. Its results come from software-in-the-loop replay in three indoor scenes, and the authors state that human-in-the-loop execution has not been evaluated. No existing KB entry covers phone-based radio-visual twinning for AP placement.

## Why it matters / what's new (ZH)
该工作面向 AP 部署位置规划，仅用手机传感配置，并在学习得到的无线电孪生上进行基于梯度的优化。它是基于测量与仿真的规划工具，而非协议改动。结果来自三个室内场景的软件在环回放，作者说明尚未评估真人在回路执行。现有 KB 中尚无基于手机的无线电-视觉孪生用于 AP 部署的条目。

## Images
![WiScout system overview | WiScout 系统总览](https://arxiv.org/html/2612.28046v1/x1.png)
![Doorway deployment optimisation process | Doorway 场景部署优化过程](https://arxiv.org/html/2612.28046v1/6_4_optimization_process_doorway.png)
