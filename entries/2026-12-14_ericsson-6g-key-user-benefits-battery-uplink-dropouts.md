---
id: 2026-12-14_ericsson-6g-key-user-benefits-battery-uplink-dropouts
date_published: 2026-12-10
date_found: 2026-12-14
technology: cellular
type: industry-news
title_en: "Ericsson blog: 6G key user benefits - longer battery life, stronger uplink and fewer dropouts"
title_zh: "爱立信博客：6G 的关键用户收益——更长续航、更强上行、更少掉线"
url: "https://www.ericsson.com/en/blog/2026/12/6g-performance-in-numbers"
source_quality: full
topics: [6G, Ericsson, battery life, uplink, contention-based uplink, uplink-downlink decoupling, cmWave, 7 GHz, handover, positioning, 3GPP Rel-21]
topic_primary: 6g-vision
topics_secondary: [5g-nr, cellular-spectrum]
novelty_score: 4
---

## Summary (EN)

In a blog dated 10 December 2026, Stefan Parkvall (Senior Expert, Cellular radio networks, Ericsson) summarises Ericsson research results for what the author calls the first 6G release "as currently envisioned". Unless stated otherwise, comparisons are with 5G Release 15, which the author says is largely what current 5G networks are based on. The author notes that the results are one input to Ericsson's 3GPP contributions, that different assumptions may give different numbers, and that they illustrate potential rather than guaranteed performance; the detailed simulation assumptions are in a separate PDF referenced by the post. The 3GPP study item is described as nearing completion, with final specifications expected in late 2028.

The post groups its figures by user benefit. Battery life: up to 60% longer, from wake-up signals cutting idle-state energy by up to 50% and connected-state energy by up to 35% (idle and connected states are given as about 15% and 85% of modem battery use), so that a 6G modem uses about 63% of the energy of a 5G modem. Uplink: up to 64% higher experienced data rate for bursty traffic when contention-based buffer-status reports replace the single-bit 5G scheduling request; up to 3.3x higher median uplink rate from uplink-downlink decoupling with the same or better cell-edge downlink; 68% higher cell-edge uplink throughput from two-layer MIMO with DFT-S-OFDM (5G allows single-layer); about 1 dB more average transmit power in some scenarios from frequency-domain spectrum shaping without a larger power amplifier, worth roughly 25% cell-edge throughput; and 1-2 dB better uplink cell-edge coverage and about 10% more throughput from AI-based channel estimation with new demodulation reference signals.

Capacity and robustness: up to 3x (+200%) downlink capacity on existing macro sites by adding 200 MHz of 7 GHz cm-wave spectrum, with device carrier bandwidth up to 400 MHz; handover interruption of about 20 ms versus about 100 ms, and radio-link-failure recovery of around 150 ms versus over 1.5 s (about 90% reduction). Positioning: up to 4x more accurate indoors using cm-wave bands and wider bandwidth, at least 2x more accurate outdoors with AI-based positioning, and meter-level drone tracking in field experiments with multiple base stations. IoT: 30-60% lower modem complexity than an LTE Category 1bis modem (about 60% if 10 band-specific filters are eliminated, about 30% if half are removed), with peak rates of roughly 10-100 Mbps for simpler devices. The post cites 3GPP documents R2-2603454 (buffer-status reports), R2-2603751 (two-layer MIMO), R2-2605658 (spectrum shaping), RP-261050 (IoT complexity) and R2-2607517 (AI channel estimation).

## Summary (ZH)

爱立信蜂窝无线网络资深专家 Stefan Parkvall 在 2026 年 12 月 10 日的博客中，总结了爱立信针对作者所称"目前设想的首个 6G 版本"的研究结果。除另有说明外，对比基线为 5G Release 15，作者称目前的 5G 网络大体基于该版本。作者指出这些结果是爱立信 3GPP 提案的输入之一，不同假设可能得出不同数字，结果展示的是潜力而非保证性能；详细仿真假设见文中引用的另一份 PDF。博客称 3GPP 研究项目接近完成，最终规范预计在 2028 年底。

博客按用户收益归类给出数据。续航：最长可延长 60%，来自唤醒信号使空闲态能耗最多降低 50%、连接态能耗最多降低 35%（空闲态与连接态分别约占调制解调器电池消耗的 15% 与 85%），6G 调制解调器的能耗约为 5G 的 63%。上行：以基于竞争的缓冲区状态报告取代 5G 的单比特调度请求，突发业务的体验速率最高提升 64%；通过上下行解耦，上行中位速率最高提升 3.3 倍，且小区边缘下行不变或更好；采用 DFT-S-OFDM 的双层 MIMO（5G 仅允许单层）使小区边缘上行吞吐量提高 68%；频域频谱整形可在不增大功放的情况下使平均发射功率在部分场景下提高约 1 dB，对应小区边缘吞吐量约 25% 的增益；基于 AI 的信道估计配合新的解调参考信号，使上行小区边缘覆盖改善 1-2 dB、吞吐量提高约 10%。

