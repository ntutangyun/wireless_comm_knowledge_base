---
id: 2026-12-01_arxiv-cox-process-handover-intensity-leo-projection-space-analytical
date_published: 2026-11-26
date_found: 2026-12-01
type: academic-paper
technology: satellite
title_en: "A User-Centric Handover Analytical Model for LEO Satellite Networks"
title_zh: "面向低轨卫星网络的以用户为中心的切换解析模型"
url: "https://arxiv.org/abs/2611.35355"
source_quality: full
topics: [LEO, handover, stochastic geometry, Cox process, Palm distribution, constellation design]
topic_primary: leo-constellations
topics_secondary: []
novelty_score: 3
cover: "https://arxiv.org/html/2611.35355v1/satplane.png"
cover_kind: figure
---

## Summary (EN)

Bin Liu, Haifeng Hu and Hui Zhang (Nanjing University of Posts and Telecommunications) and Lin Chen (Macao Polytechnic University) study handover intensity, the rate at which the serving satellite changes for a typical ground user in a dynamic LEO network. They note that existing studies largely rely on simulation or static approximations and lack an exact, geometrically interpretable characterisation of the handover rate.

The constellation is modelled as circular orbits at a common altitude and angular speed, with Poisson orbital planes and Poisson satellite phases on each orbit. The paper maps each moving satellite to a fixed point in a unit-disk "projection space", so that nearest-visible-satellite association becomes maximisation of a cosine-distance functional that varies with a rotating direction. The authors derive the general handover intensity, plus separate same-orbit and different-orbit intensities.

## Summary (ZH)

Bin Liu、Haifeng Hu、Hui Zhang（南京邮电大学）与 Lin Chen（澳门理工大学）研究切换强度，即动态低轨网络中典型地面用户的服务卫星发生变化的速率。他们指出，现有研究大多依赖仿真或静态近似，缺乏对切换率精确且几何上可解释的刻画。

星座被建模为同一高度、同一角速度的圆轨道，轨道面服从泊松分布，各轨道上的卫星相位服从泊松分布。论文将每颗运动卫星映射为单位圆盘“投影空间”中的固定点，使最近可见卫星关联变为对随旋转方向变化的余弦距离泛函求最大。作者推导了总体切换强度，以及同轨道与异轨道切换强度。

## Key technical points (EN)

- The transformed constellation remains a radial Cox process; its probability generating functional and reduced Palm distribution are used to obtain the intensities, and background and tagged-orbit void probabilities retain the dependence among satellites sharing an orbit.
- A toy example (two satellites on one orbit) is used to validate the formula: the closed form omega/pi^2 x arccos(c/r) from direct counting matches the one from the handover-intensity expression.
- Simulation findings stated in the conclusion: handover intensity increases proportionally with satellite and orbit intensities, and increases slightly with deployment height.
- Per the authors, the framework is intended as a system-level design tool; future work covers multi-orbit constellations at different heights, coverage performance and serving-satellite persistence duration.

## Key technical points (ZH)

- 变换后的星座仍为径向 Cox 过程；利用其概率生成泛函和约化 Palm 分布得到各类强度，背景空洞概率与标记轨道空洞概率保留了同轨道卫星之间的相关性。
- 以玩具示例（同一轨道上两颗卫星）验证公式：直接计数得到的闭式 omega/pi^2 x arccos(c/r) 与切换强度表达式所得结果一致。
- 结论中给出的仿真发现：切换强度随卫星强度和轨道强度成比例增加，随部署高度略有增加。
- 据作者所述，该框架可作为系统级设计工具；后续工作包括不同高度的多轨道星座、覆盖性能和服务卫星持续时间。

## Why it matters / what's new (EN)

The authors state that, to the best of their knowledge, this is the first analytical framework for handover performance in LEO networks based on a Cox process; this is the authors' claim and was not independently checked. The analysis assumes nearest-visible-satellite association and a single common altitude.

## Why it matters / what's new (ZH)

作者声称据其所知这是首个基于 Cox 过程的低轨网络切换性能解析框架；该说法为作者自述，未经独立核实。分析假设采用最近可见卫星关联且所有卫星处于同一高度。

## Images

None.
