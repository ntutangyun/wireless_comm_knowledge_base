---
id: 2026-12-01_ieee-mentor-win-sg-interdigital-scalable-numerology-adaptable-phy-dcn-2123
date_published: 2026-11-30
date_found: 2026-12-01
technology: wifi
type: ieee-document
title_en: "IEEE 802.11 WIN SG: InterDigital on scalable OFDM numerology for an adaptable PHY (DCN 11-26-2123r1)"
title_zh: "IEEE 802.11 WIN SG：InterDigital 提出可伸缩 OFDM 参数集以实现自适应 PHY（DCN 11-26-2123r1）"
url: "https://mentor.ieee.org/802.11/documents?is_dcn=2123&is_year=2026"
source_quality: full
topics: [WIN, WIN SG, OFDM numerology, PHY, post-802.11bn]
topic_primary: wifi8-uhr
topics_secondary: [rtwt-latency]
novelty_score: 3
---

## Summary (EN)
DCN 11-26-2123r1, "Scalable Numerology for Adaptable PHY", is an 11-slide presentation by Mahmoud Kamel (InterDigital) to the WIN SG (WLAN Intelligent Networking study group, per the WIN CSD proposal title 11-26/1806). Revision 1 was uploaded on 30 November 2026 (11:08 ET); the slide deck itself carries the date 2026-10-29 and "November 2026". Its abstract says it shares thoughts on "Scalable Numerology" for the next generation of WLANs: how it enables PHY adaptability, use cases, and alignment with WIN objectives.

The deck first tabulates the OFDM numerologies already defined across amendments: HT/VHT with 312.5 kHz subcarrier spacing, NGV with 156.25 kHz, HE/EHT/UHR with 78.125 kHz and S1G with 31.25 kHz. It notes that HE, EHT and UHR PPDUs already mix two numerologies (the older one in the legacy preamble for backward compatibility, the newer one for STF, LTF, Data and PE). Its proposal is that one or more extra numerologies can be defined in addition to the existing ones, indexed by an integer n with all attributes defined in terms of the index. The example table lists n = 1 to 5 with subcarrier spacings of 625, 312.5, 156.25, 78.125 and 39.0625 kHz.

The motivation slide states that WIN is "promising to be the first intelligent generation" and that adaptability is a crucial element of intelligence, and that the existing numerologies alone may be difficult to fit to the diverse and stringent requirements of the WIN use cases. Three use cases are given: wide-area coverage with long outdoor delay spread (n = 5, 39.06 kHz, symbols of 27.2 to 32 microseconds; the cyclic prefix of 6.4 microseconds is eight times the n = 2 guard interval at the same 1/4 ratio); low latency for XR and industrial control (n = 1, 625 kHz); and high mobility with large Doppler (625 kHz at n = 1 is eight times 78.125 kHz at n = 4, which the slide says cuts Doppler and CFO eight-fold and suppresses ICI). A worked example sends a 50-byte (400-bit) payload at 80 MHz, MCS 6, one spatial stream, in a single symbol: the Data part lasts 13.6, 14.4 or 16 microseconds at the HE/EHT numerology (N_SD = 980), 3.6 or 4 microseconds at the VHT numerology (N_SD = 234), and 1.8, 2 or 2.4 microseconds with N_SD = 108 on the third configuration shown.

The alignment slide lists latency and jitter, reliability and worst-case throughput, spectral and power efficiency (CP and pilot overhead scaled to the channel) and backward compatibility (existing numerologies retained unchanged). The way-forward slide proposes: agree in principle that scalable PHY numerology is in scope for the next generation; define the candidate set of numerology indices; evaluate CP, pilot and tone-plan design per index including coexistence impact; evaluate the signalling overhead; and bring simulation results and follow-up contributions to later meetings. The reference list cites 802.11REVmf D3.1, 802.11bn D2.1 and eleven January-March 2026 documents on next-generation WLAN.

## Summary (ZH)
DCN 11-26-2123r1《Scalable Numerology for Adaptable PHY》是 InterDigital 的 Mahmoud Kamel 向 WIN SG（WLAN Intelligent Networking 研究组，依 WIN CSD 提案 11-26/1806 的标题）提交的 11 页演示文稿。第 1 版修订于 2026 年 11 月 30 日（美东 11:08）上传；幻灯片本身标注日期为 2026-10-29 和“November 2026”。其摘要称，文稿分享对下一代 WLAN“可伸缩参数集（Scalable Numerology）”的看法：它如何使 PHY 具备适应性、使用场景，以及与 WIN 目标的对应关系。

文稿先列出各修订版中已定义的 OFDM 参数集：HT/VHT 子载波间隔 312.5 kHz，NGV 为 156.25 kHz，HE/EHT/UHR 为 78.125 kHz，S1G 为 31.25 kHz。并指出 HE、EHT 和 UHR 的 PPDU 已混用两套参数集（旧参数集用于 legacy 前导码以保证后向兼容，新参数集用于 STF、LTF、Data 和 PE）。其提议是：在现有参数集之外可再定义一套或多套参数集，用整数索引 n 编号，并以该索引表达全部属性。示例表列出 n = 1 至 5，对应子载波间隔 625、312.5、156.25、78.125 和 39.0625 kHz。

