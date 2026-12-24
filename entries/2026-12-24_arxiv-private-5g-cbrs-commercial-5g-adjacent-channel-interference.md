---
id: 2026-12-24_arxiv-private-5g-cbrs-commercial-5g-adjacent-channel-interference
date_published: 2026-12-22
date_found: 2026-12-24
type: academic-paper
technology: cellular
title_en: "Impact of Adjacent-Channel Interference Between Private 5G CBRS and Commercial 5G Networks"
title_zh: "CBRS 专网 5G 与商用 5G 网络之间的邻频干扰影响（实网测量）"
url: "https://arxiv.org/abs/2612.36314"
source_quality: full
topics: [CBRS, C-band, TDD, adjacent-channel-interference, private-5G, coexistence]
topic_primary: cellular-spectrum
topics_secondary: [5g-nr]
novelty_score: 4
cover: "https://arxiv.org/html/2612.36314v1/walk.png"
cover_kind: figure
---

## Summary (EN)
Joshua Roy Palathinkal, Muhammad Iqbal Rochman, Vanlin Sathya, Mehmet Yavuz and Monisha Ghosh measure adjacent-channel interference between a private standalone 5G network in the CBRS band (3550-3700 MHz) and live commercial networks in the C-band and 3.45 GHz band, which border CBRS with no guard band. The authors control the CBRS base station on a university campus, log physical-layer metrics and layer-3 RRC signalling on phones, and walk the site on a football game day and a non-game day, between August and December 2026.

With misaligned TDD slot patterns, a C-band phone touching a CBRS phone reduced CBRS downlink throughput from 105 to 9 Mbps (8% of baseline), although only 29% of downlink symbols overlapped; C-band downlink fell from 623 to 165 Mbps. From the RRC logs the authors observe that the CBRS network measures interference only in an unexposed slot while the C-band network measures it in an exposed slot, and offer this as an explanation for why the loss exceeds the overlap, one they call consistent with the data but not proven by it. With aligned patterns all three measured links kept at least 95% of their baseline.

Alignment does not remove every problem. A C-band phone uploading 20 m from the CBRS base station reduced a cell-edge CBRS phone's uplink to 16% of baseline, while at 120 m there was no measurable effect. A link budget estimates this loss within about 35 m of the base station, and about 70 m at the newly doubled C-band phone power limit (no 2 W phone was available, so the latter is an extrapolation). A CBRS carrier at the 3550 MHz band edge also lost about 10 dB of coverage compared with a carrier away from the edge; the authors name the 3.45 GHz cell's downlink as a plausible cause but cannot confirm it.

## Summary (ZH)
Joshua Roy Palathinkal、Muhammad Iqbal Rochman、Vanlin Sathya、Mehmet Yavuz 与 Monisha Ghosh 实测了 CBRS 频段（3550-3700 MHz）内一张独立组网 5G 专网与 C 波段、3.45 GHz 频段在网商用网络之间的邻频干扰，这两个频段与 CBRS 之间没有保护带。作者控制校园内的 CBRS 基站，在手机上记录物理层指标与三层 RRC 信令，并在 2026 年 8 月至 12 月间分别于橄榄球比赛日和非比赛日进行步测。

当两网 TDD 时隙配比不对齐时，一部紧贴 CBRS 手机的 C 波段手机使 CBRS 下行吞吐从 105 Mbps 降至 9 Mbps（基线的 8%），而下行符号只有 29% 重叠；C 波段下行则从 623 降至 165 Mbps。作者从 RRC 日志观察到，CBRS 网络只在未受干扰的时隙做干扰测量，而 C 波段网络在受干扰时隙测量，并以此解释损失为何超过重叠比例，同时说明这一解释与数据一致但尚未得到证明。配比对齐后，三条受测链路均保持基线的 95% 以上。

对齐并不能消除全部问题。一部在距 CBRS 基站 20 m 处上传的 C 波段手机，使小区边缘 CBRS 手机的上行降至基线的 16%，在 120 m 处则无可测影响。链路预算估计该损失发生在基站约 35 m 范围内，在新翻倍的 C 波段终端功率上限下约为 70 m（作者没有 2 W 手机，后者为外推）。位于 3550 MHz 频段边缘的 CBRS 载波相比远离边缘的载波还损失约 10 dB 覆盖；作者认为 3.45 GHz 小区的下行是一个可能原因，但无法确认。

## Key technical points (EN)
- Misaligned TDD, phones in contact: CBRS downlink 105 to 9 Mbps, CBRS uplink 30 to 13 Mbps, C-band downlink 623 to 165 Mbps.
- Severe phone-to-phone loss is short-range: at least 97% of CBRS downlink was kept at 0.2-0.5 m and no measurable loss from 3 m.
- Blocking the top 12 of 104 data RBs (4.3 MHz) raised the in-contact figure only from 9 to 29 Mbps and cost 11% without interference.
- Aligned patterns expose the CBRS base station to near-far interference: cell-edge uplink 9.7 to 1.6 Mbps.
- Stated limits: one site, one base station model, one phone model per network.

## Key technical points (ZH)
- TDD 不对齐且手机紧贴：CBRS 下行 105 降至 9 Mbps，CBRS 上行 30 降至 13 Mbps，C 波段下行 623 降至 165 Mbps。
- 手机间的严重损失距离很短：0.2-0.5 m 时 CBRS 下行至少保持 97%，3 m 起无可测损失。
- 空出 104 个数据 RB 中顶部 12 个（4.3 MHz），紧贴场景仅从 9 提升到 29 Mbps，无干扰时反而损失 11%。
- 配比对齐使 CBRS 基站暴露于远近干扰：小区边缘上行 9.7 降至 1.6 Mbps。
- 作者列出的局限：单一站点、单一基站型号、每张网络单一手机型号。

## Why it matters / what's new (EN)
The paper supplies field data from live standalone 5G networks operating side by side without a guard band. The authors' stated implications: private operators can align TDD patterns (at the cost of an uplink-heavy configuration), place the base station more than about 35 m from areas with C-band phone use, and test band-edge channels for cell-edge uplink failures.

## Why it matters / what's new (ZH)
论文给出了两张无保护带并行运行的在网独立组网 5G 的现场数据。作者给出的启示：专网运营者可对齐 TDD 配比（代价是放弃偏上行的配置），将基站布置在距 C 波段手机使用区域约 35 m 以外，并在启用频段边缘信道前检测小区边缘上行失败。

## Images
![Game-day walk map with RSRP and failed downlink tests | 比赛日步测的 RSRP 与下行测试失败点](https://arxiv.org/html/2612.36314v1/walk.png)
![Adjacent-phone test with separation, spectrum analyzer next to the CBRS phone | 邻近手机间距测试，CBRS 手机旁放置频谱仪](https://arxiv.org/html/2612.36314v1/figures/setup_photo.jpg)
