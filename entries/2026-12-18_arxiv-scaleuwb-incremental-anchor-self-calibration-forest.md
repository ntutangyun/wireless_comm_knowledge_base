---
id: 2026-12-18_arxiv-scaleuwb-incremental-anchor-self-calibration-forest
date_published: 2026-12-16
date_found: 2026-12-18
type: academic-paper
technology: uwb
title_en: "ScaleUWB: Ultra-Wideband Localization via Incremental Anchor Self-Calibration"
title_zh: "ScaleUWB：基于增量式锚点自标定的超宽带定位"
url: "https://arxiv.org/abs/2612.26277"
source_quality: full
topics: [UWB, anchor self-calibration, range bias, NLoS, DW1000, EKF-RTS, range-only SLAM, forest, localization]
topic_primary: uwb-ranging
topics_secondary: [uwb-radar]
novelty_score: 3
---

## Summary (EN)
arXiv 2612.26277 (eess.SP, submitted 16 December 2026) is by Zuoya Liu, Harri Kaartinen, Antero Kukko and Juha Hyyppä (Finnish Geospatial Research Institute FGI; Kukko and Hyyppä also at Aalto University) and Ruizhi Chen (The Chinese University of Hong Kong, Shenzhen). It presents ScaleUWB, a range-only UWB localization framework that discovers and calibrates its own anchor network while a tag moves through the site, with no surveyed anchor coordinates and no auxiliary sensors such as LiDAR or an IMU. The authors state that surveying anchors with a total station can take several hours even at medium-scale sites and is impractical once the network range exceeds the survey tool's coverage.

The framework has three parts. (1) A time-division signal schedule on DW1000-based devices: each round has an anchor-discovery slot (0.2 s), an anchor-to-anchor ranging slot (0.5 s) and a tag-localization slot (9.3 s); the tag ranges with at most five anchors per cycle, and one anchor-anchor ranging is budgeted at about 23 ms. (2) Self-expanding calibration: initialisation picks three anchors to form a triangle, and each newly discovered anchor is placed by least-squares multilateration against already-confirmed anchors, then admitted only after a cross-validation gate and Huber-robust filtering, so that errors are not propagated to later anchors. (3) A staged, offline self-calibration that estimates a per-anchor range bias for tag-anchor ranges and then refines the anchor coordinates jointly. The localization estimator is an EKF with an RTS smoother (EKF-RTS). The paper works in 2D and assumes all anchors are at the same height.

The experiment was run in a real forest of about 30 m x 50 m with sixteen anchors, on one freely walked trajectory of 923 s and about 357 m. A FARO Orbis backpack LiDAR-SLAM system, with a closed loop for drift reduction, served as the reference, and the UWB tag was co-mounted with it. The paper reports a median error of 15.4 cm and an RMSE of 19.3 cm over about 14,950 time-paired epochs (Table I: mean 16.9 cm, standard deviation 9.5 cm, P68 19.0 cm, P95 36.6 cm, maximum 61.7 cm). Points inside the anchor network had a median of 12.4 cm (92% of epochs under 20 cm); points on the periphery had a median of 17.0 cm (64% under 20 cm).

## Summary (ZH)
arXiv 2612.26277（eess.SP，2026 年 12 月 16 日提交）由芬兰地理空间研究院 FGI 的 Zuoya Liu、Harri Kaartinen、Antero Kukko、Juha Hyyppä（Kukko 与 Hyyppä 同时隶属阿尔托大学）以及香港中文大学（深圳）的 Ruizhi Chen 完成。论文提出 ScaleUWB：一种仅依赖测距的 UWB 定位框架，标签在现场移动的同时自动发现并标定锚点网络，无需测量的锚点坐标，也不需要 LiDAR、IMU 等辅助传感器。作者指出，用全站仪测量锚点位置即使在中等规模场地也可能耗时数小时，一旦网络范围超过测量工具覆盖范围便难以实施。