动机页称 WIN 有望成为“第一个智能化的世代”，适应性是智能的关键要素，仅使用现有参数集可能难以满足 WIN 各用例多样且严苛的需求。文稿给出三类用例：广域覆盖、室外时延扩展长（n = 5，39.06 kHz，符号长 27.2 至 32 微秒；6.4 微秒的循环前缀是同为 1/4 比例下 n = 2 保护间隔的 8 倍）；XR 与工业控制的低时延（n = 1，625 kHz）；以及大多普勒的高移动性（n = 1 的 625 kHz 是 n = 4 的 78.125 kHz 的 8 倍，幻灯片称这使多普勒和 CFO 降低为八分之一并抑制 ICI）。一个算例在 80 MHz、MCS 6、单空间流下以单个符号发送 50 字节（400 比特）负载：HE/EHT 参数集（N_SD = 980）的 Data 部分为 13.6、14.4 或 16 微秒，VHT 参数集（N_SD = 234）为 3.6 或 4 微秒，所示第三种配置（N_SD = 108）为 1.8、2 或 2.4 微秒。

对齐页列出时延与抖动、可靠性与最差吞吐、频谱与功率效率（CP 与导频开销随信道缩放）以及后向兼容（现有参数集保持不变）。后续步骤页提出：原则上同意可伸缩 PHY 参数集属于下一代的范围；定义候选的参数集索引集合；逐索引评估 CP、导频和音调方案设计（含共存影响）；评估信令开销；并在后续会议带来仿真结果和跟进文稿。参考文献列出 802.11REVmf D3.1、802.11bn D2.1 以及 2026 年 1 至 3 月的 11 份下一代 WLAN 文稿。

## Key technical points (EN)
- **DCN 11-26-2123r1 · WIN SG** [document](https://mentor.ieee.org/802.11/documents?is_dcn=2123&is_year=2026) — Scalable Numerology for Adaptable PHY. Mahmoud Kamel (InterDigital); r1 uploaded 30 Nov 2026.
- Existing numerologies tabulated: HT/VHT 312.5 kHz, NGV 156.25 kHz, HE/EHT/UHR 78.125 kHz, S1G 31.25 kHz; HE/EHT/UHR PPDUs already combine an old and a new numerology.
- Proposal: add one or more numerologies indexed by n, all attributes expressed through the index; example n = 1 to 5 spans 625 to 39.0625 kHz.
- Use cases named: wide-area coverage (larger n, longer CP), low latency such as XR and industrial control (smaller n, shorter symbols), high mobility (wider spacing against Doppler).
- Worked example (50-byte payload, 80 MHz, MCS 6, 1 SS): Data part of 13.6 to 16 microseconds at the HE/EHT numerology versus 1.8 to 2.4 microseconds on the shortest configuration shown.
- Next steps requested: agree in principle on scope, define candidate indices, evaluate CP / pilot / tone plan, coexistence and signalling overhead; existing numerologies retained unchanged.

## Key technical points (ZH)
- **DCN 11-26-2123r1 · WIN SG** [文档链接](https://mentor.ieee.org/802.11/documents?is_dcn=2123&is_year=2026) — Scalable Numerology for Adaptable PHY。Mahmoud Kamel（InterDigital）；r1 于 2026 年 11 月 30 日上传。
- 列出现有参数集：HT/VHT 312.5 kHz、NGV 156.25 kHz、HE/EHT/UHR 78.125 kHz、S1G 31.25 kHz；HE/EHT/UHR 的 PPDU 已同时使用旧、新两套参数集。
- 提议：在现有之外增加一套或多套按索引 n 编号的参数集，所有属性由索引表达；示例 n = 1 至 5 覆盖 625 至 39.0625 kHz。
- 点名的用例：广域覆盖（n 较大、CP 较长）、XR 与工业控制等低时延（n 较小、符号较短）、高移动性（子载波间隔更宽以应对多普勒）。
- 算例（50 字节负载、80 MHz、MCS 6、1 个空间流）：HE/EHT 参数集下 Data 部分为 13.6 至 16 微秒，所示最短配置为 1.8 至 2.4 微秒。
- 请求的后续步骤：原则上同意范围、定义候选索引、评估 CP / 导频 / 音调方案、共存与信令开销；现有参数集保持不变。

## Why it matters / what's new (EN)
The deck is a WIN SG technical contribution rather than a draft-text change: it asks the group to agree in principle that scalable PHY numerology is in scope and leaves the candidate index set, CP and pilot design and signalling overhead to later work. It was among the technical submissions listed in the WIN SG November-December teleconference minutes (DCN 11-26-2410r0), where the record shows no Q&A on it. Other WIN SG contributions already in this KB include 2026-11-27_ieee-mentor-win-sg-quectel-predictable-latency-directions-dcn-2074 (presented in the same teleconference) and 2026-11-27_ieee-mentor-win-sg-coordinated-multiband-spectrum-channel-leasing-dcn-2401; this one concerns the PHY numerology axis.

## Why it matters / what's new (ZH)
该文稿是一份 WIN SG 技术文稿，而非草案文本修改：它请求小组原则上同意可伸缩 PHY 参数集属于范围，而将候选索引集合、CP 与导频设计以及信令开销留待后续工作。它列在 WIN SG 11–12 月电话会议纪要（DCN 11-26-2410r0）的技术文稿清单中，纪要记录其无问答。本知识库中其他 WIN SG 文稿有 2026-11-27_ieee-mentor-win-sg-quectel-predictable-latency-directions-dcn-2074（在同一次电话会议上宣讲）和 2026-11-27_ieee-mentor-win-sg-coordinated-multiband-spectrum-channel-leasing-dcn-2401；本篇则涉及 PHY 参数集这一维度。
