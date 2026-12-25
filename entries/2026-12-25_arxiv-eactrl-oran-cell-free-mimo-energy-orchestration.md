---
id: 2026-12-25_arxiv-eactrl-oran-cell-free-mimo-energy-orchestration
date_published: 2026-12-23
date_found: 2026-12-25
type: academic-paper
technology: cellular
title_en: "Transformer-Based RL for Energy-Aware Joint Radio, Fronthaul and Cloud Resource Orchestration in O-RAN Cell-Free Massive MIMO Networks"
title_zh: "基于 Transformer 强化学习的 O-RAN 无蜂窝大规模 MIMO 无线、前传与云资源节能联合编排（仿真）"
url: "https://arxiv.org/abs/2612.38847"
source_quality: full
topics: [cell-free-massive-MIMO, O-RAN, energy-efficiency, reinforcement-learning, transformer]
topic_primary: cellular-massive-mimo
topics_secondary: [open-ran, cellular-ai]
novelty_score: 2
cover: "assets/2026-12-25_arxiv-eactrl-oran-cell-free-mimo-energy-orchestration/cover.png"
cover_kind: screenshot
---

## Summary (EN)
Chen, Meer, Wang, Topal and Cavdar (KTH, arXiv 23 Dec 2026; submitted to IEEE Transactions on Green Communications and Networking) propose EACTRL, a PPO-trained Transformer policy that decides UE-to-radio-unit association and antenna activation in O-RAN cell-free massive MIMO, counting radio, optical fronthaul and processing power end to end. The aim is one trained model that serves different numbers of radio units, UEs and spectral-efficiency targets.

In simulation, compared with an MLP-based reinforcement learning benchmark trained separately for each configuration, EACTRL reaches comparable power consumption with a small reduction in the share of runs meeting the spectral-efficiency target at higher loads, while cutting total training time for 22 configurations by 86.3%.

With 16 radio units, 4 UEs, functional split 8 and a 2 bit/s/Hz target, the authors report end-to-end power reductions of 86% against keeping everything on and 53.7% against a heuristic, with an average inference time of 0.81 s.

## Summary (ZH)
Chen、Meer、Wang、Topal 与 Cavdar（瑞典皇家理工学院 KTH，arXiv 2026 年 12 月 23 日；已投稿 IEEE Transactions on Green Communications and Networking）提出 EACTRL：一种经 PPO 训练的 Transformer 策略，在 O-RAN 无蜂窝大规模 MIMO 中决定终端与射频单元的关联和天线开启数量，端到端计入无线、光前传与处理功耗。目标是用一个训练好的模型适配不同的射频单元数、终端数和频谱效率目标。

仿真中，与为每种配置单独训练的 MLP 强化学习基准相比，EACTRL 功耗相当，高负载下满足频谱效率目标的比例略低，而覆盖 22 种配置的总训练时间减少 86.3%。

在 16 个射频单元、4 个终端、功能切分 8、目标 2 bit/s/Hz 的场景下，作者报告端到端功耗相对全部开启降低 86%，相对启发式降低 53.7%，平均推理时间 0.81 秒。

## Key technical points (EN)
- The model is trained on 12 combinations (radio units in {9, 16, 25}, UEs in {4, 6, 8, 10}) and evaluated on 22 configurations with 16 or 25 radio units and 2 to 12 UEs.
- Online inference takes 0.81 s for EACTRL and 0.42 s for the MLP benchmark, inside the 10 ms to 1 s near-real-time range; the greedy and Lasso-based baselines take 2.67 s and 300 s.
- Above the 2 bit/s/Hz training threshold the MLP benchmark uses less power, while EACTRL satisfies the target more often.
- Split 8 gives lower end-to-end power than split 7.1 in these results.
- Limitations stated by the authors: independent Monte Carlo snapshots without mobility or traffic variation, no switching delay or energy cost, a fixed maximum network size, and no O-RAN testbed validation.

## Key technical points (ZH)
- 模型在 12 种组合上训练（射频单元 {9, 16, 25}，终端 {4, 6, 8, 10}），在 16 或 25 个射频单元、2 至 12 个终端的 22 种配置上评估。
- 在线推理时间 EACTRL 为 0.81 秒、MLP 基准为 0.42 秒，处于 10 ms 至 1 s 的近实时范围；贪心与基于 Lasso 的基线分别需要 2.67 秒和 300 秒。
- 高于 2 bit/s/Hz 训练门限时，MLP 基准功耗更低，而 EACTRL 达标比例更高。
- 在这些结果中，切分 8 的端到端功耗低于切分 7.1。
- 作者陈述的局限：使用独立蒙特卡洛快照，没有移动性与业务变化，未计开关时延与能耗，最大网络规模固定，也未在 O-RAN 试验床上验证。

## Why it matters / what's new (EN)
The work addresses a practical obstacle to learned energy saving in disaggregated RAN, the need to retrain for each network size, and counts fronthaul and cloud processing alongside radio power.

## Why it matters / what's new (ZH)
该工作针对解耦 RAN 中学习型节能的一个实际障碍——网络规模一变就要重训，并把前传和云端处理与射频功耗一起计入。

## Images
None.
