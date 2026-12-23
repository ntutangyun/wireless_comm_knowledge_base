---
id: 2026-12-10_arxiv-uwb-gnss-fused-low-power-anchor-localization
date_published: 2026-08-06
date_found: 2026-12-10
type: academic-paper
technology: uwb
title_en: "Towards a robust & scalable UWB-GNSS fused localization setup with low-power global localization capabilities"
title_zh: "迈向稳健可扩展的 UWB-GNSS 融合定位系统：低功耗全局定位能力"
url: "https://arxiv.org/abs/2612.13721"
source_quality: full
topics: [UWB, GNSS-fusion, anchor-self-localization, single-sided-two-way-ranging, low-power, LoRaWAN, Qorvo-DWM3000, Kalman-filter]
topic_primary: uwb-ranging
topics_secondary: []
novelty_score: 2
cover: "https://arxiv.org/html/2612.13721v1/Figures/setup_image.png"
cover_kind: figure
---

## Summary (EN)

The paper (arXiv cs.NI; the arXiv page gives the v1 submission date as 6 Aug 2026, with the listing appearing in December 2026) describes a battery-powered anchor network that fuses UWB inter-anchor ranging with low-cost GNSS to give continuous indoor-outdoor global localization. Each anchor is built on an ISP4520 module (nRF52832 microcontroller with a LoRa transceiver, used to send raw data to a central server over LoRaWAN), a Qorvo DWM3000 UWB module and, on a subset of anchors, a u-blox MAX-M10S GNSS receiver (about 25 mW), with an nPM1300 power-management IC that can switch the UWB and GNSS modules fully off between measurements.

The pipeline runs on the server. Anchors range to each other with single-sided two-way ranging (SS-TWR), up to 100 repeats per pair, in ID order to avoid collisions; GNSS-equipped anchors collect 60 position samples; a Kalman filter smooths both; the UWB distances give a relative anchor layout, which is then aligned to the GNSS frame by an optimal rotation, scale and translation and finally refined with a penalty that limits changes to the UWB-derived distances. After initialisation, anchor self-localization can be repeated at a lower rate to detect moved anchors, while tags are tracked at a much higher rate.

The paper reports a 34.9% improvement in real-world GNSS localization accuracy and 75.1% in simulation versus GNSS-only. In the six-anchor field deployment the RMSE was 1.109 (fused) versus 1.705 (GNSS-only); in simulation with three of six anchors carrying GNSS, RMSE fell from 2.193 to 0.547. Measured with a Nordic Power Profiler Kit II at 3.7 V, a hybrid system of three GNSS+UWB anchors and three UWB-only anchors drew 245.57 mW in total, versus 486.18 mW when all six anchors ran GNSS always-on (the comparison assumes a high localization rate with a 2 s update interval), a 49.5% reduction and about 40 mW per anchor.

## Summary (ZH)

论文（arXiv cs.NI；arXiv 页面给出的 v1 提交日期为 2026 年 8 月 6 日，列表于 2026 年 12 月出现）描述了一个由电池供电的锚点网络，把 UWB 锚点间测距与低成本 GNSS 融合，实现连续的室内外全局定位。每个锚点基于 ISP4520 模块（nRF52832 微控制器加 LoRa 收发器，通过 LoRaWAN 把原始数据发往中心服务器）、Qorvo DWM3000 UWB 模块，以及部分锚点上的 u-blox MAX-M10S GNSS 接收机（约 25 mW）；nPM1300 电源管理芯片可在两次测量之间把 UWB 和 GNSS 模块完全断电。

处理流水线在服务器上运行。锚点之间用单边双向测距（SS-TWR）互相测距，每对最多重复 100 次，并按 ID 顺序进行以避免冲突；带 GNSS 的锚点采集 60 个位置样本；用卡尔曼滤波平滑两类数据；UWB 距离给出锚点的相对布局，再通过最优旋转、缩放和平移对齐到 GNSS 坐标系，最后在限制 UWB 距离改变量的惩罚项下做精化。初始化之后，锚点自定位可以较低频率重复执行以发现锚点位置变动，而标签则以高得多的速率被跟踪。

论文报告，相对仅用 GNSS，实际 GNSS 定位精度提升 34.9%，仿真中提升 75.1%。在六锚点的现场部署中，融合方案的 RMSE 为 1.109，仅 GNSS 为 1.705；仿真中六个锚点里三个带 GNSS，RMSE 从 2.193 降到 0.547。用 Nordic Power Profiler Kit II 在 3.7 V 下测量，由三个 GNSS+UWB 锚点和三个仅 UWB 锚点组成的混合系统总功耗为 245.57 mW，而六个锚点全部常开 GNSS 时为 486.18 mW（该比较假设较高的定位速率，更新间隔为 2 s），降低 49.5%，约合每个锚点 40 mW。

## Key technical points (EN)

- Hardware per anchor: ISP4520 (nRF52832 + SX126x LoRa), Qorvo DWM3000, optional u-blox MAX-M10S; nPM1300 PMIC with load switches that power the UWB and GNSS rails down between measurements. Board size about 5 cm x 3.6 cm.
- Ranging: SS-TWR between all anchor pairs, up to 100 measurements per pair; centralised processing because the solution needs all anchors' data.
- Solution stages: Kalman-filtered UWB distances, relative layout by minimising distance error, rigid-plus-scale alignment to GNSS, and a penalised final refinement.
- Power: only a subset of anchors needs GNSS; the hybrid six-anchor setup was measured at 245.57 mW versus 486.18 mW all-GNSS.
- Simulation assumed 14 cm UWB ranging noise and GNSS noise set to the GNSS module's accuracy specification; the measured field result is the more modest 34.9% improvement.

## Key technical points (ZH)

- 每个锚点的硬件：ISP4520（nRF52832 + SX126x LoRa）、Qorvo DWM3000，可选 u-blox MAX-M10S；nPM1300 电源管理芯片通过负载开关在两次测量之间关断 UWB 和 GNSS 供电。板子尺寸约 5 cm x 3.6 cm。
- 测距：所有锚点两两之间做 SS-TWR，每对最多 100 次测量；因解算需要全部锚点的数据，所以采用集中式处理。
- 解算阶段：卡尔曼滤波后的 UWB 距离、通过最小化距离误差得到相对布局、与 GNSS 做刚体加缩放对齐，以及带惩罚项的最终精化。
- 功耗：只需部分锚点配备 GNSS；六锚点混合配置实测 245.57 mW，全 GNSS 为 486.18 mW。
- 仿真假设 UWB 测距噪声 14 cm，GNSS 噪声取 GNSS 模块的精度指标；实测现场结果的提升幅度较低，为 34.9%。

## Why it matters / what's new (EN)

The paper's stated motivation is to improve low-cost, low-power GNSS to sub-meter accuracy while keeping total system power minimal. It lets the UWB inter-anchor distances fix the anchor geometry and uses GNSS on only some anchors to place that geometry in global coordinates, with power numbers that make battery operation plausible. The field comparison covers one six-anchor deployment, so the 34.9% figure is a single-site result.

## Why it matters / what's new (ZH)

论文所述动机是把低成本、低功耗 GNSS 的精度提升到亚米级，同时保持系统总功耗最低。本文让 UWB 锚点间距离确定锚点几何关系，只在部分锚点上使用 GNSS 把该几何关系放到全局坐标中，其功耗数据使电池供电运行具有可行性。现场对比仅涵盖一个六锚点部署，因此 34.9% 是单一场地的结果。
