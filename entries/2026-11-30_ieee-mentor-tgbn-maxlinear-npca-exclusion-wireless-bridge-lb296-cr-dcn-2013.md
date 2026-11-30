---
id: 2026-11-30_ieee-mentor-tgbn-maxlinear-npca-exclusion-wireless-bridge-lb296-cr-dcn-2013
date_published: 2026-11-29
date_found: 2026-11-30
technology: wifi
type: ieee-document
title_en: "IEEE 802.11 TGbn: MaxLinear LB296 CR for NPCA in a co-channel wireless bridge - NPCA Exclusion parameters (DCN 11-26-2013r3, CID 13041)"
title_zh: "IEEE 802.11 TGbn：MaxLinear 针对同信道无线桥接器中 NPCA 的 LB296 意见处理——NPCA 排除参数（DCN 11-26-2013r3，CID 13041）"
url: "https://mentor.ieee.org/802.11/documents?is_dcn=2013&is_year=2026"
source_quality: full
topics: [TGbn, 802.11bn, UHR, NPCA, LB296, wireless bridge, repeater]
topic_primary: mapc-cosr
topics_secondary: [wifi8-uhr, energy-power-save]
novelty_score: 3
---

## Summary (EN)
DCN 11-26-2013, "LB296 CR for NPCA for Wireless Bridge/Repeater" (Avner Epstein, Oren Kedem, Elad Ben-Yosef, Marcelo Senter, Sigurd Schelstraete and Inaki Val Beitia, MaxLinear), is a comment-resolution document for CID 13041 (commenter Avner Epstein, clause 37.18). Revisions r2 and r3 were uploaded on 29 November 2026 (14:13 and 14:16 ET); r3 was read in full. The document is dated 2026-11-10 and its revision history lists r1 "Update Proposal", r2 "Typo Fix" and r3 "Terminology Update (Use Bridge instead of Repeater)". The same DCN number was earlier recorded in this KB as a MaxLinear slide deck, "NPCA and Co-BF interaction" (2026-10-15_ieee-mentor-tgbn-npca-cobf-interaction-emcca-index-lb296-digest); Mentor now lists r0 as a comment-resolution document ("LB296 CR for NPCA for Wireless Repeater", dated 2026-11-10, uploaded 11 November 2026), and the listing still carries the title "npca_and_cobf_interaction". The "Resolution" cell of the comment table is empty in this revision.

The comment states that a wireless repeater must not switch to the NPCA primary channel because of activity on the gateway BSSID, otherwise it may miss a Trigger frame from the gateway, and asks for a network-exclusion mechanism covering both NPCA switching conditions. The discussion section describes a co-channel wireless bridge: an AP component serving far-away clients (fronthaul) and a non-AP component associated to the gateway AP (backhaul), both on the same primary channel, with the internal AP/non-AP connection proprietary and out of 802.11 scope. When the gateway AP holds the TXOP the bridge sets Intra-NAV on its non-AP component and so does not switch to NPCA; but a STA associated to the bridge BSS can also hear the gateway BSS, classifies it as OBSS and might switch to NPCA repeatedly in vain, which the document says wastes power and could eventually lead the STA to disable NPCA. Giving both bridge components the gateway's BSS Color would avoid this, but the document says it would prevent the bridge and gateway from establishing a MAPC agreement.

The proposed solution is an NPCA Exclusion method carrying the gateway's BSS Color (6 bits), BSSID (6 octets) and, if applicable, the size of its multiple-BSSID set (1 octet). Proposed text adds an NPCA Exclusion Parameters field (64 bits: Excluded BSS Color, Excluded Reference BSSID, MaxBSSID Excluded Indicator) to the Mode Specific Parameters for NPCA in the UHR Mode Change element, with an "NPCA Exclusion Parameters Present" bit; a new Mode ID 7 "NPCA Exclusion" in the UHR Parameters Update element; an NPCA Exclusion Parameters field (0 or 8 octets) and Present bit in the UHR Operation element; a new clause 37.18.7 "NPCA Exclusion Operation"; and edits to clause 37.18.3. Under the edits, a STA does not count a PPDU as triggering NPCA condition 1 if its BSS Color equals the Excluded BSS Color, and does not count an initial control frame sequence under condition 2 if A1 falls in the address range given by the Excluded Reference BSSID and MaxBSSID Excluded Indicator. Notes in the document say that when traffic is on the gateway BSS but the gateway AP is not the TXOP holder the bridge sets Basic NAV and may switch to NPCA, and that STAs associated to the gateway AP need not identify bridge-BSS traffic.

