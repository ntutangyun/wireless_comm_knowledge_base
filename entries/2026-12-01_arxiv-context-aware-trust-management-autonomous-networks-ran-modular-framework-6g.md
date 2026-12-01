---
id: 2026-12-01_arxiv-context-aware-trust-management-autonomous-networks-ran-modular-framework-6g
date_published: 2026-11-26
date_found: 2026-12-01
type: academic-paper
technology: cellular
title_en: "Context-Aware Trust Management for Autonomous Networks: A Modular Framework toward 6G"
title_zh: "面向自治网络的上下文感知信任管理：迈向 6G 的模块化框架"
url: "https://arxiv.org/abs/2611.36221"
source_quality: full
topics: [trust-management, zero-trust, autonomous-networks, RAN, O-RAN, rApp, xApp, F1, E1, Xn, security-metrics, ontology]
topic_primary: cellular-security
topics_secondary: [open-ran, 6g-vision]
novelty_score: 3
---

## Summary (EN)

Daniel Cho, Loay Abdelrazek and Rim El Malki present a conceptual framework for continuous, per-context trust evaluation in autonomous mobile networks, where closed automation loops and, toward 6G, AI-native network functions configure and heal the network with little human involvement. The paper argues that identity-based or static security decisions are not enough in that setting and that trust should be evaluated continuously, in line with the continuous-evaluation tenet of the NIST zero-trust architecture. It states that, to the authors' knowledge, no context-aware trust management system has been applied to telecom systems, and that existing approaches use a narrow notion of context, are monolithic, and use static trust thresholds.

For the RAN domain, instantiated on cloud-native distributed units (DU) and central units (CU-CP, CU-UP), the paper defines two context categories: asset context (worker nodes and pods hosting the network function) and services context, split into 3GPP services (the F1, E1 and Xn interfaces and their procedures) and non-3GPP application support services such as certificate, administrator-user and configuration management. It lists four security-metric groups with representative measures (attacks and compromises, hardening and compliance coverage, vulnerability posture, attack surface), and decomposes the system into five components formalized as an explicit-graph ontology: context metrics aggregation, trust calculation, trust level threshold, response strategies, and a knowledge base. The paper is a framework and design proposal and contains no experimental evaluation.

## Summary (ZH)

Daniel Cho、Loay Abdelrazek 与 Rim El Malki 提出一个概念性框架，用于在自治移动网络中对每个上下文持续评估信任；在这类网络中，闭环自动化以及迈向 6G 的 AI 原生网络功能只需很少的人工介入即可配置并自愈网络。论文认为，在这种场景下基于身份或静态的安全决策并不足够，信任应当持续评估，这与 NIST 零信任架构的持续评估原则一致。论文称，据作者所知，尚无上下文感知的信任管理系统被应用于电信系统，且现有方法对上下文的定义狭窄、结构单体化并采用静态信任阈值。

针对运行在云原生分布式单元（DU）与集中式单元（CU-CP、CU-UP）上的 RAN 域，论文定义了两类上下文：资产上下文（承载网络功能的工作节点与 Pod），以及服务上下文，后者又分为 3GPP 服务（F1、E1、Xn 接口及其流程）和非 3GPP 应用支持服务（如证书、管理员用户与配置管理）。论文列出四组安全指标及代表性度量（攻击与失陷、加固与合规覆盖、漏洞态势、攻击面），并将系统分解为五个组件，以显式图的形式化为本体：上下文指标聚合、信任计算、信任等级阈值、响应策略与知识库。该论文是框架与设计提案，不含实验评估。

## Key technical points (EN)

