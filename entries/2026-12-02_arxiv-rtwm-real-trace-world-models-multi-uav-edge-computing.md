---
id: 2026-12-02_arxiv-rtwm-real-trace-world-models-multi-uav-edge-computing
date_published: 2026-11-28
date_found: 2026-12-02
technology: edge-ai
type: academic-paper
title_en: "RTWM: Real-Trace World Models for Multi-UAV Edge Computing Networks"
title_zh: "RTWM：面向多无人机边缘计算网络的真实轨迹世界模型"
url: "https://arxiv.org/abs/2611.39025"
source_quality: full
topics: [UAV-MEC, world-model, computation-offloading, deadline-aware, air-to-ground-channel, trace-replay]
topic_primary: edge-orchestration
topics_secondary: [compute-offloading]
novelty_score: 2
---

## Summary (EN)

The paper (Shengjie Zhong, Zhongliang Zhao, Jingxuan Chen, Xianbin Cao, Kaiting Zhang, Dapeng O. Wu and Tony Q. S. Quek; arXiv, v1 28 November 2026, 13 pages, "submitted to IEEE for possible publication") addresses multi-UAV mobile edge computing, where UAV motion, bandwidth, CPU frequency and offloading decisions are coupled under stochastic task arrivals and per-task deadlines. The authors argue that existing world-model controllers learn one action-conditioned transition and spend capacity on demand and user mobility that no UAV action can change, and are usually validated on synthetic demand.

Link: simulated air-to-ground channel. The simulation stack uses a probabilistic line-of-sight air-to-ground channel with path loss and a Shannon spectral-efficiency rate, together with DVFS-aware CPU energy, rotary-wing propulsion and charging, task-level FIFO queues and deadline expiry. Demand is replayed from three real traces (Milan Internet-CDR counts, Shanghai session initiations, YJMob distinct-user presence) at 10-minute resolution. The computation is generic task processing; the learning is used for control, not as the offloaded workload.

RTWM factorises the world model: action-free ensembles forecast the demand field and representative-user dynamics, and an action-conditioned component propagates service, queues, motion and batteries for all candidate sequences over one shared exogenous rollout. A reset-mean cross-entropy planner with an ensemble-disagreement penalty and terminal value chooses an action every 600 s slot. The authors report the highest observed mean deadline satisfaction in two of three cities on regular days, and in their conclusion note it is 0.1 percentage points below the compact TD-MPC-style comparator on YJMob, on par within seed variation.

## Summary (ZH)

论文（Shengjie Zhong、Zhongliang Zhao、Jingxuan Chen、Xianbin Cao、Kaiting Zhang、Dapeng O. Wu、Tony Q. S. Quek；arXiv，v1 2026 年 11 月 28 日，13 页，"已投稿 IEEE 待发表"）研究多无人机移动边缘计算：在随机任务到达和逐任务期限约束下，无人机运动、带宽、CPU 频率与卸载决策相互耦合。作者指出，现有世界模型控制器只学习一个以动作为条件的转移，会把容量花在任何无人机动作都无法改变的需求和用户移动上，且通常只在合成需求上验证。

所经链路：仿真的空对地信道。仿真栈采用带路径损耗的概率视距空对地信道和香农频谱效率速率，并包含考虑 DVFS 的 CPU 能耗、旋翼推进与充电、任务级 FIFO 队列及期限过期。需求以 10 分钟分辨率回放自三条真实轨迹（米兰 Internet-CDR 计数、上海会话发起数、YJMob 不同用户在场数）。所计算的是通用任务处理；学习用于控制，而非被卸载的负载。

RTWM 将世界模型分解：与动作无关的集成模型预测需求场和代表性用户动态，以动作为条件的部分在同一共享外生展开上为全部候选序列传播服务、队列、运动和电池状态。带集成分歧惩罚和终端价值的 reset-mean 交叉熵规划器在每个 600 s 时隙选择动作。作者报告在常规日的三个城市中有两个取得最高的观测平均期限满足率；结论中也指出在 YJMob 上比紧凑的 TD-MPC 式对比方法低 0.1 个百分点，在随机种子波动范围内相当。

## Key technical points (EN)

- Nominal setting: 16 UAVs, 32 end users, a six-slot demand window, one-day episodes; planning horizon 12 slots; five-member ensembles; 40,000 interactions and 8,000 gradient updates at the production operating point.
- Chronological train/test splits per dataset (for example Milan training 1-10 Nov 2013 and testing 21 Dec 2013 to 1 Jan 2014), with calibration fitted on training days only.
- Baselines: Static, Greedy, INS-WOA, PPO, SAC, MADDPG, GA-MATR and a compact TD-MPC-style latent-CEM comparator.
- The authors report that weak open-loop forecasts remain a limit, and that independent evaluation and component-matched controls would be needed to show the factorisation itself improves action selection.

## Key technical points (ZH)

- 名义设置：16 架无人机、32 个终端用户、六个时隙的需求窗口、一天为一个回合；规划视野 12 个时隙；五成员集成；生产工作点为 40,000 次交互和 8,000 次梯度更新。
- 各数据集按时间顺序划分训练/测试（例如米兰训练 2013 年 11 月 1-10 日、测试 2013 年 12 月 21 日至 2014 年 1 月 1 日），校准仅在训练日上拟合。
- 对比基线：Static、Greedy、INS-WOA、PPO、SAC、MADDPG、GA-MATR 以及紧凑的 TD-MPC 式 latent-CEM 对比方法。
- 作者报告，较弱的开环预测仍是局限，且需要独立评估和组件匹配的对照才能说明分解本身改善了动作选择。

## Why it matters / what's new (EN)

The air-to-ground link rate and the bandwidth split are part of the control problem that decides what is offloaded and when, evaluated on real demand traces rather than synthetic arrivals. The offloaded work is generic tasks and the link is a simulated channel model; the authors label the comparisons exploratory, report RTWM on par with the TD-MPC-style comparator on YJMob within seed variation, and state that independent evaluation and component-matched controls would be needed to show that the factorisation improves action selection.

## Why it matters / what's new (ZH)

空对地链路速率和带宽划分是决定卸载什么、何时卸载的控制问题的一部分，并在真实需求轨迹而非合成到达上评估。被卸载的是通用任务，链路为仿真信道模型；作者将这些比较称为探索性的，指出在 YJMob 上与 TD-MPC 式对比方法在随机种子波动范围内相当，并表示需要独立评估和组件匹配的对照才能确认分解本身改善了动作选择。
