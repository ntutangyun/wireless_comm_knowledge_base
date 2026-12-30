---
id: 2026-12-30_arxiv-gnss-interference-localization-adsb-lfl
technology: satellite
date_published: 2026-12-29
date_found: 2026-12-30
type: academic-paper
title_en: "GNSS Interference Source Localization by Dual-attribute Scoring method with ADS-B Crowdsourcing Data"
title_zh: "利用 ADS-B 众包数据、以双属性评分定位 GNSS 干扰源"
url: "https://arxiv.org/abs/2612.46456"
source_quality: full
topics: [GNSS, interference-localization, ADS-B, jamming]
topic_primary: sat-gnss-pnt
topics_secondary: []
novelty_score: 3
cover: "assets/2026-12-30_arxiv-gnss-interference-localization-adsb-lfl/cover.png"
cover_kind: screenshot
---

## Summary (EN)
Xiang Tian, Zhipeng Wang and Xin Chen (Shanghai Jiao Tong University and Beihang University) locate a ground source of GNSS interference from the ADS-B messages that aircraft already broadcast. Observations in a confirmed event interval are labelled normal or anomalous from navigation-quality and trajectory evidence. Those labels are imperfect, and flight routes sample the area unevenly.

Their method, label-field log-score localization (LFL), tests candidate source positions on a grid. For each candidate it fits a logistic response in which the chance of an anomalous label falls with distance, calibrated from the event's own data, then scores the candidate on both classes: anomalous observations support it, and it is penalised for predicting anomalies where normal observations were recorded. Averaging within each class keeps the much larger normal class from dominating.

On two retrospective events, each with three screening rules, the median distance to the reference source locations is 12.3 km for LFL and 17.4 km for a line-of-sight-only baseline. In six semi-synthetic settings that keep measured flight trajectories, LFL's median errors are 7.64-15.19 km, and including the normal-class score reduces the median error in all six.

The authors report where it does less well: under the strictest screening field the anomaly centroid and the line-of-sight baseline come closer in both events, and a secondary source raises the median error from 22.00 km to 51.72 km in the sensitivity test.

## Summary (ZH)
Xiang Tian、Zhipeng Wang 与 Xin Chen（上海交通大学、北京航空航天大学）利用飞机本就在广播的 ADS-B 报文定位地面 GNSS 干扰源。已确认事件时段内的观测依据导航质量与航迹证据被标为正常或异常。这些标签并不完美，航路对区域的采样也不均匀。

他们的标签场对数评分定位（LFL）方法在网格上检验候选干扰源位置。对每个候选点，用本次事件自身的数据标定一条逻辑斯蒂响应曲线，即观测被标为异常的概率随距离下降；再用两类观测共同评分：异常观测提供支持，而在记录到正常观测处预测出异常则受惩罚。按类别分别取平均，避免数量大得多的正常类主导结果。

在两个回溯事件（各采用三种筛选规则）上，LFL 到参考干扰源位置的距离中位数为 12.3 km，仅基于视距的基线为 17.4 km。在保留实测航迹的六种半仿真设置中，LFL 的误差中位数为 7.64-15.19 km，且计入正常类评分在全部六种设置中都降低了误差中位数。

作者也给出表现较弱的情形：在最严格的筛选规则下，两个事件中异常点质心和视距基线都更接近参考位置；敏感性试验中，出现次要干扰源会使误差中位数从 22.00 km 升至 51.72 km。

## Key technical points (EN)
- Radial anomaly proportions are estimated in 10 km bins with at least 20 observations each, smoothed, then approximated by a logistic curve.
- Normal observations are subsampled and reweighted when the radial profile is estimated.
- Baselines: anomalous-observation centroid, convex-cone fitting, weighted nonlinear least squares, Bernoulli spatial scan and line-of-sight only.
- The method assumes a single, roughly stationary transmitter with a radial effect.
- Missed detections rising from 0 to 0.6 raise the median error from 22.68 to 27.55 km.
- Real-event transmitter locations were identified by the relevant authorities; labels of individual observations are not independently known.

## Key technical points (ZH)
- 以 10 km 为分箱估计径向异常比例（每箱至少 20 个观测），平滑后用逻辑斯蒂曲线近似。
- 正常观测做下采样，在估计径向分布时重新加权。
- 基线包括：异常观测质心、凸锥拟合、加权非线性最小二乘、伯努利空间扫描和仅视距方法。
- 方法假设只有一个近似静止、影响呈径向分布的发射源。
- 漏检概率从 0 升到 0.6 时，误差中位数从 22.68 km 升至 27.55 km。
- 真实事件的发射源位置由有关部门确认；单条观测的标签并无独立真值。

## Why it matters / what's new (EN)
The method uses observations that show no anomaly as evidence against candidate positions, in addition to the anomalous ones, and needs no dedicated sensor network. The paper's evidence is two real events and semi-synthetic tests; extension to directional patterns and several transmitters is left to future work.

## Why it matters / what's new (ZH)
除异常观测外，该方法还把未出现异常的观测当作排除候选位置的证据，且不需要专门布设传感网络。论文的证据为两个真实事件和半仿真试验；向定向干扰图样和多发射源的扩展留待后续工作。

## Images
None.
