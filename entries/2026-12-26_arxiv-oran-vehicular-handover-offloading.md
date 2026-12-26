---
id: 2026-12-26_arxiv-oran-vehicular-handover-offloading
date_published: 2026-12-24
date_found: 2026-12-26
type: academic-paper
technology: edge-ai
title_en: "Handover-aware vehicular edge offloading across O-RAN timescales (simulated)"
title_zh: "面向切换的车载边缘计算卸载：O-RAN 多时间尺度资源分配（仿真）"
url: "https://arxiv.org/abs/2612.40678"
source_quality: full
topics: [vehicular-edge-computing, O-RAN, handover, service-migration]
topic_primary: compute-offloading
topics_secondary: [edge-orchestration]
novelty_score: 2
cover: "https://arxiv.org/html/2612.40678v1/Figures/System_Model.jpg"
cover_kind: figure
---

## Summary (EN)
Mohsen Tajallifar (Qatar University), Hamid Saeedi, Nizar Zorba and Nader Mokari (arXiv 24 Dec 2026) study vehicles that split tasks between their on-board unit and servers at roadside units over a cellular uplink. A vehicle may hand over to another roadside unit much faster than a virtual machine can be set up, so the task has to travel back to the server that was provisioned for it.

The scheme assigns three decisions to three O-RAN timescales: compute allocation by the non-real-time RIC, the task split ratio by the near-real-time RIC, and subcarrier allocation by the central unit. Compute is sized in advance for the expected migration delay and for uncertain task sizes, using randomly sampled task sizes instead of the worst case.

The results are from computer simulation.

## Summary (ZH)
Mohsen Tajallifar（卡塔尔大学）、Hamid Saeedi、Nizar Zorba 与 Nader Mokari（arXiv 2026 年 12 月 24 日）研究车辆经蜂窝上行链路，把任务在车载单元和路侧单元服务器之间切分执行。车辆切换到另一个路侧单元的速度远快于虚拟机的建立，因此任务需要回传到原先为它配置资源的服务器。

方案把三个决策分到 O-RAN 的三个时间尺度：非实时 RIC 分配计算资源，近实时 RIC 决定任务切分比例，中央单元分配子载波。计算资源按预期的迁移时延和不确定的任务大小提前确定，方法是随机抽样任务大小，而非按最坏情况配置。

结果来自计算机仿真。

## Key technical points (EN)
- Migration delay depends on the backhaul rate and the number of hops between the connected and the serving roadside unit.
- Setup: 20 vehicles, 4 roadside units on a 2 km road, speeds of 20-35 m/s, 10 subcarriers of 1 MHz, 100 Mbps backhaul, task sizes around 1 Mbit.
- With a 0.2 s deadline, the non-robust solution (one sample) has about 50% outage probability; the cutting-set robust solutions have none.
- Random sampling sits between them: more samples lower the outage probability.
- All robust schemes use more resources than the non-robust one, and tasks that had to migrate use more than those that did not.

## Key technical points (ZH)
- 迁移时延取决于回传速率，以及接入路侧单元与服务路侧单元之间的跳数。
- 仿真设置：20 辆车、2 km 道路上 4 个路侧单元、车速 20-35 m/s、10 个 1 MHz 子载波、回传 100 Mbps、任务大小约 1 Mbit。
- 截止时间 0.2 s 时，非鲁棒方案（仅一个样本）中断概率约 50%；切割集鲁棒方案没有中断。
- 随机抽样介于两者之间：样本越多，中断概率越低。
- 所有鲁棒方案都比非鲁棒方案消耗更多资源，需要迁移的任务比不需要迁移的消耗更多。

## Why it matters / what's new (EN)
It puts handover into the compute allocation itself: capacity is booked knowing that some vehicles will be served by a server other than the one next to them. The evaluation shows the trade-off between resource use and missed deadlines in simulation only.

## Why it matters / what's new (ZH)
论文把切换直接纳入计算资源分配：预订算力时就考虑到部分车辆会由并非就近的服务器提供服务。评估仅在仿真中展示了资源消耗与超时之间的权衡。

## Images
![System model with roadside units and a RIC | 路侧单元与 RIC 系统模型](https://arxiv.org/html/2612.40678v1/Figures/System_Model.jpg)
