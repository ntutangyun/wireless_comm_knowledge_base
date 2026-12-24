---
id: 2026-12-24_arxiv-leo-hap-stochastic-geometry-reliability
date_published: 2026-12-22
date_found: 2026-12-24
type: academic-paper
technology: satellite
title_en: "Large-Scale Modeling and Reliability Analysis of Integrated LEO-HAP Networks"
title_zh: "LEO 卫星与高空平台（HAP）融合网络的大尺度建模与可靠性分析"
url: "https://arxiv.org/abs/2612.37044"
source_quality: full
topics: [LEO, HAPS, NTN, stochastic-geometry, FSO, slotted-ALOHA]
topic_primary: leo-constellations
topics_secondary: [starlink]
novelty_score: 2
cover: "https://arxiv.org/html/2612.37044v1/Fig3.png"
cover_kind: figure
---

## Summary (EN)

Mohammad Taha Shah and Mohamed-Slim Alouini (KAUST) develop a spherical stochastic-geometry framework that covers both direct LEO-to-ground transmission and two-hop LEO-HAP-ground relaying. Satellites sit on a fixed number of independently oriented orbital planes with a fixed number per plane. High-altitude platforms fly on patrol rings around randomly placed anchors. The relay path uses a noise-limited free-space optical feeder link under Gamma-Gamma turbulence and an interference-limited RF access link with slotted ALOHA.

The authors derive nearest-visible serving-distance distributions and moments of the conditional success probabilities, which give coverage probability, the meta distribution of reliability, successful relay transmission density and mean local delay. In their numerical results, adding satellites first helps visibility and then increases co-channel interference on the direct link, so direct coverage generally peaks at an intermediate size (with one satellite per plane it keeps rising over the evaluated range). Relaying is reported to be advantageous for sparse constellations and for dense ones where direct-link interference dominates, while direct transmission can remain preferable in between.

## Summary (ZH)

KAUST 的 Mohammad Taha Shah 与 Mohamed-Slim Alouini 建立了一个球面随机几何框架，同时覆盖 LEO 直连地面与 LEO-HAP-地面两跳中继。卫星位于固定数量、朝向相互独立的轨道面上，每个轨道面卫星数固定；高空平台在随机锚点周围的巡航环上飞行。中继路径由受噪声限制、经 Gamma-Gamma 湍流的自由空间光馈电链路和采用时隙 ALOHA、受干扰限制的射频接入链路组成。

作者推导了最近可见服务节点的距离分布和条件成功概率的各阶矩，由此得到覆盖概率、可靠性元分布、成功中继传输密度和平均本地时延。数值结果中，增加卫星起初改善可见性，随后增强直连链路的同频干扰，因此直连覆盖一般在中等规模处达到峰值（每个轨道面仅 1 颗卫星时，在所评估范围内持续上升）。文中称中继在稀疏星座以及直连干扰占主导的密集星座中占优，而两者之间直连仍可能更好。

## Key technical points (EN)

- Two configurations with 1000 satellites each, (N, M) = (20, 50) and (50, 20), reach maximum direct coverage of about 0.868 at a 17 degree elevation mask and 0.910 at 22 degrees.
- Every evaluated direct-link coverage-versus-elevation-mask curve has an interior maximum.
- At an anchor density of 1e-4 per km², 2 and 10 platforms per ring give nearly the same maximum successful transmission density (8.74e-5 and 8.66e-5 per km² per slot).
- The density-optimal and delay-optimal ALOHA transmission probabilities differ.
- The analysis is static; the authors leave orbital and patrol motion to future work.

## Key technical points (ZH)

- 两种同为 1000 颗卫星的配置 (N, M) = (20, 50) 与 (50, 20)，直连覆盖最大值分别约为 0.868（仰角门限 17°）和 0.910（22°）。
- 所评估的直连覆盖随仰角门限变化的曲线均存在内部最大值。
- 锚点密度为 1e-4 /km² 时，每环 2 个与 10 个平台的最大成功传输密度几乎相同（8.74e-5 与 8.66e-5 每 km² 每时隙）。
- 使传输密度最大与使时延最小的 ALOHA 发送概率并不相同。
- 分析是静态的；轨道与巡航运动留待后续工作。

## Why it matters / what's new (EN)

The paper's point for constellation design is that total satellite count alone does not determine direct-link coverage: the split between the two constellation dimensions and the elevation mask have to be chosen together. It adds an aerial relay tier with patrol-ring geometry to the KB's stochastic-geometry coverage of LEO networks.

## Why it matters / what's new (ZH)

该文对星座设计的要点是：仅凭卫星总数不能决定直连覆盖，两个星座维度的分配与仰角门限需要联合选择。它为 KB 中 LEO 网络的随机几何分析增加了带巡航环几何的空中中继层。

## Images
![Representative realization of the integrated LEO-HAP network | LEO-HAP 融合网络的示例实现](https://arxiv.org/html/2612.37044v1/Fig3.png)
