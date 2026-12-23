---
id: 2026-12-02_arxiv-anyamber-generalist-uwb-bearing-range-tracking
date_published: 2026-11-30
date_found: 2026-12-02
type: academic-paper
technology: uwb
title_en: "AnyAmber: A Generalist for Versatile Anonymous Bearing and Range Based Position Tracking"
title_zh: "AnyAmber：面向多种匿名方位与距离位置跟踪任务的通用网络"
url: "https://arxiv.org/abs/2611.41250"
source_quality: full
topics: [UWB, localization, ranging-bias, graph-neural-network, pose-graph-optimization, multi-robot, few-shot]
topic_primary: uwb-ranging
topics_secondary: []
novelty_score: 3
cover: "https://arxiv.org/html/2611.41250v1/teasing.png"
cover_kind: figure
---

## Summary (EN)

The paper (Zhejiang University, Hangzhou Normal University and Huzhou Institute of Zhejiang University; Wang, Jiao, Cao, Xiong, Wang; arXiv comments: accepted by 2026 Robotics: Science and Systems) addresses position tracking from UWB tag-to-anchor ranges and anonymous visual bearings. The authors observe that single-robot and multi-robot, single-tag and multi-tag, and with or without bearing configurations are usually handled by separately designed solvers or networks, and they propose one network, AnyAmber, for all four combinations (single/multi-robot x single/multi-tag).

The design reformulates the problems as one unified relative-localization problem. A heterogeneous EGAT graph network produces pose and covariance estimates, a Sensor-Embedded GRU filters UWB ranges and compensates bias, a temporal graph-attention network with multi-frame Sinkhorn assignment matches anonymous bearings to robots, and a two-stage differentiable pose-graph optimization (coarse and refined) is cascaded for accuracy. The model is jointly pretrained on a multi-scenario dataset (113 scenes, 317 trajectories and 210,589 frames overall, spanning 1 to 16 robots, 0 to 36 anchors and 1 to 6 tags; 108 scenes, 225 trajectories and 153,555 frames used for pretraining) and fine-tuned on a single trajectory of about 150 frames per target scene.

The authors report optimal or near-optimal accuracy across scenarios with that single-trajectory fine-tuning. On the public RCV dataset (6 sequences) the average RMSE is 0.22 m for AnyAmber versus 1.00 m for VIUNet and 2.56 m for plain pose-graph optimization.

## Summary (ZH)

论文（浙江大学、杭州师范大学、浙江大学湖州研究院；Wang、Jiao、Cao、Xiong、Wang；arXiv 备注：被 2026 Robotics: Science and Systems 接收）研究基于 UWB 标签到锚点测距与匿名视觉方位的位置跟踪。作者指出，单机器人与多机器人、单标签与多标签、有无方位观测等配置通常由各自专门设计的求解器或网络处理，并提出一个网络 AnyAmber 覆盖全部四种组合（单/多机器人 x 单/多标签）。

设计上把这些问题统一为一个相对定位问题：异构 EGAT 图网络输出位姿与协方差估计；Sensor-Embedded GRU 对 UWB 距离滤波并补偿偏差；带多帧 Sinkhorn 分配的时序图注意力网络完成匿名方位与机器人的匹配；再级联两阶段（粗、精）可微位姿图优化以提高精度。模型在多场景数据集上联合预训练（总计 113 个场景、317 条轨迹、210,589 帧，涵盖 1 至 16 个机器人、0 至 36 个锚点、1 至 6 个标签；预训练使用其中 108 个场景、225 条轨迹、153,555 帧），并在每个目标场景用约 150 帧的单条轨迹微调。

作者报告，仅用单条轨迹微调即可在各场景取得最优或接近最优的精度。在公开的 RCV 数据集（6 条序列）上，AnyAmber 的平均 RMSE 为 0.22 m，VIUNet 为 1.00 m，普通位姿图优化为 2.56 m。

## Key technical points (EN)

