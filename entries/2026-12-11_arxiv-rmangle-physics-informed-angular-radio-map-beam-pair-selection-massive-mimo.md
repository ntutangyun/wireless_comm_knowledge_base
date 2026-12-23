---
id: 2026-12-11_arxiv-rmangle-physics-informed-angular-radio-map-beam-pair-selection-massive-mimo
date_published: 2026-12-09
date_found: 2026-12-11
technology: cellular
type: academic-paper
title_en: "RMAngle: Physics-Informed Learning for Angular Radio Map Construction and Beam Management"
title_zh: "RMAngle：面向角度域无线电地图构建与波束管理的物理信息学习"
url: "https://arxiv.org/abs/2612.14270"
source_quality: full
topics: [beam-management, beam-alignment, radio-map, DoD, DoA, analog-beamforming, channel-knowledge-map, ray-tracing, USRP]
topic_primary: cellular-massive-mimo
topics_secondary: [cellular-ai, 5g-nr]
novelty_score: 3
cover: "https://arxiv.org/html/2612.14270v1/fig_01_motivation.png"
cover_kind: figure
---

## Summary (EN)

Jiazhen Tan, Xiucheng Wang, Xiaoyu Li, Kailong Wang, Chen Gong, Yue Zhang and Nan Cheng address beam alignment in massive MIMO systems, where transmit and receive beams must follow the same propagation component. Exhaustive training searches the product of the two codebook sizes, which motivates predicting joint direction-of-departure (DoD) and direction-of-arrival (DoA) pairs before any probing.

RMAngle predicts a joint angular radio map from two-dimensional building polygons and endpoint positions, so that high-power beam pairs can be chosen directly or offered as a ranked shortlist for optional probing. Geometry supplies direct, single-reflection and visible-corner path candidates, but these can be incomplete or empty for a given link, so the method uses them only to condition angular components whose paired centres move freely over the periodic angle domain. The directions of each component select which geometric features are relevant, and those features refine the component angles and weights through shared recurrent updates. A periodic non-negative mixture preserves the DoD-DoA association during reconstruction, and dominant-region supervision emphasises high-power directions while keeping weaker responses.

On 50,000 ray-traced test links with analog beam selection (uniform linear arrays, no digital precoding), RMAngle's mean joint peak-angle error is 18.88 degrees versus 36.89 for RadioDiff adapted to the task (48.8 percent lower), and its rate loss is 0.41 bit/s/Hz versus 1.35 (69.6 percent lower); other adapted baselines (RadioUNet, RME-GAN, LT-GFM) are worse. Letting the shortlist grow from one to five pairs lowers RMAngle's rate loss from 0.41 to 0.36 bit/s/Hz. The paper reports a 43.6 percent lower angle error on held-out maps. In outdoor field tests with USRP X310/B210 radios at 5.8 GHz, a horn transmitter and a panel receiver antenna, mechanically aligned to each method's selected pair across 64 links in two obstacle layouts, RMAngle achieves 11.49 dB higher mean received signal strength and 11.54 dB higher mean SNR than RadioDiff. The field setup is a 5.8 GHz proof of concept with mechanical alignment, not a 5G NR beam-management trial.

## Summary (ZH)

Jiazhen Tan、Xiucheng Wang、Xiaoyu Li、Kailong Wang、Chen Gong、Yue Zhang 和 Nan Cheng 研究大规模 MIMO 系统中的波束对准问题：收发波束必须沿同一传播分量对准，穷举训练需要搜索两侧码本大小的乘积，因此促使人们在探测之前联合预测离开角（DoD）与到达角（DoA）。

RMAngle 根据二维建筑多边形和收发端位置预测联合角度域无线电地图，从而直接选择高功率波束对，或给出带排序的候选列表供可选探测使用。几何方法可提供直射、单次反射和可见拐角路径候选，但这些候选对某条链路可能不完整甚至为空，因此该方法仅用它们来约束在周期性角度域内自由移动的成对角度分量；各分量的方向决定哪些几何特征相关，这些特征再通过共享的循环更新来优化分量的角度和权重。周期性非负混合保留重建过程中 DoD-DoA 的对应关系，主导区域监督强调高功率方向，同时保留较弱的响应。

