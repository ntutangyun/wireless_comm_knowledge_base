---
id: 2026-12-07_ieee-mentor-tgbn-ofinno-mapc-discovery-response-dialog-token-zero-cid-19159-dcn-2125
date_published: 2026-12-04
date_found: 2026-12-07
technology: wifi
type: ieee-document
title_en: "IEEE 802.11bn MAPC discovery: one broadcast MAPC Discovery Response with Dialog Token 0 answers all pending requests, CID 19159, Ofinno (DCN 11-26-2125r1)"
title_zh: "IEEE 802.11bn MAPC 发现：一个 Dialog Token 为 0 的广播 MAPC Discovery Response 应答全部待决请求（CID 19159），Ofinno（DCN 11-26-2125r1）"
url: "https://mentor.ieee.org/802.11/documents?is_dcn=2125&is_year=2026"
source_quality: full
topics: [TGbn, MAPC, MAPC discovery, MAPC Discovery Request, MAPC Discovery Response, Dialog Token, 37.15.1.2, CID 19159, LB296]
topic_primary: mapc-cosr
topics_secondary: []
novelty_score: 3
---

## Summary (EN)
DCN 11-26-2125r1, "LB296 CR for CID 19159 - MAPC Discovery Response Dialog Token", is a Word document by Pavan Kumar Mangipudi (Ofinno) with co-authors listed in its author table; its document date is 2026-10-28, and revision 1 was uploaded to the TGbn listing at 15:28 ET on 04-Dec-2026. The baseline is P802.11bn D2.1. The abstract says that the resolution lets one MAPC Discovery Response frame transmitted to the broadcast address answer all the soliciting MAPC Discovery Request frames that the AP has not yet responded to, by setting its Dialog Token field to 0.

The comment (CID 19159, clause 37.15.1.2, page 332 line 42) says an AP may respond to one or more soliciting MAPC Discovery Request frames with a MAPC Discovery Response frame to the broadcast address, but the current rule is inefficient: it may lead to repeated soliciting requests to the same peer AP and additional responses, each subject to minimum-interval constraints, and it is unclear when the responding AP uses the broadcast address versus a soliciting AP's address. The resolution is "Revised. Agree in principle with the proposed change."

The document's problem statement is that in 37.15.1.2 the Dialog Token field of a MAPC Discovery Response is set to the value in the last received soliciting request. If such a frame is sent to the broadcast address after requests from more than one AP, only the last soliciting AP finds a match, so every other soliciting AP regards its request as unanswered and transmits it again, even though the frame content is the same for all recipients. Each repeated request needs another response, either an individually addressed MAPC Discovery Response or a broadcast one that cannot be scheduled until dot11MAPCDiscoveryBroadcastAddressMinInterval has elapsed since the AP's previous request or broadcast response. The proposed solution is that, when the response goes to the broadcast address and the AP has more than one unanswered soliciting request, the AP sets the Dialog Token to 0 and the frame answers all of them; a soliciting AP that receives such a frame from the peer AP it solicited treats its request as answered. All other cases are unchanged, including the individually addressed response handled by CIDs 18853 and 20789. The document notes that the value 0 is never used in a MAPC Discovery Request frame (9.6.7.65) and that the baseline already uses 0 for frames that are not the response to one specific request (examples it gives: 9.6.13.3 Event Report and 9.6.7.21 QLoad Report). The editing instructions change 37.15.1.2 (a new paragraph and note) and 9.6.7.66 (the Dialog Token field description, "or to 0 as described in 37.15.1.2").

## Summary (ZH)
DCN 11-26-2125r1《LB296 CR for CID 19159 - MAPC Discovery Response Dialog Token》是 Pavan Kumar Mangipudi（Ofinno）撰写的 Word 文档，作者表中另列有合作者；文档日期为 2026-10-28，第 1 版于 2026 年 12 月 4 日 15:28（美东时间）上传到 TGbn 列表。基线为 P802.11bn D2.1。摘要称，该处理方案允许发往广播地址的一个 MAPC Discovery Response 帧，通过把 Dialog Token 字段设为 0，应答 AP 尚未响应的全部触发该响应的 MAPC Discovery Request 帧。

评论（CID 19159，条款 37.15.1.2，第 332 页第 42 行）称，AP 可以用发往广播地址的 MAPC Discovery Response 帧响应一个或多个请求，但现行规则效率不高：可能导致向同一对端 AP 重复发送请求并引发额外响应，且每次都受最小间隔限制；同时不清楚响应 AP 何时使用广播地址、何时使用请求 AP 的地址。处理结论为“Revised. Agree in principle with the proposed change.”。

