---
id: 2026-12-11_nearlink-ranging-error-analysis-lightweight-correction-industrial-icaace
date_published: 2026-03-20
date_found: 2026-12-11
type: academic-paper
technology: nearlink
title_en: "ICAACE 2026: NearLink ranging in an industrial park, IQR plus MAD plus segmented correction cuts mean absolute error from 100.93 cm to 27.06 cm"
title_zh: "ICAACE 2026：工业园区星闪测距误差分析，IQR+MAD+分段校正将平均绝对误差由 100.93 厘米降至 27.06 厘米"
url: "https://doi.org/10.1109/ICAACE69793.2026.11508710"
source_quality: "abstract_only (IEEE Xplore full text gated; abstract and venue/date metadata read via the OpenAlex record)"
topics: [NearLink, SparkLink, ranging, NLOS, multipath, industrial, error-correction]
topic_primary: nearlink-sle
topics_secondary: []
novelty_score: 4
---

## Summary (EN)

"Error Analysis and Lightweight Correction of Nearlink (Sparklink) Ranging in Complex Industrial Environments" (Jialong Zhang, Hangyu Zhou, Hongfang Lv; Shanghai Dianji University) was presented at the International Conference on Advanced Algorithms and Control Engineering (ICAACE), pp. 455-458, dated 2026-03-20 in OpenAlex (DOI 10.1109/ICAACE69793.2026.11508710). The paper starts from the observation that occlusion and metallic reflection in industrial parks, chemical plants and warehouse workshops cause multipath and NLOS propagation that degrades short-range ranging, showing up as larger systematic bias, stronger random fluctuation and more outliers. Using two sets of static point-by-point NearLink ranging measurements from an industrial park, the authors build a data-quality evaluation framework (error statistics, outlier ratio, distance coverage) to pick the most suitable dataset, then propose a three-step pipeline: interquartile-range (IQR) outlier removal per sample, median-absolute-deviation (MAD) identification of anomalous distance segments, and a segmented correction model with global linear calibration on nominal segments and bias compensation on anomalous ones. On the selected dataset they report mean absolute error falling from 100.93 cm to 27.06 cm and 95th-percentile absolute error from 129.00 cm to 37.21 cm.

## Summary (ZH)

《Error Analysis and Lightweight Correction of Nearlink (Sparklink) Ranging in Complex Industrial Environments》（Jialong Zhang、Hangyu Zhou、Hongfang Lv；上海电机学院）发表于先进算法与控制工程国际会议（ICAACE），第455-458页，OpenAlex 记录日期为 2026-03-20（DOI 10.1109/ICAACE69793.2026.11508710）。论文指出，工业园区、化工厂和仓储车间中的遮挡与金属反射会造成多径和 NLOS 传播，使短距测距出现更大的系统偏差、更强的随机波动和更多离群值。作者利用在工业园区采集的两组静态逐点星闪测距数据，先构建数据质量评估框架（误差统计、离群比例、距离覆盖）选出最合适的数据集，再提出三步轻量校正流程：基于四分位距（IQR）的逐样本离群剔除、基于中位数绝对偏差（MAD）的异常距离段识别，以及在正常段做全局线性标定、在异常段做偏差补偿的分段校正模型。在所选数据集上，论文报告平均绝对误差由 100.93 厘米降至 27.06 厘米，95 分位绝对误差由 129.00 厘米降至 37.21 厘米。

## Key technical points (EN)

- **Environment**: industrial park measurements with metallic reflection and occlusion (multipath, NLOS).
- **Error model**: "bias + fluctuation + outliers".
- **Pipeline**: IQR sample-level outlier removal, MAD anomaly-segment detection, segmented linear calibration plus bias compensation.
- **Data**: two static point-by-point measurement sets, ranked by a data-quality framework before use.
- **Reported results** (authors' own): MAE 100.93 cm to 27.06 cm; P95 absolute error 129.00 cm to 37.21 cm.
- **Positioning in the paper**: a front-end ranging data-processing step feeding later multi-source fusion localization.
- **Limits of this record**: abstract only; the NearLink air-interface mode, ranging method, and size of the datasets are not stated. The error figures come from one industrial park and are reported on the single selected dataset; whether fitting and evaluation used separate data is not stated in the abstract.

## Key technical points (ZH)

- **环境**：存在金属反射和遮挡（多径、NLOS）的工业园区测量。
- **误差模型**：“偏差 + 波动 + 离群值”。
- **流程**：IQR 逐样本离群剔除、MAD 异常段检测、分段线性标定加偏差补偿。
- **数据**：两组静态逐点测量，使用前经数据质量框架筛选。
- **报告结果**（作者自述）：MAE 由 100.93 厘米降至 27.06 厘米；P95 绝对误差由 129.00 厘米降至 37.21 厘米。
- **论文定位**：作为前端测距数据处理步骤，为后续多源融合定位提供输入。
- **本记录局限**：仅有摘要；未说明所用星闪空口模式、测距方法和数据集规模。误差数字来自单一工业园区、在所选单一数据集上报告；摘要未说明拟合与评估是否使用不同数据。

## Why it matters / what's new (EN)

NearLink ranging appears in the KB mainly through chip and alliance material. This paper gives a third-party view of raw ranging error in a harsh industrial setting, with a low-complexity statistical correction the authors position as a front-end ranging data-processing step. The error figures come from one industrial park and are reported on the single selected dataset; whether fitting and evaluation used separate data is not stated in the abstract. They therefore indicate the size of the problem rather than a general accuracy guarantee.

## Why it matters / what's new (ZH)

知识库中的星闪测距内容主要来自芯片和联盟材料。本文从第三方角度给出恶劣工业环境下的原始测距误差，并提出作者定位为前端测距数据处理步骤的低复杂度统计校正。误差数字来自单一工业园区、在所选单一数据集上报告；摘要未说明拟合与评估是否使用不同数据。因此反映的是问题规模，而非通用精度保证。

## Images

_No images._
