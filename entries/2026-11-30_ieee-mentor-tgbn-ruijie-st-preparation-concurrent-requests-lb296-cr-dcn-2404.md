---
id: 2026-11-30_ieee-mentor-tgbn-ruijie-st-preparation-concurrent-requests-lb296-cr-dcn-2404
date_published: 2026-11-27
date_found: 2026-11-30
technology: wifi
type: ieee-document
title_en: "IEEE 802.11 TGbn: Ruijie LB296 CR for CID 17970 - allowing concurrent ST preparation requests to multiple target AP MLDs (DCN 11-26-2404r0)"
title_zh: "IEEE 802.11 TGbn：锐捷针对 CID 17970 的 LB296 意见处理——允许向多个目标 AP MLD 并发发送 ST 准备请求（DCN 11-26-2404r0）"
url: "https://mentor.ieee.org/802.11/documents?is_dcn=2404&is_year=2026"
source_quality: full
topics: [TGbn, 802.11bn, UHR, SMD, seamless roaming, ST preparation, LB296]
topic_primary: roaming-mobility
topics_secondary: [wifi8-uhr]
novelty_score: 2
---

## Summary (EN)
DCN 11-26-2404r0, "LB296 CR for CID 17970 (ST preparation)", is a two-author comment-resolution document by Hang Yang (Ruijie Networks) and Ke Zhong (affiliation not given in the document), uploaded on 27 November 2026 (03:38 ET); the document is dated 30 October 2026 and its baseline is P802.11bn D2.1 and P802.11-REVmf D3.0. It addresses a single comment, CID 17970 on clause 37.16.6.2 (page 385, line 34), whose commenter says how preparation for multiple target AP MLDs is done needs clarification: if a non-AP MLD can only prepare targets sequentially, one request at a time, the total ST preparation time could become long, and allowing several requests at once would improve efficiency. The proposed resolution is "Revised": agree in principle, add a note that a non-AP MLD may transmit multiple ST preparation requests concurrently, and add a limit on the number of concurrent requests.

The discussion section states that the current specification lets a non-AP MLD prepare multiple target AP MLDs with separate ST preparation requests but does not say whether it may send another request before receiving the previous response. It argues that, unlike ST execution, preparation need not be serial, that sequential preparation lengthens the total time when several preparation exchanges happen within a short period, and that the preparation timer of an already prepared target keeps running while others are prepared, shortening the time left for ST execution. The bound on concurrent requests is tied to the maximum number of prepared target AP MLDs indicated in the SMD Information element, and further discussion is referred to 11-26/1577.

The proposed text is a single NOTE added to the ST preparation request transmission clause (37.16.6.2): a non-AP MLD may transmit multiple ST preparation requests concurrently; the number of concurrent requests cannot exceed the maximum number of prepared target AP MLDs minus the number of target AP MLDs already in the prepared state; each preparation procedure initiated by a request is processed independently.

## Summary (ZH)
DCN 11-26-2404r0《LB296 CR for CID 17970 (ST preparation)》是锐捷网络 Hang Yang 与 Ke Zhong（文档未注明其单位）提交的意见处理文档，2026 年 11 月 27 日（美东 03:38）上传；文档日期为 2026 年 10 月 30 日，基线为 P802.11bn D2.1 和 P802.11-REVmf D3.0。它只处理一条意见：针对条款 37.16.6.2（第 385 页第 34 行）的 CID 17970，提出人认为如何对多个目标 AP MLD 做准备需要进一步澄清——若非 AP MLD 只能顺序准备目标（一次发一个请求），ST 准备总时间可能变长，允许同时发送多个请求会提高效率。拟议处理为“Revised”：原则上同意，增加一条说明非 AP MLD 可并发发送多个 ST 准备请求的注释，并对并发请求数设置上限。

讨论部分指出：现行规范允许非 AP MLD 通过各自独立的 ST 准备请求准备多个目标 AP MLD，但没有明确说明能否在收到上一个响应之前发送下一个请求。文档论证称：与 ST 执行不同，准备过程无需串行；在短时间内进行多次准备交互时，顺序准备会拉长总时间；且已准备好的目标的准备定时器在准备其他目标期间持续计时，缩短了留给 ST 执行的时间。并发请求数的上限与 SMD Information 元素中所指示的“最大已准备目标 AP MLD 数”挂钩，更多讨论见 11-26/1577。

拟议文本是在 ST 准备请求发送条款（37.16.6.2）中增加一条 NOTE：非 AP MLD 可并发发送多个 ST 准备请求；并发请求数不得超过“最大已准备目标 AP MLD 数减去已处于已准备状态的目标 AP MLD 数”；每个请求所发起的准备过程被独立处理。

## Key technical points (EN)
- **DCN 11-26-2404-00 · TGbn** — [document](https://mentor.ieee.org/802.11/documents?is_dcn=2404&is_year=2026) LB296 CR for CID 17970 (ST preparation). Hang Yang (Ruijie Networks) and Ke Zhong (affiliation not given in the document); clause 37.16.6.2.
- Proposed rule (NOTE 1): concurrent ST preparation requests allowed; count limited to (maximum number of prepared target AP MLDs) minus (target AP MLDs already prepared); each procedure processed independently.
- Rationale given: preparation need not be serial; sequential preparation lengthens total preparation time; a prepared target's preparation timer keeps running meanwhile.
- The cap references the maximum number of prepared target AP MLDs in the SMD Information element; further detail is deferred to 11-26/1577.

## Key technical points (ZH)
- **DCN 11-26-2404-00 · TGbn** — [文档链接](https://mentor.ieee.org/802.11/documents?is_dcn=2404&is_year=2026) LB296 CR for CID 17970 (ST preparation)。锐捷网络 Hang Yang 与 Ke Zhong（文档未注明其单位）；条款 37.16.6.2。
- 拟议规则（NOTE 1）：允许并发的 ST 准备请求；数量上限为（最大已准备目标 AP MLD 数）减去（已处于已准备状态的目标 AP MLD 数）；各过程独立处理。
- 所给理由：准备无需串行；顺序准备会拉长总准备时间；已准备目标的准备定时器在此期间持续计时。
- 上限引用 SMD Information 元素中的最大已准备目标 AP MLD 数；更多细节留待 11-26/1577。

## Why it matters / what's new (EN)
This is a small, text-level comment resolution on the SMD seamless-roaming procedure in P802.11bn, adding one clarifying note rather than a new frame or field. It continues the LB296 seamless-roaming comment-resolution thread recorded in this KB, for example 2026-11-04_ieee-mentor-tgbn-lb296-smd-seamless-roaming-cr-digest. The document contains no measurements and does not state a motion or its outcome. This entry says nothing about the group's wider proposal history.

## Why it matters / what's new (ZH)
这是针对 P802.11bn 中 SMD 无缝漫游流程的一条文字层面的小幅意见处理，只增加一条澄清性注释，没有新增帧或字段。它延续了本知识库已记录的 LB296 无缝漫游意见处理脉络，例如 2026-11-04_ieee-mentor-tgbn-lb296-smd-seamless-roaming-cr-digest。文档不含测量数据，也未说明动议及其结果。本条目不对该小组更长的提案历史作任何判断。
