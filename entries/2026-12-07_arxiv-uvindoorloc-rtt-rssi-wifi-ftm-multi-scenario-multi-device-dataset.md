---
id: 2026-12-07_arxiv-uvindoorloc-rtt-rssi-wifi-ftm-multi-scenario-multi-device-dataset
date_published: 2026-11-30
date_found: 2026-12-07
technology: wifi
type: academic-paper
title_en: "UVIndoorLoc-RTT&RSSI: A New Multi-Scenario Dataset for Wi-Fi Fine Time Measurements Indoor Localization Problems"
title_zh: "UVIndoorLoc-RTT&RSSI：面向 Wi-Fi 精细时间测量（FTM）室内定位的多场景新数据集"
url: "https://arxiv.org/abs/2612.00110"
source_quality: full
topics: [Wi-Fi FTM, 802.11mc, round trip time, RTT, RSSI, indoor localization, fingerprinting, dataset, Android, IPIN]
topic_primary: ftm-ranging
topics_secondary: []
novelty_score: 3
cover: "https://arxiv.org/html/2612.00110v1/RTT.drawio.png"
cover_kind: figure
---

## Summary (EN)
The paper (Miguel Matey-Sanz, Sara Martin-Frechina, Juan Carlos Santamaria-Pedron, Ignacio Miralles, Esther Dura, Jose M. Claver, Raul Montoliu, Antoni Perez-Navarro and Joaquin Torres-Sospedra; Universitat de Valencia, Universitat Jaume I and Universitat Oberta de Catalunya; arXiv 2612.00110, submitted 30 November 2026, 6 pages, 5 figures, 2 tables; the comments field says IPIN 2026 Conference; eess.SP) introduces UVIndoorLoc-RTT&RSSI, a public Wi-Fi dataset of Fine Time Measurement (FTM) round-trip time and RSSI recordings for indoor localization. The authors motivate it with the lack of shared benchmark datasets for fair comparison, citing the widely used UJIIndoorLoc as an RSSI-only example, and in the text they describe UVIndoorLoc as the first publicly available multi-scenario, multi-device dataset for Wi-Fi RTT and, in the abstract, as the largest dataset of its kind. These are the authors' own statements.

The dataset covers three scenarios at the School of Engineering of the Universitat de Valencia, about 534 m2 in total as the authors state: a laboratory (9.02 x 6.57 m) with a long corridor (62.61 x 2.16 m), a large meeting room (18.25 x 8.38 m, with an adjacent corridor), and an auditorium (21.37 x 9.89 m, of which 16.38 x 9.29 m is used, excluding the stage). Because none of the building's access points supported FTM, they deployed 8 Google Nest WiFi Pro units as RTT-capable APs (8 APs in scenario 1, 6 in each of scenarios 2 and 3) and reused them across scenarios, so the dataset reports up to 20 APs. Measurements were taken with three Android phones on a 0.8 m tripod: a Poco X3 Pro (Android 12), a Google Pixel 10 and a Samsung Galaxy S24 Ultra (both Android 16), using the WiFiRTTChecker app at 10 Hz for 60 s per point (the real rate depends on device and Android version). Reference locations number 54 training and 39 evaluation points in scenario 1, 60 and 30 in scenario 2, and 27 and 18 in scenario 3, each measured with a laser tool relative to a scenario origin; training data use at least two receiver orientations, and evaluation data were collected twice, immediately after training and after one or more days. The release holds 244,748 samples in a training file and two test files, with per-AP distance, standard deviation, RSSI, number of measurements and NLoS label (0 line of sight, 1 partial NLoS, 2 full NLoS) alongside location, orientation and timestamps.

Two baselines are given, both using RTT only. For 1D ranging with the distances Android reports, the mean absolute error is 1.52 m (standard deviation 3.17 m, maximum 300.84 m). For 3D positioning with 1-nearest-neighbour fingerprinting on the full training set, the mean error is 1.29 m (standard deviation 1.30 m, maximum 54.31 m); the CDFs differ by scenario and phone. The data are measurements taken in the authors' own deployments. The authors say the dataset and the package to reproduce the baselines are publicly released and that further releases with more environments, scenarios and devices are planned. The full PDF text was read.

## Summary (ZH)
本文（Miguel Matey-Sanz、Sara Martin-Frechina、Juan Carlos Santamaria-Pedron、Ignacio Miralles、Esther Dura、Jose M. Claver、Raul Montoliu、Antoni Perez-Navarro、Joaquin Torres-Sospedra；瓦伦西亚大学、海梅一世大学与加泰罗尼亚公开大学；arXiv 2612.00110，2026 年 11 月 30 日提交，6 页、5 幅图、2 张表；备注栏注明 IPIN 2026 Conference；eess.SP）介绍了 UVIndoorLoc-RTT&RSSI，一个面向室内定位的公开 Wi-Fi 数据集，包含精细时间测量（FTM）往返时间（RTT）和 RSSI 记录。作者的动机是缺少可用于公平比较的共享基准数据集，并以被广泛使用的 UJIIndoorLoc（仅含 RSSI）为例；正文称 UVIndoorLoc 是首个公开的多场景、多设备 Wi-Fi RTT 数据集，摘要称其为同类中最大的数据集。这些都是作者自己的表述。

