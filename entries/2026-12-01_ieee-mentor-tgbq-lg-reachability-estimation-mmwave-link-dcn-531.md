---
id: 2026-12-01_ieee-mentor-tgbq-lg-reachability-estimation-mmwave-link-dcn-531
date_published: 2026-11-30
date_found: 2026-12-01
technology: wifi
type: ieee-document
title_en: "IEEE 802.11 TGbq: LG Electronics on estimating mmWave link reachability through the beam establishment procedure, with nine straw polls (DCN 11-26-0531r2)"
title_zh: "IEEE 802.11 TGbq：LG Electronics 论通过波束建立流程估计毫米波链路可达性，附九项 straw poll（DCN 11-26-0531r2）"
url: "https://mentor.ieee.org/802.11/documents?is_dcn=531&is_year=2026"
source_quality: full
topics: [TGbq, 802.11bq, IMMW, mmWave, beam establishment, reachability, sub-7 GHz]
topic_primary: mmwave-bq
topics_secondary: [mlo]
novelty_score: 2
---

## Summary (EN)
DCN 11-26-0531r2, "Reachability Estimation in mmWave Link", is a 19-slide presentation by Insik Jung (LG Electronics) with seven further LG Electronics-listed co-authors, to TGbq. Revision 2 was uploaded on 30 November 2026 (09:56 ET); the slides themselves still carry the placeholder date "2026-xx-xx" and "March 2026". The introduction states that link reachability is an important metric for judging whether reliable communication is possible over a link; that in ad/ay the mmWave beacon frame was used to estimate reachability, which in IMMW "we may not define"; and that earlier contributions (DCN 11-25-2081-03 from OPPO and 11-26-0045-00 from Sanechips) proposed using the beam establishment procedure for this. This deck agrees with that direction and proposes details.

The core proposal is that downlink reachability is estimated from the beam establishment of the AP's TX and the STA's RX: the downlink is called "reachable" if a mmWave PPDU is decodable when both TX and RX beams are aligned, which the deck says may require sweeping TX and RX simultaneously. Uplink reachability is estimated symmetrically from the STA's TX and the AP's RX. The sequence diagrams use a sub-7 GHz link for BE initiation and feedback and NDP PPDUs on the mmWave link. If TX/RX reciprocity is used to simplify beam establishment (AP TX and STA RX only), the deck notes uplink reachability can no longer be estimated, and offers two options: Option 1 adds a mmWave confirmation NDP, signalled by a 1-bit "Reachability confirmation" subfield in the BE initiation or Feedback frame; Option 2 has the STA send feedback on the mmWave link, solicited by a 1-bit "mmWave feedback request" field, with the stated caveat that the AP cannot apply its RX beam to that PPDU, so some STAs could be wrongly judged unreachable, which a recovery procedure (feedback again on sub-7 GHz plus a confirmation PPDU as in Option 1) would address. An appendix slide raises a further issue when quasi-omni reception is used, where a failed AP-TX sweep might still be recoverable if the STA reports "BE fail but reachable".

The deck ends with nine straw polls (results not recorded in the file) on proposed TGbq text, covering: support for a beam establishment procedure sweeping TX and RX simultaneously (mandatory or optional TBD); that reachability should be confirmed before data transmission and through beam establishment; that IMMW STAs may support beam reciprocity and that reciprocity may be used in beam establishment; mechanisms to estimate uplink reachability in a BESP or a broadcast SP for DL beam measurement, and downlink reachability, when reciprocity is used; an AP on a sub-7 GHz link requesting a non-AP IMMW STA to transmit an NDP to confirm uplink reachability (directional TX and RX, with the IMMW AP affiliated with the same MLD as the AP); the same AP announcing an NDP to confirm downlink reachability; and the AP requesting the STA to indicate the beam establishment result over mmWave to confirm uplink reachability.

## Summary (ZH)
DCN 11-26-0531r2《Reachability Estimation in mmWave Link》是 LG Electronics 的 Insik Jung 与另外七位文稿所列的 LG Electronics 共同作者向 TGbq 提交的 19 页演示文稿。第 2 版修订于 2026 年 11 月 30 日（美东 09:56）上传；幻灯片本身仍写着占位日期“2026-xx-xx”和“March 2026”。引言指出：链路可达性是判断链路能否可靠通信的重要指标；在 ad/ay 中以 mmWave 信标帧估计可达性，而在 IMMW 中“可能不会定义”该帧；此前的文稿（OPPO 的 DCN 11-25-2081-03 与 Sanechips 的 11-26-0045-00）提出用波束建立流程来估计。本文稿认同该方向并提出细节。

