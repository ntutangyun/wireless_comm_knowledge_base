---
id: 2026-12-07_arxiv-haps-spectrum-coexistence-survey-kaust
date_published: 2026-12-01
date_found: 2026-12-07
type: academic-paper
technology: satellite
title_en: "On the Spectrum Coexistence of High-Altitude Platform Stations-based Networks"
title_zh: "基于高空平台（HAPS）网络的频谱共存"
url: "https://arxiv.org/abs/2612.02750"
source_quality: partial
topics: [HAPS, spectrum coexistence, survey, NTN, epfd, feeder link, HIBS, ITU-R]
topic_primary: leo-constellations
topics_secondary: [ngso-regulation]
novelty_score: 3
cover: "https://arxiv.org/html/2612.02750v1/figL_sepdist.png"
cover_kind: figure
---

## Summary (EN)

Changhao He, Ahmed M. Eltawil and Mohamed-Slim Alouini (KAUST) present a survey and tutorial on how HAPS-based networks share spectrum with terrestrial, satellite and other aerial and HAPS systems. It is an extended version of a paper submitted to IEEE Communications Surveys and Tutorials and serves as its companion technical report. The authors argue that HAPS access and feeder links create interference relationships different from those of terrestrial or satellite networks alone and treat coexistence as one problem.

Method: literature collected in October 2026 from IEEE Xplore, Google Scholar, OpenAlex, Semantic Scholar, Crossref, arXiv, J-STAGE, CNKI and ITU-R, 3GPP and regulator repositories, with tracing from nine seed studies. The literature matrix holds 434 records (302 from systematic search); of 269 coexistence studies in four scenario groups, 151 were read in full and quantitative results are quoted only from those. The groups are access links with terrestrial systems, feeder links with terrestrial systems, satellite coexistence, and inter-HAPS coexistence with intraplatform reuse. This entry rests on the first part of the paper, the case study and the conclusion; the middle sections were not read.

## Summary (ZH)

KAUST 的 Changhao He、Ahmed M. Eltawil 和 Mohamed-Slim Alouini 给出一篇综述兼教程，讨论基于 HAPS 的网络如何与地面、卫星以及其他空中和 HAPS 系统共享频谱。它是提交 IEEE Communications Surveys and Tutorials 的论文的扩展版，作为配套技术报告。作者认为，HAPS 的接入链路和馈电链路形成的干扰关系不同于单纯的地面或卫星网络，并把共存作为一个整体问题处理。

方法：2026 年 10 月从 IEEE Xplore、Google Scholar、OpenAlex、Semantic Scholar、Crossref、arXiv、J-STAGE、CNKI 以及 ITU-R、3GPP 与监管机构资料库收集文献，并以九篇种子研究为起点追溯。文献矩阵含 434 条记录（302 条来自系统检索）；在四类场景的 269 项共存研究中，151 项被通读，定量结果仅引自这些研究。四类场景为：接入链路与地面系统、馈电链路与地面系统、卫星共存、HAPS 间共存与平台内复用。本条依据论文前部、案例研究与结论，中间章节未读。

## Key technical points (EN)

