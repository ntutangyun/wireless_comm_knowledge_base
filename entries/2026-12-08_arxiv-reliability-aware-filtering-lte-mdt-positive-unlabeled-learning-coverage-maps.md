---
id: 2026-12-08_arxiv-reliability-aware-filtering-lte-mdt-positive-unlabeled-learning-coverage-maps
date_published: 2026-12-04
date_found: 2026-12-08
type: academic-paper
technology: cellular
title_en: "Reliability-Aware Filtering of MDT Measurements via Positive-Unlabeled Learning for Accurate Cellular Coverage Maps"
title_zh: "基于正例-无标签学习的 MDT 测量可靠性筛选，用于精确的蜂窝覆盖图"
url: "https://arxiv.org/abs/2612.07507"
source_quality: full
topics: [MDT, minimization of drive tests, coverage maps, RSRP, GNSS positioning, positive-unlabeled learning, crowdsourced measurements, LTE, network scanner]
topic_primary: 4g-lte
topics_secondary: [cellular-ai]
novelty_score: 3
cover: "https://arxiv.org/html/2612.07507v2/qualitative.png"
cover_kind: figure
---

## Summary (EN)

The paper (Lorenzo Mario Amorosa, Giuliano Muratore, Davide Micheli, Luca De Nardis and Roberto Verdone; University of Bologna, CNIT/WiLab, Sapienza University of Rome and TIM Telecom Italia; arXiv cs.NI, submitted 4 Dec 2026) addresses a data-quality problem in coverage maps built from 3GPP minimization of drive tests (MDT): only a small fraction of immediate-MDT reports carries a position computed by the terminal's GNSS receiver together with its accuracy, while the rest carry positions of unknown origin and quality. Keeping only the accurately positioned reports gives trustworthy but sparse maps, and keeping all reports gives denser maps whose accuracy is unknown.

The evidence is two full days of LTE immediate-MDT reports collected by a national operator in the Bologna area (4 June 2025 and 2 October 2025) and an independent scanner campaign (Rohde & Schwarz TSMA6, June 2025, including a car session in Bologna on 4 June). Because the absolute offset between scanner and terminal RSRP is unknown, maps are compared relative to the map built from GNSS-accurate reports. Against that anchor, the authors report that inaccurate GNSS positions underestimate RSRP by 1 to 4 dB, whereas sessions that never obtain a GNSS position overestimate it by about 2.5 dB, and this overestimation grows with the reported terminal speed, which they take as a sign of position errors rather than a radio-field property.

The proposed method treats accurately positioned reports as labeled positives and all other reports as unlabeled, and uses positive-unlabeled (PU) learning with what the authors call geo-radio consistency features: the serving cell, the timing-advance distance and the neighbour cells of each report are compared with those observed by GNSS-accurate reports at the reported position, without using GNSS-derived inputs. With parameters tuned on the 2 October data and evaluated on 4 June, the filter covers 66% more pixel-cell map entries than GNSS-only filtering and, on their common entries, lowers the RMSE against the scanner by 0.67 dB; it uses 4.3 times more reports than GNSS-only filtering, and the model trained on 2 October gave the same result without retraining.

## Summary (ZH)

论文（Lorenzo Mario Amorosa、Giuliano Muratore、Davide Micheli、Luca De Nardis 和 Roberto Verdone；博洛尼亚大学、CNIT/WiLab、罗马第一大学和 TIM 意大利电信；arXiv cs.NI，2026 年 12 月 4 日提交）针对基于 3GPP 最小化路测（MDT）构建覆盖图时的数据质量问题：即时 MDT 报告中只有一小部分带有终端 GNSS 接收机算出的位置及其精度，其余报告的位置来源和质量未知。只保留定位准确的报告可得到可信但稀疏的图，保留全部报告则得到更密但精度未知的图。

证据来自一家全国性运营商在意大利博洛尼亚地区采集的两个完整日（2025 年 6 月 4 日和 2025 年 10 月 2 日）的 LTE 即时 MDT 报告，以及独立的扫频仪测量活动（罗德与施瓦茨 TSMA6，2025 年 6 月，其中包括 6 月 4 日在博洛尼亚的一次车载测量）。由于扫频仪与终端 RSRP 之间的绝对偏移未知，各图以 GNSS 精确报告所构建的图为基准进行相对比较。以此为基准，作者报告：不准确的 GNSS 位置使 RSRP 被低估 1 至 4 dB，而始终未获得 GNSS 位置的会话使 RSRP 被高估约 2.5 dB，且高估量随所报告的终端速度增大，作者认为这表明存在位置误差，而不是无线电场本身的性质。

