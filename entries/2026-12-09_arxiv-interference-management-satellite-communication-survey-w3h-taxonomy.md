---
id: 2026-12-09_arxiv-interference-management-satellite-communication-survey-w3h-taxonomy
date_published: 2026-12-06
date_found: 2026-12-09
type: academic-paper
technology: satellite
title_en: "Interference Management in Satellite Communication: A Comprehensive Survey"
title_zh: "卫星通信干扰管理综述"
url: "https://arxiv.org/abs/2612.09499"
source_quality: full
topics: [satellite interference, NGSO, GSO, EPFD, W3H taxonomy, avoidance, detection, geolocation, mitigation, AI]
topic_primary: ngso-regulation
topics_secondary: [sat-ai, ntn]
novelty_score: 3
cover: "https://arxiv.org/html/2612.09499v1/Survey_Structure.png"
cover_kind: figure
---

## Summary (EN)

A survey by Almoatssimbillah Saifaldawla, Eva Lagunas, Symeon Chatzinotas, Björn Ottersten and colleagues (SnT, University of Luxembourg; LIST; Kyung Hee University; KTH) on interference management in satellite communication (SatCom), spanning GSO and NGSO systems and their coexistence with terrestrial networks. The authors state that NGSO densification has turned interference from a manageable coordination problem into a dynamic, large-scale and increasingly adversarial one.

The survey reviews the ITU, FCC and 3GPP frameworks that set protection targets, including what it describes as the recent shift from equivalent power flux-density (EPFD) limits toward service-based criteria. It introduces the W3H taxonomy, which classifies each technique by Who acts (source, victim, coordinated), When (proactive, reactive), Where it executes (on-board, on-ground, on-user, network-level) and How it is realized (model-based, AI-based, hybrid). Works are organised across four lifecycle phases: avoidance, detection, analysis (characterization, classification, geolocation) and mitigation (signal processing, spatial processing, adaptive resource management), and each is annotated with scenario, interference type, W3H code, method, metrics and validation setting.

Scope choices are explicit: inter-system interference only (intra-system self-interference and inter-beam interference are excluded), and GNSS and Earth-observation interference management are out of scope. Validation strength is graded from analytical through simulation, testbed and field evidence.

The conclusion lists three findings: management remains anchored in regulation and model-based engineering; the phases are studied in isolation on different evidence (detection and analysis hold most hardware and field results, avoidance relies on filings and simulated geometry, mitigation is evaluated almost entirely in simulation); and learned methods are common in detection, classification and resource allocation but inherit the same evidence gap and add synthetic training data, distribution shift and no guarantee of hard limits.

## Summary (ZH)

这是卢森堡大学 SnT、LIST、庆熙大学和 KTH 的 Almoatssimbillah Saifaldawla、Eva Lagunas、Symeon Chatzinotas、Björn Ottersten 等人撰写的卫星通信（SatCom）干扰管理综述，覆盖 GSO 与 NGSO 系统及其与地面网络的共存。作者称，NGSO 星座的加密已使干扰从可管理的协调问题变为动态、大规模且日益对抗性的挑战。

综述回顾了设定保护目标的 ITU、FCC 和 3GPP 框架，包括其所述的从等效功率通量密度（EPFD）限值向基于业务的准则的近期转变。文章提出 W3H 分类法，按 Who（干扰源、受害者、协同）、When（主动、被动）、Where（星上、地面、用户侧、网络级）和 How（基于模型、基于 AI、混合）对每种技术分类。相关工作按四个生命周期阶段组织：规避、检测、分析（特征刻画、分类、定位）和缓解（信号处理、空间处理、自适应资源管理），并为每项工作标注场景、干扰类型、W3H 编码、方法、指标和验证环境。

范围界定明确：仅考虑系统间干扰（不含系统内自干扰和波束间干扰），GNSS 和对地观测的干扰管理不在范围内。验证强度从解析、仿真、试验台到外场依次分级。