- **Structure:** Section II covers entities, architecture variants, a band table spanning 694 MHz to 48 GHz and a six-axis taxonomy; Section III covers a common interference model, geometry, propagation, adjacent-channel interference, duplexing and aggregate interference; Section X lists open problems in eight subsections; Table XVI is a minimal scenario reporting table.
- **Numbers quoted from cited works (not the authors' own):** cochannel separation for one HAPS beside a 2.6 GHz terrestrial network of 60 to 185 km depending on synchronization and criterion; unsynchronized TDD raised separation from 120 to 150 km under I/N and from 60 to about 185 km under a 5% spectral-efficiency-loss criterion; an estimated urban median uplink interference from terrestrial UE of about 18.5 dB above noise at 20 km, extrapolated from 2 GHz helicopter measurements at 1 to 3 km.
- **Regulatory and study figures stated:** I/N at most -6 dB as the criterion used in the ITU-R HIBS cochannel studies behind the WRC-23 limits; 6.44-6.52 GHz gateways (five countries) at elevation of at least 30 degrees with at most 5 gateways per platform; at 38-39.5 GHz, agreement required when the platform nadir is within about 108 km of a border.
- **Case study (Section IX, numerical computation with the authors' own propagation and reference patterns, not the ITU-R S.1503 validation software):** each system is evaluated only against its own GSO protection rule. R is the share of its own capacity the HAPS keeps under its rule divided by the share the LEO system keeps under its rule; the authors stress it is not a capacity or coverage advantage. Across bands (LEO Ka-band user links with a small terminal against HAPS at 38 GHz) R is about 3.5 away from borders and 2.4 in the worst border case; other interpolations of the mask give 3.36 to 3.52, and checking only the table knots gives about 2.0. The binding constraint is the 3.9% point of the 0.9 m mask, with an allowed ground pfd of -124.0 dB(W/(m2 MHz)); that pfd and the 71.0% LEO capacity loss are identical for 5,000 to 40,000 time samples and three epochs at 0 and 22.3 degrees latitude. In the same-band control, where the LEO rule is performance-based, the two rules are close to neutral away from borders. HAPS-LEO interference and Resolution 168's other cross-border conditions were not modeled.
- **Conclusion:** the dominant interference path depends on transmit and receive roles, antenna coupling, activity and aggregation scope, not on band or distance alone; the authors do not claim the problems are solved. In the related-surveys section they note that several of the closest earlier documents predate the WRC-23 outcomes.

## Key technical points (ZH)

- **结构：** 第二节涵盖实体、架构变体、跨 694 MHz 至 48 GHz 的频段表和六轴分类；第三节涵盖通用干扰模型、几何、传播、邻道干扰、双工和聚合干扰；第十节分八个小节列出开放问题；表 XVI 为最小场景报告表。
- **引自他人工作的数字（非作者自测）：** 一个 HAPS 与 2.6 GHz 地面网络相邻时，同频隔离距离为 60 至 185 km，取决于同步与准则；非同步 TDD 在 I/N 准则下将隔离距离从 120 提高到 150 km，在 5% 频谱效率损失准则下从 60 提高到约 185 km；由 1 至 3 km 高度的 2 GHz 直升机测量外推至 20 km，估计城区来自地面终端的上行干扰中位数约比噪声高 18.5 dB。
- **文中所述监管与研究数值：** WRC-23 限值所依据的 ITU-R HIBS 同频研究采用 I/N 不超过 -6 dB 的准则；6.44-6.52 GHz 网关（适用于五个国家）仰角不低于 30 度、每平台不超过 5 个网关；38-39.5 GHz 在平台正下方点距边境约 108 km 以内时需取得协议。
- **案例研究（第九节，采用作者自己的传播与参考方向图做数值计算，未使用 ITU-R S.1503 验证软件）：** 两个系统各自只按自身适用的 GSO 保护规则评估。R 为 HAPS 在其规则下保留的自身容量比例与低轨系统在其规则下保留的自身容量比例之比；作者强调它不代表容量或覆盖优势。跨频段比较（采用小型终端的 Ka 频段低轨用户链路对 38 GHz HAPS）中，远离边境时 R 约为 3.5，边境最坏情形为 2.4；采用其他掩码插值方式为 3.36 至 3.52，仅在表格节点处检查则约为 2.0。紧约束为 0.9 m 掩码的 3.9% 点，允许的地面 pfd 为 -124.0 dB(W/(m2 MHz))；该 pfd 与 71.0% 的低轨容量损失在 5000 至 40000 个时间采样、三个历元以及 0 度与 22.3 度纬度下均相同。在低轨规则为性能型准则的同频段对照中，远离边境时两种规则接近中性。未建模 HAPS 与低轨之间的干扰及 168 号决议的其他跨境条件。
- **结论：** 主导干扰路径取决于收发角色、天线耦合、活动性和聚合范围，而不仅仅取决于频段或距离；作者不声称这些问题已解决。在相关综述一节，作者指出若干最接近本主题的既有文献早于 WRC-23 结果。

## Why it matters / what's new (EN)

The KB has HAPS interference and power-control papers (for example 2026-10-12_arxiv-haps-interference-aware-power-control) but no overview of HAPS coexistence across access, feeder, satellite and inter-HAPS cases. This survey supplies a taxonomy and a tracked literature base, with regulatory thresholds from ITU-R material gathered in one place. Its quantitative values are quoted from other studies; the one new calculation is the HAPS-LEO case study under GSO protection rules. The entry reflects a partial read.

## Why it matters / what's new (ZH)

知识库已有 HAPS 干扰与功率控制论文（例如 2026-10-12_arxiv-haps-interference-aware-power-control），但缺少涵盖接入、馈电、卫星及 HAPS 间场景的 HAPS 共存综述。该综述提供分类体系和可追溯的文献库，并把 ITU-R 材料中的监管阈值汇集一处。其定量数值多引自其他研究；唯一的新计算是 GSO 保护规则下的 HAPS-低轨案例研究。本条为部分阅读。

## Images

None.
