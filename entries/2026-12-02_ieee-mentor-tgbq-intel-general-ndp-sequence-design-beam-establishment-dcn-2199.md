---
id: 2026-12-02_ieee-mentor-tgbq-intel-general-ndp-sequence-design-beam-establishment-dcn-2199
date_published: 2026-12-01
date_found: 2026-12-02
technology: wifi
type: ieee-document
title_en: "IEEE 802.11 TGbq: Intel's general NDP sequence design for 2-D beam establishment, one repeated Tx sweep with extra NDPs whether or not timing uncertainty exists (DCN 11-26-2199r1)"
title_zh: "IEEE 802.11 TGbq：Intel 的 2-D 波束建立通用 NDP 序列设计——无论有无定时不确定性，均重复发送 Tx 扫描并附加额外 NDP（DCN 11-26-2199r1）"
url: "https://mentor.ieee.org/802.11/documents?is_dcn=2199&is_year=2026"
source_quality: full
topics: [TGbq, 802.11bq, IMMW, mmWave, beam establishment, NDP, SBIFS, LBIFS, timing uncertainty]
topic_primary: mmwave-bq
topics_secondary: []
novelty_score: 2
---

## Summary (EN)
DCN 11-26-2199r1, "General NDP Sequence Design for Beam Establishment", is an 11-slide presentation by Juan Fang (Intel) to TGbq; the slides are dated 2026-11-30 and revision 1 was uploaded on 1 December 2026 (10:14 ET). The introduction says 802.11bq "has agreed" (citing the TGbq compendium of motions, 11-25/2163) that the transmitter sends extra NDPs, in addition to the M x N NDPs, to address the timing-uncertainty (TU) effect, and that this contribution generalises the design into a single NDP sequence framework that works with or without TU. The same NDP sequence is used in both cases; the only difference is the number of additional NDPs transmitted.

The deck builds on a 2-D beam-establishment picture with no TRN field: the transmitter sends M training NDPs per Tx-SLS and repeats the Tx-SLS while the receiver sweeps its N Rx sectors, with a BE request/response and a BE reference/start time exchanged over sub-7 GHz before the IMMW sweep. In the recap case with timing uncertainty, the receiver may miss one NDP within each Rx sector because its sector boundary is misaligned by the TU; the transmitter therefore repeats the Tx-SLS with L extra NDPs, and the receiver starts its scheduled Rx sweep no earlier than the reference time plus an offset and stays on each Rx sector for one extra NDP time. The slide's stated take-away is that if the Rx SLS sequence lies fully within the repeated Tx SLS, the timing uncertainty is resolved.

The new point is that even with no timing uncertainty the receiver may miss one NDP after each Rx sector because of its own inter-sector interval for panel or sector switching (LBIFS, stated as TBD); a simple fix shown is one more NDP, with LBIFS = T_NDP + 2 x SBIFS. The proposed general design has the transmitter always send the same repeated sequence with a fixed inter-NDP gap (SBIFS or LBIFS). Extra NDPs then cover (1) the receiver's panel sweeping (LBIFS), (2.1) timing uncertainty when TU is no more than T_NDP + SBIFS, and (2.2) timing uncertainty when TU is larger than T_NDP + SBIFS. The listed advantages are that the transmitter sends the same sequence in both cases, the receiver is free to choose the LBIFS duration and placement with no LBIFS information signalled to the transmitter, and a single procedure with a negotiated number of additional NDPs serves both TU and non-TU scenarios.

The last slide is a straw poll: whether to define in 802.11bq a general scheme for 2-D beam establishment (changing the Tx beam first) using training NDPs without TRN, in which the transmitter sends the training NDPs in order, starting at the scheduled start time (if initial channel access succeeds), through each Tx panel, with predefined fixed intervals (for example SBIFS and LBIFS) between consecutive NDPs, plus L extra NDPs per Tx panel whose value is determined during beam-establishment negotiation. The Tx/Rx sector and panel information is exchanged by negotiation, with the format TBD (for example a vector of sector counts per panel).

## Summary (ZH)
DCN 11-26-2199r1《General NDP Sequence Design for Beam Establishment》是 Intel 的 Juan Fang 向 TGbq 提交的 11 页演示文稿；幻灯片日期为 2026-11-30，第 1 版于 2026 年 12 月 1 日（美东 10:14）上传。引言称 802.11bq“已同意”（引用 TGbq 动议汇编 11-25/2163）发射端在 M x N 个 NDP 之外发送额外 NDP，以应对定时不确定性（TU）效应，而本文将该设计推广为一个无论有无 TU 都适用的统一 NDP 序列框架。两种情形使用同一 NDP 序列，唯一区别是额外发送的 NDP 数量。

文稿以不含 TRN 字段的 2-D 波束建立为基础：发射端每次 Tx-SLS 发送 M 个训练 NDP，并在接收端扫描其 N 个 Rx 扇区期间重复 Tx-SLS；IMMW 扫描之前，BE 请求/响应与 BE 参考/起始时间经 sub-7 GHz 交换。在有定时不确定性的回顾情形中，接收端可能因其扇区边界被 TU 错位而在每个 Rx 扇区内漏掉一个 NDP；因此发射端重复 Tx-SLS 并附加 L 个额外 NDP，接收端不早于参考时间加某一偏移开始其预定的 Rx 扫描，并在每个 Rx 扇区上多停留一个 NDP 的时间。该页给出的结论是：只要 Rx SLS 序列完全落在重复的 Tx SLS 之内，定时不确定性即得到解决。

