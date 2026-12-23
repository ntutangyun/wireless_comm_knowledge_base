---
id: 2026-12-21_arxiv-symbxrl-symbolic-ai-explain-verify-steer-drl-agents-mobile-networks
date_published: 2026-12-16
date_found: 2026-12-21
technology: cellular
type: academic-paper
title_en: "SymbXRL — From Explainability to Operational Verification using Symbolic AI for Deep Reinforcement Learning in Mobile Networks"
title_zh: "SymbXRL：从可解释性到运行验证——面向移动网络深度强化学习的符号 AI"
url: "https://arxiv.org/abs/2612.27424"
source_quality: full
topics: [explainable-AI, deep-reinforcement-learning, symbolic-AI, first-order-logic, O-RAN-xApp, network-slicing, massive-MIMO-scheduling, runtime-verification]
topic_primary: cellular-ai
topics_secondary: [open-ran, network-slicing]
novelty_score: 3
cover: "https://arxiv.org/html/2612.27424v1/combined_heatmaps.png"
cover_kind: figure
---

## Summary (EN)

The paper (IMDEA Networks; author's accepted version of an IEEE Transactions on Mobile Computing article, per its own notice) addresses the closed-box nature of deep reinforcement learning (DRL) agents proposed for 6G network control. SymbXRL builds a symbolic first-order-logic representation of an agent's learned policy from its numerical state-action data and uses it in three steps: generating human-readable explanations; an Operational Verification Engine (OVE) that compares observed symbolic trajectories and reward outcomes with trusted behavioural baselines to give statistical runtime diagnosis; and Intent-based Action Steering (IAS), which uses the symbolic knowledge to correct or guide the agent. The article states that it substantially extends the authors' IEEE INFOCOM 2025 paper, which covered the symbolic representation and explanation pipeline; the additions include OVE, the ABR use case (A3), joint state-action-outcome explanations with sensitivity analyses, and the closed loop integrating OVE with IAS (IAS itself was already shown on A2 in the INFOCOM paper).

Three agents are used. A1 is an O-RAN-compliant xApp that jointly controls RAN slicing and scheduling for eMBB, mMTC and URLLC slices; it is analysed from 16 publicly released Colosseum deployment records, which allow explanation but not online intervention. A2 is a Massive MIMO user scheduler (a SAC scheduler and a DQN agent) with executable environments. A3 is a Pensieve-style PPO adaptive-bitrate (ABR) video agent evaluated on 20 walking and 20 driving traces of 156 chunks each. The authors report that OVE flags low-confidence trajectories associated with knowledge gaps, that root-cause analysis finds these dominated by suboptimal decision patterns and previously unseen transitions, that IAS cuts total rebuffering in the low-confidence ABR trajectories by 30.8% (3.9 s to 2.7 s in the second halves of those trajectories), and that reward-maximising IAS for the Massive MIMO agent improves the median cumulative reward by 11.76% (rounded to 12% in the abstract) over the plain DRL agent, versus 0.07% for the Metis baseline.

## Summary (ZH)

本文（IMDEA Networks；按其自带声明为 IEEE Transactions on Mobile Computing 论文的作者接受版）针对拟用于 6G 网络控制的深度强化学习（DRL）智能体的"黑箱"问题。SymbXRL 从智能体的数值状态-动作数据中构建其学习策略的一阶逻辑符号表示，并分三步使用：生成人类可读的解释；运行验证引擎（OVE），将观察到的符号轨迹和奖励结果与可信的行为基线比较，给出统计意义上的运行时诊断；基于意图的动作引导（IAS），利用符号知识纠正或引导智能体。文章称其大幅扩展了作者的 IEEE INFOCOM 2025 论文（后者涵盖符号表示与解释流程）；新增内容包括 OVE、ABR 用例（A3）、联合状态-动作-结果解释及敏感性分析，以及 OVE 与 IAS 结合的闭环（IAS 已在 INFOCOM 论文中于 A2 上展示）。

文中使用三个智能体。A1 是符合 O-RAN 的 xApp，联合控制 eMBB、mMTC、URLLC 三个切片的 RAN 切片与调度；分析基于公开发布的 16 条 Colosseum 部署记录，因此可做解释但无法在线干预。A2 是 Massive MIMO 用户调度器（SAC 调度器和 DQN 智能体），具备可执行环境。A3 是 Pensieve 风格的 PPO 自适应码率（ABR）视频智能体，在 20 条步行和 20 条驾驶轨迹（每条 156 个视频块）上评估。作者报告：OVE 能标出与知识空白相关的低置信度轨迹；根因分析显示这些轨迹以次优决策模式和此前未见的状态转移为主；IAS 将低置信度 ABR 轨迹后半段的总卡顿从 3.9 秒降到 2.7 秒，减少 30.8%；面向奖励最大化的 IAS 使 Massive MIMO 智能体的累积奖励中位数比纯 DRL 基线提高 11.76%（摘要中取整为 12%），而 Metis 基线仅提高 0.07%。

## Key technical points (EN)

- Symbolic representation: continuous variables are encoded as predicate(variable, Quartile); bounded discrete variables as category transitions; the policy is stored as first-order-logic facts plus a knowledge graph of state-action-outcome relations.
- OVE: tracks a trajectory confidence score at intervals of an episode against quartile-based confidence bands built over the training cycle (100,000 episodes for the ABR agent); low-confidence zones are reported as potential knowledge gaps, and a transition-level reward analysis separates suboptimal transitions from new ones.
- ABR (A3) result: in the second halves of low-confidence trajectories, rebuffering totals 3.9 s without IAS (1.7 s from suboptimal transitions, 2.2 s from new transitions) and 2.7 s with IAS (2.0 s nominal, 0.7 s new), i.e. a 30.8% reduction; rebuffering from new transitions falls by more than 68%.
- Massive MIMO (A2): reward-maximising IAS gives a median 11.76% cumulative-reward gain over the basic agent; Metis gives 0.07%. Starting IAS late in an episode gives smaller gains than starting early.
- Explanation size: for the A1 slicing agent the symbolic action space is described as 180 nodes versus 31,752 for the EXPLORA comparison (Table III).
- Limits stated by the authors: A1 can be explained but not intervened on (logs only); IAS ranks candidate actions by their empirical one-step rewards, so it does not reconstruct or preserve multi-step planning that may be encoded in the original DRL policy; multi-step ranking is future work.

## Key technical points (ZH)

- 符号表示：连续变量编码为 predicate(variable, Quartile)；有界离散变量编码为类别转移；策略以一阶逻辑事实加状态-动作-结果关系知识图谱的形式存储。
- OVE：在回合的若干间隔处，对照训练周期内（ABR 智能体为 100,000 个回合）按四分位构建的置信带，跟踪轨迹置信度得分；低置信区被报告为潜在知识空白，并通过状态转移级别的奖励分析区分次优转移与新转移。
- ABR（A3）结果：在低置信度轨迹的后半段，未使用 IAS 时卡顿总计 3.9 秒（次优转移 1.7 秒，新转移 2.2 秒），使用 IAS 后为 2.7 秒（常规转移 2.0 秒，新转移 0.7 秒），即减少 30.8%；新转移导致的卡顿下降超过 68%。
- Massive MIMO（A2）：面向奖励最大化的 IAS 使累积奖励中位数比基础智能体提高 11.76%；Metis 为 0.07%。在回合后期才启动 IAS，收益小于早期启动。
- 解释规模：对 A1 切片智能体，符号动作空间为 180 个节点，而 EXPLORA 对比为 31,752 个（表 III）。
- 作者说明的局限：A1 只能解释、无法干预（仅有日志）；IAS 按候选动作的经验单步奖励排序，因而无法重建或保留原 DRL 策略中可能蕴含的多步规划；多步排序留待未来工作。

## Why it matters / what's new (EN)

The authors argue that the closed-box nature of DRL agents hinders their adoption in 6G networks. This paper combines explanation, runtime detection of unfamiliar behaviour and rule-based steering in one symbolic framework, evaluated on an O-RAN slicing xApp, a Massive MIMO scheduler and an ABR agent. Caveats from the paper itself: the slicing use case relies on released logs rather than a live agent, and the ABR and MIMO results use executable environments and trained agents from the original agents' authors (A2 on a measured indoor channel dataset, A3 on Pensieve-5G traces). Code is released at the authors' GitHub (RAINet-Lab/symbxrl).

## Why it matters / what's new (ZH)

作者认为 DRL 智能体的黑箱特性阻碍了其在 6G 网络中的采用。本文把解释、对陌生行为的运行时检测以及基于规则的引导整合到同一个符号框架中，并在 O-RAN 切片 xApp、Massive MIMO 调度器和 ABR 智能体上评估。论文自身的说明：切片用例依赖已发布的日志而非在线智能体，ABR 与 MIMO 结果使用原智能体作者提供的可执行环境和已训练智能体（A2 基于实测室内信道数据集，A3 基于 Pensieve-5G 轨迹）。代码发布于作者的 GitHub（RAINet-Lab/symbxrl）。

## Images

None.
