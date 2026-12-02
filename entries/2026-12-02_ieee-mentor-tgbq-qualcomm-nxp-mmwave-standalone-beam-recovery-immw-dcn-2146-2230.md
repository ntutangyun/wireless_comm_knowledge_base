---
id: 2026-12-02_ieee-mentor-tgbq-qualcomm-nxp-mmwave-standalone-beam-recovery-immw-dcn-2146-2230
date_published: 2026-12-01
date_found: 2026-12-02
technology: wifi
type: ieee-document
title_en: "IEEE 802.11 TGbq: Qualcomm and NXP propose mmWave-link standalone beam recovery for IMMW, with closed-loop and open-loop modes (DCN 11-26-2146r1 and 11-26-2230r4)"
title_zh: "IEEE 802.11 TGbq：Qualcomm 与 NXP 提出 IMMW 毫米波链路独立波束恢复，含闭环与开环两种模式（DCN 11-26-2146r1 与 11-26-2230r4）"
url: "https://mentor.ieee.org/802.11/documents?is_dcn=2146&is_year=2026"
source_quality: full
topics: [TGbq, 802.11bq, IMMW, mmWave, beam recovery, beam training, SLS, NDP, sub-7 GHz]
topic_primary: mmwave-bq
topics_secondary: []
novelty_score: 3
---

## Summary (EN)
Two TGbq presentations, whose latest revisions were uploaded on 30 November and 1 December 2026 (first revisions created on 30 October and 4 November), argue for recovering a broken mmWave link without going back to the sub-7 GHz link. DCN 11-26-2146r1, "Discussion on Beam Training", is a 10-slide deck by Lin Yang (Qualcomm) with Henry Chou, Bin Tian, Youhan Kim and Meriam Rezk (r1 uploaded 1 December, 10:59 ET; the slides carry the placeholder date "2026-11-xx"). DCN 11-26-2230r4, "mmWave-link Only Beam Recovery", is a 13-slide deck by Rui Cao and co-authors (NXP) (r4 uploaded 30 November, 22:42 ET). Both argue against relying on sub-7 GHz assistance for recovery: the Qualcomm deck notes that, for the case where a preamble is not decodable, most existing beam-recovery proposals lean on sub-7 GHz assistance, which "may suffer long latency" for low-latency applications; the NXP deck says sub-7 GHz-assisted beam training has a "longer tail latency profile".

Both decks split failures by whether the PHY preamble is still decodable, with slightly different conditions. In the Qualcomm deck, Level 1 (closed-loop) recovery applies when the PHY preambles of both directions are still decodable but the MCS0 PPDU is not decodable in at least one direction; Level 2 (open-loop) applies when the preamble of at least one direction is not decodable. The NXP deck uses two similar cases (bidirectional preamble decodable but bidirectional data failing even at MCS0, versus bidirectional preamble not decodable), and adds that sub-7 GHz-assisted recovery remains available. For Level 2, the Qualcomm deck has 60 GHz in-band beam establishment start automatically at a pre-agreed time (for example a pre-agreed delta after the ICF/ICR, which "may be larger than SIFS"), with recovery parameters pre-negotiated and feedback carried in the preamble of training packets; sub-7 GHz-assisted recovery stays as "a safety net". Its example flow runs ICF/ICR, then SLS sweeps by each side, with the best Tx beam ID fed back for the AP. The NXP deck's closed-loop proposal uses the IMMW NDP PPDU to exchange beam-training information, and quotes from the IMMW preamble proposals that preamble sensitivity is about 6 dB better than MCS0 data and the NDP PPDU about 6 dB better than the SU PPDU, so standalone beam management could reach about 6 dB wider than data communication.

The Qualcomm deck also revisits the modular beam-establishment definition (from earlier motion 82): each training module is defined by the number of Tx sectors to scan and the number of Rx sectors to scan (each possibly a vector with one entry per antenna panel), UL/DL direction, and a new parameter, the NDP PPDU type (NDP with or without a TRN field), with several modules allowed in one IMMW service period. It lists terminology: beam establishment (initial link setup), beam tracking (alignment maintenance, mainly BRP) and beam recovery (re-establishment when MCS0 PPDU fails in at least one direction).

