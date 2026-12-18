---
id: 2026-12-18_arxiv-sub-thz-140ghz-receive-aperture-densification-effective-dimensionality
date_published: 2026-12-16
date_found: 2026-12-18
technology: cellular
type: academic-paper
title_en: "Measurement-Based Characterization of Receive Aperture, Spatial Densification, and Effective Dimensionality in Sub-THz Channels"
title_zh: "亚太赫兹信道中接收孔径、空间加密与有效维度的实测表征"
url: "https://arxiv.org/abs/2612.26853"
source_quality: full
topics: [sub-THz, 140 GHz, channel-sounding, spatial-consistency, power-delay-profile, effective-dimensionality]
topic_primary: 6g-vision
topics_secondary: [cellular-spectrum]
novelty_score: 3
---

## Summary (EN)
The paper (submitted to IEEE WCNC 2027, per its comments field) asks how much extra information additional receive locations bring when sounding a sub-THz channel. Using an indoor 140 GHz measurement campaign at Northeastern University, it studies the collective redundancy of directional power delay profiles (PDPs) across receive (Rx) locations, quantified by an effective receive dimensionality N_eff: the participation ratio of the eigenvalues of a correlation matrix built from the measured PDPs. The method needs no phase coherence across Rx positions and, the authors stress, is not a coherent MIMO rank or capacity measure.

The sounder used a 10 GHz sounding bandwidth with identical horn antennas (21 dBi gain, 13 degree full 3-dB beamwidth) at the Tx and Rx. The Tx was fixed and the Rx moved on a cross-shaped trajectory of 30 locations in a 20 x 12 x 3 m lab, about 5 m from the Tx, with 100 mm coarse spacing plus 10 mm and near-wavelength 2.5 mm refinements near the centre. At each location the Rx swept 105 orientations (-100 to 100 degrees azimuth, -20 to 20 degrees elevation, 10 degree steps), with ten captures per orientation. Four coarse/multiresolution configuration pairs (half-branch, full linear branch, symmetric half-cross, right-side half-cross) separate the effect of aperture from that of densification at fixed aperture.

The main findings: spatial differentiation is predominantly a redistribution of received power across directions rather than a change of PDP shape within a direction; increasing the coarse aperture generally raises N_eff; and adding dense samples inside a fixed aperture can raise or lower it depending on geometry, with some subsets of the added positions outperforming the full dense set.

## Summary (ZH)
本文（据其备注栏已投稿 IEEE WCNC 2027）研究在亚太赫兹信道探测中，增加接收位置究竟能带来多少额外信息。基于东北大学室内 140 GHz 实测数据，论文分析各接收（Rx）位置的方向性功率时延谱（PDP）的集体冗余度，并用有效接收维度 N_eff 量化：即由实测 PDP 构成的相关矩阵特征值的参与比。该方法不要求各 Rx 位置之间相位相干；作者强调它不是相干 MIMO 的秩或容量度量。

探测系统使用 10 GHz 探测带宽，收发端采用相同的喇叭天线（增益 21 dBi，全 3 dB 波束宽度 13 度）。发射端固定，接收端在 20 x 12 x 3 m 的实验室内沿十字形轨迹移动，共 30 个位置，距发射端约 5 m；间隔包括 100 mm 的粗采样，以及在中心附近以 10 mm 和接近波长的 2.5 mm 进行加密。每个位置接收端扫描 105 个朝向（方位 -100 到 100 度、俯仰 -20 到 20 度，步长 10 度），每个朝向采集十次。四组粗采样/多分辨率配置（半分支、完整线性分支、对称半十字、右侧半十字）用于把孔径的作用和固定孔径内加密的作用分开。

主要发现：空间差异主要来自各方向接收功率的重新分配，而不是同一方向内 PDP 形状的变化；增大粗采样孔径通常使 N_eff 上升；在固定孔径内增加密集采样点可能使其上升也可能下降，取决于几何形状，部分新增位置子集的表现优于全部密集点。

