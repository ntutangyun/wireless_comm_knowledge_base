---
id: 2026-12-07_ieee-mentor-tgbn-npca-comment-resolutions-switchback-delay-cw-cap-pedca-dso-dcn-2434-2435-2436
date_published: 2026-12-04
date_found: 2026-12-07
technology: wifi
type: ieee-document
title_en: "IEEE 802.11bn NPCA comment resolutions: peer switch-back delay (Intel, CID 19064) and NPCA CW cap and P-EDCA/DSO after switch-back (Nokia, CIDs 14335, 20814, 14338), DCN 11-26-2434r0 / 2435r0 / 2436r0"
title_zh: "IEEE 802.11bn NPCA 评论处理：对端切回延迟（英特尔，CID 19064）与 NPCA 竞争窗口上限、切回后的 P-EDCA/DSO（诺基亚，CID 14335、20814、14338），DCN 11-26-2434r0 / 2435r0 / 2436r0"
url: "https://mentor.ieee.org/802.11/documents?is_dcn=2434&is_year=2026"
source_quality: full
topics: [TGbn, NPCA, 802.11bn, UHR, NPCA switch back delay, NPCA_TIMER, EDCA, contention window, P-EDCA, DSO, 37.18]
topic_primary: wifi8-uhr
topics_secondary: [rtwt-latency]
novelty_score: 2
---

## Summary (EN)
Three Word documents uploaded to the TGbn listing on 04-Dec-2026 propose comment resolutions for the NPCA (non-primary channel access) clause 37.18 of the 802.11bn draft. All three were read in full text; the proposed insertions, shown as Word track changes, were read as well.

DCN 11-26-2434r0, "LB296 CR for NPCA switch back delay of the peer STA" (Dibakar Das, Intel; document date 2026-11-24; uploaded 04-Dec 17:44 ET), resolves CID 19064 on 37.18.5 (Switching back from the NPCA channel). The comment asks what the expected behaviour is when a STA starts receiving a transmission from its peer on the NPCA channel that, or whose response, would exceed its own NPCA timer, and asks for the behaviour to be like the way a STA accounts for its peer's switching delay before its first transmission. The resolution is "Revised": the proposed text defines the peer switch back time of a second NPCA STA, as determined by a first NPCA STA operating on the NPCA primary channel, as the time at which the first STA's NPCA_TIMER expires, plus the first STA's NPCA switch back delay, minus the second STA's NPCA switch back delay (the value most recently indicated in the NPCA Switching Back Delay field). A UHR SU transmission from the first STA to the second, and its immediate response, shall end no later than that time; any other PPDU addressed to the peer, with its immediate response, should end no later than that time. The document says this mirrors item 7) of 37.18.4 (NPCA operation rules). It cites D2.0 page 425 lines 37-59 and says the text in D2.1 (page 436 lines 1-23) is unchanged.

DCN 11-26-2435r0, "Resolution for CID 14335 and 20814" (Salvatore Talarico, Nokia, with ten co-authors, one of them listed with Samsung; document date 2026-12-05; uploaded 04-Dec 23:32 ET; baseline P802.11bn D2.2), addresses two comments on 37.18.4 that both say the NPCA contention-window formula has no upper bound. CID 14335 states that the inherited min(CWmax, ...) cap from legacy behaviour is omitted; CID 20814 says items 12)a)v) and 12)b) set CW[AC] to 2^QSRC[AC] x (CWmin[AC] + 1) - 1 without the "lesser of CWmax[AC] and" of 10.23.2.2, and that with an Initial NPCA QSRC of 2 or 3, CW[AC_VO] reaches 15 or 31 against a default CWmax[AC_VO] of 7. Both are resolved "Revised, agree with the comment"; the document initializes CW[AC] to min(CWmax[AC], 2^QSRC[AC] x (CWmin[AC] + 1) - 1) and applies the same expression when the EDCA rules would reset QSRC[AC] to 0 and QSRC is instead set to the Initial NPCA QSRC value.

DCN 11-26-2436r0, "Resolution for CID 14338" (Salvatore Talarico, Nokia, with co-authors; document date 2026-12-05; uploaded 04-Dec 23:32 ET; baseline D2.2), addresses CID 14338 on 37.18.4. The comment says the text can be read as disabling P-EDCA and DSO once a STA has switched to the NPCA primary channel and carrying that restriction after it switches back, and asks for text clarifying behaviour on switching back. The discussion states that the intention is to restrict DSO and P-EDCA only while operating on the NPCA primary channel, and that after switching back to the BSS primary channel an NPCA STA should be allowed to perform DSO or start P-EDCA contention if the applicable conditions are met. The resolution is "Revised". The inserted text in 37.18.4 keeps the rule that DSO and P-EDCA shall not be used on the NPCA primary channel and adds that switching to that channel "does not disable DSO mode or P-EDCA mode" and that, on switching back to the BSS primary channel, the STA may perform DSO operation or initiate P-EDCA contention in accordance with 37.25 or 37.2.2.

