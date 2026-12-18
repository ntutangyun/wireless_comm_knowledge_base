---
id: 2026-12-18_arxiv-wos-plus-wait-for-optimal-set-wireless-federated-learning-jsac
date_published: 2026-12-16
date_found: 2026-12-18
type: academic-paper
technology: edge-ai
title_en: "WOS+: Wait-for-Optimal-Set for Wireless Federated Learning"
title_zh: "WOS+：面向无线联邦学习的最优集合等待策略"
url: "https://arxiv.org/abs/2612.25876"
source_quality: full
topics: [wireless-federated-learning, client-selection, resource-block-allocation, MCS-selection, semi-asynchronous-FL]
topic_primary: edge-federated-learning
topics_secondary: [edge-orchestration]
novelty_score: 3
---

## Summary (EN)
Fangtong Zhou, Yi Shi, Yubo Wu, Shiva Acharya, Luiz DaSilva, Sastry Kompella, Wenjing Lou and Y. Thomas Hou (Virginia Tech and Nexcepta) address client selection and aggregation for federated learning (FL) over wireless uplinks. "Wait-for-all" is slowed by stragglers, "Wait-for-one" converges slowly because updates are stale, and "Wait-for-K" needs a value of K that the authors describe as hard to choose because round duration, wireless channel conditions and scheduling are tightly coupled. WOS+ (Wait-for-Optimal-Set) instead sets a cut-off time in each round from a model-version-gap threshold, the clients' model-version gaps and their completion times, so no K is specified. The threshold is stage-adaptive: large early in training, tightened as training proceeds.

On the wireless side, WOS+ jointly allocates resource blocks (RBs), selects the modulation and coding scheme (MCS) and controls power so a client can transmit immediately when its local training finishes. The paper is the author accepted manuscript of an IEEE Journal on Selected Areas in Communications article (vol. 44, pp. 6201-6217, 2026; accepted 13 October 2026), and an earlier version was presented at IEEE MILCOM, October 2025.

The evaluation is simulated. One UAV hovering at 100 m acts as the aggregation server for N = 20 robots within a 100 m radius; 10 MHz of bandwidth is allocated, with the uplink split into M = 40 RBs of 180 kHz and the rest reserved for downlink broadcast (downlink time is ignored). Channels are 2x2 Rayleigh fading with log-distance path loss, -174 dBm/Hz noise density, 23 dBm maximum transmit power and a robot speed of up to 1.6 m/s (coherence time about 50 ms, scheduling frame 50 ms). Models are a two-hidden-layer DNN (314 KB) on MNIST and a CNN (1.7 MB) on Fashion-MNIST and CIFAR-10, with non-IID partitions. Within a 90 s wall-clock budget WOS+ converges faster and ends more accurate than Wait-for-all, Wait-for-one and two Wait-for-K baselines; the authors report test-accuracy improvements of up to 20 %, 25 % and 35 % on MNIST, Fashion-MNIST and CIFAR-10 respectively.

## Summary (ZH)
Virginia Tech 与 Nexcepta 的 Fangtong Zhou、Yi Shi、Yubo Wu、Shiva Acharya、Luiz DaSilva、Sastry Kompella、Wenjing Lou 和 Y. Thomas Hou 研究无线上行链路上联邦学习（FL）的客户端选择与聚合。"Wait-for-all" 受落后者拖累，"Wait-for-one" 因更新陈旧而收敛缓慢，"Wait-for-K" 需要确定 K 值，作者称这很难，因为轮时长、无线信道条件与调度策略紧密耦合。WOS+（Wait-for-Optimal-Set）则根据模型版本差阈值、各客户端的模型版本差和完成时间，在每轮确定截止时间，因而无需指定 K。阈值随训练阶段自适应：早期较大，随训练推进逐步收紧。

