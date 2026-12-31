---
id: 2026-12-31_arxiv-hymn-dataset-descriptor-five-radios
date_published: 2026-04-22
date_found: 2026-12-31
type: academic-paper
technology: uwb
title_en: "Descriptor: A Hybrid Indoor and Indoor-Outdoor Positioning Multi-Technology Dataset (HYMN)"
title_zh: "数据描述：室内与室内外混合定位多技术数据集 HYMN"
url: "https://arxiv.org/abs/2604.20349"
source_quality: full
topics: [UWB, BLE, WiFi-FTM, 5G-NR, GNSS, indoor-positioning, dataset]
topic_primary: uwb-ranging
topics_secondary: []
novelty_score: 2
cover: "https://arxiv.org/html/2604.20349v1/Messplatte.png"
cover_kind: figure
---

## Summary (EN)

Muhammad Ammad, Albrecht Michler, Paul Schwarzbach and colleagues at TU Dresden describe HYMN (arXiv 2604.20349, submitted 22 April 2026), a time-synchronized localization data set collected in an indoor-outdoor scenario with five systems: UWB, Bluetooth Low Energy (BLE), Wi-Fi, 5G and GNSS. The authors state that existing data sets do not explicitly address seamless indoor-outdoor transitions or mobile users, and that hybrid multi-sensor data sets are rare.

The site is a 44 m x 18 m industrial hall in Torgau, Germany, with a driveway and gates on both sides. A measurement plate carrying all receivers was placed at 48 reference points (36 indoor, 12 transition) and held still for 3 minutes at each, with a Leica TS16 total station as ground truth. UWB uses two-way ranging with 10 anchors (ZigPos RTLS), BLE uses phase-based ranging with 5 anchors, Wi-Fi uses fine timing measurement with 6 HPE Aruba access points, 5G has 3 anchors and provides SNR, and GNSS pseudoranges come from a NovAtel receiver.

The descriptor reports ranging residuals over about 62,700 UWB, 49,700 BLE and 63,100 Wi-Fi measurements. Median residuals are 0.20 m for UWB, 1.44 m for Wi-Fi and 4.81 m for BLE; the UWB 99th percentile is 15.18 m. Data and preprocessing code are published (Zenodo DOI 10.5281/zenodo.17979434; GitHub TUD-ITVS/HYMN-dataset).

## Summary (ZH)

德累斯顿工业大学的 Muhammad Ammad、Albrecht Michler、Paul Schwarzbach 等人介绍了 HYMN 数据集（arXiv 2604.20349，2026 年 4 月 22 日提交）：在室内外场景中用 UWB、低功耗蓝牙（BLE）、Wi-Fi、5G 和 GNSS 五种系统采集的时间同步定位数据。作者指出，现有数据集没有明确针对室内外无缝过渡或移动用户场景，混合多传感器数据集也很少。

场地是德国托尔高一座 44 m x 18 m 的工业厂房，两侧有车道和大门。装有全部接收设备的测量板依次放在 48 个参考点上（室内 36 个、过渡区 12 个），每点静置 3 分钟，以 Leica TS16 全站仪为真值。UWB 采用双向测距、10 个锚点（ZigPos RTLS）；BLE 采用基于相位的测距、5 个锚点；Wi-Fi 采用精细时间测量、6 台 HPE Aruba 接入点；5G 有 3 个锚点、提供 SNR；GNSS 伪距来自 NovAtel 接收机。

文中基于约 62,700 条 UWB、49,700 条 BLE 和 63,100 条 Wi-Fi 测距数据给出残差统计：中位数分别为 UWB 0.20 m、Wi-Fi 1.44 m、BLE 4.81 m；UWB 的第 99 百分位为 15.18 m。数据与预处理代码已公开（Zenodo DOI 10.5281/zenodo.17979434；GitHub TUD-ITVS/HYMN-dataset）。

## Key technical points (EN)

- UWB residuals: mean 1.03 m, median 0.20 m, 75th percentile 0.36 m, 95th percentile 1.00 m, standard deviation 9.00 m.
- BLE residuals: mean 8.07 m, 95th percentile 26.74 m. Wi-Fi: mean 3.30 m, 95th percentile 12.20 m.
- Each 3-minute recording yields on average about 1,480 BLE, 1,407 UWB and 1,333 Wi-Fi measurements.
- Devices take timestamps from a common NTP reference at millisecond level; streams stay asynchronous at their own rates and are not resampled.
- Processed data come as CSV, Parquet and pickle, with raw logs kept; GNSS raw data include RINEX files.
- Only static acquisition is covered; the authors name dynamic acquisition as a next step.

## Key technical points (ZH)

- UWB 残差：均值 1.03 m，中位数 0.20 m，第 75 百分位 0.36 m，第 95 百分位 1.00 m，标准差 9.00 m。
- BLE 残差：均值 8.07 m，第 95 百分位 26.74 m；Wi-Fi：均值 3.30 m，第 95 百分位 12.20 m。
- 每段 3 分钟记录平均约有 1480 条 BLE、1407 条 UWB、1333 条 Wi-Fi 测量。
- 各设备从公共 NTP 参考取毫秒级时间戳；各数据流保持各自速率异步记录，不做重采样。
- 处理后数据提供 CSV、Parquet 和 pickle 格式，并保留原始日志；GNSS 原始数据含 RINEX 文件。
- 只覆盖静态采集，作者把动态采集列为下一步工作。

## Why it matters / what's new (EN)

This is the data descriptor behind two entries already in this KB: the cross-technology ranging study (2026-05-03_arxiv-cross-tech-ranging-robot-nav) and the positioning benchmark (2026-09-23_arxiv-hymn-benchmark-uwb-ble-wifi-positioning). It adds the hardware list, collection protocol, file layout and residual percentiles. Its median residuals differ slightly from those in the benchmark entry (0.27 m UWB, 1.46 m Wi-Fi, 4.76 m BLE). Crossref lists a 2026 version in IEEE Data Descriptions (DOI 10.1109/ieeedata.2026.3691044); this entry is based on arXiv v1.

## Why it matters / what's new (ZH)

本文是本知识库两条既有条目所用数据集的数据描述：跨技术测距研究（2026-05-03_arxiv-cross-tech-ranging-robot-nav）和定位基准测试（2026-09-23_arxiv-hymn-benchmark-uwb-ble-wifi-positioning）。它补充了硬件清单、采集流程、文件结构和残差百分位数。其残差中位数与基准测试条目中的数值（UWB 0.27 m、Wi-Fi 1.46 m、BLE 4.76 m）略有差异。Crossref 显示该文 2026 年发表于 IEEE Data Descriptions（DOI 10.1109/ieeedata.2026.3691044）；本条目依据 arXiv v1。

## Images
![Measurement plate carrying the receivers and the total-station prism | 搭载各接收设备与全站仪棱镜的测量板](https://arxiv.org/html/2604.20349v1/Messplatte.png)
![Indoor and outdoor measurement points on a geo-referenced aerial image | 地理配准航拍图上的室内外测量点](https://arxiv.org/html/2604.20349v1/fig/maps_coordinates.png)
