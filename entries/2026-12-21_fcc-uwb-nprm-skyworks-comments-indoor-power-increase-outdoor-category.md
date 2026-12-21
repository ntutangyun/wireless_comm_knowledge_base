---
id: 2026-12-21_fcc-uwb-nprm-skyworks-comments-indoor-power-increase-outdoor-category
date_published: 2026-12-02
date_found: 2026-12-21
type: industry-news
technology: uwb
title_en: "Skyworks' comments on the FCC UWB NPRM (ET Docket 26-245): drop the ten-second rule, -31.3 dBm/MHz for fixed indoor, a new fixed indoor/outdoor category on 7.4-9.3 GHz"
title_zh: "Skyworks 对 FCC UWB NPRM（ET Docket 26-245）的意见：取消十秒规则，固定室内 -31.3 dBm/MHz，7.4-9.3 GHz 固定室内外新类别"
url: "https://www.fcc.gov/ecfs/document/26110085744/1"
source_quality: full
topics: [FCC, Part-15, UWB, regulatory, spectrum-policy, Skyworks, ten-second rule, ET Docket 26-245]
topic_primary: uwb-ranging
topics_secondary: []
novelty_score: 3
---

## Summary (EN)
Skyworks Solutions, an RF semiconductor company, filed comments on 2 December 2026 in the FCC's UWB Part 15 rulemaking (ET Docket 26-245, NPRM FCC 26-66), read in full from the FCC file server. It supports modernising the rules, saying the current rules date from more than two decades ago, that applications such as those limited by the ten-second rule sometimes need individual waivers, and that more than twenty years of deployment show UWB coexisting with incumbent users, including federal users, without evidence of harmful interference.

Its specific positions: eliminate the ten-second rule in Section 15.519, because very low duty cycles, burst-based transmission, low power spectral density and the emission limits already guard against unintended continuous operation; replace "hand-held" in Section 15.519 with generic wording such as "mobile or portable"; raise limits for fixed indoor UWB infrastructure and associated tags to -31.3 dBm/MHz mean EIRP and +10 dBm peak EIRP in a 50 MHz bandwidth; and support the proposed new device category for at least fixed indoor and outdoor deployments on 7.4-9.3 GHz (channel 9 and above), at the current handheld limits (-41.3 dBm/MHz mean, 0 dBm peak in 50 MHz) outdoors and with no maximum antenna-height restriction.

## Summary (ZH)
射频半导体公司 Skyworks Solutions 于 2026 年 12 月 2 日向 FCC 提交意见，回应 UWB Part 15 修订程序（ET Docket 26-245，NPRM FCC 26-66），本条目已从 FCC 文件服务器完整阅读。Skyworks 支持更新规则，称现行规则制定于二十多年前，受十秒规则等限制的应用有时需要单独申请豁免，且二十多年的部署经验表明 UWB 与包括联邦用户在内的现有用户共存，没有有害干扰的证据。

具体主张：取消第 15.519 条中的十秒规则，理由是极低的占空比、突发式发射、低功率谱密度和发射限值已能防止意外的连续发射；把第 15.519 条中的“手持”改为“移动或便携”等通用说法；将固定室内 UWB 基础设施及相关标签的限值提高到 -31.3 dBm/MHz 平均 EIRP 和 50 MHz 带宽内 +10 dBm 峰值 EIRP；支持拟议的新设备类别，至少涵盖 7.4-9.3 GHz（Channel 9 及以上）的固定室内与室外部署，室外按现行手持限值（平均 -41.3 dBm/MHz、50 MHz 内峰值 0 dBm），且不设最大天线高度限制。

