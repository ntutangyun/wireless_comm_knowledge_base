---
id: 2026-12-21_fcc-uwb-nprm-spark-microsystems-comments-50-mhz-bandwidth-no-duty-cycle-no-prf-limit
date_published: 2026-12-02
date_found: 2026-12-21
type: industry-news
technology: uwb
title_en: "SPARK Microsystems' comments on the FCC UWB NPRM (ET Docket 26-245): 50 MHz minimum bandwidth, no duty-cycle or PRF limit, fixed outdoor operation with data"
title_zh: "SPARK Microsystems 对 FCC UWB NPRM（ET Docket 26-245）的意见：最小带宽降至 50 MHz、不设占空比和 PRF 限制、固定室外运行可承载数据"
url: "https://www.fcc.gov/ecfs/document/26110085729/1"
source_quality: full
topics: [FCC, Part-15, UWB, regulatory, spectrum-policy, SPARK Microsystems, LE-UWB, ET Docket 26-245]
topic_primary: uwb-ranging
topics_secondary: []
novelty_score: 3
---

## Summary (EN)
SPARK Microsystems International, a fabless semiconductor company whose Low Energy UWB (LE-UWB) architecture operates across 6.2 to 9.5 GHz, filed comments on 2 December 2026 in the FCC's UWB Part 15 rulemaking (ET Docket 26-245, NPRM FCC 26-66). This entry summarises the filing, read in full from the FCC file server. SPARK describes its applications as including computer and gaming peripherals, edge AI systems, wireless high-definition audio and IoT, and its central request is a framework that is neutral with respect to technology and application: new rules should build on, not reduce, the flexibility of the existing rules, and a new device class should be defined by technical characteristics such as fixed outdoor operation rather than by application.

SPARK supports removing the "at any point in time" phrase from the definition of a UWB transmitter and eliminating the ten-second rule, and it recommends reducing the minimum absolute UWB bandwidth in Section 15.503(d) from 500 MHz to 50 MHz while keeping power-spectral-density and peak limits. For the new device category it supports fixed outdoor operation but opposes a mandatory duty-cycle limit (including the proposed one percent over 24 hours), mandatory event-driven operation, and pulse-repetition-frequency or burst-timing limits. It also asks that fixed outdoor infrastructure be allowed to carry bidirectional data, not only ranging, sensing and positioning.

## Summary (ZH)
SPARK Microsystems International 是一家无晶圆厂半导体公司，其低功耗 UWB（LE-UWB）架构工作在 6.2 至 9.5 GHz。该公司于 2026 年 12 月 2 日向 FCC 提交意见，回应 UWB Part 15 修订程序（ET Docket 26-245，NPRM FCC 26-66）。本条目概述该文件，已从 FCC 文件服务器完整阅读。SPARK 称其应用包括电脑和游戏外设、边缘 AI 系统、无线高清音频和物联网；核心请求是对技术和应用保持中立的框架：新规则应在现有规则的灵活性基础上扩展而非缩减，新设备类别应按固定室外运行等技术特征而非应用来界定。

SPARK 支持删除 UWB 发射机定义中的“at any point in time”字样并取消十秒规则，并建议在保留功率谱密度和峰值限值的前提下，将第 15.503(d) 条的最小绝对 UWB 带宽从 500 MHz 降至 50 MHz。对于新设备类别，SPARK 支持固定室外运行，但反对强制占空比限制（包括拟议的 24 小时内 1%）、强制事件驱动运行以及脉冲重复频率（PRF）或突发时序限制。SPARK 还要求固定室外基础设施可以承载双向数据，而不仅限于测距、感知和定位。

## Key technical points (EN)
- **Minimum bandwidth:** 500 MHz to 50 MHz, on the argument that interference potential relates to power spectral density, peak level and temporal and spectral occupancy rather than minimum bandwidth; SPARK points to European standards accommodating operating bandwidths above 50 MHz.
- **PRF:** SPARK opposes mandatory PRF or burst-timing limits. It says a PRF limit of the size the NPRM references (below 4 MHz, for a different device class) would exclude the 802.15.4z base pulse repetition frequency (BPRF) mode, which uses a mean data PRF of 62.4 MHz, and that its own 802.15.4ab-compliant LE-UWB uses PRFs of up to 80 MHz.
- **Duty cycle and event-driven operation:** no mandatory duty-cycle limit; if more mitigation is needed, it suggests limits on time-averaged transmitted power over a defined interval. It says periodic beaconing and discovery are legitimate events and that the one percent limit appears premised on ranging applications.
- **Emission limits and bands:** no more restrictive than current handheld limits (it notes -41.3 dBm/MHz corresponds to about 500 microvolts per metre at 3 m in a 1 MHz bandwidth), across the full 3.1-10.6 GHz range rather than specific channels, and it recommends permitting higher-power indoor operation, including a 10 dB increase.
- **Wide-area networks:** SPARK supports the ban on wide-area UWB networks but asks that interconnected local-area devices, and UWB integrated in RLAN access points, not count as wide-area operation.
- **Antennas and height:** extra antenna pattern, beamwidth or tilt requirements should apply only above a defined mounting height and with technical evidence; low-height fixed outdoor devices (door locks, pet doors) operate at heights comparable to handhelds.
- **Scope of use:** supports removing the bans on toys, aircraft and ships, and permitting UWB on unmanned aircraft with restrictions proportionate to demonstrated airborne-specific interference concerns; no separate AI-enabled class.