## Summary (ZH)
DCN 11-26-2013《LB296 CR for NPCA for Wireless Bridge/Repeater》（Avner Epstein、Oren Kedem、Elad Ben-Yosef、Marcelo Senter、Sigurd Schelstraete、Inaki Val Beitia，MaxLinear）是针对 CID 13041（提出人 Avner Epstein，条款 37.18）的意见处理文档。第 2、3 版于 2026 年 11 月 29 日（美东 14:13 和 14:16）上传，已通读第 3 版。文档日期为 2026-11-10，修订历史为：r1“Update Proposal”、r2“Typo Fix”、r3“Terminology Update (Use Bridge instead of Repeater)”。本知识库此前在 2026-10-15_ieee-mentor-tgbn-npca-cobf-interaction-emcca-index-lb296-digest 中将同一 DCN 编号记录为 MaxLinear 幻灯片《NPCA and Co-BF interaction》；Mentor 目前列出的 r0 为意见处理文档（《LB296 CR for NPCA for Wireless Repeater》，日期 2026-11-10，2026 年 11 月 11 日上传），列表标题仍为“npca_and_cobf_interaction”。本版意见表中的“Resolution”栏为空。

该意见指出，无线中继器不得因网关 BSSID 上的活动而切换到 NPCA 主信道，否则可能错过网关发来的 Trigger 帧，并要求建立一种覆盖两个 NPCA 切换条件的网络排除机制。讨论部分描述了同信道无线桥接器：服务远端客户端的 AP 组件（前传）和关联到网关 AP 的非 AP 组件（回传），二者位于同一主信道，其内部连接为私有设计、不在 802.11 范围内。网关 AP 持有 TXOP 时，桥接器在其非 AP 组件上设置 Intra-NAV，因而不切换到 NPCA；但关联到桥接器 BSS 的 STA 也能听到网关 BSS，将其判为 OBSS，可能反复无效地切换到 NPCA，文档称这会浪费功耗，甚至可能使该 STA 最终关闭 NPCA。让桥接器两个组件使用网关的 BSS Color 可避免此问题，但文档称这会使桥接器与网关无法建立 MAPC 协议。

所提方案是一种 NPCA 排除（NPCA Exclusion）方法，携带网关的 BSS Color（6 比特）、BSSID（6 字节）以及（如适用）其多 BSSID 集合的大小（1 字节）。文本提议在 UHR Mode Change 元素的 NPCA 模式特定参数中增加 NPCA Exclusion Parameters 字段（64 比特：Excluded BSS Color、Excluded Reference BSSID、MaxBSSID Excluded Indicator）及“NPCA Exclusion Parameters Present”位；在 UHR Parameters Update 元素中新增 Mode ID 7“NPCA Exclusion”；在 UHR Operation 元素中增加 NPCA Exclusion Parameters 字段（0 或 8 字节）及 Present 位；新增条款 37.18.7“NPCA Exclusion Operation”；并修改条款 37.18.3。按修改后的文本，若 PPDU 的 BSS Color 等于 Excluded BSS Color，STA 不将其计为触发 NPCA 条件 1；若 A1 落在 Excluded Reference BSSID 与 MaxBSSID Excluded Indicator 所给的地址范围内，则不将该初始控制帧序列计入条件 2。文档备注称：网关 BSS 上有业务但网关 AP 不是 TXOP 持有者时，桥接器设置 Basic NAV 并可切换到 NPCA；关联到网关 AP 的 STA 无需识别桥接器 BSS 的业务。

