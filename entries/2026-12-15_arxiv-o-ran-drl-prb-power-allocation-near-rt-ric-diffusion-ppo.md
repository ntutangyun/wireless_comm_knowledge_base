---
id: 2026-12-15_arxiv-o-ran-drl-prb-power-allocation-near-rt-ric-diffusion-ppo
date_published: 2026-12-06
date_found: 2026-12-15
technology: cellular
type: academic-paper
title_en: "Resource Allocation in O-RAN Wireless Systems Using Multi-Agent Reinforcement Learning"
title_zh: "基于多智能体强化学习的 O-RAN 无线系统资源分配"
url: "https://arxiv.org/abs/2612.09745"
source_quality: full
topics: [O-RAN, Near-RT RIC, deep reinforcement learning, PRB allocation, power allocation, PPO, SAC, A2C, diffusion policy, eMBB]
topic_primary: open-ran
topics_secondary: [cellular-ai, 5g-nr]
novelty_score: 3
---

## Summary (EN)

This paper (arXiv 2612.09745, submitted 6 Dec 2026) applies deep reinforcement learning to joint physical resource block (PRB) and power allocation for eMBB users in an O-RAN downlink, with the agents hosted on the Near-RT RIC. It compares four actor-critic agents, A2C, PPO, SAC and a variant the authors call DPPO, which keeps PPO training but replaces the actor network with a diffusion-based policy generator (5 denoising steps in the reported setup). The problem is written as a mixed-integer nonlinear program; the agent's action is a continuous vector of per-user power and RB fractions, mapped deterministically so each RB goes to the user with the highest score. The reward combines throughput, QoS satisfaction, power efficiency and RB efficiency, minus a QoS-violation penalty.

The simulation follows a 3GPP 5G eMBB set-up in Table I: 46 dBm maximum BS power, 3.5 GHz carrier, 10 MHz bandwidth, 30 kHz subcarrier spacing, 100 RBs of 360 kHz, urban-macro path-loss exponent 3.7 and a 1 Mbps minimum rate. Single-agent runs are compared with a round-robin/equal-power baseline and a convex-optimisation (equal RB, optimised power) baseline; the multi-agent case has three cells with five users per cell.

All DRL agents outperform the two baselines. PPO gives the highest throughput and reward; with nine users it reaches about 9 Mbps, which the authors describe as nearly three times SAC. A2C converges fastest, SAC slowest, and DPPO converges quickly but ends below PPO, which the authors attribute to the diffusion actor's more conservative action distribution and, additionally, to the problem's compact state space and low-dimensional action space. In the multi-agent case PPO again is highest and most stable. For 2000 training episodes PPO has the shortest training time (332.67 s versus 4862.74 s for SAC); online, A2C and PPO make 2470 and 2455 decisions/s, and DPPO inference latency is below 3 ms, which the authors say fits the Near-RT RIC control interval. The runs used Google Colab with Stable-Baselines3. Mixed eMBB/URLLC/mMTC scenarios are left as future work.

## Summary (ZH)

本文（arXiv 2612.09745，2026 年 12 月 6 日提交）将深度强化学习用于 O-RAN 下行 eMBB 用户的物理资源块（PRB）与功率联合分配，智能体部署于 Near-RT RIC。论文比较了四种 actor-critic 智能体：A2C、PPO、SAC，以及作者称为 DPPO 的变体——保留 PPO 训练流程，但用基于扩散的策略生成器替换 actor 网络（所报告设置中为 5 步去噪）。问题表述为混合整数非线性规划；智能体动作为每用户功率与 RB 比例的连续向量，并确定性地映射为各 RB 分配给得分最高的用户。奖励综合吞吐量、QoS 满足度、功率效率与 RB 效率，并扣除 QoS 违规惩罚。

仿真遵循表 I 中的 3GPP 5G eMBB 设置：基站最大功率 46 dBm，载波 3.5 GHz，带宽 10 MHz，子载波间隔 30 kHz，100 个 360 kHz 的 RB，城区宏站路径损耗指数 3.7，最低速率 1 Mbps。单智能体结果与轮询/等功率基线及凸优化（等 RB、优化功率）基线比较；多智能体场景为三个小区、每小区五个用户。

所有 DRL 智能体均优于两种基线。PPO 吞吐量与奖励最高；九用户时约达 9 Mbps，作者称近乎 SAC 的三倍。A2C 收敛最快，SAC 最慢，DPPO 收敛快但最终低于 PPO，作者将其归因于扩散策略的动作分布更保守，另外问题的状态空间较紧凑、动作空间维度较低。多智能体情形下 PPO 同样最高且最稳定。2000 个训练回合中 PPO 训练时间最短（332.67 秒，SAC 为 4862.74 秒）；在线决策速率 A2C 与 PPO 分别为 2470 和 2455 次/秒，DPPO 推理时延低于 3 ms，作者称这符合 Near-RT RIC 的控制周期。实验在 Google Colab 上使用 Stable-Baselines3 完成。eMBB 与 URLLC/mMTC 混合场景留作未来工作。

## Key technical points (EN)

- Task: joint PRB and power allocation for eMBB in an O-RAN downlink, agents on the Near-RT RIC; single-cell and three-cell multi-agent settings (five users per cell).
- Agents: A2C, PPO, SAC and DPPO (PPO with a diffusion-based actor, 5 denoising steps).
- Baselines: round-robin with equal power; equal RB with convex-optimised power.
- Setup: 46 dBm, 3.5 GHz, 10 MHz, 30 kHz SCS, 100 RBs, 1 Mbps minimum rate.
- Results: all DRL agents beat the baselines; PPO best (about 9 Mbps with nine users, nearly three times SAC); DPPO inference below 3 ms; PPO shortest training time of the four.

## Key technical points (ZH)

- 任务：O-RAN 下行 eMBB 的 PRB 与功率联合分配，智能体位于 Near-RT RIC；单小区及三小区多智能体设置（每小区五用户）。
- 智能体：A2C、PPO、SAC 与 DPPO（PPO 搭配基于扩散的 actor，5 步去噪）。
- 基线：轮询加等功率；等 RB 加凸优化功率。
- 设置：46 dBm、3.5 GHz、10 MHz、30 kHz 子载波间隔、100 个 RB、最低速率 1 Mbps。
- 结果：所有 DRL 智能体均优于基线；PPO 最佳（九用户约 9 Mbps，近乎 SAC 的三倍）；DPPO 推理低于 3 ms；PPO 训练时间在四者中最短。

## Why it matters / what's new (EN)

The KB has several O-RAN papers on RIC-hosted control; this one is a head-to-head of four actor-critic variants on a single resource-allocation task, including a diffusion-actor variant that the authors say does not beat plain PPO here. The evidence is simulation with a small state and action space and compute-light baselines, and the paper itself leaves mixed-service scenarios to future work.

## Why it matters / what's new (ZH)

知识库已有多篇关于 RIC 承载控制的 O-RAN 论文；本文是在单一资源分配任务上对四种 actor-critic 变体的直接对比，其中包括作者称在此处并不优于普通 PPO 的扩散 actor 变体。证据来自状态和动作空间较小的仿真以及计算量较轻的基线，论文本身也将混合业务场景留作未来工作。

## Images

None.