文档的问题陈述是：在 37.15.1.2 中，MAPC Discovery Response 的 Dialog Token 字段被设为最后收到的请求中的值。如果这样的帧在收到多个 AP 的请求后发往广播地址，只有最后一个发出请求的 AP 能够匹配，其余每个请求 AP 都认为自己的请求未得到应答并再次发送，尽管帧内容对所有接收方都相同。每次重复的请求都需要再一次响应，要么是单播的 MAPC Discovery Response，要么是广播响应，而后者要等到自该 AP 上一次发送请求或广播响应起经过 dot11MAPCDiscoveryBroadcastAddressMinInterval 才能调度。所提方案是：当响应发往广播地址且该 AP 有多个未应答的请求时，AP 把 Dialog Token 设为 0，该帧即应答所有这些请求；收到来自其所请求的对端 AP 的此类帧的请求 AP，把自己的请求视为已应答。其他情形保持不变，包括由 CID 18853 和 20789 处理的单播响应。文档指出，值 0 从不用于 MAPC Discovery Request 帧（9.6.7.65），基线已将 0 用于并非对某个特定请求的响应的帧（文中举例：9.6.13.3 Event Report 和 9.6.7.21 QLoad Report）。编辑指令修改 37.15.1.2（新增一段和一条注）以及 9.6.7.66（Dialog Token 字段说明，加入“或按 37.15.1.2 所述设为 0”）。

## Key technical points (EN)
- **DCN 11-26-2125r1 · TGbn** — LB296 CR for CID 19159 - MAPC Discovery Response Dialog Token. Pavan Kumar Mangipudi (Ofinno) et al.; document date 2026-10-28, r1 uploaded 04-Dec-2026 15:28 ET; baseline D2.1. [document](https://mentor.ieee.org/802.11/documents?is_dcn=2125&is_year=2026)
- Stated problem: with the Dialog Token copied from the last request, a broadcast MAPC Discovery Response answers only the last soliciting AP; the others resend their requests.
- Proposed rule (37.15.1.2): an AP with more than one unanswered soliciting request may respond to all with one frame having RA = broadcast and Dialog Token = 0; a soliciting AP receiving that from the peer it solicited treats its request as answered.
- Individually addressed responses (CIDs 18853, 20789) are unchanged; 9.6.7.66 is amended to allow Dialog Token 0.
- The document points out that Dialog Token 0 is not used in MAPC Discovery Request frames and is already used elsewhere in the baseline for frames that do not answer one specific request.

## Key technical points (ZH)
- **DCN 11-26-2125r1 · TGbn** — LB296 CR for CID 19159 - MAPC Discovery Response Dialog Token。Pavan Kumar Mangipudi（Ofinno）等；文档日期 2026-10-28，r1 于 2026 年 12 月 4 日 15:28 美东时间上传；基线 D2.1。[文档链接](https://mentor.ieee.org/802.11/documents?is_dcn=2125&is_year=2026)
- 文中陈述的问题：Dialog Token 取自最后一个请求时，广播的 MAPC Discovery Response 只能应答最后一个请求 AP，其余 AP 会重发请求。
- 所提规则（37.15.1.2）：有多个未应答请求的 AP 可以用一个 RA 为广播地址、Dialog Token 为 0 的帧应答全部请求；收到来自其所请求对端的该帧的请求 AP，把自己的请求视为已应答。
- 单播响应（CID 18853、20789）不变；9.6.7.66 修改为允许 Dialog Token 为 0。
- 文档指出，Dialog Token 0 不用于 MAPC Discovery Request 帧，且基线中已用于并非应答某个特定请求的帧。

## Why it matters / what's new (EN)
This is a comment resolution on MAPC discovery in TGbn LB296, concerned with how many discovery exchanges are needed when an AP has unanswered requests from several APs. The KB holds other TGbn MAPC comment-resolution material, for example 2026-10-12_ieee-mentor-tgbn-lb296-npca-mapc-digest; this entry covers the Dialog Token matching rule. The document does not state whether TGbn has adopted it, and the figures (Figures 1 and 2 of the document) were not examined as images.

## Why it matters / what's new (ZH)
这是 TGbn LB296 中关于 MAPC 发现的评论处理，关注的是一个 AP 有来自多个 AP 的未应答请求时需要多少次发现交互。知识库另有 TGbn 的 MAPC 评论处理材料，例如 2026-10-12_ieee-mentor-tgbn-lb296-npca-mapc-digest；本条涉及的是 Dialog Token 匹配规则。文档未说明 TGbn 是否已采纳；文档中的图（图 1 和图 2）未作为图像检查。