框架由三部分组成。（1）基于 DW1000 设备的时分信令时间表：每一轮包含锚点发现时隙（0.2 s）、锚点间测距时隙（0.5 s）和标签定位时隙（9.3 s）；标签每个周期最多与五个锚点测距，一次锚点间测距的时间预算约 23 ms。（2）自扩展标定：初始化时选取三个锚点构成三角形，之后每个新发现的锚点先通过对已确认锚点的最小二乘多边定位得到位置，再经交叉验证门限和 Huber 稳健滤波才被接纳，以避免误差传递给后续锚点。（3）分阶段的离线自标定：先估计每个锚点的标签-锚点测距偏差，再联合优化锚点坐标。定位估计器为带 RTS 平滑的 EKF（EKF-RTS）。论文在 2D 下工作，并假设所有锚点高度相同。

实验在约 30 m x 50 m 的真实森林中进行，布设 16 个锚点，轨迹为一条自由行走路径，时长 923 s、约 357 m。参考真值由 FARO Orbis 背包式 LiDAR-SLAM 系统提供（走闭环以降低漂移），UWB 标签与其共同安装。论文报告在约 14,950 个时间配对历元上中位数误差 15.4 cm、RMSE 19.3 cm（表 I：均值 16.9 cm，标准差 9.5 cm，P68 为 19.0 cm，P95 为 36.6 cm，最大 61.7 cm）。位于锚点网络内部的点中位数为 12.4 cm（92% 的历元低于 20 cm）；网络外围的点中位数为 17.0 cm（64% 低于 20 cm）。

## Key technical points (EN)
- **Anchor discovery and admission:** online, 11 of the 16 anchors were confirmed within about 250 s of the three-anchor seed, mostly by anchor-anchor (A-row) multilateration with occasional tag-anchor (T-row) fallback. The other five, the outermost and NLoS-prone ones, failed the online cross-validation gate and were added in an offline post-scan pass.
- **Value of the gate:** without cross-validation gating only nine of the sixteen anchors could be determined, and the median and RMSE degraded to about 32.4 cm and 69.9 cm.
- **Noise model:** the paper quotes A-row ranges at sigma of about 5 cm (double-sided two-way ranging, DW1000-based devices) and T-row ranges at about 20 cm, attributed to tag motion and tree-induced NLoS. The DW1000 radio configuration was channel 2, PRF 16 MHz, preamble length 2028 and 110 kbps.
- **Against three baselines on the same data** (MDS self-calibration, incremental localization without calibration, batch graph-SLAM): median error 24.1-26.1 cm for the baselines against 15.4 cm for ScaleUWB (a decrease of 36.1-41.0%), and RMSE 27.3-30.4 cm against 19.3 cm (a decrease of 29.3-36.5%). The authors say the baselines leave per-anchor tag-anchor range biases uncompensated.
- **Ablation:** per-anchor range-bias calibration moves median/RMSE from 24.2/27.4 cm to 17.7/21.6 cm; network refinement then gives 15.4/19.3 cm. The authors conclude that bias modelling is the dominant contributor and that network refinement can be omitted when compute is limited. Five estimators (forward EKF, particle filter, EKF-RTS, unscented RTS, particle smoothing) all reached a median near 15 cm; EKF-RTS was chosen for lowest computational cost.
- **Stated limitations:** the evaluation uses one trajectory at one forest site with sixteen anchors; UWB ranges alone cannot fix the absolute map scale, so a residual scale bias remains that one externally known baseline could remove; the reference LiDAR-SLAM trajectory itself carries centimeter-level local uncertainty; the paper calls for more sites, larger networks and repeated runs.

