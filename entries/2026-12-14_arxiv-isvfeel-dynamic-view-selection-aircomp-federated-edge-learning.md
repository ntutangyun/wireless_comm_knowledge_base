---
id: 2026-12-14_arxiv-isvfeel-dynamic-view-selection-aircomp-federated-edge-learning
date_published: 2026-12-09
date_found: 2026-12-14
type: academic-paper
technology: edge-ai
title_en: "Dynamic View Selection for ISCC-enabled Vertical Federated Edge Learning"
title_zh: "面向 ISCC 赋能的纵向联邦边缘学习的动态视图选择"
url: "https://arxiv.org/abs/2612.15772"
source_quality: full
topics: [AirComp, federated-learning, ISCC, over-the-air-computation]
topic_primary: over-the-air-computation
topics_secondary: [edge-federated-learning]
novelty_score: 4
---

## Summary (EN)
This paper (accepted by IEEE INFOCOM 2027) studies vertical federated edge learning (VFEEL), where multiple edge devices each hold a different feature "view" of the same target (e.g. camera, radar, wireless-channel measurements) and jointly train a model by uploading encoded embeddings rather than raw sensing data. The system uses integrated sensing, communication, and computation (ISCC): embeddings are aggregated over the air via over-the-air computation (AirComp), exploiting waveform superposition on the wireless multiple-access channel so the channel itself performs the sum. Prior ISCC-VFEEL work assumed all available views participate every round; this paper shows that full-view participation is often learning-inefficient because some views suffer sensing distortion or unfavorable wireless conditions (AirComp misalignment), and that the marginal value of a view depends on which other views are already selected.

The authors derive a selection-aware embedding-error decomposition and a convergence bound capturing missing-view bias, sensing distortion, AirComp aggregation error, channel noise, and batch-size-dependent variance. Guided by this bound, they formulate a per-round joint problem over view selection, batch size, and ISCC resource allocation (transmit/sensing power, AirComp denoising factor), solved with a two-layer greedy algorithm: an outer layer that greedily adds views by marginal convergence gain, and an inner layer that optimizes the continuous resources for each candidate view subset. The wireless channel is modeled explicitly as i.i.d. Rayleigh fading with a 10⁻³ path loss, 8 sensing devices, 0.05 W power budgets, and AWGN noise variance 10⁻⁹; AirComp misalignment is simulated by degrading fading amplitudes by factors drawn from U(0.1, 0.4).

On a wireless human-motion-recognition sensing benchmark, the scheme improves test accuracy from 0.47 (full-view participation) to 0.98, and extends the feasible training lifetime (in communication rounds before energy depletion) by about 94%. The greedy view-selection algorithm matches near-exhaustive solution quality (average relative objective gap 0.31%) while cutting per-round runtime from about 806 ms to 92 ms versus exhaustive enumeration.

## Summary (ZH)
本文（已被 IEEE INFOCOM 2027 录用）研究纵向联邦边缘学习（VFEEL）：多个边缘设备各自持有同一目标的不同特征"视图"（如摄像头、雷达、无线信道测量），通过上传编码后的嵌入向量而非原始感知数据协同训练模型。系统采用感知-通信-计算一体化（ISCC）架构，利用空中计算（AirComp）在无线多址信道上通过波形叠加直接完成嵌入聚合求和，即信道本身承担计算。以往的 ISCC-VFEEL 研究默认每一轮所有可用视图都参与，本文指出全视图参与在学习效率上往往并非最优：部分视图存在感知失真或不利的无线条件（AirComp 失配），且某一视图的边际价值取决于已选中的其他视图。

作者推导了一种选择感知的嵌入误差分解及收敛界，刻画了缺失视图偏差、感知失真、AirComp 聚合误差、信道噪声与批大小相关方差之间的耦合关系。基于该收敛界，论文将视图选择、批大小与 ISCC 资源分配（发射/感知功率、AirComp 去噪因子）联合建模为逐轮优化问题，采用两层贪心算法求解：外层按边际收敛增益贪心地添加视图，内层针对每个候选视图子集优化连续资源。无线信道被显式建模为独立同分布瑞利衰落，路径损耗为 10⁻³，8 个感知设备，功率预算 0.05 W，加性高斯白噪声方差为 10⁻⁹；AirComp 失配通过将衰落幅度按 U(0.1, 0.4) 的随机因子退化来模拟。