## Key technical points (EN)
- Metric: N_eff = (sum of eigenvalues)^2 / sum of squared eigenvalues, ranging from 1 (rank-one) to N (identity); computed on the joint angle-delay vector, on total power across directions and on PDP shape within each direction.
- Mean pairwise NLoS correlations across all measured position pairs: about 0.63 (joint angle-delay), 0.60 (total power across directions) and 0.86 (PDP shape within a direction); the corresponding LoS averages are about 0.78, 0.61 and 1.00.
- Joint angle-delay N_eff, coarse/multiresolution: half-branch 1.71/1.86, full linear branch 1.95/1.91, symmetric half-cross 2.47/2.23, right-side half-cross 1.83/1.92. PDP-shape N_eff stays within about 1.33-1.39.
- Aperture growth: half-branch 1.14 at 100 mm to 1.71 at 500 mm; symmetric half-cross 1.44 at about 141 mm to 2.47 at 707 mm. The two half-cross geometries have 11 coarse positions and about 707 mm maximum aperture yet give 2.47 and 1.83, so placement matters (still about 2.47 versus 1.84 when the same NLoS direction set is used).
- Subset analysis over all 2^9 = 512 subsets of the nine dense positions: for the half-branch with four added positions N_eff ranges from 1.57 to 2.08; for the full linear branch the best subset with two added positions reaches about 2.16 versus 1.91 with all nine.
- Scope: one indoor lab and one fixed Tx position (setup facts). The authors caution that N_eff is not coherent MIMO rank or capacity, and that the 2.5 mm result should not be attributed solely to the spacing because the configurations cover different locations and extents.

## Key technical points (ZH)
- 指标：N_eff = (特征值之和)^2 / 特征值平方和，范围从 1（秩一）到 N（单位阵）；分别基于联合角度-时延向量、各方向总功率，以及各方向内的 PDP 形状计算。
- 所有测量位置对的 NLoS 平均成对相关系数：约 0.63（联合角度-时延）、0.60（各方向总功率）和 0.86（同方向 PDP 形状）；LoS 对应平均值约为 0.78、0.61 和 1.00。
- 联合角度-时延 N_eff（粗采样/多分辨率）：半分支 1.71/1.86，完整线性分支 1.95/1.91，对称半十字 2.47/2.23，右侧半十字 1.83/1.92。PDP 形状的 N_eff 保持在约 1.33-1.39。
- 孔径增长：半分支从 100 mm 的 1.14 增至 500 mm 的 1.71；对称半十字从约 141 mm 的 1.44 增至 707 mm 的 2.47。两种半十字几何均含 11 个粗采样位置、最大孔径约 707 mm，却分别得到 2.47 和 1.83，说明位置布局有影响（使用相同的 NLoS 方向集时仍约为 2.47 对 1.84）。
- 对九个密集位置的全部 2^9 = 512 个子集的分析：半分支新增四个位置时 N_eff 范围为 1.57 至 2.08；完整线性分支新增两个位置的最佳子集约为 2.16，而全部九个位置时为 1.91。
- 范围：单一室内实验室、单一固定发射位置（实验设置事实）。作者提醒 N_eff 不是相干 MIMO 的秩或容量，且 2.5 mm 的结果不应仅归因于间距，因为各配置覆盖的位置和范围不同。

## Why it matters / what's new (EN)
For sub-THz beam measurement and Rx-placement planning, the paper's practical message is that the number of measured locations alone does not indicate how many statistically distinct observations were collected, and that targeted placement can beat uniform densification. It extends the same campaign's earlier pairwise spatial-consistency study to the collective case, and offers a phase-free benchmark for spatially consistent channel models. All results come from one 140 GHz indoor campaign.

## Why it matters / what's new (ZH)
对于亚太赫兹波束测量与 Rx 布点规划，本文给出的实用结论是：测量位置的数量本身并不能说明采集到多少统计上互异的观测，而有针对性的布点可优于均匀加密。论文把同一实测活动此前的成对空间一致性研究扩展到集体情形，并为空间一致的信道模型提供了无需相位的基准。全部结果来自一次 140 GHz 室内测量。

## Images
![Measurement setup, environment and Rx locations with coarse (100 mm), fine (10 mm) and ultrafine (2.5 mm) sampling | 测量装置、环境及 Rx 位置：粗（100 mm）、细（10 mm）与超细（2.5 mm）采样](https://arxiv.org/html/2612.26853v1/Dimentionality_configs_mesaur_illust_1.png)