## Key technical points (ZH)
- **锚点发现与接纳：** 在线阶段，16 个锚点中有 11 个在三锚点种子建立后约 250 s 内被确认，主要通过锚点-锚点（A-row）多边定位，偶尔回退到标签-锚点（T-row）。其余 5 个为最外围、易受 NLoS 影响的锚点，未通过在线交叉验证门限，在离线的扫描后阶段才加入。
- **门限的作用：** 若不使用交叉验证门限，16 个锚点中只能确定 9 个，中位数和 RMSE 恶化至约 32.4 cm 和 69.9 cm。
- **噪声模型：** 论文给出 A-row 测距 sigma 约 5 cm（基于 DW1000 设备的双边双向测距），T-row 约 20 cm，归因于标签运动与树木引起的 NLoS。DW1000 射频配置为信道 2、PRF 16 MHz、前导码长度 2028、速率 110 kbps。
- **与三种基线在同一数据上的对比**（MDS 自标定、无标定的增量定位、批处理图 SLAM）：基线中位数误差 24.1-26.1 cm，ScaleUWB 为 15.4 cm（降低 36.1-41.0%）；RMSE 为 27.3-30.4 cm 对 19.3 cm（降低 29.3-36.5%）。作者称基线未补偿每个锚点的标签-锚点测距偏差。
- **消融：** 每锚点测距偏差标定将中位数/RMSE 由 24.2/27.4 cm 降至 17.7/21.6 cm；网络精化再降至 15.4/19.3 cm。作者结论是偏差建模贡献最大，计算受限时可省略网络精化。五种估计器（前向 EKF、粒子滤波、EKF-RTS、无迹 RTS、粒子平滑）中位数都在约 15 cm，最终因计算开销最低选用 EKF-RTS。
- **论文自述的局限：** 评估只用了一个森林场地的一条轨迹、16 个锚点；仅靠 UWB 测距无法确定地图绝对尺度，仍残留尺度偏差，引入一条外部已知基线可消除；参考的 LiDAR-SLAM 轨迹本身存在厘米级局部不确定度；论文提出需要更多场地、更大网络和重复实验。

## Why it matters / what's new (EN)
Anchor surveying is a recurring deployment cost in the KB's UWB positioning papers. This paper takes the range-only route: it grows the network from inter-anchor ranges while the tag walks, and it separates per-anchor range bias from anchor geometry. Its own ablation shows the bias term, not the estimator, drives most of the gain, and that the outermost anchors are the ones that need the offline pass. Related entries: the UWB-ASC anchor self-calibration dataset (2026-11-11_arxiv-uwb-asc-anchor-self-calibration-dataset, DW1000 modules, two-way ranging) and the industrial-robot anchor calibration paper that uses the robot's own pose estimates (2026-08-15_arxiv-uwb-amr-auto-anchor-calibration). ScaleUWB differs in using no pose source, but its evidence is a single forest trajectory, so the margins quoted above are one site's result.

## Why it matters / what's new (ZH)
锚点测量是知识库中 UWB 定位论文反复出现的部署成本。这篇论文走纯测距路线：标签行走时，利用锚点间测距逐步扩展网络，并把每个锚点的测距偏差与锚点几何分开处理。其自身消融表明，提升主要来自偏差项而非估计器，且最外围的锚点需要离线阶段。相关条目：UWB-ASC 锚点自标定数据集（2026-11-11_arxiv-uwb-asc-anchor-self-calibration-dataset，DW1000 模块，双向测距）以及利用机器人自身位姿估计的工业机器人锚点标定论文（2026-08-15_arxiv-uwb-amr-auto-anchor-calibration）。ScaleUWB 的不同之处是不需要任何位姿来源，但其证据仅来自一个森林场地的一条轨迹，上述改进幅度只是该场地的结果。

## Images
![ScaleUWB framework overview | ScaleUWB 框架概览](https://arxiv.org/html/2612.26277v1/Figure/Structure.png)
![Signal schedule: anchor discovery, anchor-anchor ranging, tag localization | 信令时间表：锚点发现、锚点间测距、标签定位](https://arxiv.org/html/2612.26277v1/Figure/SignalSchdule.png)
![Forest experimental scene and devices | 森林实验场景与设备](https://arxiv.org/html/2612.26277v1/Figure/Experimental.png)
