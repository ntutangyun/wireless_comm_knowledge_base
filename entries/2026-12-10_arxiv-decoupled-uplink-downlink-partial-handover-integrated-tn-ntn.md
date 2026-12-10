---
id: 2026-12-10_arxiv-decoupled-uplink-downlink-partial-handover-integrated-tn-ntn
date_published: 2026-12-08
date_found: 2026-12-10
type: academic-paper
technology: satellite
title_en: "Decoupled Access for Integrated Terrestrial-Non-Terrestrial Networks"
title_zh: "面向地面与非地面融合网络的上下行解耦接入"
url: "https://arxiv.org/abs/2612.12856"
source_quality: full
topics: [TN-NTN, uplink-downlink decoupling, partial handover, utility maximization, NTN usage cost]
topic_primary: leo-constellations
topics_secondary: []
novelty_score: 3
---

## Summary (EN)

Sourav Mukherjee, Bho Matthiesen, Dirk Wuebben, Armin Dekorsy and Petar Popovski (arXiv 2612.12856, cs.IT, 8 December 2026; supported by German BMFTR 6G-Coverage and Open6GHub+) note that integrated terrestrial and non-terrestrial networks (TN-NTN) conventionally hand over uplink (UL) and downlink (DL) jointly, while existing decoupled schemes often prescribe a fixed order such as UL via TN and DL via NTN. They argue the transition region between TN and NTN connectivity is not well characterised and that a fixed order can be suboptimal.

They propose a partial-handover framework in which UL and DL move between TN and NTN independently. Association is formulated as a utility maximisation that balances achievable rate against NTN usage cost, and a closed-form solution is derived. The paper characterises the split region, where the two directions are served by different networks, with its extent and handover boundaries. A scalar, the relative NTN handover pressure, indicates whether decoupling is worthwhile and which direction should transition first; the order depends on channel, offered rate, bandwidth and NTN usage cost per direction. Numerical results show a peak relative gain of 40.1% in the objective over conventional (joint UL/DL) handover in the considered scenario, attained at a distance of 9.77 km (μ = 0.8).

## Summary (ZH)

Sourav Mukherjee、Bho Matthiesen、Dirk Wuebben、Armin Dekorsy 与 Petar Popovski（arXiv 2612.12856，cs.IT，2026 年 12 月 8 日；由德国 BMFTR 的 6G-Coverage 和 Open6GHub+ 资助）指出，地面与非地面融合网络（TN-NTN）通常联合切换上行（UL）和下行（DL），而已有的解耦方案常规定固定顺序，如 UL 走 TN、DL 走 NTN。他们认为 TN 与 NTN 之间的过渡区间缺乏刻画，固定顺序可能并非最优。

他们提出部分切换框架：UL 与 DL 独立地在 TN 与 NTN 之间切换。接入被表述为在可达速率与 NTN 使用成本之间折中的效用最大化问题，并推导出闭式解。论文刻画了两个方向由不同网络服务的分裂区域及其范围与切换边界。一个标量量——相对 NTN 切换压力——指示是否值得解耦以及哪个方向应先切换；切换顺序取决于各方向的信道、业务速率、带宽和 NTN 使用成本。数值结果显示，在所考虑场景下，目标函数相对常规（UL/DL 联合）切换的峰值相对增益为 40.1%，出现在距离 9.77 km 处（μ = 0.8）。

## Key technical points (EN)

- **Idea:** UL and DL transition between TN and NTN independently (partial handover).
- **Formulation:** utility = achievable rate vs NTN usage cost; closed-form optimum (two propositions with proofs in appendices).
- **Criterion:** relative NTN handover pressure decides whether to decouple and which direction goes first.
- **Stated claim:** neither joint handover nor a fixed transition order is necessarily optimal.

## Key technical points (ZH)

- **思路：** UL 与 DL 独立在 TN 与 NTN 间过渡（部分切换）。
- **建模：** 效用 = 可达速率与 NTN 使用成本的折中；闭式最优解（两个命题，证明见附录）。
- **判据：** 相对 NTN 切换压力决定是否解耦及哪个方向先切换。
- **所述结论：** 联合切换与固定过渡顺序都不一定最优。

## Why it matters / what's new (EN)

The paper is analytical and gives a design basis for direction-dependent handover in TN-NTN systems; it reports no implementation or field measurement.

## Why it matters / what's new (ZH)

论文属分析性工作，为 TN-NTN 系统中按方向区分的切换设计提供依据；未报告实现或外场测量。
