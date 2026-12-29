---
id: 2026-12-29_arxiv-metalore-isac-digital-twin-mec-factory
date_published: 2026-12-28
date_found: 2026-12-29
type: academic-paper
technology: edge-ai
title_en: "Learning to Orchestrate ISAC Robots for Spatial Digital-Twin Freshness in Smart Factories"
title_zh: "智能工厂中面向空间数字孪生新鲜度的通感一体机器人编排学习（仿真）"
url: "https://arxiv.org/abs/2612.44924"
source_quality: full
topics: [ISAC, MEC, digital-twin, DRL, age-of-information]
topic_primary: edge-orchestration
topics_secondary: []
novelty_score: 3
cover: "https://arxiv.org/html/2612.44924v1/system.jpg"
cover_kind: figure
---

## Summary (EN)
Elif Ebru Ohri, Francesca Fossati, Anastasios Giovanidis (Sorbonne University, LIP6), Dianne Scherly Varela de Medeiros and Diogo Menezes Ferrazani Mattos (Universidade Federal Fluminense) (arXiv, 28 Dec 2026; the arXiv comment states it was accepted and presented at AIxNET 2026 in Paris) study a factory in which one base station with a co-located edge server keeps a digital twin of the shop floor for robots to query.

In the proposed MetaLore-ISAC framework, each robot has one radio front end and in every slot either communicates or senses. A deep reinforcement learning agent at the edge jointly splits bandwidth and server computing capacity and sets two thresholds (zone staleness and transmission backlog); each robot applies the thresholds locally to decide whether to sense.

The evaluation is simulation only: a 200 × 200 m floor with 100 MHz of bandwidth at 1.5 GHz, Okumura-Hata path loss, a 100 GHz edge server, 5 static sensors and 15 or 20 mobile robots. With 15 robots, the learned policy keeps freshness comparable to the best fixed split while serving 48% more requests. With 20 robots, near capacity, it reduces service delay by 7.7 times and served-data staleness by 3.6 times and about doubles throughput, again against the best fixed split.

## Summary (ZH)
Elif Ebru Ohri、Francesca Fossati、Anastasios Giovanidis（索邦大学 LIP6）与 Dianne Scherly Varela de Medeiros、Diogo Menezes Ferrazani Mattos（巴西弗鲁米嫩塞联邦大学）（arXiv，2026 年 12 月 28 日；arXiv 备注称已被巴黎 AIxNET 2026 录用并宣讲）研究这样的工厂场景：一个基站及其同址边缘服务器维护车间数字孪生，供机器人查询。

在其提出的 MetaLore-ISAC 框架中，每台机器人只有一个射频前端，每个时隙要么通信、要么感知。边缘侧的深度强化学习智能体联合划分带宽和服务器算力，并设定两个门限（区域陈旧度和发送积压）；各机器人在本地按门限决定是否感知。

评估仅为仿真：200 × 200 米车间，1.5 GHz 载频、100 MHz 带宽，Okumura-Hata 路损，100 GHz 边缘服务器，5 个固定传感器和 15 或 20 台移动机器人。15 台机器人时，学习到的策略在新鲜度与最优固定划分相当的情况下多服务 48% 的请求。20 台、接近容量时，与最优固定划分相比，服务时延降为 1/7.7，所服务数据的陈旧度降为 1/3.6，吞吐约翻倍。

## Key technical points (EN)
- Sensing, service requests and twin updates compete for one pool of bandwidth and edge computing capacity.
- The agent is trained with PPO (Stable-Baselines3 default hyperparameters); the best fixed split is picked by exhaustive search over 81 static settings.
- A weighted reward trades freshness against delay; most of the freshness gain is reached at a weight of about 0.5.
- The authors note that the policy controls when robots sense but not where they move, so rarely visited zones bound the achievable freshness.

## Key technical points (ZH)
- 感知、服务请求与孪生更新竞争同一份带宽和边缘算力。
- 智能体用 PPO 训练（Stable-Baselines3 默认超参数）；最优固定划分由对 81 种静态设置穷举选出。
- 加权奖励可在新鲜度与时延之间权衡；权重约 0.5 时已获得大部分新鲜度收益。
- 作者指出该策略只控制机器人何时感知，不控制移动路线，因此很少到访的区域限制了可达到的新鲜度。

## Why it matters / what's new (EN)
Compared with the authors' earlier MetaLore, it adds robot sensing to the joint allocation of bandwidth and edge compute. Results come from the authors' simulator, not from a radio testbed.

## Why it matters / what's new (ZH)
与作者此前的 MetaLore 相比，它在带宽与边缘算力联合分配之外加入了机器人感知。结果来自作者的仿真器，而非无线试验平台。

## Images
![System model: static sensors, ISAC robots and the DRL agent at the edge server | 系统模型：固定传感器、通感一体机器人与边缘服务器上的 DRL 智能体](https://arxiv.org/html/2612.44924v1/system.jpg)