所提方法把定位准确的报告作为已标注正例，其余报告作为无标签样本，采用正例-无标签（PU）学习，并使用作者所称的地理-无线电一致性特征：把每条报告的服务小区、定时提前距离和邻区与 GNSS 精确报告在该报告位置处观测到的情况进行比较，且不使用任何来自 GNSS 的输入。参数在 10 月 2 日的数据上调整、在 6 月 4 日的数据上评估时，该筛选器比仅用 GNSS 筛选多覆盖 66% 的像素-小区地图条目，在二者共有条目上相对扫频仪的 RMSE 降低 0.67 dB；其使用的报告数是仅用 GNSS 筛选的 4.3 倍，用 10 月 2 日训练的模型无需重新训练即得到相同结果。

## Key technical points (EN)

- Setting: immediate MDT in LTE; each report carries the serving-cell ECGI with RSRP and RSRQ, and a position that may come from GNSS (with an uncertainty ellipse), a fused or a network-based estimate. The authors note terminals keep the GNSS receiver off most of the time to save energy.
- PU formulation: reports with an accurate GNSS position are positives; reliable negatives are unavailable because many non-GNSS reports are correctly positioned (for example static terminals or reports computed shortly after a GNSS fix), so a standard binary classifier cannot be trained.
- Baselines compared include GNSS-accuracy filtering, a trace-based rule from earlier work that also keeps reports logged up to one minute after a GNSS position, fingerprint-based relocalisation, one-class novelty detection and a kinematic plausibility check. The paper reports the proposed filter as significantly more accurate than GNSS-only, trace-based and kinematic filters, and not significantly different from one-class detection on the common entries; its 0.32 dB advantage over fingerprint-based relocalisation is supported by the bootstrap but not by the block-level test (p = 0.10); against the all-reports map the RMSE difference on common entries is not significant.
- Accuracy is evaluated with a spatial block bootstrap and a Wilcoxon test on per-block differences, to account for spatial correlation.
- Stated limitations: one operator, one city and LTE only; the absolute scanner-to-terminal offset is not known; the method needs GNSS-accurate reports in the mapped area, which limits its use where GNSS positions are very few; parameters were selected on October data against the same scanner reference used for evaluation; the MDT datasets are under a non-disclosure agreement and cannot be shared. Extension to NR MDT and other cities is listed as future work.

## Key technical points (ZH)

- 场景：LTE 即时 MDT；每条报告包含服务小区 ECGI 及其 RSRP 和 RSRQ，以及一个位置，该位置可能来自 GNSS（带不确定性椭圆）、融合估计或基于网络的估计。作者指出，终端为节能大部分时间关闭 GNSS 接收机。
- PU 建模：带准确 GNSS 位置的报告为正例；由于许多无 GNSS 的报告位置其实是正确的（例如静止终端或在 GNSS 定位后不久计算的报告），可靠的负例并不存在，因此无法训练标准二分类器。
- 对比的基线包括：GNSS 精度筛选、此前工作中同时保留 GNSS 定位后一分钟内所记录报告的基于轨迹的规则、基于指纹的重定位、单类新颖性检测以及运动学合理性检查。论文报告所提筛选器显著优于仅 GNSS、基于轨迹和运动学的筛选器，而在共有条目上与单类检测无显著差异；相对基于指纹的重定位有 0.32 dB 优势，自助法支持该优势，但分块检验不支持（p = 0.10）；与全部报告构成的图相比，共有条目上的 RMSE 差异不显著。
- 精度评估采用空间分块自助法和对分块差异的 Wilcoxon 检验，以考虑空间相关性。
- 论文说明的局限：仅一家运营商、一座城市且仅为 LTE；扫频仪与终端之间的绝对偏移未知；该方法需要被测绘区域内有 GNSS 精确报告，因此在 GNSS 位置极少的区域使用受限；参数是在 10 月数据上、针对与评估所用相同的扫频仪参考选定的；MDT 数据集受保密协议约束，无法共享。扩展到 NR MDT 和其他城市被列为未来工作。

## Why it matters / what's new (EN)

The paper's contribution is a measured account of how unreliable MDT positions bias a coverage map, and a method for keeping more reports than GNSS-only filtering without shifting the map level. The authors say that, to the best of their knowledge, no previous work learns the reliability of MDT positions from the reports themselves or validates MDT-based maps against an independent measurement campaign on the same day. The numbers rest on one operator's LTE data from one city and two days, plus one scanner campaign, so how well the result transfers to NR, other cities or other operators is untested.

## Why it matters / what's new (ZH)

论文的贡献是实测说明了不可靠的 MDT 位置如何使覆盖图产生偏差，并提出了一种比仅用 GNSS 筛选保留更多报告、同时不改变地图电平的方法。作者表示，据其所知，此前没有工作从报告本身学习 MDT 位置的可靠性，也没有用同一天的独立测量活动来验证基于 MDT 的覆盖图。这些数字基于一家运营商一座城市两天的 LTE 数据和一次扫频仪测量活动，因此结果能否推广到 NR、其他城市或其他运营商尚未检验。

## Images

None.
