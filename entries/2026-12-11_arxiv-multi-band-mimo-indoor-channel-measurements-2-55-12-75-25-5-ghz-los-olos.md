---
id: 2026-12-11_arxiv-multi-band-mimo-indoor-channel-measurements-2-55-12-75-25-5-ghz-los-olos
date_published: 2026-12-09
date_found: 2026-12-11
technology: cellular
type: academic-paper
title_en: "Multi-Band MIMO Indoor Channel Measurements and Modeling across Sub-6 GHz, Mid-Band and mmWave Bands under LOS and OLOS Conditions"
title_zh: "Sub-6 GHz、中频段与毫米波频段室内多频段 MIMO 信道测量与建模（LOS 与 OLOS 条件）"
url: "https://arxiv.org/abs/2612.15119"
source_quality: full
topics: [channel-measurement, 12.75 GHz, 25.5 GHz, 2.55 GHz, mid-band, FR3, 3GPP-indoor-office, path-loss, delay-spread, Rician-K, SAGE]
topic_primary: cellular-spectrum
topics_secondary: [6g-vision, 5g-nr]
novelty_score: 3
cover: "https://arxiv.org/html/2612.15119v1/graphics/pinn_antennas.jpg"
cover_kind: figure
---

## Summary (EN)

F. Pasic, F. Kiss, F. Asperger, S. Schwarz and M. Rupp (Institute of Telecommunications, TU Wien) and D. Dupleich (TU Ilmenau) report double-directional 16x16 MIMO channel measurements in an indoor lecture hall at three centre frequencies, 2.55 GHz (sub-6 GHz), 12.75 GHz (mid-band) and 25.5 GHz (mmWave), all with 400 MHz bandwidth. The aim is a like-for-like comparison of propagation across the three ranges under line-of-sight (LOS) and obstructed LOS (OLOS) conditions. The dataset contains 20,000 channel impulse responses.

The authors compare path loss, delay spread, Rician K-factor and azimuth angular spread across bands and conditions, and extract specular multipath components with the SAGE algorithm, associating them with physical reflectors in the room. Findings: large-scale propagation is generally consistent with the 3GPP indoor-office reference models, but the measured path-loss exponent increases with frequency whereas those models assume a frequency-independent exponent. OLOS shows larger delay spreads and lower K-factors than LOS, while differences between bands are comparatively small. LOS delay spread decreases slightly with frequency while OLOS shows no clear trend; K-factors are not monotonic in frequency (lowest at mid-band in LOS) and lie well below the 3GPP 7 dB reference, while LOS delay spreads are close to the 3GPP LOS values. Angular spreads are comparable across the three bands, with OLOS larger than LOS by roughly 5 to 10 degrees, and generally agree with the 3GPP references (the paper notes OLOS AoA spreads and spread variances are smaller than the 3GPP values). In the multipath analysis the direct path dominates in LOS in all bands, whereas in OLOS the blackboard reflection becomes the strongest resolved component; some strong reflections show higher normalised gain at higher frequencies, first-order reflections keep consistent delays and angles across bands, and second-order reflections vary more in gain and detectability. The paper cites an earlier measurement report by the same group at the same three frequencies (arXiv 2611.15285).

## Summary (ZH)

TU Wien 电信研究所的 F. Pasic、F. Kiss、F. Asperger、S. Schwarz、M. Rupp 与 TU Ilmenau 的 D. Dupleich 报告了在室内阶梯教室中于三个中心频率进行的双向 16x16 MIMO 信道测量：2.55 GHz（sub-6 GHz）、12.75 GHz（中频段）和 25.5 GHz（毫米波），带宽均为 400 MHz。目的是在视距（LOS）与受阻视距（OLOS）条件下对三个频段的传播特性进行同条件比较。数据集包含 20,000 条信道冲激响应。

