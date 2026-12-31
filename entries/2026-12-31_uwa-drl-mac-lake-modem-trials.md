---
id: 2026-12-31_uwa-drl-mac-lake-modem-trials
date_published: 2026-05-11
date_found: 2026-12-31
type: academic-paper
technology: underwater
title_en: "Is DRL-based MAC Ready for Underwater Acoustic Networks? Exploring Its Practicality in Real Field Experiments"
title_zh: "基于深度强化学习的 MAC 能用于水声网络了吗？在真实外场试验中检验其实用性"
url: "https://arxiv.org/abs/2605.10144"
source_quality: full
topics: [UWA-networking, MAC, reinforcement-learning, lake-trial]
topic_primary: uwa-networking
topics_secondary: [uwa-systems]
novelty_score: 3
cover: "https://arxiv.org/html/2605.10144v1/fig/5.png"
cover_kind: figure
---

## Summary (EN)
Jiani Guo, Shanshan Song and co-authors (Jilin University, with the University of Houston and Hohai University) ask whether medium access control (MAC) based on deep reinforcement learning (DRL) is usable in underwater acoustic networks. From a five-node deployment in the Danjiangkou Reservoir in 2024 they report three practical problems: the delay before a sender learns the outcome of a packet is uncertain, each node overhears only part of what the others send, and there is a trade-off between throughput and fairness.

Their protocol, EA-MAC, works like slotted ALOHA with a deep Q-network in every sender deciding whether to transmit in each slot. It adds a fairness penalty, an aggregated acknowledgement from the sink that also carries each sender's position in a transmission queue, and a step that infers missing observations from acknowledgements and past behaviour.

EA-MAC and baseline protocols were run on underwater acoustic modems in Songhua Lake in May and October 2025 (four senders, one sink, 100 steps per protocol). With senders at different distances from the sink, the sink received 186 packets with EA-MAC, against 143 for the best DRL baseline listed (DL-MAC, three learning senders) and 93 for TDMA. With senders at equal distance it received 84 with EA-MAC, against 88 for TDMA and 105 for DL-MAC with three learning senders; the authors note that this DL-MAC run had a reception ratio of only 0.33, lower than that of EA-MAC and TDMA.

## Summary (ZH)
吉林大学的 Jiani Guo、Shanshan Song 等（合作单位为休斯敦大学和河海大学）研究基于深度强化学习（DRL）的介质访问控制（MAC）能否用于水声网络。他们在 2024 年丹江口水库的五节点布放中归纳出三个实际问题：发送方得知一个数据包结果所需的时延不确定；每个节点只能旁听到其他节点的一部分发送；吞吐与公平性之间存在取舍。

所提协议 EA-MAC 类似时隙 ALOHA，每个发送节点用深度 Q 网络决定每个时隙是否发送；另外加入公平性惩罚项、由汇聚节点发出的聚合确认（同时带回发送方在发送队列中的位置），以及根据确认信息和历史行为补全缺失观测的步骤。

EA-MAC 与各基线协议于 2025 年 5 月和 10 月在松花湖的水声调制解调器上运行（4 个发送节点、1 个汇聚节点，每个协议 100 步）。发送节点与汇聚节点距离不等时，汇聚节点用 EA-MAC 收到 186 个包，列出的最好 DRL 基线（DL-MAC，三个学习节点）为 143 个，TDMA 为 93 个。距离相等时 EA-MAC 为 84 个，TDMA 为 88 个，三个学习节点的 DL-MAC 为 105 个；作者指出该 DL-MAC 的接收比例只有 0.33，低于 EA-MAC 和 TDMA。

## Key technical points (EN)
- Link: acoustic, underwater, modems at 21-31 kHz, 100 bit/s, 30 W transmit power, about 5 s between two transmissions.
- Range: the lake distances are not stated in the text; simulations place senders 1-5 km from the sink.
- Test environment: field experiments in Songhua Lake (2025), plus Aqua-Sim Fg (ns-3) simulation; motivating observations from the Danjiangkou Reservoir (2024).
- Field parameters in the paper's table: 10-byte packets, 9 s slots.
- In the field observations, the share of packets one node received from another ranged from 24% to 100% and differed by direction.

## Key technical points (ZH)
- 链路：水下声学，调制解调器工作于 21–31 kHz，100 bit/s，发射功率 30 W，两次发送之间的状态切换约 5 s。
- 距离：正文未给出湖试节点距离；仿真中发送节点距汇聚节点 1–5 km。
- 测试环境：松花湖实地试验（2025 年），以及 Aqua-Sim Fg（ns-3）仿真；问题归纳来自丹江口水库观测（2024 年）。
- 论文参数表：数据包 10 字节，时隙 9 s。
- 实地观测中，一个节点收到另一节点数据包的比例在 24% 到 100% 之间，且同一链路两个方向不对称。

## Why it matters / what's new (EN)
A MAC comparison run on real modems in a lake, not only in simulation. The result depends on geometry: the gain over TDMA appears where propagation-delay differences let packets overlap in time, and is absent when all senders are equally far from the sink. The counts cover 100 steps per protocol and no spread across repeated runs is given.

## Why it matters / what's new (ZH)
这是在湖中真实调制解调器上做的 MAC 对比，而非仅靠仿真。结果取决于几何布局：当传播时延差使多个包能在时间上重叠时，相对 TDMA 才有增益；各发送节点距离相等时则没有。各协议只统计了 100 步，未给出重复实验的离散程度。

## Images
![EA-MAC overview | EA-MAC 总体结构](https://arxiv.org/html/2605.10144v1/fig/5.png)
![Equal-distance lake topology, Songhua Lake | 松花湖等距拓扑](https://arxiv.org/html/2605.10144v1/fig/4a.png)
![Unequal-distance lake topology, Songhua Lake | 松花湖不等距拓扑](https://arxiv.org/html/2605.10144v1/fig/4c.png)
