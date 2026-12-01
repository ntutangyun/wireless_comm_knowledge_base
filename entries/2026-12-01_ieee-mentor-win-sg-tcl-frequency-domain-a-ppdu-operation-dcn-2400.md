---
id: 2026-12-01_ieee-mentor-win-sg-tcl-frequency-domain-a-ppdu-operation-dcn-2400
date_published: 2026-11-29
date_found: 2026-12-01
technology: wifi
type: ieee-document
title_en: "IEEE 802.11 WIN SG: TCL on frequency-domain A-PPDU operation, negotiation and DL/UL alignment for wideband post-HE STAs (DCN 11-26-2400r0)"
title_zh: "IEEE 802.11 WIN SG：TCL 论频域 A-PPDU 的运行、协商以及面向宽带 post-HE STA 的 DL/UL 对齐（DCN 11-26-2400r0）"
url: "https://mentor.ieee.org/802.11/documents?is_dcn=2400&is_year=2026"
source_quality: full
topics: [WIN, WIN SG, A-PPDU, DSO, DBE, OMP, OFDMA, post-HE]
topic_primary: wifi8-uhr
topics_secondary: [mapc-cosr]
novelty_score: 2
---

## Summary (EN)
DCN 11-26-2400r0, "Discussion on A-PPDU in WIN", is a nine-slide presentation by Jizhu Hu et al. (TCL) to the WIN SG, dated 2026-11-26 in the document and uploaded to Mentor on 29 November 2026 (20:19 ET). The background slide says a non-AP STA operating at 80 MHz or less could take part in 160 MHz and 320 MHz DL and UL OFDMA transmission; that 11bn already has enough support for wider-bandwidth OFDMA, such as DSO and DBE; but that these features only support the same PPDU format for OFDMA. Given backward-compatibility requirements and the expected prevalence of pre-WIN devices in deployed networks, the deck says A-PPDU could be considered to improve spectral efficiency while enabling new features.

The recap slides describe frequency-domain (FD) A-PPDU as multiplexing component PPDUs across frequency segments, using selected combinations of the same or different PHY formats, with the stated objective of improving spectrum utilization when legacy transmissions use only part of a wider channel. The design considerations recapped are subband access (SST extensions or DSO for STAs with limited bandwidth capability or a smaller operating bandwidth, while some configurations with sufficient STA bandwidth need neither), preamble compatibility (L-SIG/L-Length interpretation, symbol timing, SIG/LTF alignment and GI for each PPDU combination), and scheduling and signaling (further work on 80+80 MHz and 80+80+160 MHz TB combinations and aggregate-bandwidth signaling).

For operation and coordination the deck proposes considering FD A-PPDU for wideband-capable non-AP STAs, including together with DBE or DSO; exploring extending OMP request/response exchanges to negotiate an A-PPDU operating mode, or alternatively an Invite/Response frame exchange; and ICF/ICR exchanges to move non-AP STAs to designated subbands before they receive their assigned A-PPDU components. For DL it lists alignment items for post-HE: consistent PPDU formats, unambiguous LENGTH calculation and padding alignment in L-SIG, use of the PHY Version Identifier in U-SIG-1 to identify each component PPDU's PHY version, and consistent PE threshold criteria with aligned PPDU end times. For UL (TB) it lists extending the PHY Version Identifier signaling in the Special User Info field to indicate the TB PPDU format per scheduled post-HE non-AP STA, per-sub-PPDU bandwidth signaling (and whether aggregate bandwidth or the exact bandwidth combination is also designed), RU allocation indicated with reference to the BSS primary channel, and PE duration coordination.

## Summary (ZH)
DCN 11-26-2400r0《Discussion on A-PPDU in WIN》是 TCL 的 Jizhu Hu 等人向 WIN SG 提交的 9 页演示文稿，文档内日期为 2026-11-26，2026 年 11 月 29 日（美东 20:19）上传至 Mentor。背景页指出：工作带宽为 80 MHz 或更小的非 AP STA 可参与 160 MHz 和 320 MHz 的 DL 与 UL OFDMA 传输；11bn 已有 DSO、DBE 等足以支持更宽带宽 OFDMA 的特性；但这些特性只支持 OFDMA 使用相同的 PPDU 格式。考虑到后向兼容要求以及已部署网络中预期大量存在 pre-WIN 设备，文稿称可考虑采用 A-PPDU，在启用新特性的同时提高频谱效率。

回顾页将频域（FD）A-PPDU 描述为：把各分量 PPDU 复用到不同频率段上，使用相同或不同 PHY 格式的选定组合，其所述目标是当 legacy 传输只占用较宽信道的一部分时提高频谱利用率。回顾的设计考虑包括：子带接入（面向带宽能力受限或工作带宽较小 STA 的 SST 扩展或 DSO，而部分 STA 带宽能力充足的配置二者皆不需要）、前导码兼容（针对每种 PPDU 组合需考虑 L-SIG/L-Length 解读、符号定时、SIG/LTF 对齐和 GI），以及调度与信令（80+80 MHz 和 80+80+160 MHz 的 TB 组合及聚合带宽信令仍需进一步工作）。