新增的要点是：即使没有定时不确定性，接收端也可能因面板或扇区切换所需的自身扇区间间隔（LBIFS，文中标为 TBD）而在每个 Rx 扇区之后漏掉一个 NDP；文中给出的简单办法是多发一个 NDP，LBIFS = T_NDP + 2 x SBIFS。所提的通用设计让发射端始终发送相同的重复序列，NDP 之间使用固定间隔（SBIFS 或 LBIFS）。额外 NDP 依次用于：(1) 接收端面板扫描（LBIFS）；(2.1) TU 不超过 T_NDP + SBIFS 时的定时不确定性；(2.2) TU 大于 T_NDP + SBIFS 时的定时不确定性。文中列出的优点是：两种情形下发射端发送相同序列；接收端可自由选择 LBIFS 的时长和位置，无需向发射端告知任何 LBIFS 信息；以及用一个带协商的额外 NDP 数量的统一流程覆盖 TU 与非 TU 场景。

最后一页是 straw poll：是否在 802.11bq 中为使用不含 TRN 的训练 NDP 的 2-D 波束建立（先变 Tx 波束）定义该通用方案——发射端自预定起始时间起（若初始信道接入成功）依次经每个 Tx 面板发送训练 NDP，连续 NDP 之间使用预定义的固定间隔（例如 SBIFS 与 LBIFS），并为每个 Tx 面板附加 L 个额外 NDP，L 在波束建立协商期间确定。Tx/Rx 扇区与面板信息经协商交换，格式待定（例如每个面板的扇区数向量）。

## Key technical points (EN)
- **DCN 11-26-2199r1 · TGbq** [document](https://mentor.ieee.org/802.11/documents?is_dcn=2199&is_year=2026) — General NDP Sequence Design for Beam Establishment. Juan Fang (Intel); r1 uploaded 1 Dec 2026.
- One NDP sequence for both cases: the transmitter repeats the Tx-SLS with a fixed inter-NDP gap (SBIFS or LBIFS); only the number of additional NDPs differs.
- Receiver-side miss: even without timing uncertainty one NDP can be missed after each Rx sector because of the receiver's LBIFS (TBD); simple fix shown is one extra NDP, LBIFS = T_NDP + 2 x SBIFS.
- Extra NDPs cover receiver panel sweeping, and timing uncertainty split at TU = T_NDP + SBIFS (cases 2.1 and 2.2).
- Stated advantages: same transmit sequence in both cases; receiver chooses LBIFS duration and placement without signalling it; a single negotiated procedure.
- Straw poll: define this scheme in 802.11bq for 2-D beam establishment (Tx beam first) using NDPs without TRN, with L extra NDPs per Tx panel set in negotiation.

## Key technical points (ZH)
- **DCN 11-26-2199r1 · TGbq** [文档链接](https://mentor.ieee.org/802.11/documents?is_dcn=2199&is_year=2026) — General NDP Sequence Design for Beam Establishment。Juan Fang（Intel）；r1 于 2026 年 12 月 1 日上传。
- 两种情形共用一个 NDP 序列：发射端以固定的 NDP 间隔（SBIFS 或 LBIFS）重复 Tx-SLS；区别仅在于额外 NDP 的数量。
- 接收端漏收：即使没有定时不确定性，接收端的 LBIFS（待定）也会使每个 Rx 扇区之后可能漏掉一个 NDP；文中给出的简单办法是多发一个 NDP，LBIFS = T_NDP + 2 x SBIFS。
- 额外 NDP 用于覆盖接收端面板扫描，以及以 TU = T_NDP + SBIFS 为界的定时不确定性（情形 2.1 与 2.2）。
- 文中所述优点：两种情形下发送序列相同；接收端可选择 LBIFS 的时长与位置且无需通知；单一的协商流程。
- Straw poll：在 802.11bq 中为使用不含 TRN 的 NDP 的 2-D 波束建立（先变 Tx 波束）定义该方案，每个 Tx 面板的 L 个额外 NDP 在协商中确定。

## Why it matters / what's new (EN)
The deck extends an already-agreed element of the 11bq beam-establishment design (extra NDPs for timing uncertainty) to also cover the receiver's own sector- and panel-switching time, and proposes folding both into one sequence. Earlier TGbq material on beam establishment in this KB includes 2026-10-14_ieee-mentor-tgbq-immw-sub7-discovery-timing-beam-establishment-digest and 2026-11-03_ieee-mentor-tgbq-bft-before-roaming-and-cca-in-advance-for-beam-establishment; the same-day beam-recovery decks are in 2026-12-02_ieee-mentor-tgbq-qualcomm-nxp-mmwave-standalone-beam-recovery-immw-dcn-2146-2230. The straw poll's outcome is not stated in the document.

## Why it matters / what's new (ZH)
该文稿把 11bq 波束建立设计中已达成一致的部分（为定时不确定性发送额外 NDP）扩展到同时覆盖接收端自身的扇区与面板切换时间，并提议把两者合并为一个序列。本知识库中较早的 TGbq 波束建立材料有 2026-10-14_ieee-mentor-tgbq-immw-sub7-discovery-timing-beam-establishment-digest 与 2026-11-03_ieee-mentor-tgbq-bft-before-roaming-and-cca-in-advance-for-beam-establishment；同日的波束恢复文稿见 2026-12-02_ieee-mentor-tgbq-qualcomm-nxp-mmwave-standalone-beam-recovery-immw-dcn-2146-2230。文档未说明 straw poll 的结果。
