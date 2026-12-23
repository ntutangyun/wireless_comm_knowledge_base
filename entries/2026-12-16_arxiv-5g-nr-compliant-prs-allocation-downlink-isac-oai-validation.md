---
id: 2026-12-16_arxiv-5g-nr-compliant-prs-allocation-downlink-isac-oai-validation
date_published: 2026-12-12
date_found: 2026-12-16
technology: cellular
type: academic-paper
title_en: "5G NR-Compliant Sensing Optimization for PRS-based Downlink ISAC with Full-Stack Experimental Validation"
title_zh: "基于 PRS 的下行 ISAC 的 5G NR 兼容感知优化及全栈实验验证"
url: "https://arxiv.org/abs/2612.19792"
source_quality: full
topics: [ISAC, PRS, positioning reference signal, ambiguity function, Pareto front, OpenAirInterface, USRP X410, channel emulator, energy saving]
topic_primary: 6g-vision
topics_secondary: [5g-nr]
novelty_score: 4
cover: "https://arxiv.org/html/2612.19792v1/fig_1.png"
cover_kind: figure
---

## Summary (EN)

This paper (arXiv 2612.19792, submitted 12 Dec 2026, Politecnico di Bari, CNIT and Università del Salento) optimizes how 5G NR Positioning Reference Signals (PRS) are allocated when they are reused for monostatic downlink sensing, while keeping the allocation fully standard-compliant. The authors say existing PRS-based sensing either uses unoptimized single-resource (SR) allocations that ignore communication and energy trade-offs, or modifies the protocol stack. They formalize the PRS parameter space, derive the ambiguity function (AF) of a compliant PRS allocation, and define a bi-objective cost that combines AF-based sidelobe metrics (PSLR and ISLR) for detection with a surrogate of the Cramer-Rao bounds for range and velocity estimation.

They introduce Multi-Resource (MR) PRS allocation, which generalizes SR with extra waveform design degrees of freedom, and pose two problems: P1 selects the allocation with the best sensing performance under a resource budget, and P2 minimizes energy under a controlled sensing degradation. Because exhaustive search is intractable, they devise search strategies that keep the relevant degrees of freedom while shrinking the search space, and add a clustering step that merges multiple detections within one range-Doppler lobe.

In simulation the optimal MR waveform reaches an F1 score close to one, whereas the best SR benchmark degrades at high SNR because of ambiguity replicas; P2 reduces PRS energy without loss in detection. The approach is also run on a full-stack testbed: OpenAirInterface gNB and UE, Open5GS, USRP X410 SDRs and a Keysight Propsim FS16 channel emulator, extended with an I/Q acquisition module that captures a full radio frame. There, plain communication-grid sensing gave an F1 below 0.5 because of false positives, while the optimized configurations gave cleaner range-Doppler maps.

## Summary (ZH)

本文（arXiv 2612.19792，2026 年 12 月 12 日提交，巴里理工大学、CNIT 与萨兰托大学）研究在将 5G NR 定位参考信号（PRS）复用于单站下行感知时如何优化其资源分配，并保持完全符合标准。作者指出，现有基于 PRS 的感知要么采用未经优化、忽略通信与能耗折中的单资源（SR）分配，要么需要修改协议栈。他们对 PRS 参数空间进行了形式化，推导了符合标准的 PRS 分配的模糊函数（AF），并定义了双目标代价：将用于检测的基于 AF 的旁瓣指标（PSLR 与 ISLR）与用于距离、速度估计的克拉美-罗界替代指标结合。

作者提出多资源（MR）PRS 分配，在 SR 基础上增加波形设计自由度，并提出两个问题：P1 在资源预算下选择感知性能最优的分配；P2 在可控的感知性能下降约束下最小化能耗。由于穷举搜索不可行，他们设计了保留关键自由度、缩小搜索空间的搜索策略，并增加了对同一距离-多普勒主瓣内多次检测进行合并的聚类步骤。

仿真中，最优 MR 波形的 F1 接近 1，而最佳 SR 基准在高信噪比下因模糊副本而下降；P2 在检测性能不受损的情况下降低了 PRS 能量。该方法还在全栈测试床上运行：OpenAirInterface 的 gNB 与 UE、Open5GS、USRP X410 软件无线电和 Keysight Propsim FS16 信道仿真器，并扩展了可采集完整无线帧 I/Q 样本的模块。其中，普通通信资源栅格的感知因误报使 F1 低于 0.5，而优化后的配置给出更干净的距离-多普勒图。

## Key technical points (EN)

- Compliance: PRS parametrization is reused as standardized; no protocol-stack modification. Maximum PRS bandwidth allowed by the standard is assumed; 365,568 resource elements are available in the evaluated grid.
- Problems: P1 (best sensing under a resource budget) and P2 (minimum energy under controlled sensing degradation, controlled by a percentile of the combined sensing score).
- Metrics: ambiguity-function-based PSLR and ISLR for detection; a CRLB surrogate for range and velocity estimation, since the true bounds depend on unknown quantities.
- MR versus SR: MR allocations generalize SR; the best P1 allocation is labelled MR-4-4-0xD, and the SR benchmark is SR-6-12 in the paper's figures.
- Pareto analysis of the detection-versus-estimation trade-off.
- Multi-target detection uses successive target cancellation plus the proposed clustering; a persistent spurious detection at near-zero velocity is attributed by the authors to residual self-interference.
- Testbed: OAI, Open5GS, USRP X410, Keysight Propsim FS16 emulating the gNB-user links and the backscatter channel; metrics computed over 100 5G frames.
- Several numeric results (energy-saving percentages, exact F1 and RMSE values) were not legible in the HTML rendering used for this entry and are not quoted.

## Key technical points (ZH)

- 兼容性：按标准复用 PRS 参数化，不修改协议栈；假设使用标准允许的最大 PRS 带宽；所评估的资源栅格有 365,568 个资源单元。
- 问题：P1（资源预算下感知最优）与 P2（可控感知下降约束下能耗最小，由综合感知得分的百分位控制）。
- 指标：用于检测的基于模糊函数的 PSLR 与 ISLR；用于距离和速度估计的 CRLB 替代指标，因为真实界取决于未知量。
- MR 与 SR：MR 分配是 SR 的推广；论文图中最优 P1 分配标记为 MR-4-4-0xD，SR 基准为 SR-6-12。
- 对检测与估计折中进行了帕累托分析。
- 多目标检测采用逐次目标消除加所提聚类；作者将近零速度处持续存在的虚假检测归因于残余自干扰。
- 测试床：OAI、Open5GS、USRP X410，Keysight Propsim FS16 仿真 gNB 与用户之间的链路以及后向散射信道；指标基于 100 个 5G 帧计算。
- 本条目所用 HTML 渲染中若干数值结果（节能百分比、确切的 F1 与 RMSE 数值）无法辨认，因此未引用。

## Why it matters / what's new (EN)

The paper shows what can be gained inside the PRS configuration space of the current NR specification for sensing, without changing signalling, and it ties the choice to an explicit energy trade-off. It is validated on an open-source full-stack testbed with emulated channels rather than over the air, so the results cover the emulated scenarios only.

## Why it matters / what's new (ZH)

本文展示了在不改变信令的前提下，仅在现行 NR 规范的 PRS 配置空间内即可为感知获得哪些收益，并将选择与明确的能耗折中联系起来。验证在带信道仿真的开源全栈测试床上完成，而非空口实测，因此结果仅覆盖仿真的场景。

## Images

None.
