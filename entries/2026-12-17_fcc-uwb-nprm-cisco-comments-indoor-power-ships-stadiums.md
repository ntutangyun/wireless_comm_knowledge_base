---
id: 2026-12-17_fcc-uwb-nprm-cisco-comments-indoor-power-ships-stadiums
date_published: 2026-12-02
date_found: 2026-12-17
type: industry-news
technology: uwb
title_en: "Cisco's comments on the FCC UWB NPRM (ET Docket 26-245): higher indoor Channel 9 power, UWB on ships, conditions on the proposed compact-device category, and stadium location"
title_zh: "Cisco 对 FCC UWB NPRM（ET Docket 26-245）的意见：提高室内 Channel 9 功率、允许船舶使用 UWB、对紧凑型设备类别的附条件支持与体育场定位"
url: "https://www.fcc.gov/ecfs/document/26110085808/1"
source_quality: full
topics: [FCC, Part-15, UWB, regulatory, spectrum-policy, enterprise, RTLS, 802.15.4ab, ET Docket 26-245]
topic_primary: uwb-ranging
topics_secondary: [uwb-fi-ra]
novelty_score: 2
---

## Summary (EN)
Cisco Systems filed comments on 2 December 2026 in the FCC's UWB Part 15 rulemaking (ET Docket 26-245, NPRM FCC 26-66). This entry summarises the 13-page filing (15 PDF pages including cover and table of contents), read in full from the FCC file server. Cisco describes itself as a UWB ecosystem participant: its filing says Cisco's Wi-Fi 7 access points (Cisco Wireless 9178 Series) integrate UWB for indoor navigation and asset tracking, that the Cisco Asset Tag is a UWB tracking device, and that Cisco sits on the FiRa Consortium Board.

It asks the Commission to raise indoor UWB power limits in Channel 9, permit UWB aboard ships, and allow UWB location operations in stadiums and arenas. It also says it would support the NPRM's proposed compact-device category (mobile or fixed, indoors or outdoors) while asking that it cover short-range IoT devices and building access readers, exclude asset tags and RTLS, and be limited to packetized IR-UWB (excluding FMCW and stepped-frequency radar).

## Summary (ZH)
Cisco 于 2026 年 12 月 2 日向 FCC 提交意见，回应 UWB Part 15 修订程序（ET Docket 26-245，NPRM FCC 26-66）。本条目概述该份 13 页文件（含封面与目录的 PDF 为 15 页；已从 FCC 文件服务器完整阅读）。Cisco 自述为 UWB 生态参与者：文件称其 Wi-Fi 7 接入点（Cisco Wireless 9178 系列）集成了用于室内导航和资产追踪的 UWB，Cisco Asset Tag 是 UWB 追踪设备，且 Cisco 是 FiRa Consortium 董事会成员。

Cisco 请求 FCC：提高 Channel 9 的室内 UWB 功率限值；允许在船舶上使用 UWB；允许在体育场馆进行 UWB 定位。此外，Cisco 支持 NPRM 提出的紧凑型设备类别（移动或固定、室内或室外），但要求其涵盖短距离物联网设备与门禁读卡器、排除资产标签与 RTLS，并仅限分组式 IR-UWB（排除 FMCW 与步进频率雷达）。

