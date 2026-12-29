---
id: 2026-12-29_arxiv-rate-invariant-precoding
date_published: 2026-12-28
date_found: 2026-12-29
type: academic-paper
technology: cellular
title_en: "Rate-Invariant Precoding: Chebyshev-Flat Per-Antenna Power for Energy-Efficient Massive MIMO at Zero Rate Cost"
title_zh: "速率不变预编码：零速率代价下实现切比雪夫平坦的逐天线功率，用于节能大规模 MIMO"
url: "https://arxiv.org/abs/2612.45147"
source_quality: full
topics: [massive-MIMO, precoding, energy-efficiency, power-amplifier, RZF, 6G]
topic_primary: cellular-massive-mimo
topics_secondary: []
novelty_score: 3
cover: "assets/2026-12-29_arxiv-rate-invariant-precoding/cover.png"
cover_kind: screenshot
---

## Summary (EN)
This single-author preprint (Hernan X. Cordova, visiting researcher at Eindhoven University of Technology) addresses per-antenna power limits in massive MIMO, where each antenna has its own power amplifier and an uneven power profile costs amplifier efficiency. The paper argues that existing flat-precoding designs re-solve a constrained beamformer and give up a small amount of rate, and that this trade-off can be avoided exactly.

For an MMSE (regularised zero-forcing) baseline, adding any component from the null space of the channel leaves the effective channel, and so every user's SINR, unchanged. The author calls this set of precoders a rate-invariant manifold and reshapes the per-antenna power within it, for example by minimising the peak with a convex program. The resulting design is named the generalized-inverse-matrix (GIM) precoder, with a single-loop subgradient solver whose per-iteration cost grows linearly with array size.

In simulations with i.i.d. Rayleigh fading and a Doherty amplifier model, the peak per-antenna power is about 2.7 dB below the RZF baseline at 16 antennas, and, with amplifiers sized to the realised peak power, energy-efficiency gains over conventional WMMSE reach about 13% at 128 antennas; the paper notes that conventional zero-forcing is more energy efficient at the largest array tested. The flattening benefit stays at 2.3 to 3.1 dB across i.i.d., spatially correlated and line-of-sight channel models. These are simulation results.

## Summary (ZH)
这篇单作者预印本（Hernan X. Cordova，埃因霍温理工大学访问研究员）研究大规模 MIMO 的逐天线功率限制问题：每根天线有独立功放，功率分布不均会损失功放效率。论文认为现有平坦预编码方案需要重新求解带约束的波束赋形器，因而要牺牲少量速率，而这一折中可以被完全避免。

以 MMSE（正则化迫零）为基线时，叠加任意信道零空间分量都不改变等效信道，因而每个用户的 SINR 不变。作者把这一族预编码称为速率不变流形，并在其中重塑逐天线功率分布，例如用凸规划最小化峰值。所得设计命名为广义逆矩阵（GIM）预编码器，配以单循环次梯度求解器，单次迭代开销随阵列规模线性增长。

在独立同分布瑞利衰落与 Doherty 功放模型的仿真中，16 天线时逐天线峰值功率比 RZF 基线低约 2.7 dB，在功放按实际峰值功率选型的前提下，128 天线时相对传统 WMMSE 的能效增益约 13%；论文也指出在所测最大阵列上传统迫零的能效更高。在独立同分布、空间相关和视距信道模型下，压平带来的收益保持在 2.3 至 3.1 dB。以上均为仿真结果。

## Key technical points (EN)
- For four users, the peak-power reduction grows from about 1.9 dB at 8 antennas to about 3.4 dB at 64.
- The benefit shrinks as load rises: from 2.98 dB at 64 antennas per user to 0.86 dB at 1.3 antennas per user (512 antennas).
- The attainable headroom grows roughly as the logarithm of the array size; the fixed iteration budget under-flattens beyond about 512 antennas.
- With imperfect CSI (error variance up to 0.1), the extra sum-rate penalty of GIM stays below 0.65%.
- Under equal budgets the RZF baseline violates the per-antenna limit on about 22% of channels, and GIM removes essentially all violations in the moderate-imbalance regime.

## Key technical points (ZH)
- 4 用户时，峰值功率降幅从 8 天线的约 1.9 dB 增至 64 天线的约 3.4 dB。
- 负载越高收益越小：512 天线下从每用户 64 根天线时的 2.98 dB 降至每用户 1.3 根时的 0.86 dB。
- 可获得的余量大致随阵列规模的对数增长；固定迭代预算在约 512 天线以上会压平不足。
- CSI 不完美（误差方差不超过 0.1）时，GIM 的额外和速率损失低于 0.65%。
- 预算相等时 RZF 基线在约 22% 的信道上违反逐天线限制，GIM 在中等不均衡区间内基本消除违规。

## Why it matters / what's new (EN)
The paper's point of departure from the flat precoding it cites is that rate is fixed first and the whole null-space freedom is spent on the power profile, so flatness does not compete with rate. The author lists fully robust shaping and a cell-free extension as future directions.

## Why it matters / what's new (ZH)
与其引用的平坦预编码相比，本文的出发点是先固定速率，再把全部零空间自由度用于功率分布，使平坦性不与速率相竞争。作者把完全鲁棒的整形与无蜂窝扩展列为后续方向。

## Images
None.
