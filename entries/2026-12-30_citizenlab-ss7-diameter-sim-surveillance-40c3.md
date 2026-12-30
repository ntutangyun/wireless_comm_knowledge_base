---
id: 2026-12-30_citizenlab-ss7-diameter-sim-surveillance-40c3
date_published: 2026-04-23
date_found: 2026-12-30
type: industry-news
technology: cellular
title_en: "Citizen Lab traces two covert location-tracking campaigns across SS7, Diameter and SIM-targeted SMS (presented at 40C3)"
title_zh: "公民实验室追踪两起跨 SS7、Diameter 与 SIM 卡短信的隐蔽定位行动（已在 40C3 宣讲）"
url: "https://citizenlab.ca/research/uncovering-global-telecom-exploitation-by-covert-surveillance-actors/"
source_quality: full
topics: [SS7, Diameter, SIMjacker, roaming, IPX, location-tracking, security]
topic_primary: cellular-security
topics_secondary: [4g-lte]
novelty_score: 4
cover: "https://citizenlab.ca/wp-content/uploads/2026/04/BC-Figure-3.jpg"
cover_kind: figure
---

## Summary (EN)
"Bad Connection" (Citizen Lab Report No. 192, University of Toronto, 23 April 2026), by Gary Miller and Swantje Lange, reports two telecom surveillance campaigns reconstructed from signalling firewall logs, packet captures and routing data, working with Cellusys, Telenor Linx, Roaming Audit and P1 Security. Lange presented the work at the 40th Chaos Communication Congress (40C3) on 28 December 2026. This entry enters the KB eight months after the report, on the occasion of that talk.

The first actor (STA1) mixed 3G SS7 and 4G Diameter queries. On 25 November 2024 it targeted a subscriber of a Middle East operator, whom the operator described as a "VVIP", rotating through eleven operator identities in nine countries over about four hours. The second actor (STA2) combined signalling queries with a binary SMS addressed to the SIM card, which the authors link to the SIMjacker campaign that ENEA exposed in 2019. In historical firewall data they count more than 15,700 location tracking attempts by this cluster since October 2022, and report that its identifiers and patterns align with those of Fink Telecom Services, while noting that spoofing cannot be ruled out.

The authors state that they do not directly attribute the attacks to a specific government or organisation, and that an operator address seen in attack traffic does not necessarily mean the operator was involved, because access can be leased or spoofed. The report names 019Mobile (Israel), Airtel Jersey (Sure) and Tango Networks UK as networks that repeatedly appear as entry or transit points. According to the talk, 019Mobile denied that the identifiers belong to its network and sent a lawyer's letter; Airtel Jersey said it leases signalling services, that the third parties it works with are not known for location tracking, and that it would investigate; Tango Networks said it could not comment on the specific activity because of its contracts and would review the findings with partners. In the talk's Q&A, Lange said the analysis rests on firewall logs of blocked messages, so it cannot show how many attempts succeeded.

## Summary (ZH)
《Bad Connection》（多伦多大学公民实验室第 192 号报告，2026 年 4 月 23 日）由 Gary Miller 与 Swantje Lange 撰写，利用信令防火墙日志、抓包和路由数据，并与 Cellusys、Telenor Linx、Roaming Audit、P1 Security 合作，还原了两起电信监视行动。Lange 于 2026 年 12 月 28 日在第 40 届混沌通信大会（40C3）上宣讲了这项工作。本条目借该演讲之机收录，距报告发布约八个月。

第一个行为体（STA1）混用 3G SS7 与 4G Diameter 查询。2024 年 11 月 25 日，它针对一家中东运营商的某用户（运营商称其为“VVIP”），在约四小时内轮换使用了九个国家的十一个运营商身份。第二个行为体（STA2）把信令查询与一条发给 SIM 卡的二进制短信结合起来，作者将其与 ENEA 于 2019 年披露的 SIMjacker 行动相关联。作者在历史防火墙数据中统计到，该集群自 2022 年 10 月以来发起了超过 15,700 次定位尝试，并称其标识与特征同 Fink Telecom Services 的相吻合，同时指出不能排除伪造的可能。

作者声明并未把这些攻击直接归因于某个政府或组织；攻击流量中出现某运营商地址，也不必然表示该运营商参与其中，因为接入权可能是租用的或被伪造的。报告点名 019Mobile（以色列）、Airtel Jersey（Sure）和 Tango Networks UK 反复作为入口或中转网络出现。据该演讲介绍，019Mobile 否认这些标识属于其网络并发来律师函；Airtel Jersey 称其确实出租信令服务，但合作的第三方并非以定位跟踪著称，并表示将调查；Tango Networks 称受合同限制无法评论具体活动，将与相关伙伴复核研究结果。Lange 在演讲问答中表示，分析依据的是被拦截消息的防火墙日志，因此无法说明有多少次尝试得逞。

## Key technical points (EN)
- SS7 has no source authentication, integrity checks or encryption; Diameter supports TLS/IPsec and inter-operator authentication, but the report says operators have largely not implemented these protections.
- Operators that support combined attach register roaming devices on 3G and 4G at once, which lets an actor with access to both switch between SS7 and Diameter.
- Signs used by the authors to cluster activity include near-sequential SS7 transaction IDs, non-standard Diameter Session-ID formats and identical command parameters across networks.
- Routing checks compare the transit provider seen in attack traffic with the one each operator lists in its GSMA IR.21 roaming document; the report finds repeated mismatches.
- The authors call for authentication, enforceable interconnect controls, transparency in commercial network access and regulatory accountability.

## Key technical points (ZH)
- SS7 没有来源认证、完整性校验和加密；Diameter 支持 TLS/IPsec 和运营商间认证，但报告称运营商大多没有落实这些防护。
- 支持联合附着（combined attach）的运营商会让漫游终端同时注册到 3G 和 4G，使同时拥有两类接入的行为体可以在 SS7 与 Diameter 之间切换。
- 作者用于归并活动的特征包括近乎连续的 SS7 事务 ID、不合标准的 Diameter Session-ID 格式，以及跨网络完全相同的命令参数。
- 路由核查把攻击流量中实际出现的中转提供商与各运营商在 GSMA IR.21 漫游文件中登记的提供商对比，发现多处不一致。
- 作者呼吁落实认证、可强制执行的互联管控、商业网络接入透明度和监管问责。

## Why it matters / what's new (EN)
The authors describe the report as the first to map live SS7 and Diameter attack telemetry to operator identifiers and interconnect routes used in cross-protocol mobile surveillance. It is an analysis of observed traffic, which complements the KB's protocol-level Diameter study 2026-10-20_arxiv-lens-llm-diameter-field-exploitability-s6a-cx.

## Why it matters / what's new (ZH)
作者称该报告首次把实时的 SS7 与 Diameter 攻击遥测对应到跨协议移动监视所用的运营商标识和互联路由上。它分析的是实际观测到的流量，与本库中协议层面的 Diameter 研究（2026-10-20_arxiv-lens-llm-diameter-field-exploitability-s6a-cx）互为补充。

## Images
![Signalling network paths used in the STA1 campaign | STA1 行动所用的信令网络路径](https://citizenlab.ca/wp-content/uploads/2026/04/BC-Figure-3.jpg)
![Combined-attach surveillance exposure across 3G and 4G | 联合附着带来的 3G/4G 跨协议监视暴露面](https://citizenlab.ca/wp-content/uploads/2026/04/Fig-1-v2-1.png)
