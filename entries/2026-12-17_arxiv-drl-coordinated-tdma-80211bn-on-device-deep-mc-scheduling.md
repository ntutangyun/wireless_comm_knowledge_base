---
id: 2026-12-17_arxiv-drl-coordinated-tdma-80211bn-on-device-deep-mc-scheduling
date_published: 2026-10-13
date_found: 2026-12-17
type: academic-paper
technology: wifi
title_en: "Deep Reinforcement Learning Based Coordinated TDMA for IEEE 802.11bn (Wi-Fi 8)"
title_zh: "面向 IEEE 802.11bn（Wi-Fi 8）的深度强化学习协调 TDMA"
url: "https://arxiv.org/abs/2612.23046"
source_quality: full
topics: [802.11bn, MAPC, Co-TDMA, deep-reinforcement-learning, ns-3, TXOP-scheduling]
topic_primary: mapc-cosr
topics_secondary: [ai-for-wifi, rtwt-latency]
novelty_score: 3
---

## Summary (EN)
The paper (Seungmin Lee, Changmin Lee, Si-Chan Noh, Joonsoo Lee; arXiv submitted 13 Oct 2026, announced in December) studies coordinated TDMA (Co-TDMA), a multi-AP coordination (MAPC) scheme in 802.11bn, which the authors describe as simple and effective at reducing worst-case latency. Its performance depends on how transmissions are scheduled inside a transmission opportunity (TXOP). The authors propose an on-device online-learning scheduler built on a memory- and compute-efficient deep reinforcement learning (DRL) algorithm and a reward that regulates the latency-throughput trade-off.

The sharing AP is the agent. At each step after the first downlink transmission in a TXOP it chooses downlink, uplink or Co-TDMA (the latter serving voice traffic inside a video TXOP). The base algorithm is Double DQN modified in two ways: a delayed replay buffer for delayed rewards, and "Deep MC", which replaces one-step TD targets with full-episode Monte Carlo returns, one TXOP per episode. This removes the target network and next-state storage; the paper estimates about 399 KB of memory versus 793 KB for DDQN and a training workload about 1.67x lower (9.93 vs 16.54 MFLOPs on an analytical Cortex-A53 roofline estimate, with inference of about 1.38 microseconds, below the 16 microsecond SIFS). The reward is -1 for infeasible actions, -0.1 for failed transmissions, and otherwise a weighted unimodal function of MPDU waiting time centered on a reference latency.

Evaluation is in ns-3: a coordinated BSS of two APs plus two legacy BSSs in a 2x2 grid 20 m apart, 5 GHz, 80 MHz, MCS 7, 21 dBm, 2 to 6 video STAs per BSS, with 300 ms (video) and 50 ms (voice) expiry. Baselines are EDCA, a rule-based Co-TDMA (RCo-TDMA) from prior work, and DDQN. The text reports that the DRL schedulers beat EDCA and RCo-TDMA on voice latency and MPDU loss as congestion rises, at some cost in aggregate throughput, and that a larger reward parameter (lambda = 1 vs 0.1) lowers latency and loss but slightly reduces throughput. With the rule-based scheme the coordinated BSS's gain raises latency and loss in the legacy BSSs, whereas with DRL scheduling both improve, which the authors attribute to the agent adapting to collisions in the neighboring BSS.

## Summary (ZH)
本文（Seungmin Lee、Changmin Lee、Si-Chan Noh、Joonsoo Lee；arXiv 于 2026 年 10 月 13 日提交，12 月公布）研究 802.11bn 中的协调 TDMA（Co-TDMA）这一多 AP 协调（MAPC）方案，作者称其简单且能有效降低最坏情况时延。其性能取决于在传输机会（TXOP）内如何调度传输。作者提出一种基于内存与算力高效的深度强化学习（DRL）算法的设备端在线学习调度器，并设计了调节时延与吞吐折中的奖励。

共享 AP 充当智能体：在 TXOP 内首次下行传输之后的每一步，它在下行、上行和 Co-TDMA（在视频 TXOP 内服务语音流量）之间选择。基础算法为 Double DQN，并做了两处改动：用延迟回放缓冲区处理延迟奖励；以“Deep MC”用整回合蒙特卡洛回报取代单步 TD 目标（每个 TXOP 为一个回合）。这样去掉了目标网络和下一状态存储；论文估计内存约 399 KB（DDQN 为 793 KB），训练计算量约低 1.67 倍（基于 Cortex-A53 roofline 的解析估算，为 9.93 对 16.54 MFLOPs；推理约 1.38 微秒，低于 16 微秒的 SIFS）。奖励为：不可行动作 -1，传输失败 -0.1，其余为以参考时延为中心的、关于 MPDU 等待时间的单峰函数加权和。

