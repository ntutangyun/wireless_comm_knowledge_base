---
id: 2026-12-14_arxiv-anchorposer-uwb-imu-wearables-room-anchored-avatar-video
date_published: 2026-12-10
date_found: 2026-12-14
type: academic-paper
technology: uwb
title_en: "AnchorPoser: Real-Time Avatar Video from Noisy Wearables via Physics-Grounded Denoising and Room-Anchored Pose"
title_zh: "AnchorPoser：基于物理约束去噪与房间锚定姿态的可穿戴传感器实时头像视频"
url: "https://arxiv.org/abs/2612.15958"
source_quality: full
topics: [UWB, UWB-ranging, UWB-IMU-fusion, wearable-sensing, human-pose-estimation, anchor-based-localization, NLOS-range-error]
topic_primary: uwb-ranging
topics_secondary: []
novelty_score: 3
cover: "https://arxiv.org/html/2612.15958v1/method_overview.png"
cover_kind: figure
---

## Summary (EN)

The paper (University of North Carolina at Chapel Hill; Tarik Reza Toha, Gengwei Zhang, Zhenyu Wang, Tianlong Chen, Shahriar Nirjon; arXiv cs.CV) asks whether body-worn sensors alone can produce video of a person in their own room, with no camera at run time. AnchorPoser reads six body-worn tags; each tag records inertial (IMU) motion and ultra-wideband (UWB) distances to fixed anchors at known positions. A per-tag physics-grounded denoiser corrects each tag's orientation, displacement and range readings and predicts an uncertainty for them. A per-tag tracker then combines the corrected anchor distances with the IMU motion, and a recurrent network predicts the full-body pose and places the body around the waist tag's track. The pose drives a 3D Gaussian avatar rendered inside a scan of the room.

The authors collected a dataset called W2V: 264 sessions (1.6 h) from 13 subjects, with six tags ranging to four fixed UWB anchors, a static RGB-D camera and a room scan, synchronised at 30 Hz. They also evaluate on three public pose datasets (UIP-DB, GIP-DB, IMUPoser) with simulated anchor ranges. On W2V the body is placed 7.6 cm from the reference, against 11.6 cm for UWB2Video, the best baseline that also places the body in the room. The IMU-only method MobilePoser cannot place the body in the room at all. Pose error (MPJPE) is 13% lower than MobilePoser's. The full pipeline takes 27.5 ms per 30 Hz tick on one RTX 6000 Ada. The authors say their avatar's keypoints lie 11.3 px from the person's in the real camera, versus 11.4 px for a render of the reference pose.

## Summary (ZH)

论文（北卡罗来纳大学教堂山分校；Tarik Reza Toha、Gengwei Zhang、Zhenyu Wang、Tianlong Chen、Shahriar Nirjon；arXiv cs.CV）研究：仅靠随身传感器，能否在运行时不用摄像头就生成某人在自己房间里的视频。AnchorPoser 读取六个佩戴在身上的标签，每个标签记录惯性（IMU）运动，以及到已知位置固定锚点的超宽带（UWB）距离。每个标签各有一个物理约束去噪器，对其朝向、位移和测距读数做修正并预测不确定度；随后每标签跟踪器把修正后的锚点距离与 IMU 运动结合，循环网络预测全身姿态，并围绕腰部标签的轨迹放置身体。姿态再驱动在房间扫描中渲染的 3D 高斯头像。

作者采集了名为 W2V 的数据集：13 名受试者共 264 段（1.6 小时），六个标签对四个固定 UWB 锚点测距，并配有静态 RGB-D 相机和房间扫描，30 Hz 同步。他们还在三个公开姿态数据集（UIP-DB、GIP-DB、IMUPoser）上加入仿真锚点距离进行评估。在 W2V 上，身体位置与参考相差 7.6 cm，而同样能把身体放入房间的最佳基线 UWB2Video 为 11.6 cm；仅用 IMU 的 MobilePoser 则完全无法把人放入房间。姿态误差（MPJPE）比 MobilePoser 低 13%。完整流程在一块 RTX 6000 Ada 上每个 30 Hz 周期耗时 27.5 ms。作者称，其头像关键点在真实相机画面中与真人相距 11.3 像素，参考姿态渲染则为 11.4 像素。

