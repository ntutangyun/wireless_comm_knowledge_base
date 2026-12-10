---
id: 2026-12-10_arxiv-multi-vendor-5g-open-ran-e2e-field-trials-digital-catapult-london
date_published: 2026-12-08
date_found: 2026-12-10
technology: cellular
type: academic-paper
title_en: "Experimental Study of End-to-End (E2E) Performance for Multi-Vendor 5G Open RAN Systems in Indoor and Outdoor Urban Environments"
title_zh: "多厂商 5G Open RAN 系统室内外城市环境端到端性能实验研究"
url: "https://arxiv.org/abs/2612.13275"
source_quality: full
topics: [Open-RAN, O-RU, O-DU, O-CU, 3GPP-TS-38.306, field-trial, multi-vendor]
topic_primary: open-ran
topics_secondary: [5g-nr]
novelty_score: 3
---

## Summary (EN)

Farhad Mehran, Charles Turyagyenda and Dritan Kaleshi, all at Digital Catapult (London), report end-to-end (E2E) performance tests of multi-vendor 5G Open RAN systems run in commercially neutral indoor and outdoor testbeds at Digital Catapult's Open Network Labs, supported by DSIT and the 6G-LEADER project under the SNS JU/Horizon Europe programme. The system uses the O-RAN split option 7-2x (disaggregated O-CU/O-DU/O-RU), and before the end-to-end tests the authors verified pairwise interoperability of RAN components against O-RAN WG3/WG4/WG5/WG8 test cases (Open Fronthaul, F1, E2, A1) and 3GPP TS 38.413 NG setup. Two indoor setups were tested: a cabled setup with a VIAVI E500 UE emulator and TeraVM core emulator for repeatable scalability/mobility tests, and an over-the-air (OTA) setup with a commercial UE and 5G core. The outdoor testbed is a 5G standalone sandbox / field testing site in Hammersmith and Fulham, central London, with O-RUs in street cabinets feeding lamp-post antennas over 1.5 km of urban coverage, O-DUs/O-CUs on COTS servers at the Fulham and Parsons Green Telephone Exchange, linked by a 10 Gbps backhaul to a commercial 5G core, and measurements taken with a Keysight Nemo Backpack across 12 commercial UEs.

Indoor cabled scalability tests on one system (2T2R downlink, SISO uplink) supported up to 509 UEs with stable PDU sessions, with downlink throughput staying within 89% of the 3GPP TS 38.306 theoretical maximum up to 100 UEs but falling to 62% at 509 UEs; uplink throughput ran 45-64% of the theoretical maximum at or below 100 UEs and dropped further beyond that. A second indoor system registered 100 UEs but only 87 kept stable PDU sessions, traced to a lack of time/frequency orthogonality between SSB and control-plane messages. Indoor OTA tests with a commercial 5G core and UE (line-of-sight, about 8 m) averaged 86% of the theoretical downlink maximum and 76% uplink over ten runs. Outdoor field trials classified four locations by SS-RSRP (Excellent, Good, Fair, Poor) and ran UE registration/handover/cell-reselection tests plus a 60-hour stability test; multi-UE tests under Good conditions averaged 80% downlink and 75% uplink of the theoretical maximum, single-UE tests under Excellent/Good conditions averaged about 78% downlink and 75% uplink, and under Poor conditions (SS-RSRP below -105 dBm) throughput fell to 28% downlink and 47% uplink while the system stayed operational for cell-edge users. Editorial note: the paper has no breakdown tables for the abstract's "up to 85%" outdoor figure; the body text gives outdoor results of 78-80% downlink and 75% uplink; the paper reports no latency measurements and does not name the vendors used, noting only that the labs host 71 products from 26 vendors overall.

## Summary (ZH)

来自 Digital Catapult（伦敦）的 Farhad Mehran、Charles Turyagyenda 和 Dritan Kaleshi 在 DSIT 及 Horizon Europe SNS JU 计划下的 6G-LEADER 项目支持下，报告了在 Digital Catapult Open Network Labs 商业中立测试平台上对多厂商 5G Open RAN 系统进行的端到端（E2E）性能测试，覆盖室内和室外城市环境。系统采用 O-RAN 7-2x 分割方案（O-CU/O-DU/O-RU 解耦），在端到端测试前作者按照 O-RAN WG3/WG4/WG5/WG8 测试用例（开放前传、F1、E2、A1）及 3GPP TS 38.413 NG 建立流程验证了 RAN 组件的两两互操作性。室内测试了两种配置：一种采用 VIAVI E500 UE 仿真器和 TeraVM 核心网仿真器的有线配置，用于可重复的扩展性/移动性测试；另一种是采用商用 UE 和 5G 核心网的空口（OTA）配置。室外测试平台是伦敦中心 Hammersmith and Fulham 区的 5G 独立组网沙盒/现场测试站点，O-RU 置于街道机柜并通过路灯天线覆盖 1.5 公里城市范围，O-DU/O-CU 运行在 Fulham and Parsons Green 电话交换局的商用服务器上，通过 10 Gbps 回传链路连接商用 5G 核心网，并使用 Keysight Nemo Backpack 对 12 台商用 UE 进行测量。

