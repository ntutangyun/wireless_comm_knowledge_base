---
id: 2026-12-16_fcc-uwb-nprm-comments-uwb-alliance-requests-et-docket-26-245
date_published: 2026-12-02
date_found: 2026-12-16
type: industry-news
technology: uwb
title_en: "FCC UWB NPRM comment round (ET Docket 26-245): UWB Alliance asks for a 50 MHz minimum bandwidth and a 10 dB higher indoor limit; Wi-Fi Alliance urges caution"
title_zh: "FCC UWB NPRM 意见征询轮（ET Docket 26-245）：UWB Alliance 提出 50 MHz 最小带宽与室内限值提高 10 dB，Wi-Fi Alliance 呼吁审慎"
url: "https://uwballiance.org/wp-content/uploads/2026/12/UWBA-FCC-Comments-ET-26-245-Dec-2-2026-SIGNED.pdf"
source_quality: full
topics: [FCC, Part-15, UWB, regulatory, spectrum-policy, NPRM, ET Docket 26-245, UWB Alliance, minimum bandwidth, 10-second rule]
topic_primary: uwb-ranging
topics_secondary: [uwb-radar, uwb-fi-ra]
novelty_score: 3
---

## Summary (EN)
The comment deadline in the FCC's UWB Part 15 rulemaking (ET Docket 26-245) was 2 December 2026, and the docket's public filing list now shows the first round of positions. This entry reads one primary document in full, the comments of the Ultra Wide Band Alliance, and adds the filer list from the FCC's public ECFS interface and a trade-press account of other filers' positions. The earlier KB entries cover the proposal itself (2026-09-14, 2026-10-12) and the Federal Register dates (2026-11-05).

The UWB Alliance's comments (13 pages) support the NPRM and ask the Commission to: remove the "at any point in time" wording from the UWB transmitter definition; drop the 500 MHz minimum instantaneous bandwidth and adopt "a substantially lower minimum bandwidth threshold, such as 50 MHz"; consider an indoor emission-limit increase "such as 10 dB"; eliminate the Section 15.519(a)(1) rule that a system must stop transmitting within ten seconds unless an acknowledgement is received; permit fixed outdoor installations under Section 15.519 using the definition in Appendix B of the joint petition; and remove restrictions on UWB in toys.

Per the ECFS filing list (queried 16 December 2026), comments were also filed on or around 2 December by, among others, Apple, Qualcomm, Cisco, the Wi-Fi Alliance, NTIA, CTIA, the Consumer Technology Association, Skyworks, SPARK Microsystems, the GPS Innovation Alliance, a joint filing by the Alliance for Automotive Innovation, the Car Connectivity Consortium, the FiRa Consortium, PI/omlox and the UWB Alliance, and several sensing and drone-related filers. Communications Daily (4 December 2026, partly paywalled) reports that the Wi-Fi Alliance wants any loosened UWB definition to carry "appropriate protections" for incumbent users, and that NTIA supports the FCC's proposals. This entry did not read those filings themselves, because the FCC document server returned HTTP 403.

## Summary (ZH)
FCC UWB Part 15 修订程序（ET Docket 26-245）的意见提交截止日为 2026 年 12 月 2 日，该案卷的公开文件列表已显示第一轮各方立场。本条目完整阅读了一份一手文件，即 Ultra Wide Band Alliance 的意见书，并补充了 FCC 公开 ECFS 接口中的提交方名单，以及贸易媒体对其他提交方立场的报道。此前的知识库条目已分别涵盖提案本身（2026-09-14、2026-10-12）和联邦公报日期（2026-11-05）。

UWB Alliance 的意见书（共 13 页）支持该 NPRM，并请求 FCC：删除 UWB 发射机定义中的“at any point in time”表述；取消 500 MHz 的最小瞬时带宽要求，改用“substantially lower minimum bandwidth threshold, such as 50 MHz”；考虑将室内发射限值提高“such as 10 dB”；取消第 15.519(a)(1) 条中“除非收到确认，否则 10 秒内必须停止发射”的规定；按联合请愿书附录 B 的定义，允许在第 15.519 条下设置固定室外设备；并取消对玩具中使用 UWB 的限制。

根据 ECFS 提交列表（2026 年 12 月 16 日查询），12 月 2 日前后提交意见的还包括 Apple、Qualcomm、Cisco、Wi-Fi Alliance、NTIA、CTIA、消费技术协会（CTA）、Skyworks、SPARK Microsystems、GPS Innovation Alliance、汽车创新联盟、Car Connectivity Consortium、FiRa Consortium、PI/omlox 与 UWB Alliance 的联合提交，以及若干感知与无人机相关提交方。Communications Daily（2026 年 12 月 4 日，部分内容需付费）报道，Wi-Fi Alliance 希望任何放宽的 UWB 定义都配有对在位用户的“appropriate protections”，NTIA 则支持 FCC 的提议。由于 FCC 文档服务器返回 HTTP 403，本条目未阅读这些提交文件本身。

