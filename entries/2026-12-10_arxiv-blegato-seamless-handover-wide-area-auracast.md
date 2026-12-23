---
id: 2026-12-10_arxiv-blegato-seamless-handover-wide-area-auracast
date_published: 2026-12-08
date_found: 2026-12-10
type: academic-paper
technology: bluetooth
title_en: "B-LEgato: Seamless Handover for Wide-Area Auracast"
title_zh: "B-LEgato：面向广域 Auracast 的无缝切换"
url: "https://arxiv.org/abs/2612.13668"
source_quality: full
topics: [Auracast, LE-Audio, broadcast-audio, handover, periodic-advertising, BIG, control-subevent, time-synchronization, assistive-listening, nRF54L15]
topic_primary: bt-le-audio
topics_secondary: [bt-le]
novelty_score: 4
cover: "https://arxiv.org/html/2612.13668v1/Figures/floorplan_iiot_clean.png"
cover_kind: figure
---

## Summary (EN)

The paper (IDLab, Ghent University - imec, Belgium; marked "under submission" on arXiv; its HTML rendering carries ACM template metadata naming "The 25th Annual International Conference on Mobile Systems, Applications and Services; June 21-25, 2027; Ho Chi Minh City, Vietnam", with a placeholder DOI) addresses a gap in Auracast broadcast audio for large venues such as airports, stations and theaters. A single broadcaster cannot cover a large venue, and the standard defines no handover: a listener moving between broadcasters has to rejoin the broadcast, interrupting the audio, and a listener playing personal audio cannot be sure to catch an announcement from its first frame.

B-LEgato is a wide-area Auracast system in which neighbouring broadcasters carrying the same audio are time-synchronised and given different access addresses. A receiver can then switch broadcasters by changing radio parameters (access address and CRC initialisation value) without resynchronising to the broadcast. A new control PDU, carried in the BIG control subevent, distributes the neighbours' parameters; receivers sample neighbours' RSSI in the control subevent without losing audio; an announcement countdown carried in the periodic advertising lets a receiver join in time for the first audio frame. The authors implemented it on commodity nRF54L15 BLE hardware, with STM32MP257F boards providing PTP-based time synchronisation, and deployed four broadcasters in an industrial IoT lab. They report that standard receivers, including one commercial device, receive B-LEgato broadcasts without modification.

## Summary (ZH)

本文来自比利时根特大学 - imec 的 IDLab（arXiv 标注"投稿中"；其 HTML 版本带有 ACM 模板元数据，写明"第 25 届移动系统、应用与服务国际会议（The 25th Annual International Conference on Mobile Systems, Applications and Services），2027 年 6 月 21-25 日，越南胡志明市"，DOI 为占位符），针对 Auracast 广播音频在机场、车站、剧院等大型场所的缺口：单个广播端无法覆盖大场地，而标准未定义切换机制——听众在广播端之间移动时必须重新加入广播，音频因此中断；正在播放个人音频的听众也无法确保从第一帧起接收到公告。

B-LEgato 是一套广域 Auracast 系统：承载相同音频的相邻广播端被时间同步，并分配不同的接入地址，接收端只需改变无线参数（接入地址与 CRC 初始值）即可切换广播端，无需重新同步到广播。一种新的控制 PDU 在 BIG 控制子事件中分发邻居参数；接收端在控制子事件中采样邻居 RSSI 而不丢失音频；周期性广播中携带的公告倒计时使接收端能够在第一个音频帧之前加入。作者在商用 nRF54L15 BLE 硬件上实现该系统，由 STM32MP257F 板提供基于 PTP 的时间同步，并在工业物联网实验室部署了四个广播端。作者称标准接收端（包括一款商用设备）无需修改即可接收 B-LEgato 广播。

## Key technical points (EN)