室内有线扩展性测试（2T2R 下行、SISO 上行）中一套系统支持多达 509 个 UE 保持稳定的 PDU 会话，下行吞吐量在 100 个 UE 以内维持在 3GPP TS 38.306 理论最大值的 89%，但在 509 个 UE 时降至 62%；上行吞吐量在 100 个 UE 及以下为理论最大值的 45%-64%，超过后进一步下降。另一套室内系统注册了 100 个 UE，但只有 87 个保持稳定的 PDU 会话，原因是 SSB 与控制面消息之间缺乏时频正交性。采用商用 5G 核心网和 UE 的室内 OTA 测试（视距、约 8 米）十次运行平均达到理论下行最大值的 86% 和上行的 76%。室外现场测试按 SS-RSRP 将四个地点分为优、良、一般、差四级，并进行了 UE 注册/切换/重选测试及 60 小时稳定性测试；"良"条件下的多 UE 测试平均达到理论最大值的 80%（下行）和 75%（上行），"优/良"条件下的单 UE 测试约为 78%（下行）和 75%（上行），"差"条件（SS-RSRP 低于 -105 dBm）下吞吐量降至 28%（下行）和 47%（上行），但系统仍为边缘用户保持运行。编辑注：论文没有针对摘要中"高达 85%"室外数字的细分表格，正文给出的室外结果为 78%-80%（下行）和 75%（上行）；论文未报告时延测量，也未说明所用设备厂商，只说明实验室整体容纳了 26 家厂商的 71 款产品。

## Key technical points (EN)

- O-RAN split option 7-2x with pairwise interoperability verification against O-RAN WG3/WG4/WG5/WG8 and 3GPP TS 38.413 before E2E testing.
- Indoor cabled System 2 (2T2R DL/SISO UL, frame DDDDDDDSUU): 509 UEs with stable PDU sessions; DL 89%→62% of theoretical max as UE count rises from ≤100 to 509.
- Outdoor site: N77 band 3855 MHz, 100 MHz bandwidth, 4T4R DL/SISO UL, 1.5 km urban coverage, 10 Gbps backhaul to a commercial 5G core.
- Four-tier SS-RSRP classification (Excellent >-75 dBm, Good -75 to -90 dBm, Fair -90 to -105 dBm, Poor ≤-105 dBm) with throughput dropping to 28% DL / 47% UL under Poor conditions.
- Lab staging fix: with the outdoor-default SIB1 profile the UE could not attach in the lab (100% UL BLER); setting preambleReceivedTargetPower, p0-NominalWithGrant and p0-nominal to -100/-96/-96 dBm enabled attachment, and the outdoor deployment then used -60/-56/-56 dBm.
- No latency results are reported, and the abstract's "up to 85%" outdoor throughput figure has no corresponding breakdown in the body.

## Key technical points (ZH)

- 在端到端测试前按 O-RAN WG3/WG4/WG5/WG8 及 3GPP TS 38.413 验证了 7-2x 分割方案下组件间的两两互操作性。
- 室内有线系统 2（2T2R 下行/SISO 上行，帧结构 DDDDDDDSUU）：509 个 UE 保持稳定 PDU 会话；下行吞吐量随 UE 数从 ≤100 增至 509 由理论最大值的 89% 降至 62%。
- 室外站点：N77 频段 3855 MHz，100 MHz 带宽，4T4R 下行/SISO 上行，1.5 公里城市覆盖，10 Gbps 回传至商用 5G 核心网。
- 按 SS-RSRP 分为优（>-75 dBm）、良（-75 至 -90 dBm）、一般（-90 至 -105 dBm）、差（≤-105 dBm）四级，"差"条件下吞吐量降至理论最大值的 28%（下行）/47%（上行）。
- 实验室预置修复：采用室外默认 SIB1 配置时 UE 在实验室无法附着（上行 BLER 为 100%）；将 preambleReceivedTargetPower、p0-NominalWithGrant、p0-nominal 设为 -100/-96/-96 dBm 后可成功附着，室外部署则使用 -60/-56/-56 dBm。
- 论文未报告时延结果，摘要中"高达 85%"的室外吞吐量数字在正文中没有对应的细分数据。

## Why it matters / what's new (EN)

The authors note that the majority of existing experimental evaluations were not run in commercially neutral testbeds and primarily reflect operator- or vendor-controlled deployments; this is a commercially neutral lab's attempt at reproducible E2E benchmarking against the 3GPP TS 38.306 theoretical ceiling, across both cabled scalability tests and an outdoor SA field testing site. It gives this KB's Open RAN coverage a concrete real-world throughput-versus-radio-condition curve (outdoor DL about 78% of the theoretical maximum under Excellent/Good conditions, down to 28% under Poor) rather than simulation-only numbers.

## Why it matters / what's new (ZH)

作者指出，现有多数实验评估并非在商业中立测试平台上进行，其结果主要反映运营商或厂商控制的部署；这是一家商业中立实验室针对 3GPP TS 38.306 理论上限进行可复现端到端基准测试的尝试，既包括有线扩展性测试也包括室外独立组网现场测试站点。它为本知识库的 Open RAN 条目提供了一条具体的、随无线条件变化的吞吐量曲线（室外下行在“优/良”条件下约为理论最大值的 78%，在“差”条件下降至 28%），而非纯仿真数字。

## Images

![Field trials in central London: O-RU in street cabinet, external antenna on lamp post, system configuration, field measurement with Keysight Nemo Backpack across 12 UEs | 伦敦市中心现场试验：街道机柜中的 O-RU、路灯天线、系统配置、使用 Keysight Nemo Backpack 对 12 台 UE 进行的现场测量](https://arxiv.org/html/2612.13275v1/v2.png)
![Outdoor OTA downlink/uplink throughput measured against 3GPP TS 38.306 reference values across Excellent, Good, Fair and Poor radio conditions | 室外 OTA 下行/上行吞吐量在优、良、一般、差四级无线条件下相对 3GPP TS 38.306 参考值的测量结果](https://arxiv.org/html/2612.13275v1/outdoor2.png)