在运行与协调方面，文稿提议：考虑让具备宽带能力的非 AP STA 使用 FD A-PPDU，包括与 DBE 或 DSO 结合；探索扩展 OMP 请求/响应交互来协商 A-PPDU 运行模式，或改用 Invite/Response 帧交互；并通过 ICF/ICR 交互在非 AP STA 接收其被分配的 A-PPDU 分量之前把它们切换到指定子带。DL 方面列出 post-HE 的对齐事项：统一的 PPDU 格式、L-SIG 中无歧义的 LENGTH 计算与填充对齐、利用 U-SIG-1 中的 PHY Version Identifier 标识各分量 PPDU 的 PHY 版本，以及一致的 PE 门限判决准则和对齐的 PPDU 结束时间。UL（TB）方面列出：扩展 Special User Info 字段中的 PHY Version Identifier 信令以指示每个被调度 post-HE 非 AP STA 的 TB PPDU 格式；各子 PPDU 各自指示带宽（并考虑是否同时设计聚合带宽或精确的带宽组合）；以 BSS 主信道为参照指示 RU 分配；以及 PE 时长的协调。

## Key technical points (EN)
- **DCN 11-26-2400r0 · WIN SG** [document](https://mentor.ieee.org/802.11/documents?is_dcn=2400&is_year=2026) — Discussion on A-PPDU in WIN. Jizhu Hu et al. (TCL); dated 26 Nov 2026, uploaded 29 Nov 2026.
- Stated gap: DSO and DBE in 11bn support wider-bandwidth OFDMA only with the same PPDU format; A-PPDU is raised given backward compatibility and the expected prevalence of pre-WIN devices.
- FD A-PPDU recap: component PPDUs multiplexed over frequency segments with same or different PHY formats; open points include preamble compatibility, puncturing, alignment and signaling overhead, and 80+80 / 80+80+160 MHz TB combinations.
- Operation: A-PPDU mode negotiation via an extended OMP request/response or an Invite/Response exchange; ICF/ICR to switch non-AP STAs to designated subbands.
- DL: unambiguous L-SIG LENGTH and padding alignment, PHY Version Identifier in U-SIG-1 per component PPDU, aligned PE decisions and PPDU end times.
- UL (TB): TB PPDU format indication per STA via the Special User Info field, per-sub-PPDU bandwidth signaling, RU allocation relative to the BSS primary channel, PE coordination.
- Summary slide: FD A-PPDU is presented as a candidate approach for wideband operation in WIN; references list DCNs 22/1416r1, 23/1865r1, 24/0224r2, 24/1244r0, 23/1954r0 and 802.11bn D2.1.

## Key technical points (ZH)
- **DCN 11-26-2400r0 · WIN SG** [文档链接](https://mentor.ieee.org/802.11/documents?is_dcn=2400&is_year=2026) — Discussion on A-PPDU in WIN。Jizhu Hu 等（TCL）；文档日期 2026 年 11 月 26 日，11 月 29 日上传。
- 文稿所述缺口：11bn 的 DSO 与 DBE 对更宽带宽的 OFDMA 仅支持相同 PPDU 格式；考虑到后向兼容和 pre-WIN 设备的预期普及而提出 A-PPDU。
- FD A-PPDU 回顾：各分量 PPDU 以相同或不同 PHY 格式复用到不同频率段；待解决问题包括前导码兼容、打孔、对齐与信令开销，以及 80+80 / 80+80+160 MHz 的 TB 组合。
- 运行：通过扩展的 OMP 请求/响应或 Invite/Response 交互协商 A-PPDU 模式；用 ICF/ICR 把非 AP STA 切换到指定子带。
- DL：L-SIG 中无歧义的 LENGTH 与填充对齐、U-SIG-1 中按分量 PPDU 标识 PHY 版本、对齐的 PE 判决与 PPDU 结束时间。
- UL（TB）：经 Special User Info 字段按 STA 指示 TB PPDU 格式、各子 PPDU 各自带宽信令、以 BSS 主信道为参照的 RU 分配、PE 协调。
- 总结页：FD A-PPDU 被作为 WIN 宽带运行的候选方案；参考文献列出 DCN 22/1416r1、23/1865r1、24/0224r2、24/1244r0、23/1954r0 以及 802.11bn D2.1。

## Why it matters / what's new (EN)
The deck is a discussion contribution that gathers earlier A-PPDU material (the reference list goes back to 2022 documents) into a WIN-targeted list of negotiation, DL alignment and UL signaling items; it contains no draft text and no straw polls. It sits next to the other WIN SG feature submissions in this KB, for example 2026-11-27_ieee-mentor-win-sg-coordinated-multiband-spectrum-channel-leasing-dcn-2401, which carries the same 26 November 2026 document date.

## Why it matters / what's new (ZH)
该文稿是一份讨论性文稿，把此前的 A-PPDU 材料（参考文献可追溯到 2022 年文档）汇集为面向 WIN 的协商、DL 对齐与 UL 信令事项清单；不含草案文本，也无 straw poll。它与本知识库中其他 WIN SG 特性文稿并列，例如文档日期同为 2026 年 11 月 26 日的 2026-11-27_ieee-mentor-win-sg-coordinated-multiband-spectrum-channel-leasing-dcn-2401。