- Switching without resync: all broadcasters use identical PA and BIG parameters except access address and CRC init, schedule events against a common time reference, and send each audio frame in the same BIG event, so a switch only swaps the access address and CRC init. The timing condition is epsilon + T_tune < T_MSS (150 us minimum subevent space); the receiver's sampling window is +/-20 us and the paper states the nRF54L15 radio allows an offset of up to 108 us.
- Neighbour discovery without scanning: each broadcaster lists neighbours' PA access address and CRCInit (seven octets per neighbour; up to 26 entries in one AUX_SYNC_IND) as advertising data that standard receivers ignore; the remaining BIG parameters (SAA, BaseCRCInit) travel in a new control PDU using a reserved opcode (six octets per neighbour, up to 41 broadcasters in 251 octets).
- Measuring neighbours in the control subevent: all broadcasters send their control PDU in the same BIG events, each on a channel derived from its own SAA. A control message repeats over W >= 6 events, so a window allows up to W-1 neighbour RSSI samples. A collision-aware schedule predicts channel overlaps (collision probability 1-(36/37)^N: 8% for three neighbours, 22% for nine) and obtains 4.8-4.9 of five usable samples per window versus 4.6 falling to 3.9 for round-robin.
- Handover logic: receiver-driven (switch when a neighbour's averaged RSSI exceeds the current one by a margin; defaults T_ISO 10 ms, PA interval 60 ms, window period 10 s, margin 3 dB) or assistant-driven (a smartphone Broadcast Assistant measures and decides, receiver reports quality over a custom GATT service). With no margin, 12.3 switches/min at a 1 s window period, 7.3 of them ping-pongs; a 3 dB margin halves switches to 5.7/min.
- Synchronisation: over 47 min and 284,868 BIG events, broadcaster offsets stayed within -5.8 to +9.1 us (spread median 2.5 us, 99th percentile 5.6 us). Up to +/-20 us offset measurements still succeeded (84-95%); from 40 us none did.
- Announcement-aware listening: a countdown element in the ACAD of the PA train signals audio start; with a 250 ms lead time receivers join before the first frame while idle current is 93 uA, 81% less than a stock receiver following a standard broadcast.
- Field results (ten 3-minute walks, four broadcasters, +2 dBm and reduced -8 dBm power): 74 handovers with a median interruption of 10 ms (one ISO interval), longest 30 ms, 91% losing no frame; median handover inter-frame gap 10 ms vs 1.0 s for a rescan baseline; frame loss within +/-2 s of handovers 7.2% vs 16.0% (stock) and 13.2% (rescan); frames delivered overall 93.4% vs 84.2% (stock) and 86.3% (rescan). PESQ/STOI at one retransmission 2.82/0.957 vs 2.20/0.905 (stock).
- Cost: receiver current +15.0% (10 s window period) to +16.9% (1 s), most of it from the roughly 1 ms longer activity per event caused by the control subevent; a stock receiver on a B-LEgato broadcast draws +17.2%; broadcaster synchronisation raised a stock receiver's packet loss by 0.7%.
- Stated limitations: audio quality is estimated with objective metrics rather than listening tests; energy measured at a static position without LC3 decoding; only one commercial receiver tested; all custom receivers are nRF54L15; encrypted broadcasts and automatic neighbour selection are future work.

## Key technical points (ZH)

- 无需重新同步的切换：所有广播端除接入地址与 CRC 初始值外使用相同的 PA 与 BIG 参数，依据共同时间基准安排事件，并在同一 BIG 事件内发送同一音频帧，因此切换仅需替换接入地址与 CRC 初始值。时序条件为 epsilon + T_tune < T_MSS（最小子事件间隔 150 us）；接收端采样窗口为 +/-20 us，论文称 nRF54L15 无线电允许最高 108 us 的偏移。
- 无需扫描的邻居发现：每个广播端把邻居的 PA 接入地址与 CRCInit（每个邻居 7 个八位组，单个 AUX_SYNC_IND 最多 26 项）放在标准接收端会忽略的广播数据中；其余 BIG 参数（SAA、BaseCRCInit）通过使用保留操作码的新控制 PDU 传送（每个邻居 6 个八位组，251 八位组负载内最多 41 个广播端）。
- 在控制子事件中测量邻居：所有广播端在相同的 BIG 事件发送控制 PDU，各自使用由其 SAA 派生的信道。控制消息重复 W >= 6 个事件，因此一个窗口最多可获得 W-1 次邻居 RSSI 采样。碰撞感知调度预测信道重叠（碰撞概率 1-(36/37)^N：3 个邻居为 8%，9 个邻居为 22%），每窗口可用采样为 5 次中的 4.8-4.9 次，而轮询方式从 4.6 降至 3.9。
- 切换逻辑：接收端驱动（邻居平均 RSSI 超过当前广播端一个裕量时切换；默认 T_ISO 10 ms、PA 间隔 60 ms、窗口周期 10 s、裕量 3 dB）或助手驱动（智能手机广播助手测量并决策，接收端经自定义 GATT 服务上报质量）。无裕量时，窗口周期 1 s 下每分钟切换 12.3 次，其中 7.3 次为乒乓切换；3 dB 裕量使切换减半至每分钟 5.7 次。
- 同步精度：在 47 分钟、284,868 个 BIG 事件中，广播端偏移保持在 -5.8 至 +9.1 us（最早与最晚者间距中位数 2.5 us，99 百分位 5.6 us）。偏移不超过 +/-20 us 时邻居测量仍成功（84-95%）；达到 40 us 时则全部失败。
- 公告感知收听：PA 列车 ACAD 中的倒计时元素指示音频开始；提前量 250 ms 时接收端可在第一帧之前加入，空闲电流为 93 uA，比跟随标准广播的原生接收端低 81%。
- 实测结果（十次 3 分钟步行，四个广播端，+2 dBm 与降低的 -8 dBm 发射功率）：74 次切换，中位中断为 10 ms（一个 ISO 间隔），最长 30 ms，91% 的切换不丢帧；切换帧间隔中位数 10 ms，对比重扫描基线的 1.0 s；切换前后 +/-2 s 内丢帧率为 7.2%，原生接收端为 16.0%，重扫描接收端为 13.2%；总体帧送达率 93.4%，对比 84.2%（原生）与 86.3%（重扫描）。一次重传下 PESQ/STOI 为 2.82/0.957，原生接收端为 2.20/0.905。
- 代价：接收端电流增加 15.0%（窗口周期 10 s）至 16.9%（1 s），大部分来自控制子事件使每个事件多约 1 ms 的活动时间；原生接收端收听 B-LEgato 广播时电流增加 17.2%；广播端同步使原生接收端的丢包率增加 0.7%。
- 作者列出的局限：音频质量用客观指标估计而非听音测试；能耗在静止位置测得且不含 LC3 解码；仅测试一台商用接收端；所有自制接收端均为 nRF54L15；加密广播与自动邻居选择留待后续工作。

## Why it matters / what's new (EN)

Per the paper's related-work section, academic work on Auracast remains limited (single-stream audio quality under packet loss, BIS security, assistive-listening requirements), and the Bluetooth SIG recommends a common broadcast name for transmitters carrying the same content without defining a handover. The authors contrast B-LEgato with MANTIS, which hands over the broadcaster role of an ongoing BIS between devices, with repeater nodes that leave receivers unsynchronised, with a commercial roaming product whose mechanism is not disclosed, and with a prior over-the-air synchronisation approach that uses idle receiver time to judge other BIGs. B-LEgato's stated novelty is receiver-side seamless switching across simultaneously active, time-aligned broadcasters, built from standard Auracast fields plus a reserved control-PDU opcode, a periodic-advertising extension and link-layer controller changes on commodity hardware. The paper reports that receiver-driven handover in Auracast is feasible on commodity hardware, cutting the switching interruption from about one second to a single isochronous interval and halving packet loss around handovers versus a stock receiver, at a cost of about 15-17% more receiver current, which lies mainly in the control subevent. It also stresses that the timing requirement is relaxed: any synchronisation method that keeps the inter-broadcaster offset well below 100 us suffices, and PTP-based synchronisation kept offsets within about -6 to +9 us.

## Why it matters / what's new (ZH)

据论文相关工作部分，关于 Auracast 的学术研究仍然有限（丢包下的单路音频质量、BIS 安全、助听需求等），蓝牙 SIG 仅建议承载相同内容的发射端使用相同的广播名称，并未定义切换机制。作者将 B-LEgato 与以下方案对比：MANTIS（在设备之间移交进行中 BIS 的广播端角色）、会使接收端彼此失去同步的中继节点、机制未公开的商用漫游产品，以及利用接收端空闲时间评估其他 BIG 的既有空口同步方案。B-LEgato 自称的新意在于：跨多个同时活动且时间对齐的广播端，由接收端实现无缝切换，所用手段是标准 Auracast 字段加上保留操作码的控制 PDU、周期性广播扩展和商用硬件上的链路层控制器修改。论文报告称，在商用硬件上实现接收端驱动的 Auracast 切换是可行的，切换中断从约 1 秒降至一个等时间隔，切换前后的丢包相比原生接收端减半，代价是接收端电流增加约 15-17%，主要来自控制子事件。论文同时强调对时序的要求是宽松的：任何能把广播端之间偏移控制在远低于 100 us 的同步方法均可，基于 PTP 的同步将偏移保持在约 -6 至 +9 us 之内。

## Images
No figures are embedded; see the arXiv HTML rendering (https://arxiv.org/html/2612.13668v1) for the architecture diagram, BIG timing diagram, receiver state machine and handover/audio-quality plots.
