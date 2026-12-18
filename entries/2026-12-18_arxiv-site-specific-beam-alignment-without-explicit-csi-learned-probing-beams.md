---
id: 2026-12-18_arxiv-site-specific-beam-alignment-without-explicit-csi-learned-probing-beams
date_published: 2026-12-15
date_found: 2026-12-18
technology: cellular
type: academic-paper
title_en: "Site-Specific Beam Alignment without Explicit Channel Knowledge via Deep Learning"
title_zh: "无需显式信道信息的深度学习站点特定波束对准"
url: "https://arxiv.org/abs/2612.23551"
source_quality: full
topics: [mmWave, beam-management, beam-sweeping, probing-beams, deep-learning, RSRP, DeepMIMO]
topic_primary: 5g-nr
topics_secondary: [cellular-ai]
novelty_score: 3
---

## Summary (EN)
Deep-learning beam alignment can cut the overhead of exhaustively sweeping a codebook of narrow beams, but existing site-specific approaches need explicit channel state information (CSI) to train the probing beams, which is hard to collect in real mmWave systems. This paper (accepted in IEEE Transactions on Wireless Communications, per its comments field) learns the probing beams and a beam classifier jointly from standard-compliant narrow-beam sweeping power measurements only.

The probing codebook is expressed as learned linear combinations of the narrow-beam sweeping codebook (W = FL, with F the narrow-beam codebook). Because power measurements carry no phase, training uses random-phase augmentation to construct emulated probing-beam powers from the power-only data. At deployment the base station transmits K probing beams, the UE reports link-quality measurements, a classifier proposes the best narrow beams, and top-k refinement sweeps those candidates.

Evaluation uses two ray-traced datasets at 28 GHz with a 64-element ULA at the BS, a 64-beam DFT narrow codebook, and a single omnidirectional UE antenna: the Rosslyn dataset (mostly LOS) and DeepMIMO O1_28B (LOS and NLOS). The authors compare against a CSI-aided learned-probing baseline, exhaustive search, a two-tier hierarchical search, fixed-DFT probing with a learned classifier, DFT-pruned probing, and a no-augmentation variant.

## Summary (ZH)
深度学习波束对准可以减少对窄波束码本做穷举扫描的开销，但现有的站点特定方法需要显式信道状态信息（CSI）来训练探测波束，而这在真实毫米波系统中很难采集。本文（据其备注栏已被 IEEE Transactions on Wireless Communications 接收）仅利用符合标准的窄波束扫描功率测量，联合学习探测波束与波束分类器。

探测码本被表示为窄波束扫描码本的学习线性组合（W = FL，F 为窄波束码本）。由于功率测量不含相位，训练时采用随机相位增广，由纯功率数据构造仿真的探测波束功率。部署时，基站发送 K 个探测波束，UE 上报链路质量测量值，分类器给出最佳窄波束候选，再通过 top-k 精调对这些候选进行扫描。

评估使用两个 28 GHz 射线追踪数据集：基站为 64 阵元 ULA，窄波束码本为 64 波束 DFT，UE 为单个全向天线；数据集为 Rosslyn（以 LOS 为主）与 DeepMIMO O1_28B（LOS 与 NLOS 并存）。对比基线包括使用 CSI 的学习探测波束方法、穷举搜索、两层分级搜索、固定 DFT 探测加学习分类器、DFT 裁剪探测，以及不含增广的变体。

## Key technical points (EN)
- Training inputs are narrow-beam power/RSRP measurements only, as in current 5G NR beam sweeping; the paper notes ray tracing is used only to generate such measurements for a controlled evaluation.
- Sweeping overhead with U UEs is about N_W + kU beam measurements (N_W probing beams plus top-k refinement per UE), versus N_F narrow-beam measurements per UE for exhaustive search.
- Gap to the CSI-aided baseline: the abstract states "about 1-2 dB" average downlink SNR; the body quotes about 2 dB for Rosslyn and 1 dB for DeepMIMO O1_28B.
- DeepMIMO O1_28B (NLOS-rich): on par with exhaustive search with 8 probing beams and top-3 refinement, or 14 probing beams with top-1; with 64 narrow beams this avoids sweeping all of them. In Rosslyn, approaching exhaustive search takes N_W = 20 probing beams with k = 3.
- In DeepMIMO O1_28B the method can exceed noisy exhaustive search for sufficiently large probing codebooks (N_W of at least 16 for k = 1, or at least 10 for k = 3); the authors explain that measurement noise degrades power-based best-beam selection in exhaustive search, and noiseless exhaustive search is the upper bound.
- The no-augmentation variant (amplitude-only surrogate) consistently underperforms, more so in Rosslyn where many narrow beams carry non-negligible power.
- Everything is simulation on ray-traced data; no over-the-air result is reported.

## Key technical points (ZH)
- 训练输入仅为窄波束功率/RSRP 测量，与当前 5G NR 波束扫描一致；论文指出射线追踪仅用于为受控评估生成此类测量值。
- 有 U 个 UE 时，扫描开销约为 N_W + kU 次波束测量（N_W 个探测波束加每个 UE 的 top-k 精调），而穷举搜索为每个 UE N_F 次窄波束测量。
- 与使用 CSI 的基线之间的差距：摘要称平均下行 SNR 相差“约 1-2 dB”；正文给出 Rosslyn 约 2 dB、DeepMIMO O1_28B 约 1 dB。
- DeepMIMO O1_28B（NLOS 较多）：使用 8 个探测波束加 top-3 精调，或 14 个探测波束加 top-1，即与穷举搜索相当；在 64 个窄波束的条件下可避免扫描全部波束。在 Rosslyn 中，接近穷举搜索需要 N_W = 20 个探测波束且 k = 3。
- 在 DeepMIMO O1_28B 中，探测码本足够大时（k = 1 时 N_W 至少为 16，或 k = 3 时至少为 10），该方法可超过含噪穷举搜索；作者解释为测量噪声会使穷举搜索中基于功率的最佳波束选择变差，而无噪穷举搜索是上界。
- 不含增广的变体（仅幅度替代）始终表现更差，在许多窄波束功率不可忽略的 Rosslyn 中差距更大。
- 全部为射线追踪数据上的仿真，未报告空口结果。

## Why it matters / what's new (EN)
The contribution is removing the explicit-CSI requirement from site-specific learned probing, so that the training data can in principle come from the RSRP reports already produced by standard narrow-beam sweeping. The evidence is limited to two 28 GHz ray-traced datasets with a single-antenna UE.

## Why it matters / what's new (ZH)
本文的贡献是去掉了站点特定学习式探测波束对显式 CSI 的依赖，使训练数据原则上可以来自标准窄波束扫描已经产生的 RSRP 上报。证据仅限于两个 28 GHz 射线追踪数据集和单天线 UE。

## Images
![Rosslyn environment (mostly LOS UEs) | Rosslyn 环境（以 LOS 用户为主）](https://arxiv.org/html/2612.23551v1/figures/rosslyn.png)
![DeepMIMO O1_28B environment (LOS and NLOS UEs) | DeepMIMO O1_28B 环境（含 LOS 与 NLOS 用户）](https://arxiv.org/html/2612.23551v1/figures/o128b.png)
