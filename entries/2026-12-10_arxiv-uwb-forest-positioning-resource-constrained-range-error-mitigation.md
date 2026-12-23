---
id: 2026-12-10_arxiv-uwb-forest-positioning-resource-constrained-range-error-mitigation
date_published: 2026-12-08
date_found: 2026-12-10
type: academic-paper
technology: uwb
title_en: "Improved Ultra-Wideband-Based Positioning in a Forest Through Resource-Constrained Range Error Mitigation"
title_zh: "通过资源受限的测距误差抑制改进森林中的超宽带定位"
url: "https://arxiv.org/abs/2612.13919"
source_quality: full
topics: [UWB, ranging, NLoS-detection, range-error-mitigation, channel-impulse-response, forestry, DW1000, XGBoost, CNN, TinyML]
topic_primary: uwb-ranging
topics_secondary: []
novelty_score: 3
cover: "https://arxiv.org/html/2612.13919v2/rss-bias-testsite.jpg"
cover_kind: figure
---

## Summary (EN)

The paper (Wille Seppälä, Zuoya Liu, Harri Kaartinen, Antero Kukko and Juha Hyyppä of the Finnish Geospatial Research Institute FGI; Ruizhi Chen of CUHK, listed with a cuhk.edu.cn address; submitted to Expert Systems with Applications; arXiv comments: 26 pages, 13 figures) targets UWB ranging in forests, where tree trunks, branches and foliage obstruct the direct path and degrade accuracy. It trains supervised NLoS detectors (classifiers) and range-error estimators on channel impulse response (CIR) data collected in a forest, using extreme gradient tree boosting (XGBoost) and a small convolutional neural network ("REMnet"), and combines them into error-mitigation pipelines. It also corrects the received-signal-strength-dependent ranging bias that the Qorvo DW1000 transceiver shows in line-of-sight conditions. The model design is deliberately lightweight so inference can run on the UWB device itself.

The ranging dataset was collected at test site 1 using DW1000 devices on channel 5 with alternative double-sided two-way ranging: 60 ranging exchanges at each of 78 locations (38 LoS, 16 weak-LoS and 24 NLoS locations), with devices calibrated to a 12.00 m reference distance. In static and dynamic positioning experiments the mitigation reduced root-mean-squared error by 20-25% and mean absolute error by 22-27%, depending on tag dynamics. The authors' highlights state that the correction generalized to a separate forest test site and that even the lightweight models gave substantial gains. Reported model footprints are small: the XGBoost classifier and regressor need 6.8 kB and 2.1 kB of storage and about 0.004 kB of RAM, and the REMnet classifier and regressor need 14.1 kB and 10.5 kB of storage and 13.0 kB and 10.3 kB of RAM.

## Summary (ZH)

论文（Wille Seppälä、Zuoya Liu、Harri Kaartinen、Antero Kukko、Juha Hyyppä 来自芬兰地理空间研究所 FGI；Ruizhi Chen 来自香港中文大学（CUHK，邮箱域名为 cuhk.edu.cn）；投稿至 Expert Systems with Applications；arXiv 备注：26 页、13 幅图）针对森林中的 UWB 测距：树干、树枝和树叶会遮挡直达路径并降低精度。论文基于在森林中采集的信道冲激响应（CIR）数据，用极端梯度提升树（XGBoost）和一个小型卷积神经网络（"REMnet"）训练有监督的 NLoS 检测器（分类器）和测距误差估计器，并把它们组合成误差抑制流水线；同时还修正了 Qorvo DW1000 收发器在视距条件下随接收信号强度变化的测距偏差。模型设计刻意保持轻量，以便直接在 UWB 设备上推理。

测距数据集在试验场 1 使用 DW1000 设备采集，信道 5，采用替代式双边双向测距：78 个位置各做 60 次测距交换（38 个视距、16 个弱视距、24 个 NLoS 位置），设备按 12.00 m 参考距离做了校准。在静态和动态定位实验中，误差抑制使均方根误差降低 20%-25%，平均绝对误差降低 22%-27%，具体取决于标签的运动状态。作者在亮点中表示，该修正可推广到另一个独立的森林试验场，且即使是轻量模型也带来明显提升。报告的模型占用很小：XGBoost 分类器与回归器分别需要 6.8 kB 和 2.1 kB 存储、约 0.004 kB RAM；REMnet 分类器与回归器分别需要 14.1 kB 和 10.5 kB 存储、13.0 kB 和 10.3 kB RAM。

## Key technical points (EN)

- Pipeline: NLoS classification and range-error regression from CIR features, applied together as mitigation schemes, plus a separate RSS-dependent bias correction for LoS ranging on the DW1000.
- Data: 78 measurement locations in a forest; labels are LoS (38), weak LoS (16) and NLoS (24); 60 exchanges per location. PHY settings: channel 5, 16 MHz pulse repetition frequency, 2048-symbol preamble; antenna delay calibrated at 12.00 m.
- Models: XGBoost and the CNN REMnet are compared for both tasks; both families are small enough (under about 10 kB and 25 kB of storage respectively) for on-device inference.
- Evaluation covers NLoS classification and range-error estimation separately on test data, then static and dynamic positioning; results are given as RMSE (-20 to -25%) and MAE (-22 to -27%) improvement.
- The paper notes that existing mitigation solutions developed for indoor positioning are expected to have limited applicability in a forest environment, and says that to the authors' knowledge such mitigation had not been investigated in a forest environment.

## Key technical points (ZH)

- 流水线：基于 CIR 特征的 NLoS 分类与测距误差回归，组合成误差抑制方案；另对 DW1000 视距测距中随 RSS 变化的偏差单独修正。
- 数据：森林中 78 个测量位置；标签为视距（38）、弱视距（16）、NLoS（24）；每个位置 60 次交换。物理层设置：信道 5、16 MHz 脉冲重复频率、2048 符号前导码；天线延迟在 12.00 m 处校准。
- 模型：两类任务都比较了 XGBoost 与 CNN（REMnet）；两类模型都足够小（存储分别低于约 10 kB 和 25 kB），可在设备端推理。
- 评估先分别在测试数据上评估 NLoS 分类和测距误差估计，再评估静态与动态定位；结果以 RMSE（降低 20%-25%）和 MAE（降低 22%-27%）给出。
- 论文指出，为室内定位开发的现有抑制方案预计在森林环境中适用性有限，并称就作者所知，此类抑制方法此前未在森林环境中研究过。

## Why it matters / what's new (EN)

Learning-based NLoS detection and range-error correction has mainly been applied in indoor environments; this paper applies it to forest conditions, where obstruction comes from trunks, branches and foliage and the ground is the only major reflector. The footprint numbers show the mitigation suits resource-constrained applications. The evidence is two forest test sites with a DW1000, so it is a field-validation result rather than a new method family.

## Why it matters / what's new (ZH)

基于学习的 NLoS 检测与测距误差修正此前主要应用于室内环境；本文把它应用到森林环境，那里的遮挡来自树干、树枝和树叶，地面是唯一主要反射面。占用数据表明该抑制方法适用于资源受限的应用。证据来自两个使用 DW1000 的森林试验场，因此属于现场验证结果，而非新的方法类别。
