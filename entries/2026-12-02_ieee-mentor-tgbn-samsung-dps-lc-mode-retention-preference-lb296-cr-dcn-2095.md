---
id: 2026-12-02_ieee-mentor-tgbn-samsung-dps-lc-mode-retention-preference-lb296-cr-dcn-2095
date_published: 2026-11-30
date_found: 2026-12-02
technology: wifi
type: ieee-document
title_en: "IEEE 802.11bn: Samsung LB296 comment resolution adds an LC Mode Retention Preference field so a DPS STA's choice to remain in LC mode is known to the AP (DCN 11-26-2095r1)"
title_zh: "IEEE 802.11bn：Samsung 的 LB296 意见处理——新增 LC Mode Retention Preference 字段，使 AP 获知 DPS STA 是否留在 LC 模式（DCN 11-26-2095r1）"
url: "https://mentor.ieee.org/802.11/documents?is_dcn=2095&is_year=2026"
source_quality: full
topics: [TGbn, 802.11bn, UHR, DPS, dynamic power save, LC mode, HC mode, MU-RTS, OMP, LB296]
topic_primary: energy-power-save
topics_secondary: [wifi8-uhr]
novelty_score: 3
---

## Summary (EN)
DCN 11-26-2095r1, "LB296 CR for Remain in LC Mode", is a comment-resolution document by Manasi Ekkundi (Samsung Electronics) with Seongho Byeon, Suhwook Kim, Karthik Srinivasa Gopalan, Abhishek Chaturvedi, Sheela C.S and Rama Kiran. The document text is dated 2026-09-22; revision 1, "editorial changes" according to its revision history, was uploaded on 30 November 2026 (20:38 ET). It addresses CIDs 18264, 18296 and 19094 against subclause 37.17.2.2 of the TGbn draft (dynamic power save, DPS). Its revision history says only "Rev 0: Initial version" and "Rev 1: Editorial changes".

The comments, as quoted, concern the "Remain In LC Mode" bit in the MU-RTS Trigger frame that serves as the initial control frame (ICF). In D2.1 a DPS non-AP STA that receives it set to 1 "may elect to not switch to the HC mode", so the AP cannot tell whether the STA stayed in LC mode or moved to HC mode. The document identifies two consequences. At the start of the TXOP, the AP still includes the required DPS padding delay in the MU-RTS even when Remain In LC Mode is 1, so every addressed STA pays for the possibility that one of them switches. At the end of the TXOP, the AP does not know whether the STA has to wait out its HC-to-LC transition delay or can already receive, so it either waits for the worst-case transition delay or transmits frames that a transitioning STA misses. The document notes that an earlier option (the 1765r1 document, cited in the text both as "25/1765r1" and "26/1765r1") would have the AP assume the transition delay at the end of the TXOP, leaving two delays for the AP to account for even when the STA stays in LC mode; it lists the resulting costs at the STA (missed data during the transition delay, possible rate adjustment from missing ACKs, padding overhead for other STAs) and at the AP (unnecessary IFCS and padding, retransmissions during the transition delay).

The proposal is "a balanced approach": a new one-bit "LC Mode Retention Preference" field in the DPS Operation Parameters field (9.4.1.87), placed at B29 after LC Mode MCS and followed by two reserved bits (B30 to B31). A DPS non-AP STA sets it to 1 to indicate that it will remain in LC mode when it receives an MU-RTS with Remain In LC Mode equal to 1, and to 0 to indicate that it will switch to HC mode; it is reserved when sent by a DPS mobile AP. In 37.17.2.2 the AP may set Remain In LC Mode to 1 for a STA only if that STA has set the field to 1 (otherwise it shall set it to 0); the AP must include the IFCS and padding in the MU-RTS only if some addressed STA with a nonzero DPS padding delay has set the field to 0, with a note that no IFCS or padding is needed when every addressed STA has a zero padding delay or set the field to 1. A STA that set the field to 1 and receives Remain In LC Mode = 1 shall remain in LC mode, one that set it to 0 shall transition to HC mode after the ICF, and a STA can change its preference through the UHR OMP Request procedure of 37.30. The document says this makes the AP and STA "fully informed" and lets the AP choose the padding and transition delay "based on the STA(s) that need it".

## Summary (ZH)
DCN 11-26-2095r1《LB296 CR for Remain in LC Mode》是 Samsung Electronics 的 Manasi Ekkundi 与 Seongho Byeon、Suhwook Kim、Karthik Srinivasa Gopalan、Abhishek Chaturvedi、Sheela C.S、Rama Kiran 提交的意见处理文档。正文日期为 2026-09-22；按其修订历史，第 1 版为“编辑性修改”，于 2026 年 11 月 30 日（美东 20:38）上传。它针对 TGbn 草案 37.17.2.2 条（动态省电，DPS）处理 CID 18264、18296 和 19094。其修订历史仅写有“Rev 0: Initial version”和“Rev 1: Editorial changes”。

