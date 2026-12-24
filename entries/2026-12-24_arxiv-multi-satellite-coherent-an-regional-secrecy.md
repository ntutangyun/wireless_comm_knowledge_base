---
id: 2026-12-24_arxiv-multi-satellite-coherent-an-regional-secrecy
date_published: 2026-12-19
date_found: 2026-12-24
type: academic-paper
technology: satellite
title_en: "Regional Secrecy of Coherent Multi-Satellite LEO Downlinks With Artificial Noise"
title_zh: "采用人工噪声的 LEO 多星相干下行链路的区域保密性能"
url: "https://arxiv.org/abs/2612.32320"
source_quality: full
topics: [LEO, physical-layer-security, artificial-noise, coherent-transmission, PFD]
topic_primary: leo-constellations
topics_secondary: [sat-direct-device, ngso-regulation]
novelty_score: 3
cover: "https://arxiv.org/html/2612.32320v1/fig1.png"
cover_kind: figure
---

## Summary (EN)

Haofan Dong and co-authors (University of Cambridge and University of Edinburgh) study a compact cluster of 2 to 4 LEO satellites that jointly and coherently send one data stream to a ground user while radiating artificial noise, under a common power-flux-density limit. With a common stream, the data occupy one direction among the satellites' beams toward the user, leaving G-1 "between-satellite" directions orthogonal to the user for the noise.

The metric is the 10th percentile of the secrecy rate over the region around the user. Under the same PFD limit, total power and artificial-noise capability, the coherent scheme beats the better of a single satellite and independent per-satellite streams in 136 of 144 configurations. Without artificial noise, coherent transmission does not reach the advantage threshold in any configuration. The authors also state the limit of the gain: an eavesdropper with at least as many antennas as there are satellites and a large enough aperture can remove it.

## Summary (ZH)

剑桥大学与爱丁堡大学的 Haofan Dong 等研究由 2 至 4 颗 LEO 卫星组成的紧凑簇：在统一的功率通量密度（PFD）限值下，多星相干联合向地面用户发送一路数据流，同时发射人工噪声。采用公共数据流时，数据只占各卫星指向用户波束张成空间中的一个方向，其余 G-1 个与用户正交的"星间"方向可用于承载噪声。

评价指标是用户周围区域内保密速率的第 10 百分位数。在相同的 PFD 限值、总功率与人工噪声能力下，相干方案在 144 个配置中的 136 个优于单星方案与各星独立数据流方案中的较好者。不加人工噪声时，相干传输在任何配置下都达不到优势门限。作者同时给出了增益的边界：天线数不少于卫星数且孔径足够大的窃听者可以消除该增益。

## Key technical points (EN)

- With fewer eavesdropper antennas than satellites, the advantage holds in 99-100% of configurations.
- Otherwise (3 or 4 satellites, up to 16 antennas and 18 dB extra eavesdropper SNR), it holds in most configurations while the aperture stays below a tenth of the adjacent-satellite fringe spacing.
- At 1000 km altitude that tenth-spacing limit ranges from about 45 m (compact S-band cluster) to about 9 cm (wide Ka-band cluster).
- The advantage holds in 113 of 136 configurations at 8% synchronization time loss, and in 134 and 103 of 136 at phase errors of 8.46 and 31 degrees.
- Stated limitations: synthetic channels for 24 cluster geometries, one normalized PFD bound rather than the per-station ITU Article 21 form, and a single passive eavesdropper array.

## Key technical points (ZH)

- 窃听天线数少于卫星数时，99-100% 的配置保持优势。
- 否则（3 或 4 颗星，窃听天线至多 16 根、信噪比高出至多 18 dB），当孔径小于相邻卫星干涉条纹间距的十分之一时，多数配置仍保持优势。
- 在 1000 km 高度，该十分之一间距限值从约 45 m（紧凑 S 频段簇）到约 9 cm（宽间距 Ka 频段簇）。
- 同步时间损耗 8% 时 136 个配置中有 113 个保持优势；相位误差 8.46° 与 31° 时分别为 134 与 103 个。
- 作者列出的局限：24 种簇几何的合成信道；使用单一归一化 PFD 限值，而非 ITU 第 21 条逐站限值形式；仅考虑单个被动窃听阵列。

## Why it matters / what's new (EN)

The work turns satellite count, cluster size and carrier frequency into design parameters for keeping a downlink confidential over a region, under a flux-density limit rather than a transmit-power limit alone.

## Why it matters / what's new (ZH)

该工作把卫星数量、簇尺寸和载频变成区域下行保密的设计参数，且约束是通量密度限值，而不只是发射功率限值。

## Images
![System and threat model: a compact LEO cluster serving a user in a protected region | 系统与威胁模型：紧凑 LEO 卫星簇服务受保护区域内的用户](https://arxiv.org/html/2612.32320v1/fig1.png)
![Transmission architectures and eavesdropper regimes | 三种传输架构与两类窃听者情形](https://arxiv.org/html/2612.32320v1/fig2.png)