## Key technical points (EN)
- **Indoor power:** increase both the indoor average limit (-41.3 dBm/MHz EIRP) and the 0 dBm/50 MHz peak limit by 10 dB in UWB Channel 9 only, leaving limits outside Channel 9, including in GNSS bands, unchanged. Cisco justifies this with building entry loss (the rules currently apply the same limits to indoor and handheld devices), the 6 GHz precedent, and the European Commission's May 2024 decision, and notes that existing indoor safeguards (no intentionally outdoor-directed emissions or outdoor-mounted infrastructure) would continue to apply. It cites hospitals and factories as environments where obstacles attenuate UWB.
- **Averaging for fragmented transmissions:** Cisco asks the Commission to keep the 1 ms RMS averaging time for the average limit and to confirm that it applies in normal operating mode to fragmented transmissions "such as IEEE 802.15.4ab multi-millisecond ranging".
- **Ships:** remove the prohibition on UWB aboard ships, including cruise ships in inland waters, particularly in Channel 9, which Cisco says does not overlap the principal maritime-navigation radar bands; uses named include cargo and container tracking, crew badging, positioning across decks and collision-avoidance telemetry.
- **Compact-device category (proposed in the NPRM):** Cisco supports it but asks the Commission to define it to include short-range IoT such as door-status sensors and building access readers; to exclude asset tracking tags and RTLS, which it says would be constrained by the duty-cycle or downward-directivity limits under consideration; and to restrict it to packetized IR-UWB, excluding radar and continuous sensing such as FMCW and stepped-frequency radar.
- **Stadiums:** permission for UWB location in stadiums and arenas for athlete, fan and security-team location services.
- **Context figures cited by Cisco (third-party sources):** FiRa-sourced shipment growth of about 3,600% between 2018 and 2023 and a FiRa blog estimate that global economic value will more than triple to US$36.8 billion in 2030, and a Telecom Advisory Services estimate of about US$6.58 billion in US GDP contribution over the next decade.

## Key technical points (ZH)
- **室内功率：** 仅在 UWB Channel 9 将室内平均限值（-41.3 dBm/MHz EIRP）和 0 dBm/50 MHz 峰值限值各提高 10 dB，Channel 9 之外（包括 GNSS 频段）的限值保持不变。Cisco 的理由包括建筑穿透损耗（现行规则对室内与手持设备适用相同限值）、6 GHz 先例，以及欧盟委员会 2024 年 5 月的决定，并举医院和工厂作为障碍物衰减 UWB 的环境，并指出现有室内限制（禁止有意向室外辐射及室外安装基础设施）仍将适用。
- **碎片化发射的平均：** Cisco 请求保留平均限值的 1 ms RMS 平均时间，并确认其在正常工作模式下适用于碎片化发射，“例如 IEEE 802.15.4ab 多毫秒测距”。
- **船舶：** 取消船舶上使用 UWB 的禁令（包括内河邮轮），尤其是在 Channel 9；Cisco 称该信道与主要海上导航雷达频段不重叠；所列用途包括货物与集装箱追踪、船员电子证件、跨甲板定位和避碰遥测。
- **紧凑型设备类别（NPRM 提出）：** Cisco 表示支持，但请求将其界定为涵盖门状态传感器、门禁读卡器等短距离物联网设备；排除资产追踪标签与 RTLS（Cisco 称拟议的占空比或向下指向性限制会约束其运行）；并仅限分组式 IR-UWB，排除 FMCW、步进频率雷达等雷达与连续感知应用。
- **体育场馆：** 允许在体育场馆开展面向运动员、观众和安保团队的 UWB 定位服务。
- **Cisco 引用的背景数据（第三方来源）：** 来自 FiRa 的 2018 至 2023 年出货量约增长 3,600%，FiRa 博客估计全球经济价值将在 2030 年增长逾两倍至 368 亿美元，以及 Telecom Advisory Services 估计未来十年对美国 GDP 贡献约 65.8 亿美元。

## Why it matters / what's new (EN)
Cisco's filing adds an enterprise Wi-Fi vendor's view to the record already summarised in the KB (UWB Alliance, Wi-Fi Alliance, Apple): it asks outright for a 10 dB indoor increase in Channel 9 (Apple asks the Commission to explore the same figure; the UWB Alliance suggested an increase "such as 10 dB"), and it asks the Commission to keep 1 ms RMS averaging and confirm that it applies to fragmented transmissions such as 802.15.4ab multi-millisecond ranging. This is one party's request in an open docket, not a Commission decision; reply comments are due 4 January 2027.

## Why it matters / what's new (ZH)
Cisco 的文件为知识库已汇总的案卷（UWB Alliance、Wi-Fi Alliance、Apple）补充了企业级 Wi-Fi 厂商的视角：其明确请求在 Channel 9 室内提高 10 dB（Apple 请 FCC 研究同一幅度；UWB Alliance 提出“例如 10 dB”的提高），并请求保留 1 ms RMS 平均时间、确认其适用于 802.15.4ab 多毫秒测距等碎片化发射。这只是公开案卷中一方的请求，并非 FCC 决定；回复意见截止日为 2027 年 1 月 4 日。

## Images
None.