## Summary (ZH)
2026 年 12 月 4 日上传到 TGbn 列表的三份 Word 文档，针对 802.11bn 草案中 NPCA（非主信道接入）条款 37.18 提出评论处理方案。三份均已通读全文；以 Word 修订标记显示的拟插入文本也已阅读。

DCN 11-26-2434r0《LB296 CR for NPCA switch back delay of the peer STA》（Dibakar Das，英特尔；文档日期 2026-11-24；12 月 4 日 17:44 美东时间上传）处理 37.18.5（从 NPCA 信道切回）上的 CID 19064。该评论询问：当 STA 开始接收来自对端、在 NPCA 信道上的传输，而该传输或其响应将超出自身 NPCA 定时器时，预期行为是什么；并希望其行为与 STA 在首次向对端发送前考虑对端切换延迟的方式相同。处理结论为“Revised”：所提文本把“第二个 NPCA STA 的对端切回时间（peer switch back time）”（由在 NPCA 主信道上运行的第一个 NPCA STA 确定）定义为第一个 STA 的 NPCA_TIMER 到期时刻，加上第一个 STA 的 NPCA 切回延迟，减去第二个 STA 的 NPCA 切回延迟（取其在 NPCA Switching Back Delay 字段中最近指示的值）。第一个 STA 发给第二个 STA 的 UHR SU 传输及其即时响应必须不晚于该时间结束；发给对端的其他 PPDU 及其即时响应应不晚于该时间结束。文档称这与 37.18.4（NPCA 运行规则）的第 7) 项相呼应。文档引用 D2.0 第 425 页第 37-59 行，并称 D2.1（第 436 页第 1-23 行）中的文本未变。

DCN 11-26-2435r0《Resolution for CID 14335 and 20814》（Salvatore Talarico，诺基亚，另有十位合作者，其中一位标注为三星；文档日期 2026-12-05；12 月 4 日 23:32 美东时间上传；基线为 P802.11bn D2.2）处理 37.18.4 上的两条评论，二者都指出 NPCA 竞争窗口公式没有上限。CID 14335 称遗漏了从传统行为继承的 min(CWmax, ...) 上限；CID 20814 称第 12)a)v) 项和第 12)b) 项把 CW[AC] 设为 2^QSRC[AC] x (CWmin[AC] + 1) - 1，缺少 10.23.2.2 中的“CWmax[AC] 与其中较小者”，并称在 Initial NPCA QSRC 为 2 或 3 时，CW[AC_VO] 会达到 15 或 31，而默认 CWmax[AC_VO] 为 7。两者均以“Revised，同意该评论”处理；文档把 CW[AC] 初始化为 min(CWmax[AC], 2^QSRC[AC] x (CWmin[AC] + 1) - 1)，并在 EDCA 规则要求把 QSRC[AC] 置 0、而改为置为 Initial NPCA QSRC 值时使用同一表达式。

DCN 11-26-2436r0《Resolution for CID 14338》（Salvatore Talarico，诺基亚，另有合作者；文档日期 2026-12-05；12 月 4 日 23:32 美东时间上传；基线为 D2.2）处理 37.18.4 上的 CID 14338。该评论称文本可被理解为：STA 切换到 NPCA 主信道后 P-EDCA 和 DSO 即被禁用，并且该限制在切回之后继续存在，并要求补充说明切回时的行为。讨论部分称其意图是仅在 NPCA 主信道上运行期间限制 DSO 和 P-EDCA，切回 BSS 主信道后，应允许 NPCA STA 在满足相应条件时进行 DSO 或发起 P-EDCA 竞争。处理结论为“Revised”。37.18.4 中插入的文本保留了不得在 NPCA 主信道上使用 DSO 和 P-EDCA 的规则，并补充：切换到 NPCA 主信道并不禁用 DSO 模式或 P-EDCA 模式；切回 BSS 主信道后，STA 可按 37.25 或 37.2.2 进行 DSO 操作或发起 P-EDCA 竞争。

