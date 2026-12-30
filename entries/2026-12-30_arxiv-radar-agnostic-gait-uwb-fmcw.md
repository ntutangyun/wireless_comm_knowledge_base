---
id: 2026-12-30_arxiv-radar-agnostic-gait-uwb-fmcw
date_published: 2026-01-07
date_found: 2026-12-30
type: academic-paper
technology: uwb
title_en: "Towards Radar-Agnostic Gait Analysis Across UWB and FMCW Systems"
title_zh: "迈向与雷达体制无关的步态分析：UWB 与 FMCW 系统对比"
url: "https://arxiv.org/abs/2601.04415"
source_quality: full
topics: [UWB, UWB-radar, IR-UWB, FMCW, gait-analysis, health-sensing]
topic_primary: uwb-radar
topics_secondary: []
novelty_score: 2
cover: "https://arxiv.org/html/2601.04415v1/set-up_with_figure_new_6.png"
cover_kind: figure
---

## Summary (EN)
Charalambos Hadjipanayi, Maowen Yin, Alan Bannon, Ziwei Chen and Timothy G. Constandinou (Imperial College London and the UK Dementia Research Institute Care Research and Technology Centre) ask whether one processing framework can extract gait parameters from both an impulse-radio UWB radar and an FMCW radar. The arXiv version was submitted on 7 January 2026.

The two radars were mounted side by side and recorded simultaneously: a Novelda XeThru X4M03 IR-UWB radar (7.29 GHz centre, 1.4 GHz bandwidth) and an Infineon BGT60TR13C FMCW radar at 60 GHz using one of its three receive antennas. After sensor-specific early processing, both data streams pass through the same clutter removal, Doppler analysis and gait-event detection, without per-modality tuning. A marker-based motion-capture system with 28 cameras provides ground truth.

With 10 healthy participants, 46 walking recordings and 56 minutes of radar data, the authors report mean gait-parameter accuracy of 85-98% for both radars, with differences between them of at most 4.1%. They conclude that there is no practically meaningful performance difference between the two modalities under the shared pipeline.

## Summary (ZH)
Charalambos Hadjipanayi、Maowen Yin、Alan Bannon、Ziwei Chen 与 Timothy G. Constandinou（伦敦帝国理工学院及英国痴呆症研究所护理研究与技术中心）研究同一套处理框架能否同时从脉冲 UWB 雷达和 FMCW 雷达中提取步态参数。arXiv 版本提交于 2026 年 1 月 7 日。

两台雷达并排安装、同步采集：Novelda XeThru X4M03 脉冲 UWB 雷达（中心频率 7.29 GHz，带宽 1.4 GHz），以及 60 GHz 的英飞凌 BGT60TR13C FMCW 雷达（三根接收天线只用一根）。在各自的前端处理之后，两路数据经过相同的杂波抑制、多普勒分析和步态事件检测，不做针对单一体制的调参。真值由含 28 个相机的标记点动作捕捉系统提供。

在 10 名健康受试者、46 段步行记录、共 56 分钟雷达数据上，作者报告两种雷达的步态参数平均准确率均在 85-98% 之间，两者差异最多 4.1%，并认为在共享处理流程下两种体制没有实际意义上的性能差别。

## Key technical points (EN)
- Both radars were configured for 9 m maximum range, 5 cm range resolution and Doppler coverage up to 5.15 m/s, mounted 1 m high and 0.5 m from the walking path.
- Walking segments are detected automatically from each radar's feet-speed trajectory with a short-time autocorrelation method.
- Mean accuracy, FMCW / UWB: stride time 97.8 / 97.5%, stride length 91.3 / 92.3%, walking velocity 97.3 / 93.3%, swing time 84.8 / 87.9%, stance time 90.8 / 92.6%.
- Heel-strike and toe-off timing accuracy exceeds 99.7% for both radars.
- Agreement between the two radars is highest for walking speed (r about 0.98) and lower for stride length and stance time.
- Authors' stated limitations: young healthy participants, straight-line walking in a laboratory, one commercial device per modality and settings not optimised for each sensor.

## Key technical points (ZH)
- 两台雷达均配置为最大距离 9 m、距离分辨率 5 cm、多普勒速度覆盖最高 5.15 m/s，安装高度 1 m，距步行通道 0.5 m。
- 用短时自相关方法从每台雷达的脚部速度轨迹中自动检测步行片段。
- 平均准确率（FMCW / UWB）：步周期时间 97.8 / 97.5%，步长（stride length）91.3 / 92.3%，步行速度 97.3 / 93.3%，摆动期时间 84.8 / 87.9%，支撑期时间 90.8 / 92.6%。
- 两种雷达的足跟着地与足尖离地时刻准确率均超过 99.7%。
- 两台雷达之间在步行速度上一致性最高（r 约 0.98），步长与支撑期时间上较低。
- 作者自述局限：受试者均为年轻健康人，在实验室中直线行走，每种体制只评测一款商用器件，且参数未针对各传感器优化。

## Why it matters / what's new (EN)
The comparison holds the processing pipeline, placement and settings constant, so it speaks to whether a gait algorithm developed on IR-UWB radar carries over to FMCW hardware. The authors say the in-home case and clinical populations still need validation.

## Why it matters / what's new (ZH)
该对比固定了处理流程、摆放位置和参数设置，回答的是在脉冲 UWB 雷达上开发的步态算法能否迁移到 FMCW 硬件。作者表示居家场景和临床人群仍需验证。

## Images
![Experimental setup with the collocated radars and motion capture | 并排雷达与动作捕捉的实验布置](https://arxiv.org/html/2601.04415v1/set-up_with_figure_new_6.png)
![Data processing pipeline for the UWB and FMCW radars | UWB 与 FMCW 雷达的数据处理流程](https://arxiv.org/html/2601.04415v1/flowchart_5_crop.png)