核心提议是：下行可达性由 AP 发射侧与 STA 接收侧的波束建立来估计——当收发波束对准时 mmWave PPDU 可被解码，即称下行“可达”，文稿称这可能需要同时扫描发射与接收波束。上行可达性则由 STA 发射侧与 AP 接收侧对称地估计。时序图以 sub-7 GHz 链路承载 BE 发起和反馈，以 mmWave 链路上的 NDP PPDU 承载探测。若利用收发互易性简化波束建立（仅做 AP 发射与 STA 接收），文稿指出就无法估计上行可达性，并给出两个选项：选项 1 增加一个 mmWave 确认 NDP，由 BE 发起帧或反馈帧中 1 比特的“Reachability confirmation”子字段指示；选项 2 由 STA 在 mmWave 链路上发送反馈，并由 1 比特的“mmWave feedback request”字段请求，文稿自述的注意点是 AP 无法对该 PPDU 施加接收波束，部分 STA 可能被误判为不可达，可通过恢复流程（在 sub-7 GHz 上再次反馈并如选项 1 请求确认 PPDU）解决。附录页还提出采用准全向接收时的另一问题：AP 发射扫描失败时仍可能恢复，STA 可上报“BE fail but reachable”。

文稿以九项针对 TGbq 拟议文本的 straw poll（文件中未记录结果）结束，内容包括：支持同时扫描发射与接收波束的波束建立流程（强制或可选待定）；数据传输前应确认可达性且应通过波束建立流程确认；IMMW STA 可支持波束互易性，且互易性可用于波束建立流程；在互易性成立时，在 BESP 或为 DL 波束测量而安排的广播 SP 中估计上行可达性、以及估计下行可达性的机制；工作于 sub-7 GHz 链路的 AP 请求非 AP IMMW STA 向 IMMW AP 发送 NDP 以确认上行可达性（收发均为定向，IMMW AP 与该 AP 隶属同一 MLD）；同一 AP 宣告将发送 NDP 以确认下行可达性；以及 AP 请求 STA 经 mmWave 指示波束建立结果以确认上行可达性。

## Key technical points (EN)
- **DCN 11-26-0531r2 · TGbq** [document](https://mentor.ieee.org/802.11/documents?is_dcn=531&is_year=2026) — Reachability Estimation in mmWave Link. Insik Jung (LG Electronics) and co-authors; r2 uploaded 30 Nov 2026.
- Definition used: downlink "reachable" if a mmWave PPDU is decodable when TX and RX beams are aligned; estimated through beam establishment (BE) with simultaneous TX/RX sweep; uplink estimated the same way in the reverse direction.
- With TX/RX reciprocity, uplink reachability cannot be estimated from AP-TX/STA-RX beam establishment alone; Option 1 adds a mmWave confirmation NDP (1-bit "Reachability confirmation" subfield), Option 2 uses mmWave feedback (1-bit "mmWave feedback request") with a sub-7 GHz recovery path for mistaken "unreachable" outcomes.
- Appendix: with quasi-omni reception a failed AP-TX sweep may still be reachable; the STA can notify "BE fail but reachable".
- Nine straw polls on TGbq text: simultaneous TX/RX sweep BE, reachability confirmed before data via BE, beam reciprocity support and use, UL/DL reachability estimation mechanisms, and sub-7 GHz-triggered NDP or result-indication requests.
- Cited predecessors: 11-25-2081-03 (OPPO), 11-26-0045-00 (Sanechips).

## Key technical points (ZH)
- **DCN 11-26-0531r2 · TGbq** [文档链接](https://mentor.ieee.org/802.11/documents?is_dcn=531&is_year=2026) — Reachability Estimation in mmWave Link。Insik Jung（LG Electronics）等；r2 于 2026 年 11 月 30 日上传。
- 采用的定义：收发波束对准时 mmWave PPDU 可解码即下行“可达”；通过同时扫描收发波束的波束建立（BE）估计；上行以反方向同样方式估计。
- 利用收发互易性时，仅凭 AP 发射/STA 接收的波束建立无法估计上行可达性；选项 1 增加 mmWave 确认 NDP（1 比特“Reachability confirmation”子字段），选项 2 采用 mmWave 反馈（1 比特“mmWave feedback request”），并以 sub-7 GHz 恢复路径应对误判为“不可达”的情形。
- 附录：采用准全向接收时，AP 发射扫描失败仍可能可达；STA 可通知“BE fail but reachable”。
- 九项针对 TGbq 文本的 straw poll：同时收发扫描的 BE、数据传输前经 BE 确认可达性、波束互易性的支持与使用、上/下行可达性估计机制，以及由 sub-7 GHz 触发的 NDP 或结果指示请求。
- 引用的前序文稿：11-25-2081-03（OPPO）、11-26-0045-00（Sanechips）。

## Why it matters / what's new (EN)
The deck builds on beam establishment work already tracked in this KB (for example 2026-10-14_ieee-mentor-tgbq-immw-sub7-discovery-timing-beam-establishment-digest and 2026-11-03_ieee-mentor-tgbq-bft-before-roaming-and-cca-in-advance-for-beam-establishment) and focuses on one question the document itself frames: how to judge reachability without a mmWave beacon. It is a presentation with straw polls, not draft text, and the document gives no simulation or measurement results.

## Why it matters / what's new (ZH)
该文稿建立在本知识库已跟踪的波束建立工作之上（例如 2026-10-14_ieee-mentor-tgbq-immw-sub7-discovery-timing-beam-establishment-digest 与 2026-11-03_ieee-mentor-tgbq-bft-before-roaming-and-cca-in-advance-for-beam-establishment），聚焦文稿自身提出的一个问题：在没有 mmWave 信标的情况下如何判断可达性。它是带 straw poll 的演示文稿而非草案文本，文档中没有仿真或实测结果。