- Scoring model: each context's trust score is a weighted average of normalized security metrics in [0, 1]; the NF's overall score is a weighted sum over its contexts, and per-context scores are kept so responses can target only the failing context (for instance, the F1 interface management procedures may be trusted while configuration management services are not).
- Dynamic threshold: the trust threshold is recomputed from KPIs (such as mean time to detect or resolve), impact and risk inputs and historical scores. A simple rule raises it when both the current and the historical score exceed it, and lowers it when both are below, conditionally, so a critical NF can keep running while it is remediated.
- Outlier check: a current score that deviates sharply from a sliding-window historical reference is flagged and re-evaluated before any decision is taken.
- Response example given: for a 3GPP services context, a response could switch the AS RRC encryption algorithm to a weaker one for a critical NF that cannot meet its threshold with the strongest, highest-overhead algorithm, rather than removing it from the network.
- Deployment options: centralized in a security orchestrator (the paper names Ericsson Security Manager as an example), distributed across NFs with orchestrator-held evaluation and decision-making, and an O-RAN realization with two variants: all components as an rApp suite in the SMO (one instance per RAN network area), or data collection, metric calculation, evaluation and decision-making as Near-RT RIC xApps with the knowledge base and threshold components kept as SMO rApps.
- Stated limitations: the weights, response policy (for example learned with reinforcement learning) and metric measurement methods are left to separate studies, and a quantitative evaluation on a live or emulated RAN testbed, including attacks such as signaling storms against a DU, is named as a next step.

## Key technical points (ZH)

- 评分模型：每个上下文的信任分是 [0, 1] 内归一化安全指标的加权平均；网络功能的总分是各上下文分数的加权和，并保留各上下文的分数，使响应可只针对未达标的上下文（例如 F1 接口管理流程可被信任，而配置管理服务不被信任）。
- 动态阈值：信任阈值依据 KPI（如平均检测或修复时间）、影响与风险输入以及历史分数持续重算。一条简单规则在当前与历史分数均高于阈值时提高阈值，均低于阈值时有条件地降低，使关键网络功能在整改期间仍可运行。
- 离群检查：当前分数若与滑动窗口历史参考值偏差过大，则被标记并在决策前重新评估。
- 论文给出的响应示例：对于 3GPP 服务上下文，若关键网络功能无法在使用最强、开销最高的算法时满足阈值，响应可以是将 AS RRC 加密算法切换为较弱算法，而不是将其移出网络。
- 部署方案：集中于安全编排器（论文以 Ericsson Security Manager 为例）；分布于各网络功能，评估与决策仍由编排器持有；以及 O-RAN 实现，分两种变体：全部组件以 rApp 套件形式部署于 SMO（每个 RAN 网络区域一套实例）；或将数据收集、指标计算、评估与决策作为 Near-RT RIC 中的 xApp，知识库与阈值组件仍为 SMO 中的 rApp。
- 作者自述的局限：权重、响应策略（例如用强化学习学习）与指标测量方法留待另文研究；在实机或仿真 RAN 测试床上做定量评估（包括针对 DU 的信令风暴等攻击）被列为下一步。

## Why it matters / what's new (EN)

The KB holds several 6G and space-security trust entries (for example 2026-09-16_arxiv-decentralized-intelligence-trustworthy-6g and 2026-11-17_arxiv-space-based-zero-trust-architecture-direct-to-cell), and this paper applies trust evaluation to individual RAN network functions at the F1/E1/Xn interface and pod level. The paper's own claims of novelty are the RAN context taxonomy, the modular five-component design and the adaptive threshold, and its O-RAN rApp/xApp mapping gives a concrete placement. It is a conceptual blueprint with simple example formulas and no measurements, so how well the scores track real compromise or behave in a closed loop is not shown.

## Why it matters / what's new (ZH)

KB 中已有若干 6G 与空间安全方面的信任条目（如 2026-09-16_arxiv-decentralized-intelligence-trustworthy-6g 与 2026-11-17_arxiv-space-based-zero-trust-architecture-direct-to-cell），本文则把信任评估落到各个 RAN 网络功能，细化到 F1/E1/Xn 接口与 Pod 层面。论文自述的新意在于 RAN 上下文分类、五组件模块化设计与自适应阈值，其 O-RAN rApp/xApp 映射给出了具体的部署位置。这是一份概念蓝图，只有简单的示例公式而无测量，因此分数能否贴合真实失陷、在闭环中表现如何，文中并未展示。

## Images

None.
