---
id: 2026-12-18_wba-qualcomm-standard-power-6ghz-afc-deployment-data
date_published: 2026-12-17
date_found: 2026-12-18
technology: wifi
type: industry-news
title_en: "Qualcomm: Rethinking 6GHz Wi-Fi - More Power, More Possibilities"
title_zh: "高通：重新认识 6GHz Wi-Fi——更高功率，更多可能"
url: "https://wballiance.com/rethinking-6ghz-wi-fi-more-power-more-possibilities/"
source_quality: full
topics: [6GHz, AFC, Standard-Power, spectrum-policy]
topic_primary: spectrum-policy
topics_secondary: [wifi8-uhr]
novelty_score: 3
---

## Summary (EN)

This Wireless Broadband Alliance (WBA) member-release article, written by Rolf De Vegt (VP, Technical Standards, Qualcomm Technologies) and published December 17, 2026, lays out deployment-scale data from Qualcomm's own Dragonwing AFC (Automated Frequency Coordination) Service to push back on five stated "perceptions" about Standard Power 6GHz Wi-Fi. Without AFC, 6GHz-capable Wi-Fi 6E/7/8 access points generally operate in Low Power Indoor (LPI) mode to protect incumbent spectrum users; AFC instead determines, per-location, which channels and power levels an access point may use, enabling the higher-power "Standard Power" mode (termed "High Power" in some European regulatory discussions).

On geolocation, the article states that AFC requires reliable geolocation accuracy rather than dedicated GNSS hardware in every access point: Qualcomm's Terrestrial Positioning Service (TPS) uses a database of more than 10 billion known wireless access point locations to establish device position, and the article reports that two-thirds of the access points supported by the Dragonwing AFC Service in North America currently use TPS rather than dedicated GPS hardware.

On the power and performance difference itself, the article states Standard Power allows up to 63 times higher indoor transmit power than LPI operation, and cites a July 2026 Wi-Fi Alliance residential trial (using Qualcomm-powered devices and AFC service) in which LPI failed to connect at far-bedroom and garage locations in the tested home, while Standard Power maintained connections with measured throughput in the hundreds of Mbps at those same locations; a companion Wi-Fi Alliance enterprise trial is also referenced as showing similar benefits.

On adoption scale, the article reports that the number of access points supported by the Dragonwing AFC Service has grown more than fivefold over the preceding 15 months, with more than 40% of currently supported access points authorized for indoor operation. On spectrum availability, Dragonwing AFC Service data for supported access points in North America as of November 2026 is cited showing 80% of indoor access points it supports can access both available 320MHz channels at maximum permitted power, and 90% of outdoor access points it supports have at least one 80MHz channel available at maximum permitted power. On geographic reach, the article notes Dragonwing AFC Service has become an AFC service approved by Costa Rica's SUTEL regulator (the article calls this a step beyond North America, where Qualcomm has run a commercial AFC service for three years), and that the UK, Australia, and Brazil are separately advancing work on dynamic 6GHz spectrum-coordination approaches.

## Summary (ZH)

这篇由高通技术标准副总裁 Rolf De Vegt 撰写、2026 年 12 月 17 日发布在无线宽带联盟（WBA）网站上的厂商稿件，引用了高通自家 Dragonwing AFC（自动频率协调）服务的部署规模数据，用以回应关于 6GHz Standard Power Wi-Fi 的五种"常见误解"。在没有 AFC 的情况下，支持 6GHz 的 Wi-Fi 6E/7/8 接入点通常只能以低功率室内模式（LPI）运行以保护现有频谱使用者；而 AFC 会根据具体位置确定接入点可使用的信道与功率等级，从而启用更高功率的 "Standard Power" 模式（在欧洲部分监管语境中也被称为 "High Power"）。

关于定位能力，文章指出 AFC 需要的是可靠的地理定位精度，而非要求每台接入点都配备专用 GNSS 硬件：高通的地面定位服务（TPS）依靠一个超过 100 亿条已知无线接入点位置记录的数据库来确定设备位置；文章称，目前北美地区由 Dragonwing AFC 服务支持的接入点中，有三分之二使用 TPS 而非专用 GPS 硬件完成定位。

关于功率与性能差异本身，文章指出 Standard Power 相比 LPI 模式室内发射功率最高可提升 63 倍，并引用了 2026 年 7 月一次 Wi-Fi Alliance 住宅场景试验（使用高通芯片设备与 AFC 服务）的结果：在该受测住宅中，LPI 模式在较远的卧室和车库位置无法建立连接，而 Standard Power 模式在同样位置仍能保持连接，实测吞吐量达到数百 Mbps；文章还提到一项配套的 Wi-Fi Alliance 企业场景试验也显示出类似收益。

关于部署规模，文章称过去 15 个月中 Dragonwing AFC 服务所支持的接入点数量增长超过 5 倍，目前所支持的接入点中超过 40% 被授权用于室内运行。关于频谱可用性，文章引用了截至 2026 年 11 月、北美地区 Dragonwing AFC 服务所支持接入点的数据：其所支持的室内接入点中有 80% 能在最高允许功率下同时使用两条 320MHz 信道，所支持的室外接入点中有 90% 能在最高允许功率下使用至少一条 80MHz 信道。关于地域覆盖，文章提到 Dragonwing AFC 服务已获得哥斯达黎加电信监管机构 SUTEL 的批准（文章称这是走出北美的一步；高通已在北美运营商用 AFC 服务三年），英国、澳大利亚和巴西也在各自推进 6GHz 动态频谱协调方案的相关工作。

## Key technical points (EN)