## Key technical points (EN)
- **DCN 11-26-2013-03 · TGbn** — [document](https://mentor.ieee.org/802.11/documents?is_dcn=2013&is_year=2026) LB296 CR for NPCA for Wireless Bridge/Repeater. Avner Epstein et al. (MaxLinear); CID 13041, clause 37.18; baseline P802.11bn D2.0 (cites clause 37.15.1.4.5).
- Exclusion payload: Excluded BSS Color (6 bits), Excluded Reference BSSID (48 bits), MaxBSSID Excluded Indicator (3 bits, n between 0 and 8), 64 bits total in the Mode Specific Parameters field; 0 or 8 octets in the UHR Operation element.
- New signalling hooks: Mode ID 7 "NPCA Exclusion" in Table 9-bb17; "NPCA Exclusion Parameters Present" bits in the NPCA Mode Specific Parameters and in the UHR Operation Control field; identical values required if sent in both UHR Parameters Update and UHR Mode Change.
- Behaviour: a non-AP STA that receives the parameters excludes the specified OBSS from NPCA condition 1 (BSS Color match) and condition 2 (A1 within the excluded BSSID range); the bridge's AP component does not switch to NPCA under Intra-NAV or on condition 1 when the received BSS Color matches the gateway AP.
- Stated problem: a bridge-BSS STA hearing the gateway BSS as OBSS may repeatedly switch to NPCA without benefit (power waste); sharing the gateway's BSS Color is said to preclude a MAPC agreement.

## Key technical points (ZH)
- **DCN 11-26-2013-03 · TGbn** — [文档链接](https://mentor.ieee.org/802.11/documents?is_dcn=2013&is_year=2026) LB296 CR for NPCA for Wireless Bridge/Repeater。Avner Epstein 等（MaxLinear）；CID 13041，条款 37.18；基线为 P802.11bn D2.0（引用条款 37.15.1.4.5）。
- 排除参数载荷：Excluded BSS Color（6 比特）、Excluded Reference BSSID（48 比特）、MaxBSSID Excluded Indicator（3 比特，n 取 0 至 8），在 Mode Specific Parameters 字段中共 64 比特；在 UHR Operation 元素中为 0 或 8 字节。
- 新增信令：表 9-bb17 中新增 Mode ID 7“NPCA Exclusion”；NPCA 模式特定参数和 UHR Operation Control 字段中的“NPCA Exclusion Parameters Present”位；若同时在 UHR Parameters Update 与 UHR Mode Change 中发送，取值须一致。
- 行为：收到该参数的非 AP STA 将指定 OBSS 排除出 NPCA 条件 1（BSS Color 匹配）和条件 2（A1 在被排除的 BSSID 范围内）；桥接器的 AP 组件在 Intra-NAV 下或收到 BSS Color 与网关 AP 相同的条件 1 情形下不切换到 NPCA。
- 所述问题：桥接器 BSS 的 STA 把网关 BSS 听作 OBSS 时可能反复无收益地切换到 NPCA（浪费功耗）；文档称共用网关的 BSS Color 会使 MAPC 协议无法建立。

## Why it matters / what's new (EN)
This is a comment-resolution submission against TGbn D2.0 (LB296) that turns the NPCA-in-a-gateway-plus-repeater topic, first seen in this KB as a slide deck (see 2026-10-15_ieee-mentor-tgbn-npca-cobf-interaction-emcca-index-lb296-digest), into draft normative text for one of the options that deck proposed. It makes no measurements. The document does not state a motion or a resolution outcome; whether TGbn adopts it is not shown by the document. This entry says nothing about the group's wider proposal history.

## Why it matters / what's new (ZH)
这是针对 TGbn D2.0（LB296）的意见处理提交，把此前在本知识库中以幻灯片形式出现的“网关加中继器拓扑中的 NPCA”议题（见 2026-10-15_ieee-mentor-tgbn-npca-cobf-interaction-emcca-index-lb296-digest），写成了该幻灯片所提方案之一的规范性草案文本。文档不含测量数据，也未说明动议或处理结果，TGbn 是否采纳无法从文档得知。本条目不对该小组更长的提案历史作任何判断。