所引述的意见涉及作为初始控制帧（ICF）的 MU-RTS Trigger 帧中的“Remain In LC Mode”位。在 D2.1 中，DPS 非 AP STA 收到该位为 1 时“可以选择不切换到 HC 模式”，因此 AP 无法判断 STA 是留在 LC 模式还是已转入 HC 模式。文档指出两方面后果。在 TXOP 开始时，即便 Remain In LC Mode 为 1，AP 仍在 MU-RTS 中加入所需的 DPS 填充时延，因此所有被寻址的 STA 都要为其中某一个可能切换的 STA 付出代价。在 TXOP 结束时，AP 不知道 STA 是否需要等完其 HC 到 LC 的转换时延，还是已可接收，于是要么等待最坏情况的转换时延，要么发送会被正在转换的 STA 漏收的帧。文档提到较早的一种方案（1765r1 文档，文中写作“25/1765r1”和“26/1765r1”两种形式）是让 AP 在 TXOP 结束时假定存在转换时延，这样即使 STA 留在 LC 模式，AP 也要考虑两种时延；文档列出了由此带来的代价：STA 侧（转换时延内漏收数据、因缺失 ACK 可能调整速率、其他 STA 承担填充开销）和 AP 侧（不必要的 IFCS 与填充、转换时延内的重传）。

所提方案为“平衡的做法”：在 DPS Operation Parameters 字段（9.4.1.87）中新增 1 比特的“LC Mode Retention Preference”字段，位于 LC Mode MCS 之后的 B29，其后为两个保留位（B30 至 B31）。DPS 非 AP STA 将其置 1 表示收到 Remain In LC Mode 等于 1 的 MU-RTS 后将留在 LC 模式，置 0 表示将切换到 HC 模式；由 DPS 移动 AP 发送时为保留位。在 37.17.2.2 中，只有当某 STA 将该字段置 1 时，AP 才可对其将 Remain In LC Mode 置 1（否则应置 0）；仅当被寻址的 STA 中有 DPS 填充时延非零且该字段为 0 者时，AP 才须在 MU-RTS 中包含 IFCS 和填充，并附注：若所有被寻址 STA 的填充时延为 0 或字段置 1，则 AP 无需包含 IFCS 或填充。将字段置 1 且收到 Remain In LC Mode = 1 的 STA 应留在 LC 模式，置 0 者应在 ICF 之后转入 HC 模式，STA 可通过 37.30 的 UHR OMP Request 流程更改其偏好。文档称这使 AP 与 STA“完全知情”，并让 AP 可“根据需要的 STA”选择填充与转换时延。

## Key technical points (EN)
- **DCN 11-26-2095r1 · TGbn** [document](https://mentor.ieee.org/802.11/documents?is_dcn=2095&is_year=2026) — LB296 CR for Remain in LC Mode. Manasi Ekkundi (Samsung Electronics) and six co-authors; r1 (editorial changes) uploaded 30 Nov 2026.
- Resolves CIDs 18264, 18296, 19094 on 37.17.2.2 (DPS operation for non-AP STAs); all three marked "Revised".
- Problem stated: with Remain In LC Mode = 1 in the MU-RTS ICF, the STA may still switch to HC mode, so the AP cannot size padding at TXOP start or know the STA's state at TXOP end.
- New field: 1-bit LC Mode Retention Preference at B29 of the DPS Operation Parameters field (followed by two reserved bits); changed through the UHR OMP enable/update procedure.
- AP rules: set Remain In LC Mode = 1 only for STAs with the preference bit set; include ICF IFCS/padding only if an addressed STA with a nonzero padding delay has the bit at 0.

## Key technical points (ZH)
- **DCN 11-26-2095r1 · TGbn** [文档链接](https://mentor.ieee.org/802.11/documents?is_dcn=2095&is_year=2026) — LB296 CR for Remain in LC Mode。Manasi Ekkundi（Samsung Electronics）及另外六位作者；r1（编辑性修改）于 2026 年 11 月 30 日上传。
- 处理 37.17.2.2（非 AP STA 的 DPS 操作）上的 CID 18264、18296、19094；三者均标为“Revised”。
- 文中所述问题：MU-RTS ICF 中 Remain In LC Mode = 1 时 STA 仍可切换到 HC 模式，AP 因此无法在 TXOP 开始时确定填充，也无法在 TXOP 结束时知道 STA 状态。
- 新字段：DPS Operation Parameters 字段 B29 的 1 比特 LC Mode Retention Preference（其后为两个保留位）；通过 UHR OMP 启用/更新流程更改。
- AP 规则：仅对已置位偏好的 STA 将 Remain In LC Mode 置 1；仅当有填充时延非零且该位为 0 的被寻址 STA 时，才在 ICF 中包含 IFCS/填充。

## Why it matters / what's new (EN)
This resolves a DPS corner case by moving the choice of whether to stay in LC mode from an unobservable STA decision to an advertised, OMP-updatable parameter. The DPS mode and its padding and transition delays also appear in 2026-10-22_ieee-mentor-tgbn-lb296-cobf-sounding-dps-mode-cid-digest. The document is a proposed resolution (the resolution column still cites "11-26/XXXXr0" as a placeholder); whether TGbn adopted it is not stated.

## Why it matters / what's new (ZH)
该文档通过把“是否留在 LC 模式”的选择从不可观测的 STA 决定变为可通告、可经 OMP 更新的参数，来解决 DPS 的一个边角情形。DPS 模式及其填充和转换时延也出现在 2026-10-22_ieee-mentor-tgbn-lb296-cobf-sounding-dps-mode-cid-digest 中。该文档是拟议处理方案（处理栏仍以“11-26/XXXXr0”作占位符）；TGbn 是否采纳文中未说明。