## Key technical points (EN)
- **Minimum bandwidth:** The UWB Alliance argues that at the same PSD limit a narrower signal radiates less total power. Its worked example under the current indoor limit of -41.3 dBm/MHz EIRP: about -14.3 dBm total EIRP for a 500 MHz signal versus about -24.3 dBm for a 50 MHz signal, i.e. 10 dB less. It gives 50 MHz as "the smallest that can be supported without having to modify the existing measurement techniques".
- **Trade-offs stated by the Alliance:** narrower-bandwidth implementations "generally provide reduced ranging accuracy, diminished immunity to interference, increased sensitivity to multipath propagation and signal fading, and lower overall link robustness"; as many as ten independent 50 MHz channels could fit within the spectrum of one 500 MHz channel.
- **Indoor limit:** the Alliance cites building entry loss, as used in the Commission's 6 GHz proceeding, as grounds for an increase "such as 10 dB", and names integration of UWB into Wi-Fi access points as an enabled application.
- **10-second rule and transmitter definition:** the Alliance describes intermittent, asynchronous, broadcast and sensing modes that do not depend on receiver acknowledgements, and says compliance should be judged on normal operational behavior rather than purpose-built test configurations.
- **Fixed outdoor and toys:** fixed outdoor use under Section 15.519 would use the protection mechanisms developed with NTIA (per the Alliance); the toy restriction is argued to be unnecessary because the emission limits, not the host product, set the interference profile.
- **Other positions reported by Communications Daily:** Wi-Fi Alliance wants interference studies and test methods for each waveform and warns that dropping the requirement to meet bandwidth limits at all times could let narrowband bursts interfere with Wi-Fi and Bluetooth; Skyworks wants the ten-second rule removed and higher emission limits for fixed indoor infrastructure; VitalThings asks for a sensing device category for respiration and heartbeat; Kontur wants stepped frequency modulation included in the UWB definition. (Not independently verified: the filings themselves returned HTTP 403.)
- **Timeline:** reply comments are due 4 January 2027 (Federal Register notice of 2 November 2026). The ECFS list showed one reply comment (AERPAW) dated 11 December 2026.

## Key technical points (ZH)
- **最小带宽：** UWB Alliance 认为在相同 PSD 限值下，信号带宽越窄，总辐射功率越低。其在现行室内限值 -41.3 dBm/MHz EIRP 下的算例为：500 MHz 信号总 EIRP 约 -14.3 dBm，50 MHz 信号约 -24.3 dBm，即低 10 dB。其称 50 MHz 是“无需修改现有测量技术即可支持的最小值”。
- **该联盟自述的取舍：** 窄带实现“通常测距精度较低、抗干扰能力减弱、对多径与衰落更敏感、整体链路鲁棒性更低”；在一个 500 MHz 信道所占频谱内最多可容纳十个独立的 50 MHz 信道。
- **室内限值：** 该联盟援引 FCC 在 6 GHz 程序中采用的建筑穿透损耗，作为提高“约 10 dB”的依据，并提到将 UWB 集成到 Wi-Fi 接入点这一应用。
- **10 秒规则与发射机定义：** 该联盟称，间歇、异步、广播和感知等工作方式并不依赖接收方确认，合规应基于设备的正常运行行为，而不是专门构造的测试配置。
- **固定室外与玩具：** 据该联盟，固定室外使用将沿用与 NTIA 协商形成的保护机制；其认为玩具限制没有必要，因为决定干扰特征的是发射限值，而不是宿主产品类别。
- **Communications Daily 报道的其他立场：** Wi-Fi Alliance 希望针对每种波形开展干扰研究并制定测试方法，并警告取消“任何时刻均满足带宽限制”的要求可能让窄带突发能量干扰 Wi-Fi 和蓝牙；Skyworks 希望取消 10 秒规则并提高固定室内基础设施的发射限值；VitalThings 请求增设用于呼吸与心跳检测的感知设备类别；Kontur 希望把步进频率调制纳入 UWB 定义。（未经独立核实：相关提交文件本身返回 HTTP 403。）
- **时间表：** 回复意见截止日为 2027 年 1 月 4 日（2026 年 11 月 2 日联邦公报通知）。ECFS 列表显示已有一份回复意见（AERPAW），日期为 2026 年 12 月 11 日。

## Why it matters / what's new (EN)
The KB so far holds the FCC proposal and its procedural dates; this is the first entry on what interested parties asked for in response. The UWB Alliance filing is one stakeholder's position, not the Commission's decision, and it quantifies its own bandwidth and power argument only through the single worked example above. Positions of the other filers are known here only from the filer list and one partly paywalled trade-press summary. The next checkpoint is the reply-comment deadline of 4 January 2027. The 2026-12-15 Pozyx overview (2026-12-15_pozyx-state-of-uwb-going-into-2027-regulation-spectrum-certification) gives the wider regulatory context.

## Why it matters / what's new (ZH)
知识库此前只有 FCC 提案及其程序性日期；本条目是首个关于各利益相关方如何回应的条目。UWB Alliance 的文件只是一方立场，并非 FCC 的决定，其带宽与功率论证也仅通过上述单一算例量化。其他提交方的立场目前仅来自提交方名单和一篇部分付费的贸易媒体摘要。下一个节点是 2027 年 1 月 4 日的回复意见截止日。更广泛的监管背景见 2026-12-15 的 Pozyx 概览条目（2026-12-15_pozyx-state-of-uwb-going-into-2027-regulation-spectrum-certification）。

## Images
None.