在无线侧，WOS+ 联合进行资源块（RB）分配、调制编码方案（MCS）选择和功率控制，使客户端在本地训练完成后即可立即上传。该论文是 IEEE Journal on Selected Areas in Communications 文章的作者接受稿（第 44 卷，第 6201-6217 页，2026 年；2026 年 10 月 13 日接受），早期版本曾在 2025 年 10 月的 IEEE MILCOM 上发表。

评估为仿真。一架悬停于 100 m 高度的无人机作为 N = 20 个机器人（分布于半径 100 m 的圆形区域）的聚合服务器；总带宽 10 MHz，上行划分为 M = 40 个 180 kHz 的 RB，其余留给下行广播（下行时间忽略）。信道为 2x2 瑞利衰落加对数距离路径损耗，噪声功率谱密度 -174 dBm/Hz，最大发射功率 23 dBm，机器人速度最高 1.6 m/s（相干时间约 50 ms，调度帧 50 ms）。模型为 MNIST 上的两隐层 DNN（314 KB）以及 Fashion-MNIST 和 CIFAR-10 上的 CNN（1.7 MB），数据划分为非独立同分布。在 90 秒墙钟时间预算内，WOS+ 比 Wait-for-all、Wait-for-one 和两种 Wait-for-K 基线收敛更快、最终精度更高；作者报告在 MNIST、Fashion-MNIST 和 CIFAR-10 上测试准确率分别最高提升 20 %、25 % 和 35 %。

## Key technical points (EN)
- Link: robot-to-UAV uplink, 10 MHz split into 40 RBs of 180 kHz, 2x2 Rayleigh fading with path loss; simulated.
- Cut-off time per round from the model-version-gap threshold, the gaps and the completion times; no K to tune.
- Stage-adaptive gap threshold (large early, tightened later); the paper reports that a large threshold becomes harmful in later rounds.
- Joint RB allocation, MCS selection and power allocation for immediate uplink after local training.
- Baselines: Wait-for-all, Wait-for-one, two Wait-for-K variants; five independent runs; N = 20, M = 40, 90 s deadline in the case study.
- Reported accuracy gains: up to 20 % (MNIST), 25 % (Fashion-MNIST), 35 % (CIFAR-10).

## Key technical points (ZH)
- 链路：机器人到无人机的上行，10 MHz 划分为 40 个 180 kHz RB，2x2 瑞利衰落加路径损耗；仿真。
- 每轮的截止时间由模型版本差阈值、版本差与完成时间决定，无需调 K。
- 阶段自适应的版本差阈值（早期大、后期收紧）；论文报告较大的阈值在后期轮次中变得有害。
- 联合 RB 分配、MCS 选择与功率分配，使客户端本地训练完成后立即上传。
- 基线：Wait-for-all、Wait-for-one、两种 Wait-for-K；五次独立运行；案例研究中 N = 20、M = 40、期限 90 秒。
- 报告的准确率提升：最高 20 %（MNIST）、25 %（Fashion-MNIST）、35 %（CIFAR-10）。

## Why it matters / what's new (EN)
This is an accepted JSAC manuscript in which the radio resources (RB allocation, MCS and power under time-varying frequency-selective channels) and the FL round schedule are optimised together; the authors contrast it with FL work that assumes static channels, fixed-rate links or RB-agnostic scheduling. The evidence is simulation of a UAV-and-robots scenario with small models; no hardware experiment is reported, and the accuracy gains are relative to the stated baselines within a fixed wall-clock budget.

## Why it matters / what's new (ZH)
这是一篇已被 JSAC 接受的稿件，在时变频率选择性信道下，将无线资源（RB 分配、MCS 和功率）与 FL 轮次调度联合优化；作者将其与假设静态信道、固定速率链路或与 RB 无关调度的 FL 工作作对比。证据为 UAV 加机器人场景下、使用小模型的仿真；未报告硬件实验，准确率提升是相对于所述基线、在固定墙钟预算内取得的。

## Images
![WOS+ framework | WOS+ 框架](https://arxiv.org/html/2612.25876v1/framework.png)
