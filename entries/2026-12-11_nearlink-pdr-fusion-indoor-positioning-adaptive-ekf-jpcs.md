---
id: 2026-12-11_nearlink-pdr-fusion-indoor-positioning-adaptive-ekf-jpcs
date_published: 2026-03-01
date_found: 2026-12-11
type: academic-paper
technology: nearlink
title_en: "J. Phys. Conf. Ser.: NearLink plus pedestrian dead reckoning with an adaptive EKF, 0.212 m mean error in a 20 m x 20 m lab"
title_zh: "J. Phys. Conf. Ser.：星闪与行人航迹推算（PDR）融合、自适应 EKF，20 米×20 米实验室平均误差 0.212 米"
url: "https://doi.org/10.1088/1742-6596/3209/1/012006"
source_quality: "abstract_only (full text not read; abstract and venue/date metadata read via the OpenAlex record)"
topics: [NearLink, SparkLink, indoor-positioning, PDR, Kalman-filter, sensor-fusion, IIoT]
topic_primary: nearlink-sle
topics_secondary: []
novelty_score: 3
---

## Summary (EN)

"Study on indoor positioning based on nearlink and PDR" (Xingchen Hou, Dongyang Zhang, Yachao Zhang; Shenyang Ligong University) appears in Journal of Physics: Conference Series vol. 3209, no. 1, article 012006, dated 2026-03-01 in OpenAlex (DOI 10.1088/1742-6596/3209/1/012006). The authors note that Wi-Fi, Bluetooth and inertial approaches suffer from multipath, occlusion and drift in Industry 4.0 / IIoT spaces. They propose fusing NearLink short-range communication technology with pedestrian dead reckoning (PDR) and add a residual-based adaptive extended Kalman filter (AEKF) that tunes its noise parameters dynamically. In experiments in a 20 m x 20 m laboratory meant to emulate smart-factory layouts, they report an average positioning error of 0.212 m and an RMSE of 0.245 m, better than NearLink-only or PDR-only solutions.

## Summary (ZH)

《Study on indoor positioning based on nearlink and PDR》（Xingchen Hou、Dongyang Zhang、Yachao Zhang；沈阳理工大学）发表于 Journal of Physics: Conference Series 第3209卷第1期，文章号 012006，OpenAlex 记录日期为 2026-03-01（DOI 10.1088/1742-6596/3209/1/012006）。作者指出 Wi-Fi、蓝牙和惯性方案在工业 4.0/工业物联网空间中受多径、遮挡和漂移影响。论文提出把星闪短距通信技术与行人航迹推算（PDR）融合，并引入基于残差的自适应扩展卡尔曼滤波（AEKF）动态调整噪声参数。在模拟智能工厂布局的 20 米×20 米实验室中，论文报告平均定位误差 0.212 米、均方根误差（RMSE）0.245 米，优于仅用星闪或仅用 PDR 的方案。

## Key technical points (EN)

- **Fusion**: NearLink positioning measurements combined with PDR in a filter.
- **Filter**: residual-based adaptive EKF that adjusts noise parameters online.
- **Testbed**: 20 m x 20 m laboratory emulating a smart-factory layout.
- **Reported results** (authors' own): mean error 0.212 m, RMSE 0.245 m, better than NearLink-only or PDR-only.
- **Targeted uses named by the authors**: autonomous mobile robots, human-robot collaboration, IIoT assets.
- **Limits of this record**: abstract only; the NearLink measurement type (ranging, RSSI or angle), anchor count and the single-only baseline errors are not given.

## Key technical points (ZH)

- **融合**：星闪定位测量与 PDR 在滤波器中结合。
- **滤波器**：基于残差的自适应 EKF，在线调整噪声参数。
- **测试环境**：模拟智能工厂布局的 20 米×20 米实验室。
- **报告结果**（作者自述）：平均误差 0.212 米，RMSE 0.245 米，优于仅星闪或仅 PDR。
- **作者提及的应用**：自主移动机器人、人机协作、工业物联网资产。
- **本记录局限**：仅有摘要；未给出星闪测量类型（测距、RSSI 或角度）、锚点数量及单一方案基线误差。

## Why it matters / what's new (EN)

It adds a sensor-fusion positioning data point for NearLink alongside the KB's ranging and RSSI-dataset items, with sub-0.3 m figures in a lab. The test is in a single laboratory room rather than a real factory, and the result is a short conference paper summarised from its abstract.

## Why it matters / what's new (ZH)

本文为知识库中已有的星闪测距和 RSSI 数据集条目增加了一个传感器融合定位的数据点，实验室内误差在 0.3 米以内。实验仅在单个实验室房间而非真实工厂中进行，且本记录依据短篇会议论文摘要。

## Images

_No images._
