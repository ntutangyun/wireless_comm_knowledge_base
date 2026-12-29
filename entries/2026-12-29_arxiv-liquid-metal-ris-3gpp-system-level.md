---
id: 2026-12-29_arxiv-liquid-metal-ris-3gpp-system-level
date_published: 2026-12-28
date_found: 2026-12-29
type: academic-paper
technology: cellular
title_en: "Liquid-Metal Reconfigurable Intelligent Surfaces With Per-Element 2-D Beam Steering: A Full-Wave-Informed 3GPP System-Level Evaluation"
title_zh: "逐单元二维波束调控的液态金属智能超表面：基于全波电磁场的 3GPP 系统级评估"
url: "https://arxiv.org/abs/2612.44422"
source_quality: full
topics: [RIS, liquid-metal, FR3, TR-38.901, 6G, system-level-simulation]
topic_primary: 6g-vision
topics_secondary: [cellular-spectrum]
novelty_score: 3
cover: "https://arxiv.org/html/2612.44422v1/fig_network.png"
cover_kind: figure
---

## Summary (EN)
Authors from The American College of Greece evaluate a passive 32×32 reconfigurable intelligent surface (RIS) whose elements are reshaped by moving liquid metal, which holds a state without bias power. Rather than using an idealised element model, the system-level simulation is driven by full-wave far fields of the whole panel computed in CST, with a calibrated surrogate for the denser steering grid, inside 3GPP TR 38.901 urban-macro and urban-micro deployments. The paper is a preprint that states it has not been peer reviewed. The authors state that, to their knowledge, it is the first time such a surface has been taken from full-wave design into a 3GPP network evaluation.

The study looks only at users in coverage holes, that is, users with no line of sight to any base station. Eight liquid states per element reach 98% of the absolute throughput of an ideal continuous-phase RIS and recover about 88% of the throughput gain over having no RIS. Mean throughput for the shadowed users rises by about 15% in urban-macro and 20% in urban-micro with two-dimensional per-element control, while column control, which steers only in azimuth, recovers less than half of that gain.

Because moving the metal is slow, the authors also sweep switching time from 10 ms to 1 s. A bounded attachment rule, using a RIS only when its sector's direct link is within 3 dB of the user's best, is barely affected; an unbounded rule gains more with fast switching but at 200 ms pushes the urban-macro 5th-percentile throughput below the no-RIS reference. Switching energy was not measured; it is modelled.

## Summary (ZH)
希腊美国学院（The American College of Greece）的作者评估了一种 32×32 无源智能超表面（RIS）：其单元靠移动液态金属改变形状，保持状态不需要偏置功率。系统级仿真没有采用理想化单元模型，而是由 CST 计算的整块面板全波远场驱动（更密的波束栅格用经校准的代理模型），置于 3GPP TR 38.901 城区宏站与微站场景中。论文为预印本，并声明尚未经同行评审。作者称据其所知，这是首次把此类表面从全波设计带入 3GPP 网络评估。

研究只考察覆盖空洞中的用户，即对任何基站都没有视距的用户。每单元八个液态状态可达到理想连续相位 RIS 绝对吞吐的 98%，并拿回相对无 RIS 增益的约 88%。在逐单元二维控制下，阴影用户平均吞吐在城区宏站提升约 15%、微站约 20%；只做方位向调控的按列控制拿到的增益不到一半。

由于移动金属较慢，作者还将切换时间从 10 ms 扫到 1 s。有界接入规则（仅当某扇区直连链路与用户最佳链路相差不超过 3 dB 时才使用该扇区的 RIS）几乎不受影响；无界规则在快速切换下收益更高，但在 200 ms 时会使城区宏站 5 分位吞吐低于无 RIS 基准。切换能耗并未实测，而是建模得到。

## Key technical points (EN)
- At rest (acting as a plain mirror) the surface barely helps: +0.4% (UMa) and +0.9% (UMi) mean throughput for hole users.
- About one hole user in three gains more than 10% (35% UMa, 38% UMi); the median user gains little because many have no usable path to a RIS.
- The share of hole users below 5 Mb/s falls from 51.8% to 39.7% (UMa) and from 70.3% to 56.3% (UMi).
- Beams follow the generalised law of reflection with a median pointing error of 0.3 degrees; the calibrated model matches raw-field network results within about 1%.
- Gains are reported only for coverage-hole users, not for users with a good direct link.

## Key technical points (ZH)
- 静止状态（等同普通镜面）几乎无益：空洞用户平均吞吐仅 +0.4%（UMa）与 +0.9%（UMi）。
- 约三分之一的空洞用户增益超过 10%（UMa 35%、UMi 38%）；中位用户收益很小，因为许多用户没有通向 RIS 的可用路径。
- 低于 5 Mb/s 的空洞用户占比从 51.8% 降到 39.7%（UMa），从 70.3% 降到 56.3%（UMi）。
- 波束服从广义反射定律，指向误差中位数 0.3 度；校准模型与原始场的网络结果相差约 1% 以内。
- 增益只针对覆盖空洞用户报告，不适用于直连链路良好的用户。

## Why it matters / what's new (EN)
The authors note that system-level studies using 3GPP channel models usually represent RIS elements with fixed gain and angle-independent phase, which omits mutual coupling and finite-array effects. Their evaluation keeps those effects and links the hardware's switching time to the user-attachment policy. A liquid-metal prototype measuring switching time and energy is listed as a next step.

## Why it matters / what's new (ZH)
作者指出，采用 3GPP 信道模型的系统级研究通常把 RIS 单元表示为固定增益、相位与角度无关，从而忽略互耦和有限阵列效应。本评估保留了这些效应，并把硬件切换时间与用户接入策略联系起来。制作液态金属原型实测切换时间与能耗被列为下一步工作。

## Images
![Network deployment used in the system-level simulation | 系统级仿真使用的网络部署](https://arxiv.org/html/2612.44422v1/fig_network.png)
