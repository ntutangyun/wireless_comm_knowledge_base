---
id: 2026-12-10_arxiv-orbit-aware-spatial-modeling-satellite-networks-cox-walker-hybrid
date_published: 2026-11-22
date_found: 2026-12-10
type: academic-paper
technology: satellite
title_en: "Orbit-Aware Spatial Modeling for Satellite Networks: From Points to Orbits"
title_zh: "面向卫星网络的轨道感知空间建模：从点到轨道"
url: "https://arxiv.org/abs/2612.11793"
source_quality: full
topics: [stochastic geometry, Cox process, Walker constellation, orbital planes, handover, Starlink, OneWeb]
topic_primary: leo-constellations
topics_secondary: []
novelty_score: 3
cover: "https://arxiv.org/html/2612.11793v1/fig1.png"
cover_kind: figure
---

## Summary (EN)

Chang-Sik Choi (arXiv 2612.11793, cs.NI; submitted 22 November 2026; accepted to IEEE Communications Magazine) argues that many stochastic-geometry models treat LEO and MEO satellites as independent points on a sphere, which hides the orbital-plane structure needed for handover classification and inter-satellite routing.

The paper presents two abstractions: a Cox model for random orbital support in heterogeneous or partly known deployments, and a Walker model that keeps the plane spacing and phasing of an engineered constellation. A Walker satellite fraction links them into a hybrid framework. Comparisons against matched Poisson and binomial baselines show that orbital support can change even an aggregate metric: on a propagated Starlink-OneWeb superposition, the orbit-aware representation reproduces the latitude-dependent visible-satellite number much more accurately than the spatially independent baselines (MAPE 1.25% versus 19.64% and 19.45%). On handover, evaluated on a synthetic 1,200-satellite Walker/Cox hybrid, total rates can be similar, yet only the hybrid model separates intra-orbit from inter-orbit events. The author concludes that model detail should match the information a metric requires.

## Summary (ZH)

Chang-Sik Choi（arXiv 2612.11793，cs.NI；2026 年 11 月 22 日提交；已被 IEEE Communications Magazine 接收）指出，许多随机几何模型把低轨和中轨卫星视为球面上的独立点，掩盖了切换分类和星间路由所需的轨道面结构。

论文提出两种抽象：用于异构或部分已知部署中随机轨道支撑的 Cox 模型，以及保留工程化星座轨道面间隔与相位的 Walker 模型；Walker 卫星比例把二者连接为混合框架。与匹配的泊松和二项基线比较表明，轨道支撑甚至会改变聚合指标：在传播得到的 Starlink-OneWeb 叠加上，轨道感知表示对随纬度变化的可见卫星数的复现比空间独立基线准确得多（MAPE 1.25%，对比 19.64% 和 19.45%）。在切换方面，基于合成的 1,200 颗卫星 Walker/Cox 混合模型评估，总速率可能相近，但只有混合模型能区分轨道内与轨道间事件。作者结论是模型细节应与指标所需信息相匹配。

## Key technical points (EN)

- **Cox model:** random orbital support; **Walker model:** known plane spacing and phasing; hybrid via a Walker satellite fraction.
- **Baselines:** Poisson (PPP) and binomial (BPP) point processes.
- **Evidence:** latitude-dependent visible-satellite count on a propagated Starlink-OneWeb superposition; intra- vs inter-orbit handover separation on a synthetic 1,200-satellite Walker/Cox hybrid; routing on a synthetic 43° Walker shell.
- **Scope:** also stated to support routing analysis and long-term evaluation of designed constellations.

## Key technical points (ZH)

- **Cox 模型：** 随机轨道支撑；**Walker 模型：** 已知轨道面间隔与相位；以 Walker 卫星比例构成混合。
- **基线：** 泊松（PPP）与二项（BPP）点过程。
- **证据：** 传播得到的 Starlink-OneWeb 叠加上随纬度变化的可见卫星数；合成的 1,200 颗卫星 Walker/Cox 混合模型上轨道内与轨道间切换的区分；合成 43° Walker 壳层上的路由。
- **范围：** 文中还称支持路由分析和设计星座的长期评估。

## Why it matters / what's new (EN)

It is a modelling paper whose evidence is simulation: propagated Starlink-OneWeb geometry for the latitude test, and synthetic constellations for the handover and routing tests. Relative to the earlier Cox-process service-region entry in this KB, the paper builds on prior Cox and Walker point-process work and states its novelty as the unified model-selection framework and the hybrid process connecting them.

## Why it matters / what's new (ZH)

这是一篇建模论文，证据来自仿真：纬度测试使用传播得到的 Starlink-OneWeb 几何，切换与路由测试使用合成星座。相对本知识库此前的 Cox 过程服务区域条目，论文建立在已有的 Cox 与 Walker 点过程工作之上，其所述新意在于统一的模型选择框架以及连接二者的混合过程。