## Key technical points (EN)
- **DCN 11-26-2434r0 · TGbn** — LB296 CR for NPCA switch back delay of the peer STA, CID 19064. Dibakar Das (Intel). Peer switch back time = first STA's NPCA_TIMER expiry + first STA's switch back delay - second STA's switch back delay; UHR SU transmissions and their immediate responses shall end by then, other PPDUs should. [document](https://mentor.ieee.org/802.11/documents?is_dcn=2434&is_year=2026)
- **DCN 11-26-2435r0 · TGbn** — Resolution for CID 14335 and 20814. Salvatore Talarico (Nokia) et al. NPCA CW[AC] initialised as min(CWmax[AC], 2^QSRC[AC] x (CWmin[AC] + 1) - 1); the cited problem is CW[AC_VO] reaching 15 or 31 against CWmax[AC_VO] of 7 for Initial NPCA QSRC of 2 or 3. [document](https://mentor.ieee.org/802.11/documents?is_dcn=2435&is_year=2026)
- **DCN 11-26-2436r0 · TGbn** — Resolution for CID 14338. Salvatore Talarico (Nokia) et al. Clarifies that the DSO / P-EDCA restriction applies only while on the NPCA primary channel; after switching back the STA may start P-EDCA contention or use DSO if the conditions hold. [document](https://mentor.ieee.org/802.11/documents?is_dcn=2436&is_year=2026)
- All three are comment-resolution documents on clause 37.18 and each marks its resolution "Revised"; 2435r0 and 2436r0 use D2.2 as the baseline.

## Key technical points (ZH)
- **DCN 11-26-2434r0 · TGbn** — LB296 CR for NPCA switch back delay of the peer STA，CID 19064。Dibakar Das（英特尔）。对端切回时间 = 第一个 STA 的 NPCA_TIMER 到期时刻 + 第一个 STA 的切回延迟 - 第二个 STA 的切回延迟；UHR SU 传输及其即时响应必须在此之前结束，其他 PPDU 应在此之前结束。[文档链接](https://mentor.ieee.org/802.11/documents?is_dcn=2434&is_year=2026)
- **DCN 11-26-2435r0 · TGbn** — Resolution for CID 14335 and 20814。Salvatore Talarico（诺基亚）等。NPCA 的 CW[AC] 初始化为 min(CWmax[AC], 2^QSRC[AC] x (CWmin[AC] + 1) - 1)；所引问题是 Initial NPCA QSRC 为 2 或 3 时 CW[AC_VO] 达到 15 或 31，而 CWmax[AC_VO] 为 7。[文档链接](https://mentor.ieee.org/802.11/documents?is_dcn=2435&is_year=2026)
- **DCN 11-26-2436r0 · TGbn** — Resolution for CID 14338。Salvatore Talarico（诺基亚）等。澄清 DSO / P-EDCA 限制只适用于处于 NPCA 主信道期间；切回后 STA 在条件满足时可发起 P-EDCA 竞争或使用 DSO。[文档链接](https://mentor.ieee.org/802.11/documents?is_dcn=2436&is_year=2026)
- 三份均为针对条款 37.18 的评论处理文档，处理结论均标为“Revised”；2435r0 和 2436r0 以 D2.2 为基线。

## Why it matters / what's new (EN)
These documents show comment resolution on NPCA clause 37.18 continuing in early December 2026: one about when a STA may transmit to a peer that is about to switch back, one about the contention-window upper bound used on the NPCA primary channel, and one about what happens to P-EDCA and DSO after a switch back. The KB holds earlier TGbn NPCA material (for example 2026-11-30_ieee-mentor-tgbn-maxlinear-npca-exclusion-wireless-bridge-lb296-cr-dcn-2013 and 2026-08-29_ieee-mentor-tgbn-npca-cotdma-digest); this entry records these three. The documents do not say whether the TGbn group has adopted them.

## Why it matters / what's new (ZH)
这些文档表明，NPCA 条款 37.18 的评论处理在 2026 年 12 月初仍在继续：一份涉及 STA 何时可以向即将切回的对端发送，一份涉及 NPCA 主信道上使用的竞争窗口上限，一份涉及切回后 P-EDCA 和 DSO 的情况。知识库已有较早的 TGbn NPCA 材料（例如 2026-11-30_ieee-mentor-tgbn-maxlinear-npca-exclusion-wireless-bridge-lb296-cr-dcn-2013 和 2026-08-29_ieee-mentor-tgbn-npca-cotdma-digest）；本条记录这三份文档。文档未说明 TGbn 是否已采纳。