## Key technical points (ZH)
- **最小带宽：** 从 500 MHz 降至 50 MHz，理由是干扰潜力与功率谱密度、峰值水平以及时间和频谱占用相关，而非最小带宽；SPARK 指出欧洲标准已允许大于 50 MHz 的工作带宽。
- **PRF：** SPARK 反对强制 PRF 或突发时序限制。称若采用 NPRM 提及的量级（低于 4 MHz，针对另一类设备），会把 802.15.4z 的基础脉冲重复频率（BPRF）模式排除在外（其平均数据 PRF 为 62.4 MHz），而其自家符合 802.15.4ab 的 LE-UWB 使用最高 80 MHz 的 PRF。
- **占空比与事件驱动：** 不设强制占空比限制；若需更多缓解措施，建议在规定的时间间隔内限制时间平均发射功率。SPARK 称周期性信标和设备发现本身就是合理的触发事件，并称 1% 的限制似乎以测距应用为前提。
- **发射限值与频段：** 不得比现行手持限值更严（SPARK 指出 -41.3 dBm/MHz 在 1 MHz 带宽下对应 3 m 处约 500 微伏/米），应覆盖整个 3.1-10.6 GHz 范围而非限定信道；并建议允许更高功率的室内运行，包括提高 10 dB。
- **广域网：** SPARK 支持禁止 UWB 组建广域网，但要求互联的局域设备以及集成在 RLAN 接入点中的 UWB 不应被视为广域运行。
- **天线与高度：** 额外的天线方向图、波束宽度或下倾要求只应适用于超过设定安装高度并有技术依据的情形；低高度固定室外设备（门锁、宠物门）的安装高度与手持设备相当。
- **使用范围：** 支持取消玩具、飞机和船舶的禁令，并允许在无人机上使用 UWB，限制应与已证实的空中特有干扰问题相称；不单设 AI 类别。

## Why it matters / what's new (EN)
SPARK's filing frames its requests around technology and application neutrality. Like the UWB Alliance (2026-12-16_fcc-uwb-nprm-comments-uwb-alliance-requests-et-docket-26-245), it asks for a 50 MHz minimum bandwidth. It opposes PRF limits on the grounds that a limit of the size the NPRM references would exclude 802.15.4z HRP modes, and it opposes a duty-cycle limit for the new category, saying the 1% figure appears premised on ranging applications. It contrasts with CTIA's request for layered duty-cycle limits (2026-12-21_fcc-uwb-nprm-ctia-comments-7-ghz-mobile-layered-duty-cycle-limits). SPARK's earlier KB entries include its LE-UWB audio and gaming-peripheral products (e.g. 2026-09-25_spark-le-uwb-lewitt-lw6-first-commercial-audio). These are proposals in an open docket, not rules. Reply comments are due 4 January 2027.

## Why it matters / what's new (ZH)
SPARK 的文件以技术和应用中立为主线。与 UWB Alliance（2026-12-16_fcc-uwb-nprm-comments-uwb-alliance-requests-et-docket-26-245）一样，它要求将最小带宽降至 50 MHz；它反对 PRF 限制，理由是 NPRM 提及量级的限制会排除 802.15.4z HRP 模式；它还反对为新类别设占空比限制，称 1% 的数值似乎以测距应用为前提。这与 CTIA 要求分层占空比限制形成对照（2026-12-21_fcc-uwb-nprm-ctia-comments-7-ghz-mobile-layered-duty-cycle-limits）。知识库中此前关于 SPARK 的条目包括其 LE-UWB 音频和游戏外设产品（例如 2026-09-25_spark-le-uwb-lewitt-lw6-first-commercial-audio）。这些只是公开案卷中的建议，并非规则。回复意见截止日为 2027 年 1 月 4 日。

## Images
None.