- Standard Power (vs LPI) allows up to 63x higher indoor transmit power, per the article.
- Qualcomm Terrestrial Positioning Service (TPS) uses a database of 10+ billion known access-point locations for geolocation; ~2/3 of Dragonwing AFC Service-supported access points in North America currently use TPS instead of dedicated GNSS hardware.
- July 2026 Wi-Fi Alliance residential trial (Qualcomm devices + AFC service): LPI failed to connect at far-bedroom/garage locations in the tested home; Standard Power maintained connections there with throughput in the hundreds of Mbps. A companion WFA enterprise trial is referenced but not detailed with numbers.
- Dragonwing AFC Service-supported access-point count grew >5x over the prior 15 months; >40% of currently supported access points are authorized for indoor operation.
- Dragonwing AFC Service data for supported access points in North America as of November 2026: 80% of supported indoor access points can access both available 320MHz channels at maximum permitted power; 90% of supported outdoor access points have at least one 80MHz channel at maximum permitted power.
- Dragonwing AFC Service is now also an approved AFC service with Costa Rica's SUTEL regulator; the UK, Australia, and Brazil are cited as separately advancing dynamic 6GHz spectrum-coordination work.
- Standard Power also enables outdoor 6GHz operation and deployment configurations (weatherized outdoor APs, connectorized antennas) not permitted under LPI rules.

## Key technical points (ZH)

- 文章称 Standard Power 相对 LPI 模式室内发射功率最高可提升 63 倍。
- 高通地面定位服务（TPS）依靠一个超过 100 亿条已知接入点位置记录的数据库完成地理定位；目前北美地区由 Dragonwing AFC 服务支持的接入点中约三分之二使用 TPS 而非专用 GNSS 硬件。
- 2026 年 7 月 Wi-Fi Alliance 住宅场景试验（高通设备 + AFC 服务）：受测住宅中，LPI 模式在较远卧室/车库位置无法建立连接，而 Standard Power 模式在这些位置仍可保持连接，吞吐量达数百 Mbps。文章还提及一项配套的企业场景试验，但未给出具体数字。
- Dragonwing AFC 服务所支持的接入点数量在过去 15 个月中增长超过 5 倍；目前所支持的接入点中超过 40% 被授权用于室内运行。
- 截至 2026 年 11 月、北美地区 Dragonwing AFC 服务所支持接入点的数据：所支持的室内接入点中 80% 能在最高允许功率下同时使用两条可用的 320MHz 信道；所支持的室外接入点中 90% 能在最高允许功率下使用至少一条 80MHz 信道。
- Dragonwing AFC 服务目前也已获得哥斯达黎加电信监管机构 SUTEL 的批准；文章提到英国、澳大利亚和巴西正各自推进 6GHz 动态频谱协调方面的工作。
- Standard Power 还支持 LPI 规则下不允许的室外 6GHz 运行及部署形态（防风雨室外接入点、外接天线接口等）。

## Why it matters / what's new (EN)

The KB already covers 6GHz AFC/Standard Power regulatory milestones (e.g. `2026-07-10_south-africa-standard-power-6ghz-afc`, `2026-07-22_costa-rica-full-band-6ghz-afc`) and FCC/Ofcom rule changes, but this is the first entry to carry vendor-reported deployment-scale AFC service data: the TPS geolocation database size and its ~2/3 share of supported access points, the >5x 15-month AP-count growth, the 40%+ indoor-authorization share, and the 80%/90% channel-availability figures from Dragonwing AFC Service data for supported access points in North America as of November 2026. It also newly documents Dragonwing AFC Service's SUTEL (Costa Rica) approval, which the article presents as a step beyond North America; the KB's earlier Costa Rica entry (2026-07-22_costa-rica-full-band-6ghz-afc) covered the regulator's full-band decision, and the July 2026 Wi-Fi Alliance residential trial's specific LPI-vs-Standard-Power connectivity/throughput contrast. All figures are Qualcomm's own, vendor-reported data; no independent verification is cited in the article.

## Why it matters / what's new (ZH)

知识库此前已收录多条 6GHz AFC/Standard Power 相关的监管节点条目（如 `2026-07-10_south-africa-standard-power-6ghz-afc`、`2026-07-22_costa-rica-full-band-6ghz-afc`）以及 FCC/Ofcom 规则调整，但本条是首次收录厂商披露的 AFC 服务部署规模数据：TPS 定位数据库规模及其约三分之二的接入点使用占比、15 个月内超过 5 倍的接入点数量增长、超过 40% 的室内授权占比，以及来自截至 2026 年 11 月、北美地区 Dragonwing AFC 服务所支持接入点的数据的 80%/90% 信道可用性数字。本条还首次记录了 Dragonwing AFC 服务获哥斯达黎加 SUTEL 批准这一具体进展，文章称这是走出北美的一步；知识库此前的哥斯达黎加条目（2026-07-22_costa-rica-full-band-6ghz-afc）记录的是该监管机构的全频段决定，以及 2026 年 7 月 Wi-Fi Alliance 住宅场景试验中 LPI 与 Standard Power 在连通性/吞吐量上的具体对比。所有数字均为高通自行披露的数据，文章中未引用独立核实结果。

## Images

![Qualcomm Terrestrial Positioning Service (TPS) diagram for AFC geolocation without dedicated GNSS hardware | 高通地面定位服务（TPS）示意图，用于无需专用 GNSS 硬件的 AFC 地理定位](https://s7d1.scene7.com/is/image/dmqualcommprod/Qualcomm_TPS?$QC_Responsive$&fmt=png-alpha&wid=814)