结论列出三点发现：干扰管理仍以监管和基于模型的工程为基础；各阶段在不同证据基础上被孤立研究（检测与分析拥有多数硬件和外场结果，规避依赖申报文件和仿真几何，缓解几乎完全在仿真中评估）；学习类方法在检测、分类和资源分配中较常见，但存在同样的证据缺口，并带来合成训练数据、分布偏移以及无法保证硬限值等问题。

## Key technical points (EN)

- **W3H taxonomy:** Who / When / Where / How, used as a common code for every surveyed technique.
- **Lifecycle:** avoidance (pre-assessment and planning; exclusion angles and zones, cognitive radio / dynamic spectrum access, interference-aware power control, proactive beamforming, satellite diversity), detection (statistical tests; comparison with an interference-free link model), analysis (spectral/temporal occupancy, waveform classification, source identification; multi-satellite, array-based and satellite-motion-based geolocation), mitigation (cancellation, adaptive filtering, link adaptation, transmit/receive/cooperative beamforming, power, carrier and handover management).
- **Regulatory coverage:** general SatCom coexistence, NGSO-GSO, NGSO inter-constellation and NTN-terrestrial coexistence policies.
- **Examples from the body:** replacing an INR threshold with the FCC degraded-throughput criteria let a secondary system deliver up to 31% more throughput while meeting those criteria (cited work); in simulation, two co-channel D2D constellations already exceeded a receiver-specific reference limit at a terrestrial UE, while the survey notes the FCC NGSO rules set no aggregate limit; the survey found no work that triggers a user's LEO handover once jamming is detected.
- **Stated gaps:** measured validation of avoidance and mitigation; criteria for aggregate and multi-operator interference; coexistence with terrestrial 5G and D2D services; attribution of non-cooperative sources; end-to-end response to jamming.

## Key technical points (ZH)

- **W3H 分类法：** Who / When / Where / How，作为所有被综述技术的统一编码。
- **生命周期：** 规避（预评估与规划；排除角与区域、认知无线电/动态频谱接入、干扰感知功控、主动波束赋形、卫星分集）、检测（统计检验；与无干扰链路模型对比）、分析（频谱/时间占用、波形分类、源识别；多星、阵列和卫星运动定位）、缓解（干扰消除、自适应滤波、链路自适应、发射/接收/协同波束赋形、功率、载波和切换管理）。
- **监管覆盖：** 通用 SatCom 共存、NGSO-GSO、NGSO 星座间及 NTN-地面共存政策。
- **正文示例：** 以 FCC 降级吞吐准则取代 INR 门限，可使次级系统在满足这些准则的同时多获得最多 31% 的吞吐（所引工作）；仿真中两个同频 D2D 星座已超过地面终端处的接收机特定参考限值，而综述指出 FCC NGSO 规则未设聚合限值；综述未发现在检测到干扰（jamming）后触发用户低轨切换的工作。
- **所述缺口：** 规避与缓解的实测验证；聚合与多运营商干扰准则；与地面 5G 及 D2D 业务的共存；非合作源归因；对干扰（jamming）的端到端响应。

## Why it matters / what's new (EN)

The authors position it against earlier surveys that cover narrower slices (for example co-frequency interference between NGSO systems, NGSO-GSO coexistence, or AI use cases) and state that a work unifying regulation, avoidance, detection, analysis and mitigation in one structure was missing. As a survey it adds no measurements; its value in this KB is the lifecycle map and the evidence-gap assessment. It sits beside the regulatory entries under ngso-regulation, e.g. the Ofcom EPFD reform entry 2026-12-02_ofcom-epfd-framework-phased-reform-ku-ka-gso-ngso-sharing.

## Why it matters / what's new (ZH)

作者将其与覆盖面较窄的既有综述（例如 NGSO 系统间同频干扰、NGSO-GSO 共存，或 AI 用例）相区分，并称此前缺少将监管、规避、检测、分析与缓解统一在一个结构中的工作。作为综述，它不提供新测量；其在本知识库中的价值是生命周期图谱和证据缺口评估。它与 ngso-regulation 下的监管条目并列，例如 Ofcom EPFD 改革条目 2026-12-02_ofcom-epfd-framework-phased-reform-ku-ka-gso-ngso-sharing。