## Key technical points (EN)

- Division of labour: the IMUs carry the pose and UWB carries the placement. In the ablations, removing UWB more than doubles root error (7.6 to 16.8 cm); removing the IMUs raises MPJPE from 6.1 to 8.2 cm and root error to 8.5 cm.
- Physics-grounded denoiser: the paper says it narrows the line-of-sight range spread from 0.18 m to 0.10 m, and its two-sigma intervals cover 86-96% of errors. Learning orientation, displacement and range directly from raw streams instead loses heading (100.4 deg versus 10.9 deg error).
- Robustness tests: with four unseen anchor layouts and no retraining, mean root error stays at most 17.2 cm, against more than 2.6 m for the two UWB+IMU baselines (UDP, UMotion) that share its sensing. A new layout only needs its anchor positions.
- Faulty ranges: on the 22 W2V test sessions with invalid ranges (beyond 15 m), MPJPE rises from 5.1 to 6.4 cm and root error from 6.0 to 8.4 cm.
- Stated context: body blocking biases UWB distances and a tag can report wrong distances; baselines that use only inter-tag UWB distances (UDP, UMotion) were given distances derived by multilateration of the same anchor ranges. Code and the W2V dataset are announced for release.

## Key technical points (ZH)

- 分工：IMU 负责姿态，UWB 负责定位到房间。消融实验中，去掉 UWB 会使根节点误差增加一倍以上（7.6 增至 16.8 cm）；去掉 IMU 则 MPJPE 从 6.1 升至 8.2 cm，根节点误差升至 8.5 cm。
- 物理约束去噪器：论文称其将视距测距离散度从 0.18 m 降到 0.10 m，两倍标准差区间覆盖 86%-96% 的误差。若直接从原始数据流学习朝向、位移和距离，则会丢失航向（误差 100.4 度对 10.9 度）。
- 鲁棒性测试：在四种未见过的锚点布局下无需重新训练，平均根节点误差至多 17.2 cm，而共享同样传感的两个 UWB+IMU 基线（UDP、UMotion）超过 2.6 m。新布局只需提供锚点位置。
- 异常测距：在 22 个含无效测距（超过 15 m）的 W2V 测试片段上，MPJPE 从 5.1 升至 6.4 cm，根节点误差从 6.0 升至 8.4 cm。
- 论文背景说明：人体遮挡会使 UWB 距离产生偏差，标签也可能给出错误距离；仅使用标签间 UWB 距离的基线（UDP、UMotion）使用同样的锚点测距经多点定位得到的距离。作者宣布将发布代码和 W2V 数据集。

## Why it matters / what's new (EN)

UWB ranging to fixed anchors is used here as a drift-free position reference for wearables, while IMUs supply the body pose; the paper shows the combination can be made robust to the body-blocking range errors and faulty tags that real UWB wearables produce. The contribution is the uncertainty-aware denoising of each tag's ranges and the anchor-based root placement, which the authors report keeps floor-contact error below half that of the only other baseline that places the body in the room. Results are on one real room with 13 subjects plus simulated anchors on public datasets, so the generalisation claims are bounded by that evidence.

## Why it matters / what's new (ZH)

这里 UWB 对固定锚点的测距被用作可穿戴设备无漂移的位置参考，而 IMU 提供身体姿态；论文表明，这一组合可以对真实 UWB 可穿戴设备中常见的人体遮挡测距误差和故障标签保持鲁棒。其贡献在于对每个标签测距的不确定度感知去噪，以及基于锚点的根节点定位；作者报告，与唯一另一个能把身体放入房间的基线相比，足部接触误差不到其一半。结果来自一间真实房间、13 名受试者，以及公开数据集上的仿真锚点，因此其泛化结论受限于这些证据。

## Images

None.