容量与鲁棒性：在现有宏站上增加 200 MHz 的 7 GHz cm-wave 频谱，下行容量最高提升 3 倍（+200%），终端载波带宽最高 400 MHz；切换中断约 20 ms（对比约 100 ms），无线链路失败恢复约 150 ms（对比超过 1.5 s，约降低 90%）。定位：利用 cm-wave 频段和更宽带宽，室内精度最高提升 4 倍；基于 AI 的室外定位精度至少提升 2 倍；多基站现场实验中无人机跟踪达到米级精度。物联网：调制解调器复杂度比 LTE Cat 1bis 低 30-60%（去除 10 个频段专用滤波器时约 60%，去除一半时约 30%），较简单设备的峰值速率约 10-100 Mbps。博客引用的 3GPP 文档包括 R2-2603454（缓冲区状态报告）、R2-2603751（双层 MIMO）、R2-2605658（频谱整形）、RP-261050（物联网复杂度）和 R2-2607517（AI 信道估计）。

## Key technical points (EN)

- Baseline and caveats: 5G Release 15 unless stated; Ericsson research results feeding its 3GPP contributions; simulation assumptions are in a separate PDF; results indicate potential, not guaranteed performance.
- Battery: wake-up signals (idle -50%, connected -35%) give up to 60% longer battery life; a 6G modem uses about 63% of a 5G modem's energy.
- Uplink: contention-based buffer-status reports (+64% bursty-traffic rate), uplink-downlink decoupling (3.3x median uplink rate), two-layer MIMO with DFT-S-OFDM (+68% cell-edge), spectrum shaping (about +1 dB transmit power in some scenarios, about +25% cell-edge), AI channel estimation with new DMRS (1-2 dB, about +10%).
- Capacity: +200 MHz at 7 GHz on existing macro sites gives up to 3x downlink capacity; device carrier bandwidth up to 400 MHz.
- Robustness and sensing: handover interruption about 20 ms (vs about 100 ms), RLF recovery about 150 ms (vs over 1.5 s), indoor positioning up to 4x, outdoor AI positioning at least 2x.
- IoT: 30-60% lower modem complexity than LTE Cat 1bis, peak rates roughly 10-100 Mbps.

## Key technical points (ZH)

- 基线与限定：除另有说明外为 5G Release 15；为爱立信研究结果并作为其 3GPP 提案输入；仿真假设在另一份 PDF 中；结果表示潜力而非保证性能。
- 续航：唤醒信号（空闲态 -50%，连接态 -35%）使续航最长延长 60%；6G 调制解调器能耗约为 5G 的 63%。
- 上行：基于竞争的缓冲区状态报告（突发业务速率 +64%）、上下行解耦（上行中位速率 3.3 倍）、DFT-S-OFDM 双层 MIMO（小区边缘 +68%）、频谱整形（发射功率部分场景下约 +1 dB，小区边缘约 +25%）、AI 信道估计与新 DMRS（1-2 dB，约 +10%）。
- 容量：在现有宏站上增加 7 GHz 的 200 MHz，下行容量最高 3 倍；终端载波带宽最高 400 MHz。
- 鲁棒性与感知：切换中断约 20 ms（对比约 100 ms），RLF 恢复约 150 ms（对比超过 1.5 s），室内定位最高 4 倍，室外 AI 定位至少 2 倍。
- 物联网：调制解调器复杂度比 LTE Cat 1bis 低 30-60%，峰值速率约 10-100 Mbps。

## Why it matters / what's new (EN)

The KB's 6G entries so far are mostly research papers, spectrum policy items and secondary reports on the 3GPP Release 21 timeline. This post is a vendor's own consolidated numbers for specific 6G candidate features (wake-up signals, contention-based uplink, uplink-downlink decoupling, cm-wave 7 GHz carriers), each linked to named 3GPP contributions, which makes it a compact pointer to where Ericsson sees user-facing gains. Every figure is Ericsson-reported, uses 5G Release 15 as baseline and depends on simulation assumptions that sit in a separate PDF rather than in the post itself.

## Why it matters / what's new (ZH)

知识库此前的 6G 条目以研究论文、频谱政策和关于 3GPP Release 21 时间线的二手报道为主。本文是厂商自己汇总的、针对具体 6G 候选特性（唤醒信号、基于竞争的上行、上下行解耦、7 GHz cm-wave 载波）的数据，并对应到具体的 3GPP 提案，可作为了解爱立信所见用户侧收益的简明索引。所有数据均为爱立信自报，以 5G Release 15 为基线，并依赖博客正文之外的仿真假设。

## Images

None.
