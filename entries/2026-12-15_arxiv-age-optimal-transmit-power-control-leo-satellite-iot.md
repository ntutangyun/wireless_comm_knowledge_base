---
id: 2026-12-15_arxiv-age-optimal-transmit-power-control-leo-satellite-iot
date_published: 2026-12-11
date_found: 2026-12-15
type: academic-paper
technology: satellite
title_en: "Age-Optimal Transmit Power Control for LEO Satellite IoT Systems"
title_zh: "面向 LEO 卫星物联网的信息年龄最优发射功率控制"
url: "https://arxiv.org/abs/2612.18139"
source_quality: full
topics: [LEO, satellite IoT, Age of Information, power control, constrained MDP, NB-IoT NTN]
topic_primary: sat-iot
topics_secondary: [leo-constellations]
novelty_score: 3
cover: "https://arxiv.org/html/2612.18139v1/Figures/System_model.png"
cover_kind: figure
---

## Summary (EN)

The paper (Sunjung Kang, Vishrant Tripathi, Christopher G. Brinton; GIST and Purdue; arXiv cs.NI, submitted 11 Dec 2026) studies how a power-constrained ground sensor should allocate transmit power over the predictable favourable and unfavourable phases of a LEO uplink so as to minimise long-term average Age of Information (AoI). The authors observe that average AoI depends not only on how often updates succeed but on where in the channel cycle they land.

They derive a phase-aware lower bound on average AoI and use it to show that throughput maximisation can be substantially misaligned with time-average AoI minimisation. The problem is formulated as a constrained Markov decision process (CMDP) with average and peak power constraints; the optimal policy is shown to have an age- and phase-dependent threshold structure. To reduce the computational burden, two lower-complexity policies are developed with stated performance guarantees: a periodic open-loop (randomized) power control and a virtual-queue-based predictive power control.

In numerical results the proposed policies track the CMDP benchmark closely and give lower time-average AoI than success-rate-oriented and phase-only baselines. A Walker-Star constellation trace with Earth rotation, evaluated without re-optimisation, is used to test robustness to pass-to-pass geometry variation; the authors report that the policies stay close to the CMDP reference there.

## Summary (ZH)

论文（Sunjung Kang、Vishrant Tripathi、Christopher G. Brinton；GIST 与 Purdue；arXiv cs.NI，2026 年 12 月 11 日提交）研究受功率约束的地面传感器应如何在可预测的 LEO 上行有利/不利相位之间分配发射功率，以最小化长期平均信息年龄（AoI）。作者指出，平均 AoI 不仅取决于更新成功的频率，也取决于成功更新在信道周期中的时间位置。

作者推导出相位感知的平均 AoI 下界，并据此说明吞吐量最大化与时间平均 AoI 最小化可能严重不一致。问题被建模为带平均和峰值功率约束的受约束马尔可夫决策过程（CMDP），并证明最优策略具有随年龄和相位变化的门限结构。为降低计算负担，论文给出两种低复杂度策略并附带性能保证：周期性开环（随机化）功率控制，以及基于虚拟队列的预测式功率控制。

数值结果显示，所提策略与 CMDP 基准接近，且时间平均 AoI 低于以成功率为导向的基线和仅考虑相位的基线。作者还用考虑地球自转的 Walker-Star 星座轨迹（不重新优化）检验对逐次过境几何变化的鲁棒性，并报告策略在该场景下仍接近 CMDP 参考。

## Key technical points (EN)

- **Setting:** packet-level slotted uplink from a power-constrained ground sensor to a LEO constellation; fixed-size status update, fixed packet format and MCS; channel quality varies predictably with satellite motion.
- **Phase-aware lower bound:** policy-independent, built from cumulative marginal success probabilities over preceding phases, without assuming independent update outcomes.
- **CMDP result:** the optimal policy has an age- and phase-dependent threshold structure under average and peak power constraints.
- **Low-complexity policies:** randomized periodic open-loop control and a virtual-queue-based predictive control, each with explicit performance guarantees relative to the optimum.
- **Evaluation:** numerical comparison with success-rate-oriented (throughput-maximizing) and phase-only baselines; the randomized periodic policy shows larger gaps under tight power budgets; Walker-Star trace without re-optimisation.

## Key technical points (ZH)

- **场景：** 受功率约束的地面传感器向 LEO 星座发送时隙化的分组级上行；固定大小状态更新、固定分组格式和 MCS；信道质量随卫星运动可预测变化。
- **相位感知下界：** 与策略无关，由此前各相位的累计边际成功概率构造，无需假设各次更新结果相互独立。
- **CMDP 结果：** 在平均与峰值功率约束下，最优策略具有随年龄和相位变化的门限结构。
- **低复杂度策略：** 随机化周期开环控制与基于虚拟队列的预测控制，均给出相对最优解的明确性能保证。
- **评估：** 数值对比以成功率为导向、仅相位及随机化周期基线；Walker-Star 轨迹不重新优化。

## Why it matters / what's new (EN)

Adds a freshness (AoI) view of uplink power control to the satellite-IoT bin, which so far holds other LEO IoT uplink and gateway studies. The paper's point is that the value of a transmission depends on the current AoI, the upcoming channel phases and the long-term power budget together. Results are numerical; the full text states no hardware or standard-compliant NB-IoT NTN evaluation.

## Why it matters / what's new (ZH)

为卫星物联网主题增加了上行功率控制的信息新鲜度（AoI）视角。论文的要点是：一次发射的价值同时取决于当前 AoI、即将到来的信道相位和长期功率预算。结果为数值仿真；全文未给出硬件或符合标准的 NB-IoT NTN 评估。

## Images

None.
