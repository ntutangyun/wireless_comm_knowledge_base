---
id: 2026-12-17_arxiv-geo-relay-earth-moon-optical-coverage-link-feasibility
date_published: 2026-12-14
date_found: 2026-12-17
type: academic-paper
technology: satellite
title_en: "Geometrical Coverage and Optical Link Feasibility for Earth-Moon Communications via a GEO Relay Constellation"
title_zh: "基于 GEO 中继星座的地月通信：几何覆盖与光链路可行性"
url: "https://arxiv.org/abs/2612.23336"
source_quality: full
topics: [GEO relay, free-space optical, Earth-Moon link, link budget, atmospheric turbulence, pointing jitter, lunar communications]
topic_primary: leo-constellations
topics_secondary: [leo-constellations]
novelty_score: 3
cover: "https://arxiv.org/html/2612.23336v1/ImgPaper/SchemaSat.png"
cover_kind: figure
---

## Summary (EN)

This paper (arXiv 2612.23336, submitted 14 Dec 2026; University of Padova with CNR-IFN and the University of Malaga) studies a three-satellite geostationary (GEO) relay architecture for bidirectional optical communication between a single Earth ground station and the lunar surface. The motivation given is that a direct Earth-surface-to-Moon optical link suffers from atmospheric fading, particularly in the uplink, and that a single relay cannot give 24-hour coverage, so a small constellation is needed.

Two GEO configurations are compared in terms of lunar visibility, pointing-angle requirements and terminal complexity. Orbital coverage is assessed with a geometrical model validated by three-dimensional propagation in GMAT. A segment-wise link-budget and bit-error-rate (BER) analysis then covers the Ground-GEO feeder, the inter-satellite links and the GEO-Moon links, with atmospheric turbulence and pointing impairments modelled where each applies. Wavelengths of 1064 nm and 1550 nm are evaluated, with a 1 Gbit/s reference data rate, 3 W GEO transmit power and 10 W lunar transmit power (the 10 W figure is stated in the link tables as 40 dBm).

The paper reports that one configuration (A) has a daily geometrical blackout of about 110 minutes, while the alternative (B) removes the blackout at the cost of more complex terminals. Under the stated clear-sky and design assumptions, every segment in both configurations exceeds the 2 dB link-margin rule of thumb, which the authors take as support for GEO relays for high-capacity lunar optical communications.

## Summary (ZH)

本文（arXiv 2612.23336，2026 年 12 月 14 日提交；帕多瓦大学，合作单位包括 CNR-IFN 与马拉加大学）研究由三颗地球静止轨道（GEO）卫星组成的中继架构，用于单个地面站与月面之间的双向光通信。文中给出的动机是：地球表面与月球之间的直接光链路受大气衰落影响，上行尤甚，且单个中继星无法提供 24 小时覆盖，因此需要一个小型星座。

文章比较了两种 GEO 配置在月面可见性、指向角要求和终端复杂度方面的差异。轨道覆盖用几何模型评估，并通过 GMAT 三维轨道传播加以验证。随后对地面-GEO 馈电链路、星间链路和 GEO-月球链路分段做链路预算与误码率（BER）分析，在相应链路上建模大气湍流与指向误差。评估了 1064 nm 与 1550 nm 两个波长，参考数据率为 1 Gbit/s，GEO 发射功率 3 W，月面发射功率 10 W（链路表中记为 40 dBm）。

论文报告：配置 A 每天有约 110 分钟的几何中断，配置 B 消除了该中断，代价是终端更复杂。在所述晴空与设计假设下，两种配置的各段链路裕量均超过 2 dB 的经验准则，作者据此认为 GEO 中继可支持高容量月球光通信。

## Key technical points (EN)