- Unified formulation: single- and multi-robot, single- and multi-tag, with or without anchors and with or without bearing measurements are cast as one relative-localization problem; a state mask supervises only the estimated states that are determined in a given setting (for example orientation is ambiguous for single-tag setups without bearings).
- UWB ranging correction: the Sensor-Embedded GRU is pretrained without sensor embeddings and gains a sensor embedding at fine-tuning to learn scene-specific noise and bias; in the ablation the authors state it reduces mean localization error by over 40% in scenarios with large ranging noise and bias.
- Data association: a temporal graph neural network with multi-frame Sinkhorn matching (variants split, sequential, compact; the compact variant with a 3-frame window and 100 Sinkhorn iterations is used in the final pipeline) reaches F1 of about 99% in the reported real-world line-of-sight and non-line-of-sight scenes with 5 robots.
- Optimization back end: coarse and refined differentiable pose-graph optimization; in the plane multi-robot multi-tag scenario without bearings the ablation RMSE falls from 3.13 m (EGAT alone) to 0.36 m with all modules.
- Few-shot behaviour: fine-tuned on one trajectory, the pretrained model gives lower error than a non-pretrained model fine-tuned on five trajectories in a single-robot single-tag simulation; in the lab line-of-sight multi-robot scene the authors state the error stays under 10 cm.
- Runtime: the reported per-frame pipeline time grows from 34.3 ms (4 robots) to 43.2 ms (16 robots) in the paper's timing table; code is released at github.com/HiOnes/AnyAmber.

## Key technical points (ZH)

- 统一建模：单/多机器人、单/多标签、有无锚点、有无方位观测被归结为同一个相对定位问题；状态掩码只监督在特定配置下可确定的状态（例如无方位观测的单标签场景中朝向存在歧义）。
- UWB 测距修正：Sensor-Embedded GRU 先在无传感器嵌入的条件下预训练，微调时加入传感器嵌入以学习场景特有的噪声与偏差；消融实验中作者称其在测距噪声与偏差较大的场景把平均定位误差降低 40% 以上。
- 数据关联：带多帧 Sinkhorn 匹配的时序图神经网络（split、sequential、compact 三种变体；最终流程采用 3 帧窗口、100 次 Sinkhorn 迭代的 compact 变体）在所报告的 5 机器人真实视距与非视距场景中 F1 约为 99%。
- 优化后端：粗、精两级可微位姿图优化；在无方位观测的平面多机器人多标签场景中，消融的 RMSE 从仅用 EGAT 的 3.13 m 降至全部模块的 0.36 m。
- 少样本表现：仅用一条轨迹微调时，预训练模型在单机器人单标签仿真中的误差低于用五条轨迹微调的非预训练模型；在实验室视距多机器人场景中，作者称误差保持在 10 cm 以内。
- 运行时间：论文计时表中，每帧流程耗时从 4 个机器人的 34.3 ms 增至 16 个机器人的 43.2 ms；代码发布于 github.com/HiOnes/AnyAmber。

## Why it matters / what's new (EN)

The paper's stated gap is that task-specific networks lack versatility while general pose-graph optimization is flexible but less accurate under non-Gaussian noise, multipath and other disturbances; AnyAmber is presented as a single pretrained network that covers the configurations and needs only a short fine-tuning trajectory per site. For UWB ranging, the part most relevant to the radio is the sensor-conditioned bias and noise filter, which the authors evaluate with hand-held multi-robot data affected by body occlusion, multipath and antenna placement. The evaluation is on the authors' own multi-scenario dataset plus one public dataset, and the paper does not report UWB radio-level (CIR) inputs.

## Why it matters / what's new (ZH)

论文指出的空白是：任务专用网络缺乏通用性，而通用位姿图优化虽灵活，但在非高斯噪声、多径等干扰下精度不足；AnyAmber 被描述为一个预训练网络，覆盖这些配置，每个现场只需较短的微调轨迹。对 UWB 测距而言，与射频最相关的部分是以传感器为条件的偏差与噪声滤波器，作者用受人体遮挡、多径和天线布置影响的手持多机器人数据对其评估。评估基于作者自建的多场景数据集和一个公开数据集，论文未报告 UWB 射频层（CIR）输入。