在 50,000 条射线追踪测试链路（均匀线阵、模拟波束选择、无数字预编码）上，RMAngle 的联合峰值角度误差均值为 18.88 度，而适配该任务的 RadioDiff 为 36.89 度（降低 48.8%）；速率损失为 0.41 bit/s/Hz，对比 1.35（降低 69.6%）；其他适配的基线（RadioUNet、RME-GAN、LT-GFM）更差。当候选列表由一对增加到五对时，RMAngle 的速率损失由 0.41 降至 0.36 bit/s/Hz。论文还报告在留出地图上角度误差降低 43.6%。在室外现场测试中，使用 5.8 GHz 的 USRP X310/B210 无线电设备、喇叭发射天线和面板接收天线，按各方法选出的波束对机械对准，在两种障碍物布局下共 64 条链路上，RMAngle 的平均接收信号强度比 RadioDiff 高 11.49 dB，平均信噪比高 11.54 dB。该现场设置是采用机械对准的 5.8 GHz 概念验证，并非 5G NR 波束管理试验。

## Key technical points (EN)

- Task: select a DoD-DoA beam pair from geometry (building polygons plus endpoint positions) before probing; analog codebooks, ULAs at both ends.
- Joint angular radio map built from freely positioned paired components conditioned on geometric path candidates, so incomplete candidate sets do not limit the prediction domain.
- Periodic non-negative mixture reconstruction preserves the DoD-DoA association; dominant-region supervision favours strong directions.
- 50,000 test links: angle error 18.88 degrees (RadioDiff 36.89); rate loss 0.41 bit/s/Hz (RadioDiff 1.35); top-5 shortlist 0.36 bit/s/Hz.
- Field: 64 links, two obstacle layouts, 5.8 GHz USRP X310/B210 with horn and panel antennas, mechanical alignment; mean RSS +11.49 dB and SNR +11.54 dB versus RadioDiff.
- Baselines were adapted by the authors to the same geometry-only task.

## Key technical points (ZH)

- 任务：在探测之前，根据几何信息（建筑多边形加收发端位置）选择 DoD-DoA 波束对；模拟码本，两端均为均匀线阵。
- 联合角度域无线电地图由以几何路径候选为条件、位置自由的成对分量构成，因此候选集不完整也不会限制预测范围。
- 周期性非负混合重建保留 DoD-DoA 对应关系；主导区域监督偏重强方向。
- 50,000 条测试链路：角度误差 18.88 度（RadioDiff 为 36.89）；速率损失 0.41 bit/s/Hz（RadioDiff 为 1.35）；前五候选列表为 0.36 bit/s/Hz。
- 现场：64 条链路、两种障碍物布局，5.8 GHz USRP X310/B210，喇叭与面板天线，机械对准；平均 RSS 高 11.49 dB，SNR 高 11.54 dB（对比 RadioDiff）。
- 基线方法由作者适配到同一纯几何输入任务。

## Why it matters / what's new (EN)

Beam training overhead is a recurring cost in mmWave and massive MIMO systems, and learned radio maps usually output spatial power rather than paired directions. This work predicts the paired angles directly and checks the result with real radios, but on a different band and with mechanical alignment, so the measured gain indicates feasibility of the geometry-to-beam-pair idea rather than a deployed 5G NR result. The comparison baselines are generative and CNN radio-map methods adapted by the authors.

## Why it matters / what's new (ZH)

波束训练开销是毫米波和大规模 MIMO 系统中反复出现的成本，而学习式无线电地图通常输出空间功率而非成对的方向。本文直接预测成对角度，并用真实无线电设备进行验证，但所用频段不同且采用机械对准，因此实测增益说明的是"几何到波束对"思路的可行性，而非已部署的 5G NR 结果。对比基线是作者适配的生成式和 CNN 无线电地图方法。

## Images

None.