作者比较了各频段和各条件下的路径损耗、时延扩展、莱斯 K 因子和方位角扩展，并用 SAGE 算法提取镜面多径分量，将其与房间内的物理反射体对应起来。结论：大尺度传播总体与 3GPP 室内办公室参考模型一致，但实测路径损耗指数随频率增大，而这些模型假设其与频率无关。OLOS 的时延扩展大于 LOS、K 因子低于 LOS，各频段之间的差异相对较小。LOS 时延扩展随频率略有降低，OLOS 无明显趋势；K 因子随频率并不单调（LOS 下中频段最低），且远低于 3GPP 的 7 dB 参考值；LOS 时延扩展与 3GPP LOS 参考值接近。三个频段的角度扩展相当，OLOS 比 LOS 大约 5 至 10 度，总体与 3GPP 参考值吻合（论文指出 OLOS 到达角扩展及其方差小于 3GPP 值）。多径分析显示：LOS 下各频段直射径均占主导，而 OLOS 下黑板反射成为最强的可分辨分量；部分强反射在较高频率下归一化增益更高，一阶反射的时延和角度在各频段保持一致，二阶反射在增益和可检测性上的变化更大。论文引用了同一团队此前在相同三个频率上的测量报告（arXiv 2611.15285）。

## Key technical points (EN)

- Setup: 16x16 MIMO, double-directional, 400 MHz bandwidth, centre frequencies 2.55, 12.75 and 25.5 GHz, indoor lecture hall, LOS and OLOS; 20,000 CIRs.
- Path-loss exponent increases with frequency, unlike the frequency-independent exponent in the 3GPP indoor-office models; large-scale behaviour otherwise consistent with them.
- OLOS versus LOS: larger delay spreads, lower K-factors, and about 5-10 degrees larger azimuth spread.
- Across bands: LOS delay spread decreases slightly with frequency while OLOS shows no clear trend; K-factors are not monotonic in frequency (lowest at mid-band in LOS) and lie well below the 3GPP 7 dB reference, while LOS delay spreads are close to the 3GPP LOS values. Angular spreads remain largely comparable.
- SAGE extraction of specular components: direct path dominant under LOS; blackboard reflection strongest under OLOS; second-order reflections least stable across bands.
- Single-room measurement campaign, so results are indicative for that environment.

## Key technical points (ZH)

- 测量设置：16x16 MIMO、双向、400 MHz 带宽，中心频率 2.55、12.75 和 25.5 GHz，室内阶梯教室，LOS 与 OLOS；共 20,000 条 CIR。
- 路径损耗指数随频率增大，而 3GPP 室内办公室模型假设其与频率无关；其余大尺度特性与该模型总体一致。
- OLOS 相比 LOS：时延扩展更大、K 因子更低、方位角扩展大约增大 5-10 度。
- 跨频段：LOS 时延扩展随频率略有降低，OLOS 无明显趋势；K 因子随频率并不单调（LOS 下中频段最低），且远低于 3GPP 的 7 dB 参考值；LOS 时延扩展与 3GPP LOS 参考值接近。角度扩展基本相当。
- SAGE 镜面分量提取：LOS 下直射径占主导；OLOS 下黑板反射最强；二阶反射在各频段间最不稳定。
- 测量仅在单个房间内进行，因此结果仅对该环境具有指示意义。

## Why it matters / what's new (EN)

Mid-band (FR3-range) and mmWave candidates for 5G-Advanced and 6G are often modelled by extrapolating from sub-6 GHz or single-band campaigns. This paper provides same-room, same-bandwidth, same-array data at three frequencies, and flags one specific mismatch with the 3GPP indoor-office models (frequency-dependent path-loss exponent) that channel-model work can test against. The campaign covers one lecture hall, so generalisation to other indoor environments is not shown.

## Why it matters / what's new (ZH)

面向 5G-Advanced 和 6G 的中频段（FR3 范围）与毫米波候选频段，常通过对 sub-6 GHz 或单频段测量结果外推来建模。本文提供了三个频率下同一房间、同一带宽、同一阵列的数据，并指出与 3GPP 室内办公室模型的一处具体差异（路径损耗指数随频率变化），可供信道建模工作检验。该测量仅覆盖一间阶梯教室，尚未展示向其他室内环境的推广性。

## Images

None.
