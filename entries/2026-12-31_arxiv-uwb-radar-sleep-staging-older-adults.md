---
id: 2026-12-31_arxiv-uwb-radar-sleep-staging-older-adults
date_published: 2026-01-07
date_found: 2026-12-31
type: academic-paper
technology: uwb
title_en: "Using Legacy Polysomnography Data to Train a Radar System to Quantify Sleep in Older Adults and People living with Dementia"
title_zh: "利用既有多导睡眠图数据训练雷达系统：量化老年人与认知症患者的睡眠"
url: "https://arxiv.org/abs/2601.04057"
source_quality: full
topics: [UWB, IR-UWB, radar, sleep-staging, transfer-learning, domain-adaptation, health-monitoring]
topic_primary: uwb-radar
topics_secondary: []
novelty_score: 3
cover: "https://arxiv.org/html/2601.04057v1/Fig/overview.png"
cover_kind: figure
---

## Summary (EN)

This paper (arXiv 2601.04057, submitted 7 January 2026; authors from Imperial College London, the University of Surrey, the University of Oslo and the UK Dementia Research Institute) classifies sleep stages from an impulse-radio UWB radar. The authors note that limited radar sleep data makes it hard to build models that generalize across cohorts and environments, so they train a network on large-scale polysomnography (PSG) data together with a small radar data set, using adversarial domain adaptation.

The source domain is the STAGES database (1,662 individuals), using a chest respiratory band and a wrist IMU. The target domain was recorded with a Novelda XeThru X4 radar at the UK DRI Clinical Research Facility in Surrey, with clinical PSG as the reference. It covers 47 older adults (mean age 71.2): 11 cognitively healthy participants with one bedside radar, then 36 participants, including 18 with prodromal or mild Alzheimer's disease, 11 caregivers and 7 healthy controls, with several radar positions. Two radar-derived channels, respiration and activity, feed a CNN and bidirectional LSTM that outputs four classes (wake, REM, light sleep, deep sleep) per 30-second epoch.

With domain adaptation, the authors report 79.5% accuracy and a Cohen's kappa of 0.65 under 5-fold cross-validation. The model trained on radar data alone reached 74.99% (kappa 0.59), and adding STAGES data without adaptation gave 71.05% (kappa 0.56). Training with the bedside position and testing on the overhead position gave 76.84% (kappa 0.61).

## Summary (ZH)

本文（arXiv 2601.04057，2026 年 1 月 7 日提交；作者来自帝国理工学院、萨里大学、奥斯陆大学及英国认知症研究所）用脉冲无线电 UWB 雷达做睡眠分期。作者指出，雷达睡眠数据有限，难以构建能跨人群、跨环境泛化的模型，因此借助对抗式领域自适应，把大规模多导睡眠图（PSG）数据与小规模雷达数据一起用于训练网络。

源域为 STAGES 数据库（1662 人），使用胸部呼吸带与腕部 IMU 信号。目标域在萨里的英国认知症研究所临床研究设施中用 Novelda XeThru X4 雷达采集，以临床 PSG 为参照，共 47 名老年人（平均年龄 71.2 岁）：第一阶段 11 名认知健康者，使用一台床头雷达；第二阶段 36 人，其中 18 名为前驱期或轻度阿尔茨海默病患者、11 名照护者、7 名健康对照，雷达放置在多个位置。雷达提取的呼吸与活动两路信号输入 CNN 加双向 LSTM 网络，按 30 秒一帧输出四类（清醒、REM、浅睡、深睡）。

作者报告：采用领域自适应时，5 折交叉验证的准确率为 79.5%，Cohen's kappa 为 0.65；只用雷达数据训练为 74.99%（kappa 0.59）；加入 STAGES 数据但不做自适应为 71.05%（kappa 0.56）；用床头位置训练、在头顶位置测试为 76.84%（kappa 0.61）。

## Key technical points (EN)

- Radar pre-processing: adaptive clutter removal, range-window selection by a respiration-to-noise ratio, respiration extracted from unwrapped phase with multivariate empirical mode decomposition, and an activity channel from the variance of received energy.
- Network: six residual bottleneck CNN blocks per channel and a two-layer bidirectional LSTM with attention; a domain discriminator behind a gradient-reversal layer plus a label-aware contrastive term.
- Per-class F1 with adaptation: wake 0.84, REM 0.71, light sleep 0.78, deep sleep 0.72.
- Mean radar minus PSG difference over 47 nights: total sleep time 12.3 ± 15.2 min, deep sleep -9.7 ± 7.7 min, sleep efficiency 3.4 ± 3.4 percentage points, REM 0.5 ± 7.4 min.
- In 22 records with an apnea-hypopnea index above 15, average accuracy was lower than in the others (75.2% vs 83.1%, p = 0.03); the authors found no significant difference between people with Alzheimer's disease and healthy controls.
- The authors' comparison table lists earlier four-class results in other groups, including 82.6% accuracy and kappa 0.73 with an IR-UWB radar in healthy young adults (Kwon et al., 2021).
- Limitations named by the authors: single-night monitoring only, and no daytime sleep.

## Key technical points (ZH)

- 雷达预处理：自适应杂波抑制；用呼吸噪声比选取距离窗口；对解缠相位做多元经验模态分解提取呼吸；活动通道取接收能量的方差。
- 网络：每路信号经 6 个残差瓶颈 CNN 块，再接带注意力的两层双向 LSTM；梯度反转层后接领域判别器，另加标签感知对比项。
- 采用自适应时各类 F1：清醒 0.84、REM 0.71、浅睡 0.78、深睡 0.72。
- 47 晚雷达减 PSG 的平均差：总睡眠时间 12.3 ± 15.2 分钟，深睡 -9.7 ± 7.7 分钟，睡眠效率 3.4 ± 3.4 个百分点，REM 0.5 ± 7.4 分钟。
- 呼吸暂停低通气指数大于 15 的 22 条记录平均准确率低于其余记录（75.2% 对 83.1%，p = 0.03）；作者未发现阿尔茨海默病患者与健康对照之间有显著差异。
- 作者的对比表列出了其他人群的更早四分类结果，其中 IR-UWB 雷达在健康年轻人上的准确率为 82.6%、kappa 0.73（Kwon 等，2021）。
- 作者指出的局限：只做了单夜监测，未评估白天睡眠。

## Why it matters / what's new (EN)

It adds an overnight, PSG-referenced sleep-staging result in older adults to this KB's UWB radar coverage, with the comparison between radar-only training and PSG-assisted training reported on the same cohort. Crossref lists a 2026 version in IEEE Transactions on Biomedical Engineering (DOI 10.1109/tbme.2026.3701134); this entry is based on arXiv v1.

## Why it matters / what's new (ZH)

本条目为本知识库的 UWB 雷达内容增加了一项以 PSG 为参照、面向老年人的整夜睡眠分期结果，并在同一人群上给出了“仅雷达训练”与“借助 PSG 数据训练”的对比。Crossref 显示该文 2026 年发表于 IEEE Transactions on Biomedical Engineering（DOI 10.1109/tbme.2026.3701134）；本条目依据 arXiv v1。

## Images
![Overview of radar-based sleep staging with PSG-to-radar transfer learning | 基于雷达的睡眠分期与 PSG 到雷达迁移学习总览](https://arxiv.org/html/2601.04057v1/Fig/overview.png)
![Experiment setup and floor map of the radar recording | 雷达采集实验布置与平面图](https://arxiv.org/html/2601.04057v1/Fig/experiment_set_up.PNG)
