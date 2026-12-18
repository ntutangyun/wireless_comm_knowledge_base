---
id: 2026-12-18_arxiv-aperture-vs-site-diversity-optical-ground-segments-leo-downlinks
date_published: 2026-12-16
date_found: 2026-12-18
type: academic-paper
technology: satellite
title_en: "Aperture Versus Site Diversity in Optical Ground Segments for LEO Satellite Downlinks"
title_zh: "低轨卫星光下行地面段：口径与站点分集的取舍"
url: "https://arxiv.org/abs/2612.26836"
source_quality: full
topics: [optical ground station, free-space optics, site diversity, LEO downlink, link budget]
topic_primary: leo-constellations
topics_secondary: [ntn]
novelty_score: 3
---

## Summary (EN)

The paper (Fernandez Iglesias et al., University of Vigo; cs.NI, submitted 16 December 2026) asks how many 0.28 m portable optical ground stations (POGS) match the annual downlinked volume of one 1 m optical ground station (OGS) at an observatory. The study compares six Iberian observatories against networks of up to ten POGS selected among 1,068 cells of a 25 km grid, for four LEO satellites at 125 Mbit/s and 1550 nm, with per-sample (1 s) link budgets, hourly weather-model clouds and exact scheduling. Each POGS occupies one fixed site for the whole year; portability is not modelled.

The authors report that the 1 m aperture closes the link at every elevation and loses mainly to clouds, while the 0.28 m aperture loses the low-elevation part of passes, more so at higher orbits. Site diversity compensates for clouds but hardly for range. With the reference terminal, two to five POGS match each observatory for the International Space Station (ISS) and SkySat-C1, ten no longer suffice for Flying Laptop, and for Sentinel-1A not even a POGS in every grid cell suffices. With 3 dB more margin on every station, which the authors say removing the transmitter pointing bias would provide, one to four POGS suffice for all four orbits.

The ISS, SkySat-C1 and Sentinel-1A results hold across twelve robustness studies (weather model, cloud treatment, haze layer, year), and the Flying Laptop result holds in all but one. The authors state two caveats: volumes are gross line bits, and the schedule knows the model clouds in advance, an advantage that only the networks use. Cost is not compared, and matching annual volume does not make the architectures equivalent.

## Summary (ZH)

论文（Fernandez Iglesias 等，维戈大学；cs.NI，2026 年 12 月 16 日提交）研究：多少个 0.28 m 便携光学地面站（POGS）能达到一个位于天文台的 1 m 光学地面站（OGS）的年下行数据量。研究对比 6 个伊比利亚天文台与从 25 km 网格的 1,068 个单元中选出的至多 10 个 POGS 组成的网络，针对 4 颗低轨卫星，速率 125 Mbit/s、波长 1550 nm，采用逐秒链路预算、逐小时天气模型云量和精确调度。每个 POGS 全年固定在一个站址，未对便携性建模。

作者报告：1 m 口径在所有仰角都能闭合链路，主要损失来自云；0.28 m 口径损失轨道通过中的低仰角部分，轨道越高越明显。站点分集可弥补云的影响，但几乎无法弥补距离损耗。在参考终端下，对国际空间站（ISS）和 SkySat-C1，2 至 5 个 POGS 即可匹配各天文台；对 Flying Laptop，10 个已不够；对 Sentinel-1A，即使每个网格单元放一个 POGS 也不够。若每站增加 3 dB 余量（作者称消除发射端指向偏差可提供），则 1 至 4 个 POGS 对四条轨道均足够。

ISS、SkySat-C1 和 Sentinel-1A 的结论在 12 项稳健性研究（天气模型、云处理、霾层、年份）中保持成立，Flying Laptop 的结论在其中除一项外成立。作者给出两条局限：数据量为总线路比特；调度提前已知模型云量，这一优势仅网络方案使用。研究未比较成本，年数据量相同也不意味着两种架构等价。

## Key technical points (EN)

- **Scenario:** 1 m OGS at six observatories versus networks of up to ten 0.28 m POGS from a 1,068-cell, 25 km grid; four LEO satellites (ISS, SkySat-C1, Flying Laptop, Sentinel-1A); 125 Mbit/s, 1550 nm; same detector and satellite terminal for both classes, so only the telescope differs.
- **Mechanism:** the small aperture loses the long-range, low-elevation part of each pass, which diversity cannot recover, so the number of POGS needed grows with orbital altitude.
- **Station selection:** the problem is shown NP-hard in the appendix (reduction from maximum coverage); the selection reaches the exhaustive optimum for pairs in 50 of 56 cases and misses it by at most 0.63% in the others; for ten stations the gap is only bounded.
- **Robustness:** networks selected for 2024 keep at least 94% of the volume of networks reselected for 2023.
- **Margin sensitivity:** the authors conclude that terminal parameters that set the margin, such as transmitter pointing bias, move the frontier further than adding sites does.
- **Code:** simulation tool and configurations are stated as openly available (GitHub link-budget-tool).

## Key technical points (ZH)

- **场景：**六个天文台的 1 m OGS 对比由 1,068 个、25 km 网格单元选出的至多 10 个 0.28 m POGS；四颗低轨卫星（ISS、SkySat-C1、Flying Laptop、Sentinel-1A）；125 Mbit/s、1550 nm；两类站使用相同探测器和卫星终端，只有望远镜不同。
- **机理：**小口径损失每次过境中远距离、低仰角部分，分集无法弥补，因此所需 POGS 数随轨道高度增加。
- **选站：**附录证明该问题为 NP 难（由最大覆盖问题归约）；对站点对，选站结果在 56 例中的 50 例达到穷举最优，其余最多偏差 0.63%；10 个站时仅给出界。
- **稳健性：**针对 2024 年选出的网络保留了针对 2023 年重新选出网络数据量的至少 94%。
- **余量敏感性：**作者结论是，决定余量的终端参数（如发射端指向偏差）比增加站点更能推动临界点。
- **代码：**作者称仿真工具与配置已公开（GitHub link-budget-tool）。

## Why it matters / what's new (EN)

The paper addresses ground-segment dimensioning for optical LEO downlinks, where the authors identify clouds as the main loss for the large aperture. The authors position it against earlier work that optimises station selection or compares a large OGS with small-station networks, stating that the comparison over a dense candidate grid is new and that, to their knowledge, no optical ground-station network for LEO data downlinks has been dimensioned for the Iberian Peninsula. Results are specific to the four satellites, the 125 Mbit/s reference terminal and Iberian weather, and are simulation-based.

## Why it matters / what's new (ZH)

本文讨论光学低轨下行的地面段规模设计问题，作者指出大口径站的主要损失来自云。作者将其与优化选站或对比大型 OGS 与小站网络的已有工作对照，称其在稠密候选网格上的对比是新的，并称据其所知尚无针对伊比利亚半岛的低轨光学数据下行地面站网络规模设计。结论仅针对这四颗卫星、125 Mbit/s 参考终端和伊比利亚天气，且基于仿真。

## Images

![Scenario: optical ground stations and LEO satellite passes | 场景：光学地面站与低轨卫星过境](https://arxiv.org/html/2612.26836v1/scenario.png)
