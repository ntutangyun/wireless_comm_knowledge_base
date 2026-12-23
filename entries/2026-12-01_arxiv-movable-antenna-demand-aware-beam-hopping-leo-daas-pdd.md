---
id: 2026-12-01_arxiv-movable-antenna-demand-aware-beam-hopping-leo-daas-pdd
date_published: 2026-11-26
date_found: 2026-12-01
type: academic-paper
technology: satellite
title_en: "Demand-Aware Beam Hopping Design for LEO Satellite Communications Using Movable Antennas"
title_zh: "基于可移动天线的低轨卫星通信需求感知波束跳变设计"
url: "https://arxiv.org/abs/2611.36420"
source_quality: full
topics: [beam hopping, movable antenna, LEO downlink, beamforming, inter-cell interference, penalty dual decomposition]
topic_primary: leo-constellations
topics_secondary: []
novelty_score: 3
cover: "https://arxiv.org/html/2611.36420v1/fig1_system_model.png"
cover_kind: figure
---

## Summary (EN)

Jin Xie, Qimei Cui and Xiaofeng Tao (Beijing University of Posts and Telecommunications; Cui and Tao also Peng Cheng Laboratory) with Xidong Mu and Michail Matthaiou (Queen's University Belfast) consider beam hopping (BH) on a LEO satellite, which illuminates a subset of cells per time slot to match uneven per-cell traffic demand. They argue that in line-of-sight-dominated downlinks, fixed-position antenna (FPA) arrays struggle to suppress inter-cell interference under the time-varying illumination required by BH.

The paper proposes a movable-antenna (MA) enabled design that jointly optimises the BH pattern, MA positions and beamforming vectors to minimise the gap between delivered data and each cell's demand. A two-stage algorithm is used: a demand and aperture aware scheduling (DAAS) strategy builds the binary BH pattern slot by slot, then a penalty dual decomposition (PDD) algorithm optimises beamformers and MA positions for the fixed pattern.

## Summary (ZH)

Jin Xie、Qimei Cui 和 Xiaofeng Tao（北京邮电大学；Cui、Tao 同时隶属鹏城实验室）与 Xidong Mu 和 Michail Matthaiou（贝尔法斯特女王大学）研究低轨卫星上的波束跳变（BH）：每个时隙只照射部分小区，以匹配各小区不均匀的业务需求。作者认为，在视距主导的下行链路中，固定位置天线（FPA）阵列难以在 BH 所需的时变照射下抑制小区间干扰。

论文提出基于可移动天线（MA）的设计，联合优化 BH 图样、MA 位置和波束赋形向量，以最小化各小区已传数据量与需求之间的差距。算法分两阶段：需求与孔径感知调度（DAAS）策略逐时隙构造二值 BH 图样，随后在固定图样下用惩罚对偶分解（PDD）算法优化波束赋形和 MA 位置。

## Key technical points (EN)

- DAAS derives a lower bound on inter-cell channel correlation from the MA movement region and cell directions, used as a co-slot conflict penalty; combined with residual cell demands, the pattern is built slot by slot and refined by cross-slot matching.
- PDD decouples beamformers and MA positions through auxiliary coefficients and solves the augmented Lagrangian by block coordinate descent.
- Simulation setup: 1200 km altitude, 65 degrees inclination, 20 GHz carrier, 200 MHz bandwidth, 16-element MA array (movement region [-1.5, 1.5] wavelengths squared), 8 cells, at most 4 illuminated per slot, 50 slots over 273.17 s, 100 W power budget, demand 20-80 Gbit per cell.
- Benchmarks: fixed UPA, a low-complexity MA that optimises one slot-invariant set of positions, a relaxed-binary BH scheme, and round-robin BH. The paper reports smaller supply-demand gaps than the FPA scheme, beams focused more precisely on cell centres with less leakage, and more accurate demand matching than round-robin and relaxation-based BH. In one setting the sum of squared gaps stabilised at 789.46, 3800.77 and 9619.03 Gbit^2 for average demands of 75, 87.5 and 100 Gbit.

## Key technical points (ZH)

- DAAS 根据 MA 移动区域和小区方向推导小区间信道相关性的下界，作为同时隙冲突惩罚；结合各小区剩余需求逐时隙构造图样，再通过跨时隙匹配进行细化。
- PDD 通过辅助系数解耦波束赋形向量与 MA 位置，并用块坐标下降求解增广拉格朗日问题。
- 仿真设置：高度 1200 km，倾角 65 度，载频 20 GHz，带宽 200 MHz，16 阵元 MA 阵列（移动区域为 [-1.5, 1.5] 个波长的平方区域），8 个小区，每时隙最多照射 4 个，50 个时隙共 273.17 s，功率预算 100 W，每小区需求 20-80 Gbit。
- 对比基线：固定 UPA、优化一组跨时隙不变位置的低复杂度 MA、松弛二值约束的 BH 方案以及轮询 BH。论文报告其供需差距小于 FPA 方案，波束更精确地对准小区中心且泄漏更少，需求匹配也比轮询和基于松弛的 BH 更准确。在某一设置下，平均需求为 75、87.5 和 100 Gbit 时，平方差距之和分别稳定在 789.46、3800.77 和 9619.03 Gbit^2。

## Why it matters / what's new (EN)

The paper's stated motivation is that existing BH work co-designs patterns, slots and power but fixed arrays limit interference suppression as illumination changes; adding MA positions as a design variable is its distinguishing step. Results are from a single-satellite simulation with 8 cells and a sampled region; the authors list random traffic demand and cooperative multi-satellite systems as future work.

## Why it matters / what's new (ZH)

论文自述的动机是：已有 BH 研究联合设计图样、时隙和功率，但固定阵列在照射变化时限制了干扰抑制；将 MA 位置作为设计变量是其区别所在。结果来自含 8 个小区和采样区域的单卫星仿真；作者将随机业务需求和多星协作系统列为后续工作。

## Images

None.
