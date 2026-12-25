---
id: 2026-12-25_arxiv-upper-midband-o2i-2p9-15ghz-measurements
date_published: 2026-12-24
date_found: 2026-12-25
type: academic-paper
technology: cellular
title_en: "Which Building Geometry Matters? Multiband Outdoor-to-Indoor Channel Characterization and Geometry-Coupled Modeling from 2.9 to 15 GHz"
title_zh: "哪些建筑几何因素起作用？2.9–15 GHz 多频段室外到室内信道测量与几何耦合建模"
url: "https://arxiv.org/abs/2612.40470"
source_quality: full
topics: [6G, upper-mid-band, FR3, channel-measurement, outdoor-to-indoor, path-loss]
topic_primary: cellular-spectrum
topics_secondary: [6g-vision]
novelty_score: 3
cover: "https://arxiv.org/html/2612.40470v1/ch02_platform_and_calibration.png"
cover_kind: figure
---

## Summary (EN)
Liu, Tang, Zhang and co-authors (Beijing University of Posts and Telecommunications and Tsinghua University, arXiv 24 Dec 2026) measured outdoor-to-indoor (O2I) path loss at eight frequencies from 2.9 to 15 GHz, with a rooftop transmitter and indoor receivers on three floors of an adjacent campus building. The frequency comparisons use 226 indoor positions with valid data in every band.

Under a reference 10 Mb/s uplink budget (maximum allowable path loss 128.03 dB), coverage is 93.4% at 4.9 GHz, 70.8% at 6.1 GHz, 64.2% at 8 GHz, 61.1% at 10 GHz and 35.0% at 15 GHz. Reaching 90% coverage needs an extra 5.89 to 8.89 dB at 6.1 to 10 GHz and 10.78 dB at 15 GHz. At 8 GHz, coverage is 94.9% along a straight corridor and 35.9% in turning corridors and stairwells.

The authors then screen 40 geometric descriptors on ray-tracing data from 36 synthetic buildings and propose a geometry-coupled O2I model (GC-O2I). Over 30 spatial splits of 177 measured positions it reaches a mean test RMSE of 8.29 dB, against 11.21 dB for a calibrated 3GPP O2I model and 8.90 dB for each of two calibrated multiwall benchmarks.

## Summary (ZH)
Liu、Tang、Zhang 等人（北京邮电大学与清华大学，arXiv 2026 年 12 月 24 日）在 2.9 至 15 GHz 的八个频点上测量了室外到室内（O2I）路径损耗：发射机位于屋顶，接收点位于相邻校园建筑的三个楼层。频间比较使用在所有频段都有有效数据的 226 个室内点位。

按 10 Mb/s 参考上行预算（最大允许路损 128.03 dB），覆盖率在 4.9 GHz 为 93.4%，6.1 GHz 为 70.8%，8 GHz 为 64.2%，10 GHz 为 61.1%，15 GHz 为 35.0%。要达到 90% 覆盖，6.1 至 10 GHz 需额外 5.89 至 8.89 dB 余量，15 GHz 需 10.78 dB。8 GHz 下直走廊覆盖率为 94.9%，拐弯走廊与楼梯间为 35.9%。

作者随后用 36 栋合成建筑的射线追踪数据筛选 40 个几何描述量，提出几何耦合 O2I 模型（GC-O2I）。在 177 个实测点位的 30 次空间划分上，其平均测试 RMSE 为 8.29 dB；校准后的 3GPP O2I 模型为 11.21 dB，两个校准后的多墙基准均为 8.90 dB。

## Key technical points (EN)
- Sounder: 480 MHz measurement bandwidth, 511-symbol PN9 sequence, horn transmit antenna at 27.8 m height, omnidirectional receive antenna.
- Median path-loss increase over 2.9 GHz at the same positions: 16.37 dB at 6.1 GHz and 26.24 dB at 15 GHz; of the latter, 14.27 dB is free-space spreading and 11.97 dB excess building attenuation.
- Loss is not monotonic in frequency (for example, it falls from 4.6 to 4.9 GHz).
- The five selected descriptors concern indoor structural obstruction and clear-window accessibility; the model itself uses four inputs.
- The authors report 90th-percentile loss and margins as conservative lower bounds where deep-indoor links approach the sounder's dynamic-range limit, and leave transfer to other facade materials and layouts to future work.

## Key technical points (ZH)
- 测量平台：480 MHz 测量带宽、511 符号 PN9 序列、高度 27.8 m 的喇叭发射天线、全向接收天线。
- 同一点位相对 2.9 GHz 的路损中位增量：6.1 GHz 为 16.37 dB，15 GHz 为 26.24 dB；后者中 14.27 dB 来自自由空间扩展，11.97 dB 为额外建筑衰减。
- 损耗随频率并非单调变化（例如从 4.6 到 4.9 GHz 反而下降）。
- 选出的五个描述量涉及室内结构遮挡与无遮挡窗户可达性；模型本身使用四个输入。
- 作者说明：在深室内链路接近测量动态范围上限处，90 分位路损与余量是保守下界；对其他外墙材料和布局的可迁移性留待后续研究。

## Why it matters / what's new (EN)
The work concerns reusing existing 5G macro sites for upper mid-band 6G carriers, and gives uplink coverage estimates for indoor users, derived from path loss measured in one building and a reference link budget, with large differences between zones at the same frequency.

## Why it matters / what's new (ZH)
该工作关注在现有 5G 宏站址上部署中高频段 6G 载波，基于单栋建筑内实测的路径损耗和参考链路预算，给出了室内用户的上行覆盖估计，同一频率下不同区域差异很大。

## Images
![Wideband channel sounder used for the eight-band measurement | 八频段测量所用的宽带信道探测平台](https://arxiv.org/html/2612.40470v1/ch02_platform_and_calibration.png)
![The five geometric descriptors extracted from floor plans | 从平面图提取的五个几何描述量](https://arxiv.org/html/2612.40470v1/figure/final/ch05_cad_descriptor_schematic_minimal.png)