## Key technical points (EN)
- **Indoor relaxation:** limited to fixed indoor systems and their tags; Skyworks says limiting the relaxation to fixed indoor systems would substantially reduce any potential interference risk, and that the limits would be closer to European provisions and add link budget for first-path detection in factories, warehouses, hospitals and transportation hubs.
- **New category:** fixed use indoors and outdoors on 7.4-9.3 GHz; justified by use cases the filing lists (untracked navigation, asset tracking, EV charging alignment, access control); the indoor relaxation would also apply to the category when indoors.
- **Height:** no maximum antenna height wanted for fixed outdoor infrastructure, because real-world deployments stay low for positioning-performance reasons.
- **Measurements:** raise the unwanted-emission limit above 10.6 GHz to -41.3 dBm/MHz, or at minimum align Section 15.519(c) with the -51.3 dBm/MHz limit in Section 15.513(d); and adopt the ARIB method, which combines conducted testing of the primary radiation path with a radiated measurement of the antenna, to improve repeatability.
- **AI:** Skyworks sees no need for a dedicated AI-enabled UWB category; it says the RF characteristics of a transmission are set by the radio implementation, not by the application consuming the data.

## Key technical points (ZH)
- **室内放宽：** 仅限固定室内系统及其标签；Skyworks 称，将放宽限定于固定室内系统可大幅降低潜在干扰风险；该限值也更接近欧洲规定，并为工厂、仓库、医院和交通枢纽等场所的首径检测增加链路预算。
- **新类别：** 7.4-9.3 GHz 的固定室内外使用；理由是文件列举的用例（无轨导航、资产跟踪、电动车充电对位、门禁）；该类别在室内时也适用室内放宽。
- **高度：** 不希望对固定室外基础设施设最大天线高度，理由是出于定位性能的需要，实际部署本来就较低。
- **测量：** 将 10.6 GHz 以上的无用发射限值提高到 -41.3 dBm/MHz，至少应让第 15.519(c) 条与第 15.513(d) 条的 -51.3 dBm/MHz 一致；并采用 ARIB 方法（对主辐射路径做传导测试，同时对天线做辐射测量）以提高可重复性。
- **AI：** Skyworks 认为无需为 AI 类 UWB 应用单设类别；称发射的射频特性由无线电实现决定，而非由使用数据的应用决定。

## Why it matters / what's new (EN)
Skyworks is a chip-vendor filing that asks for a specific indoor power figure and a specific frequency range for the new category, which the other filings in the KB treat differently: NTIA would confine the new category to Channels 8 and 9 (2026-12-18_fcc-uwb-nprm-ntia-comments-channels-8-9-toys-drones-coordination), and Qualcomm asks that the category stay at -41.3 dBm/MHz within 6.0-10.6 GHz with no emission-limit increase (2026-12-18_fcc-uwb-nprm-qualcomm-comments-duty-cycle-limits-keep-toy-ban); the joint petitioners' filing (2026-12-18_fcc-uwb-nprm-joint-petitioners-comments-fixed-outdoor-indoor-power-ten-second-rule) asks for the same -31.3 dBm/MHz / +10 dBm indoor figures. These are proposals in an open docket, not rules. Reply comments are due 4 January 2027.

## Why it matters / what's new (ZH)
Skyworks 是芯片厂商的文件，对室内功率数值和新类别的频率范围提出了具体请求，知识库中其他文件对此的处理不同：NTIA 主张把新类别限定在 Channel 8 与 9（2026-12-18_fcc-uwb-nprm-ntia-comments-channels-8-9-toys-drones-coordination），Qualcomm 则要求该类别在 6.0-10.6 GHz 内保持 -41.3 dBm/MHz 且不提高发射限值（2026-12-18_fcc-uwb-nprm-qualcomm-comments-duty-cycle-limits-keep-toy-ban）；联合申请方的文件（2026-12-18_fcc-uwb-nprm-joint-petitioners-comments-fixed-outdoor-indoor-power-ten-second-rule）提出了相同的 -31.3 dBm/MHz / +10 dBm 室内数值。这些只是公开案卷中的建议，并非规则。回复意见截止日为 2027 年 1 月 4 日。

## Images
None.