数据集覆盖瓦伦西亚大学工程学院的三个场景，作者给出的总面积约 534 平方米：一间实验室（9.02 x 6.57 米）及其长走廊（62.61 x 2.16 米）、一间大会议室（18.25 x 8.38 米，另含相邻走廊）以及一个礼堂（21.37 x 9.89 米，除去舞台后使用 16.38 x 9.29 米）。由于楼内没有支持 FTM 的接入点，作者部署了 8 台 Google Nest WiFi Pro 作为支持 RTT 的 AP（场景 1 部署 8 台，场景 2 和 3 各 6 台），并在场景间复用，因此数据集最多涉及 20 个 AP。测量使用三部放在 0.8 米三脚架上的 Android 手机：Poco X3 Pro（Android 12）、Google Pixel 10 和三星 Galaxy S24 Ultra（均为 Android 16），使用 WiFiRTTChecker 应用，每个点 10 Hz、持续 60 秒（实际速率取决于设备和 Android 版本）。参考位置数量为：场景 1 有 54 个训练点和 39 个评估点，场景 2 为 60 个和 30 个，场景 3 为 27 个和 18 个，均以激光测距工具相对场景原点测量；训练数据至少包含两个接收朝向，评估数据采集两次，一次紧随训练数据之后，一次在一天或更久之后。发布数据共 244,748 个样本，分为一个训练文件和两个测试文件，包含每个 AP 的距离、标准差、RSSI、测量次数和 NLoS 标签（0 为视距，1 为部分非视距，2 为完全非视距），以及位置、朝向和时间戳。

论文给出两个基线，均只使用 RTT。使用 Android 报告的距离做一维测距，平均绝对误差为 1.52 米（标准差 3.17 米，最大 300.84 米）。使用完整训练集做 1 近邻指纹的三维定位，平均误差为 1.29 米（标准差 1.30 米，最大 54.31 米）；累积分布随场景和手机而不同。这些数据是作者在自己部署中采集的实测数据。作者称数据集和复现基线的软件包已公开发布，并计划发布包含更多环境、场景和设备的后续版本。已阅读完整 PDF 文本。

## Key technical points (EN)
- Three scenarios at one building (lab + long corridor; large meeting room; auditorium), about 534 m2 per the authors; 8 Google Nest WiFi Pro APs deployed as RTT responders (8 / 6 / 6 per scenario), reused across scenarios.
- Three Android phones (Poco X3 Pro, Pixel 10, Galaxy S24 Ultra), 10 Hz for 60 s per reference point; 244,748 samples; per-AP distance, std, RSSI, measurement count and NLoS label (0/1/2).
- Reference points: 54 / 39, 60 / 30 and 27 / 18 (training / evaluation) for scenarios 1, 2, 3; evaluation recorded twice (right after training and 1 or more days later) to assess data degradation over time.
- Baselines (RTT only): 1D ranging mean absolute error 1.52 m; 3D 1-NN fingerprinting mean error 1.29 m.
- Technology-agnostic collection protocol is described (origin by laser tool, floor stickers, tripod, fixed time window) for adding scenarios; further releases are planned.

## Key technical points (ZH)
- 同一栋楼内的三个场景（实验室加长走廊、大会议室、礼堂），作者给出总面积约 534 平方米；部署 8 台 Google Nest WiFi Pro 作为 RTT 响应端（各场景 8 / 6 / 6 台），在场景间复用。
- 三部 Android 手机（Poco X3 Pro、Pixel 10、Galaxy S24 Ultra），每个参考点 10 Hz、60 秒；共 244,748 个样本；包含每个 AP 的距离、标准差、RSSI、测量次数和 NLoS 标签（0/1/2）。
- 参考点（训练 / 评估）：场景 1、2、3 分别为 54 / 39、60 / 30 和 27 / 18；评估数据采集两次（紧随训练之后，以及一天或更久之后），用以评估数据随时间的退化。
- 基线（仅 RTT）：一维测距平均绝对误差 1.52 米；三维 1 近邻指纹定位平均误差 1.29 米。
- 论文描述了与技术无关的采集协议（激光测距确定原点、地面贴纸、三脚架、固定时间窗），便于新增场景；计划发布后续版本。

## Why it matters / what's new (EN)
The KB's FTM/ranging bin includes Wi-Fi RTT localization papers such as 2026-09-15_arxiv-wifi-rtt-localization-production-wlan and 2026-11-25_arxiv-walks2maps-wifi-rtt-motion-crowdsourced-indoor-geometry; this entry covers a measured public dataset with raw per-AP RTT, RSSI and NLoS labels from three phones, with a re-collected test set to look at drift over time. The baselines are deliberately simple and report large maximum errors (300.84 m in ranging), which the paper does not discuss in the text read. The authors' "first" and "largest" statements are theirs and were not independently checked.

## Why it matters / what's new (ZH)
知识库的 FTM/测距主题包含 Wi-Fi RTT 定位论文，例如 2026-09-15_arxiv-wifi-rtt-localization-production-wlan 和 2026-11-25_arxiv-walks2maps-wifi-rtt-motion-crowdsourced-indoor-geometry；本条涉及一个实测公开数据集，包含三部手机的每个 AP 的原始 RTT、RSSI 和 NLoS 标签，并有重新采集的测试集用于观察随时间的漂移。基线刻意保持简单，并报告了很大的最大误差（测距中为 300.84 米），所阅读的正文未对此展开讨论。作者关于“首个”和“最大”的说法是其自身表述，未经独立核实。