评估在 ns-3 中进行：由两个 AP 组成的协调 BSS 加两个 legacy BSS，呈 2x2 网格、间距 20 m，5 GHz、80 MHz、MCS 7、21 dBm，每个 BSS 2 至 6 个视频 STA，视频与语音的过期时间分别为 300 ms 和 50 ms。基线为 EDCA、先前工作的基于规则的 Co-TDMA（RCo-TDMA）和 DDQN。正文报告：随着拥塞加剧，DRL 调度器在语音时延和 MPDU 丢失上优于 EDCA 和 RCo-TDMA，代价是聚合吞吐有所下降；较大的奖励参数（lambda = 1，对比 0.1）使时延与丢失更低，吞吐略降。采用基于规则的方案时，协调 BSS 的收益会使 legacy BSS 的时延和丢失上升，而采用 DRL 调度时两者均得到改善，作者将其归因于智能体能适应相邻 BSS 的冲突。

## Key technical points (EN)
- Agent: the sharing AP; actions per step are DL, UL or Co-TDMA; state includes access category, feasibility flags, queue levels, a GMM-based channel parameter, queuing-delay statistics and remaining TXOP time.
- Deep MC: Monte Carlo returns per TXOP replace one-step TD targets, dropping the target network and next-state storage (about 399 KB vs 793 KB).
- Compute: analytical estimate of 0.207 ms vs 0.345 ms training runtime and about 1.38 microseconds inference on a Cortex-A53; not measured on target hardware.
- Reward: unimodal in MPDU waiting time around a reference latency, with lambda controlling the penalty.
- Setup: ns-3, 5 GHz / 80 MHz / MCS 7, 30 iterations of 5,000 training steps then a 9 s evaluation.
- Caveats noted in the paper: evaluation is in ns-3; one real-time application (voice); runtime is estimated analytically; throughput is traded for latency by design under DRL scheduling; Monte Carlo return estimation has high variance, which the authors bound by limiting each episode to one TXOP.

## Key technical points (ZH)
- 智能体为共享 AP；每步动作为下行、上行或 Co-TDMA；状态含接入类别、可行性标志、队列水平、基于 GMM 的信道参数、排队时延统计和剩余 TXOP 时间。
- Deep MC：按 TXOP 的蒙特卡洛回报取代单步 TD 目标，去掉目标网络和下一状态存储（约 399 KB 对 793 KB）。
- 算力：Cortex-A53 上训练耗时 0.207 ms 对 0.345 ms、推理约 1.38 微秒，均为解析估算，未在目标硬件上实测。
- 奖励：关于 MPDU 等待时间、以参考时延为中心的单峰函数，lambda 控制惩罚强度。
- 设置：ns-3，5 GHz / 80 MHz / MCS 7，30 次迭代，每次 5,000 训练步，随后 9 s 评估。
- 论文中注明的注意事项：评估在 ns-3 中进行；仅一种实时应用（语音）；运行时间为解析估算；DRL 调度按设计以吞吐换取时延；蒙特卡洛回报估计方差较高，作者通过将每个 episode 限定为一个 TXOP 来约束。

## Why it matters / what's new (EN)
The paper's own claim is the memory and compute reduction of Deep MC relative to DDQN, aimed at running the learner on the AP itself. The numeric latency gains appear only in figures, so this entry does not quote them. Note that the arXiv submission date (13 Oct 2026) is two months before the December listing.

## Why it matters / what's new (ZH)
论文自身的主张是 Deep MC 相对 DDQN 在内存与计算量上的降低，目标是让学习器能在 AP 本身上运行。具体的时延收益数值只出现在图中，因此本条目不引用。注意 arXiv 提交日期（2026 年 10 月 13 日）早于 12 月的列表两个月。

## Images
![Enterprise topology with MAPC | 带 MAPC 的企业网络拓扑](https://arxiv.org/html/2612.23046v1/Figures/system_topology.png)
![DRL framework | DRL 框架](https://arxiv.org/html/2612.23046v1/Figures/system-framework3.png)