The decks end with straw polls for the 11bq Specification Framework Document. Qualcomm: SP 1, an optional mmWave-link standalone beam recovery procedure with pre-negotiated training configurations for the case where the preamble of at least one direction is not decodable; SP 2, two recovery modes (closed-loop and open-loop, defined as above); SP 3, the updated modular training definition. NXP: a beam-recovery procedure in the IMMW link using the IMMW NDP PPDU for training information exchange when the data field is not decodable but the preamble is decodable in both directions, and an indication in the PHY preamble of an IMMW PPDU to request beam training. (NXP's r4 shows each of these polls in two slightly different wordings, SP and SP1/SP2.)

## Summary (ZH)
两份 TGbq 演示文稿的最新版本于 2026 年 11 月 30 日与 12 月 1 日上传（首版分别创建于 10 月 30 日和 11 月 4 日），主张在不回到 sub-7 GHz 链路的情况下恢复中断的毫米波链路。DCN 11-26-2146r1《Discussion on Beam Training》是 Qualcomm 的 Lin Yang 与 Henry Chou、Bin Tian、Youhan Kim、Meriam Rezk 提交的 10 页文稿（r1 于 12 月 1 日美东 10:59 上传；幻灯片日期仍为占位的“2026-11-xx”）。DCN 11-26-2230r4《mmWave-link Only Beam Recovery》是 NXP 的 Rui Cao 等提交的 13 页文稿（r4 于 11 月 30 日美东 22:42 上传）。两者都反对依赖 sub-7 GHz 辅助进行恢复：Qualcomm 文稿指出，在前导码无法解码的情形下，现有多数波束恢复提案依赖 sub-7 GHz 辅助，对低时延应用“可能时延较长”；NXP 文稿称 sub-7 GHz 辅助的波束训练“尾部时延分布更长”。

两份文稿都按 PHY 前导码是否仍可解码来划分失效情形，具体条件略有不同。在 Qualcomm 文稿中，一级（闭环）恢复适用于双向 PHY 前导码仍可解码、但至少一个方向的 MCS0 PPDU 无法解码；二级（开环）适用于至少一个方向的前导码无法解码。NXP 文稿使用类似的两种情形（双向前导码可解码但双向数据即使在 MCS0 下也失败，对比双向前导码不可解码），并补充 sub-7 GHz 辅助恢复仍然可用。对于二级恢复，Qualcomm 文稿让 60 GHz 带内波束建立在预先约定的时间自动开始（例如 ICF/ICR 之后预约定的 delta，“可能大于 SIFS”），恢复参数预先协商，反馈通过训练包的前导码携带；sub-7 GHz 辅助恢复仍作为“安全网”。其示例流程为 ICF/ICR，随后双方各做 SLS 扫描，并向 AP 反馈最佳 Tx 波束 ID。NXP 文稿的闭环方案使用 IMMW NDP PPDU 交换波束训练信息，并引述 IMMW 前导码提案：前导码灵敏度比 MCS0 数据约好 6 dB，NDP PPDU 比 SU PPDU 约好 6 dB，因此独立的波束管理覆盖可比数据通信约宽 6 dB。

Qualcomm 文稿还重提了模块化波束建立的定义（源自此前的动议 82）：每个训练模块由待扫描的 Tx 扇区数、待扫描的 Rx 扇区数（二者均可为每个天线面板一项的向量）、UL/DL 方向以及新增参数——NDP PPDU 类型（含或不含 TRN 字段的 NDP）——来定义，并允许在一个 IMMW 服务时段（SP）内做多个模块。文稿同时列出术语：波束建立（初始链路建立）、波束跟踪（维持对齐，主要用 BRP）、波束恢复（至少一个方向的 MCS0 PPDU 失败后重建）。

两份文稿均以面向 11bq 规范框架文档（SFD）的 straw poll 收尾。Qualcomm：SP 1，定义可选的毫米波链路独立波束恢复流程，使用预先协商的训练配置，适用于至少一个方向前导码无法解码的情形；SP 2，两种恢复模式（闭环与开环，定义如上）；SP 3，更新后的模块化训练定义。NXP：在 IMMW 链路中定义使用 IMMW NDP PPDU 交换训练信息的波束恢复流程，适用于数据字段无法解码但双向前导码可解码的情形，以及在 IMMW PPDU 的 PHY 前导码中定义请求波束训练的指示。（NXP 的 r4 对其中每项投票给出了措辞略有不同的两个版本，分别标为 SP 与 SP1/SP2。）

## Key technical points (EN)
- **DCN 11-26-2146r1 · TGbq** [document](https://mentor.ieee.org/802.11/documents?is_dcn=2146&is_year=2026) — Discussion on Beam Training. Lin Yang, Henry Chou, Bin Tian, Youhan Kim, Meriam Rezk (Qualcomm); r1 uploaded 1 Dec 2026.
- **DCN 11-26-2230r4 · TGbq** [document](https://mentor.ieee.org/802.11/documents?is_dcn=2230&is_year=2026) — mmWave-link Only Beam Recovery. Rui Cao et al. (NXP); r4 uploaded 30 Nov 2026.
- Closed-loop recovery: both-direction preambles decodable, MCS0 PPDU not decodable in at least one direction. Open-loop recovery: preamble of at least one direction not decodable, pre-agreed start time and pre-negotiated parameters (Qualcomm deck).
- Qualcomm example flow: ICF/ICR, then SLS sweeps by both sides, with the best Tx beam ID fed back in the preamble of training packets; sub-7 GHz-assisted recovery kept as a safety net.
- NXP: IMMW NDP PPDU carries beam-training information in closed-loop recovery; the deck cites about 6 dB preamble-over-MCS0 and about 6 dB NDP-over-SU-PPDU sensitivity advantages from the IMMW preamble proposals.
- Updated modular training definition: Tx sectors and Rx sectors (each possibly a per-panel vector), UL/DL, and NDP PPDU type (with or without TRN); several modules per IMMW SP.

## Key technical points (ZH)
- **DCN 11-26-2146r1 · TGbq** [文档链接](https://mentor.ieee.org/802.11/documents?is_dcn=2146&is_year=2026) — Discussion on Beam Training。Lin Yang、Henry Chou、Bin Tian、Youhan Kim、Meriam Rezk（Qualcomm）；r1 于 2026 年 12 月 1 日上传。
- **DCN 11-26-2230r4 · TGbq** [文档链接](https://mentor.ieee.org/802.11/documents?is_dcn=2230&is_year=2026) — mmWave-link Only Beam Recovery。Rui Cao 等（NXP）；r4 于 2026 年 11 月 30 日上传。
- 闭环恢复：双向前导码可解码，至少一个方向的 MCS0 PPDU 无法解码。开环恢复：至少一个方向的前导码无法解码，使用预约定的起始时间和预协商的参数（Qualcomm 文稿）。
- Qualcomm 示例流程：ICF/ICR，随后双方各做 SLS 扫描，最佳 Tx 波束 ID 经训练包前导码反馈；sub-7 GHz 辅助恢复保留为安全网。
- NXP：闭环恢复中由 IMMW NDP PPDU 携带波束训练信息；文稿引用 IMMW 前导码提案中前导码比 MCS0 约好 6 dB、NDP 比 SU PPDU 约好 6 dB 的灵敏度优势。
- 更新后的模块化训练定义：Tx 扇区数与 Rx 扇区数（均可为按面板的向量）、UL/DL，以及 NDP PPDU 类型（含或不含 TRN）；一个 IMMW SP 内可有多个模块。

## Why it matters / what's new (EN)
These two decks bring a recovery path that stays on the 60 GHz link into the 11bq Specification Framework Document discussion, next to the existing sub-7 GHz-assisted beam establishment. Earlier TGbq material in this KB covers establishment and failure handling: 2026-10-14_ieee-mentor-tgbq-immw-sub7-discovery-timing-beam-establishment-digest, 2026-11-03_ieee-mentor-tgbq-bft-before-roaming-and-cca-in-advance-for-beam-establishment and 2026-11-05_ieee-mentor-tgbq-immw-transmission-failure-handling-narrow-bandwidth-beam-establishment-immw-ltf-digest. The two decks propose a similar two-level split with different details (Qualcomm pre-negotiated open-loop restart, NXP NDP-based closed-loop exchange); both end in straw polls, and neither states a result of those polls.

## Why it matters / what's new (ZH)
这两份文稿把留在 60 GHz 链路上的恢复路径引入 11bq 规范框架文档的讨论，与已有的 sub-7 GHz 辅助波束建立并列。本知识库中较早的 TGbq 材料涉及波束建立与失败处理：2026-10-14_ieee-mentor-tgbq-immw-sub7-discovery-timing-beam-establishment-digest、2026-11-03_ieee-mentor-tgbq-bft-before-roaming-and-cca-in-advance-for-beam-establishment 与 2026-11-05_ieee-mentor-tgbq-immw-transmission-failure-handling-narrow-bandwidth-beam-establishment-immw-ltf-digest。两份文稿提出了类似的两级划分但细节不同（Qualcomm 的预协商开环重启，NXP 基于 NDP 的闭环交换）；两者均以 straw poll 结尾，文中均未给出投票结果。
