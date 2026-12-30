---
id: 2026-12-30_arxiv-ultra-diffusion-poser-uwb-imu
date_published: 2026-06-01
date_found: 2026-12-30
type: academic-paper
technology: uwb
title_en: "Ultra Diffusion Poser: Diffusion-Based Human Motion Tracking From Sparse Inertial Sensors and Ranging-Based Between-Sensor Distances"
title_zh: "Ultra Diffusion Poser：基于扩散模型、利用稀疏惯性传感器与传感器间测距的人体动作追踪"
url: "https://arxiv.org/abs/2606.02153"
source_quality: full
topics: [UWB, UWB-ranging, IMU-fusion, motion-capture, diffusion-model, wearables]
topic_primary: uwb-ranging
topics_secondary: []
novelty_score: 3
cover: "https://arxiv.org/html/2606.02153v1/main_figure_7-01.png"
cover_kind: figure
---

## Summary (EN)
Dominik Hollidt, Tommaso Bendinelli and Christian Holz (ETH Zurich) estimate full-body pose from six body-worn IMU sensors together with the UWB-ranged distances between them. The arXiv version was submitted on 1 June 2026; the paper is listed as CVPR 2026.

The authors' point is that earlier work used UWB distances only as an extra input feature and ignored the physical constraints they place on sensor positions. Their method, Ultra Diffusion Poser (UDP), is an autoregressive diffusion model with two additions. A Spatial Layout Module reconstructs the 3D sensor positions from the distances in closed form with multidimensional scaling, with a learned rotation estimator to orient the result. UWB-Diffusion Guidance then steers each sampling step toward poses whose inter-sensor distances agree with the measurements.

The authors report state-of-the-art results across most settings, with joint position error reduced by up to 22% over prior work. UWB distances in the AMASS, DanceDB, TotalCapture and DIP-IMU evaluations are synthesized from motion ground truth; UIP-DB and GIP-DB provide real recordings. On the noisier UIP-DB without fine-tuning, the earlier UIP method has lower joint position error than UDP.

## Summary (ZH)
Dominik Hollidt、Tommaso Bendinelli 与 Christian Holz（苏黎世联邦理工学院）利用六个穿戴式 IMU 传感器及其之间的 UWB 测距距离估计全身姿态。arXiv 版本提交于 2026 年 6 月 1 日，论文列为 CVPR 2026。

作者指出，此前工作只把 UWB 距离当作额外的输入特征，忽略了它们对传感器位置的物理约束。其方法 Ultra Diffusion Poser（UDP）是一个自回归扩散模型，并增加两项设计：空间布局模块用多维尺度分析从距离中以闭式方式重建传感器三维位置，再由学习得到的旋转估计器确定朝向；UWB 扩散引导则在每个采样步中把结果推向传感器间距离与测量值一致的姿态。

作者报告在多数设置下达到当前最优结果，关节位置误差相对先前工作最多降低 22%。AMASS、DanceDB、TotalCapture 与 DIP-IMU 评测中的 UWB 距离由动作真值合成；UIP-DB 与 GIP-DB 提供真实采集数据。在噪声更大的 UIP-DB 上、未做微调时，早先的 UIP 方法关节位置误差低于 UDP。

## Key technical points (EN)
- Inputs are sensor orientations, accelerations and the pairwise distance matrix; outputs are SMPL body pose and root translation.
- DIP-IMU joint position error: 3.42 cm for UDP against 4.38 cm for UMotion and 5.05 cm for UIP (both use UWB).
- GIP-DB (real recordings) with fine-tuning: 6.68 cm joint position error against 8.70 cm for GIP.
- UIP-DB (real recordings, UWB errors of 17.5 cm): without fine-tuning UDP has 11.72 cm against 10.65 cm for UIP; with fine-tuning 9.04 cm.
- Ablation on TotalCapture: removing both the Spatial Layout Module and the guidance raises joint position error from 3.76 cm to 4.39 cm.
- Stated limitations: sensitivity to very noisy UWB measurements (the guidance coefficient should be matched to the noise level), a fixed six-sensor layout, and no guarantee on foot skating or ground penetration.

## Key technical points (ZH)
- 输入为传感器朝向、加速度和两两距离矩阵；输出为 SMPL 人体姿态与根节点平移。
- DIP-IMU 关节位置误差：UDP 为 3.42 cm，同样使用 UWB 的 UMotion 为 4.38 cm、UIP 为 5.05 cm。
- GIP-DB（真实采集）微调后：关节位置误差 6.68 cm，GIP 为 8.70 cm。
- UIP-DB（真实采集，UWB 误差 17.5 cm）：未微调时 UDP 为 11.72 cm，UIP 为 10.65 cm；微调后为 9.04 cm。
- TotalCapture 消融：同时去掉空间布局模块和扩散引导后，关节位置误差从 3.76 cm 升至 4.39 cm。
- 作者列出的局限：对噪声很大的 UWB 测量敏感（引导系数应按噪声水平调整）、固定的六传感器布局，以及无法保证不出现脚部滑动或穿地。

## Why it matters / what's new (EN)
The work treats body-to-body UWB ranges as geometry that both conditions and constrains the pose model. The authors also note that body occlusion affects UWB, and their results show that how much the method gains depends on ranging quality: they point to modern, lower-noise UWB radios as important for real-world use.

## Why it matters / what's new (ZH)
该工作把人体上的 UWB 测距当作几何信息，既作为姿态模型的条件，又作为其约束。作者也指出人体遮挡会影响 UWB；其结果显示方法的收益取决于测距质量，并认为噪声更低的新型 UWB 无线芯片对实际应用很重要。

## Images
![Overview: IMU and UWB inputs, spatial layout and guided pose estimate | 总览：IMU 与 UWB 输入、空间布局与引导后的姿态估计](https://arxiv.org/html/2606.02153v1/main_figure_7-01.png)
![UDP model architecture | UDP 模型结构](https://arxiv.org/html/2606.02153v1/model_architecture_3.png)