- Architecture: three GEO relay satellites, one Earth ground station; GEO relays keep the atmospheric feeder link under quasi-static pointing and reduce ground-segment handovers (authors' rationale).
- Configuration A needs fewer GEO terminals able to track the Moon but has about 110 minutes of geometrical blackout per day; configuration B lets all three satellites link to the Moon and removes the blackout, with greater terminal complexity.
- Feeder link (1550 nm vs 1064 nm): 1550 nm gives higher received power in the atmospheric segment, about 4 dB on the uplink and 2 dB on the downlink in the paper's tables; the uplink table lists about -22.6 dBm received at 1550 nm versus -26.6 dBm at 1064 nm.
- Vacuum relay links (inter-satellite and GEO-Moon): limited by diffraction and residual pointing rather than the atmosphere; received power is about 1.2 dB higher at 1550 nm. Average inter-satellite distance in configuration A is about 57,000 km (as stated in the paper's example).
- Transmitter aperture: in the atmospheric feeder the aperture is optimized at fixed power; for vacuum links the authors find that a slightly wider beam (aperture sized to the pointing accuracy) can give a lower BER than a more collimated beam with more received power, because the minimum BER is not at maximum received power.
- Pointing requirement: for vacuum links with a fixed 0.23 m transmit diameter and 3 W, BER cannot be kept below the target beyond a boresight error threshold, which the authors read as a practical acquisition-tracking-pointing requirement.
- Link margins (1 Gbit/s): from about 10.2 dB (Moon-to-GEO downlink, lowest, due to the lower lunar transmit power) up to about 31.5 dB (GEO-ground at 1550 nm); extended analysis finds several segments hold the 2 dB margin beyond 50 Gbit/s.
- Stated limits: clear-sky assumption; future work is listed as adaptive optics and geographically distributed ground stations; meteorological attenuation of 5-10 dB is mentioned as a tolerance the feeder margins could absorb.

## Key technical points (ZH)

- 架构：三颗 GEO 中继卫星、一个地面站；GEO 中继使大气馈电链路处于准静态指向并减少地面段切换（作者的理由）。
- 配置 A 需要能跟踪月球的 GEO 终端更少，但每天约有 110 分钟几何中断；配置 B 让三颗卫星都能链接月球，消除中断，终端更复杂。
- 馈电链路（1550 nm 对比 1064 nm）：大气段 1550 nm 接收功率更高，论文表格中上行约 4 dB、下行约 2 dB；上行表列出 1550 nm 约 -22.6 dBm，1064 nm 约 -26.6 dBm。
- 真空中继链路（星间与 GEO-月球）：受衍射与残余指向误差限制，与大气无关；1550 nm 接收功率约高 1.2 dB。配置 A 中平均星间距离约 57,000 km（论文示例所述）。
- 发射口径：大气馈电链路在固定功率下优化口径；对真空链路，作者发现按指向精度确定口径、略宽的波束，其 BER 可优于更准直但接收功率更大的波束，因为最小 BER 不在最大接收功率处。
- 指向要求：真空链路在固定 0.23 m 发射口径、3 W 条件下，超过某一视轴误差阈值后 BER 无法保持在目标以下，作者将其解读为实际的捕获-跟踪-指向（ATP）要求。
- 链路裕量（1 Gbit/s）：约 10.2 dB（月球至 GEO 下行，最低，因月面发射功率较低）至约 31.5 dB（1550 nm 的 GEO 至地面）；扩展分析显示若干段在 50 Gbit/s 以上仍能保持 2 dB 裕量。
- 声明的局限：晴空假设；后续工作列为自适应光学与地理分散的地面站；文中提到馈电链路裕量可吸收 5-10 dB 的气象衰减。

## Why it matters / what's new (EN)

The paper is a link-feasibility study for a GEO relay layer in Earth-Moon optical communication, combining orbital coverage geometry with per-segment link budgets and BER. Its distinct point is the comparison of two three-satellite configurations on blackout versus terminal complexity, and the observation that, for vacuum links, designing the beam from the pointing accuracy beats maximizing received power. The results are analytical and rest on clear-sky and reference-terminal assumptions; there is no hardware demonstration. The primary arXiv category is physics.optics, and the topic sits at the edge of the satellite-communications scope (cislunar relay rather than a LEO/D2D system).

## Why it matters / what's new (ZH)

本文是对地月光通信中 GEO 中继层的链路可行性研究，把轨道覆盖几何与分段链路预算及 BER 结合起来。其特点在于比较了两种三星配置在中断时间与终端复杂度之间的取舍，并指出对真空链路而言，按指向精度设计波束优于追求最大接收功率。结果为解析分析，基于晴空与参考终端假设，没有硬件演示。该论文的 arXiv 主分类为 physics.optics，所涉主题处于卫星通信范围边缘（月球轨道中继，而非 LEO/D2D 系统）。

## Images

None.