在一个无线人体动作识别感知基准上，该方案将测试准确率从全视图参与的 0.47 提升到 0.98，并将设备因能量耗尽而可维持的训练轮数（即可行训练寿命）延长约 94%。贪心视图选择算法在求解质量上接近穷举（平均相对目标差距仅 0.31%），同时将单轮运行时间从穷举的约 806 毫秒降至约 92 毫秒。

## Key technical points (EN)
- Accepted by IEEE INFOCOM 2027 (per arXiv Comments field).
- ISCC-VFEEL: each device retains a local sensing view, uploads only an encoded embedding; aggregation is over-the-air (AirComp) on a simulated Rayleigh-fading multiple-access channel.
- Dynamic per-round view selection replaces the standard full-view-participation assumption.
- Convergence bound decomposes missing-view bias, sensing distortion, AirComp aggregation error, channel noise, and batch-size variance.
- Two-layer greedy algorithm: outer loop selects views by marginal convergence gain; inner loop jointly optimizes batch size, sensing/transmit power, and AirComp denoising factor.
- Channel model: i.i.d. Rayleigh fading, path loss 10⁻³, 8 devices, 0.05 W power budgets, noise variance 10⁻⁹; AirComp misalignment simulated via amplitude degradation factors U(0.1, 0.4).
- Test accuracy improves from 0.47 (full-view) to 0.98; feasible training lifetime (communication rounds before energy depletion) extends ~94%.
- Greedy algorithm: 0.31%±0.27% average optimality gap vs. exhaustive enumeration, at ~91.86 ms vs. ~805.64 ms per round.

## Key technical points (ZH)
- 已被 IEEE INFOCOM 2027 录用（见 arXiv Comments 字段）。
- ISCC-VFEEL：每台设备保留本地感知视图，仅上传编码嵌入；聚合通过空中计算（AirComp）在模拟瑞利衰落多址信道上完成。
- 逐轮动态视图选择取代了传统的全视图参与假设。
- 收敛界分解出缺失视图偏差、感知失真、AirComp 聚合误差、信道噪声与批大小方差等因素。
- 两层贪心算法：外层按边际收敛增益选择视图；内层联合优化批大小、感知/发射功率与 AirComp 去噪因子。
- 信道模型：独立同分布瑞利衰落，路径损耗 10⁻³，8 台设备，功率预算 0.05 W，噪声方差 10⁻⁹；AirComp 失配通过 U(0.1, 0.4) 幅度退化因子模拟。
- 测试准确率从全视图参与的 0.47 提升至 0.98；可行训练寿命（能量耗尽前的通信轮数）延长约 94%。
- 贪心算法相对穷举法的平均最优性差距为 0.31%±0.27%，单轮耗时约 91.86 毫秒，远低于穷举的约 805.64 毫秒。

## Why it matters / what's new (EN)
The paper notes that existing ISCC-enabled VFEEL designs assume all available views participate every round; it makes *which* views participate a per-round decision, which is itself a resource-and-learning-efficiency lever under AirComp, with a convergence bound that explicitly separates the cost of excluding a view from the cost of aggregating it noisily over the air. It extends the ISCC line (sensing + communication + computation jointly designed) to a vertical (feature-partitioned), rather than horizontal (sample-partitioned), federated learning setting.

## Why it matters / what's new (ZH)
论文指出现有 ISCC 赋能的 VFEEL 设计默认所有可用视图每轮都参与；本文把参与哪些视图变为逐轮决策，在 AirComp 场景下，每一轮"由哪些视图/设备参与"本身就是一个资源与学习效率的可调杠杆，其收敛界明确区分了"排除某视图"与"以含噪方式空中聚合某视图"各自带来的代价。该工作将 ISCC（感知-通信-计算联合设计）思路从横向（样本划分）联邦学习拓展到纵向（特征划分）联邦学习场景。

## Images
![System model of AirComp-enabled ISCC-VFEEL with dynamic view selection | 支持动态视图选择的 AirComp ISCC-VFEEL 系统模型](https://arxiv.org/html/2612.15772v1/figure/systemmodel1.png)
