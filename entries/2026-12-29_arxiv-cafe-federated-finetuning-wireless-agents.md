---
id: 2026-12-29_arxiv-cafe-federated-finetuning-wireless-agents
date_published: 2026-12-26
date_found: 2026-12-29
type: academic-paper
technology: edge-ai
title_en: "Curvature-Aware Federated Edge Fine-Tuning: An Adaptive Sparse Framework with Fisher Information for Wireless Embodied Agents"
title_zh: "CAFE：面向无线具身智能体的曲率感知联邦边缘微调（仿真上行链路）"
url: "https://arxiv.org/abs/2612.42494"
source_quality: full
topics: [federated-learning, LoRA, uplink-compression, embodied-agents]
topic_primary: edge-federated-learning
topics_secondary: [edge-ai-networking]
novelty_score: 3
cover: "https://arxiv.org/html/2612.42494v1/fig1_0430.png"
cover_kind: figure
---

## Summary (EN)
Lin Li, Lixin Li, Wensheng Lin, Yufeng Zheng (Northwestern Polytechnical University; Lixin Li and Wensheng Lin also with DecoreX Intelligent Technologies) and Zhu Han (University of Houston) study federated fine-tuning of a large model across robots, drones and vehicles over a wireless uplink (arXiv, 26 Dec 2026; the authors state acceptance at IEEE GLOBECOM 2026).

The framework, CAFE, scores each LoRA update parameter with diagonal Fisher information and uploads only the highest-scoring ones. How many fit in a round is computed from the instantaneous uplink rate and a latency deadline. A second component projects the aggregated updates of different task groups into orthogonal subspaces.

The link is simulated, not measured: a block-fading uplink following 3GPP TR 38.901 UMi at 3.5 GHz, in three regimes the authors call cellular cell-edge (about 5 Mbps), WiFi-6 edge (about 20 Mbps) and mobile edge (5-40 Mbps). The experiment uses 40 clients running OpenVLA-7B on the LIBERO benchmark. In the mobile-edge regime, CAFE with a fixed 5% budget reaches a 57.4% average task success rate at 8.5 MB per round, against 48.5% for SCAFFOLD with full 144 MB uploads and 63.0% for centralized training.

## Summary (ZH)
Lin Li、Lixin Li、Wensheng Lin、Yufeng Zheng（西北工业大学；其中 Lixin Li 与 Wensheng Lin 同时任职于 DecoreX Intelligent Technologies）与 Zhu Han（休斯敦大学）研究机器人、无人机和车辆通过无线上行链路对大模型做联邦微调（arXiv，2026 年 12 月 26 日；作者称已被 IEEE GLOBECOM 2026 录用）。

该框架名为 CAFE，用对角 Fisher 信息给每个 LoRA 更新参数打分，只上传得分最高的部分。每轮能传多少，由瞬时上行速率和时延期限计算得出。另一个组件把不同任务组聚合后的更新投影到相互正交的子空间。

链路为仿真而非实测：按 3GPP TR 38.901 UMi 建模的 3.5 GHz 块衰落上行链路，分三种场景，作者分别称为蜂窝小区边缘（约 5 Mbps）、WiFi-6 边缘（约 20 Mbps）和移动边缘（5-40 Mbps）。实验为 40 个客户端在 LIBERO 基准上运行 OpenVLA-7B。在移动边缘场景下，固定 5% 预算的 CAFE 每轮上传 8.5 MB，平均任务成功率 57.4%；上传完整 144 MB 的 SCAFFOLD 为 48.5%，集中式训练为 63.0%。

## Key technical points (EN)
- Per-round parameter budget K(t) is derived from the Shannon capacity of each client's modelled uplink and the deadline (60 s); the system takes the minimum over clients.
- Mobile-edge regime, task success: FedAvg full 44.3%, HetLoRA 44.6%, SCAFFOLD 48.5%, FedAvg+TopK at 5% 30.9%, CAFE at fixed 5% 57.4%.
- With the channel-adaptive budget, CAFE reaches 59.2% at a mean 17.3 MB per round (range 8.5-68.0 MB), and passes 50% success in 78 rounds against 90 for the fixed budget.
- Ablation at 5% budget in the cell-edge regime: Fisher scoring alone 36.4%, orthogonal projection with TopK 48.1%, both 57.4%.

## Key technical points (ZH)
- 每轮参数预算 K(t) 由各客户端建模上行链路的香农容量和时延期限（60 秒）推出，系统取各客户端中的最小值。
- 移动边缘场景任务成功率：完整上传的 FedAvg 44.3%，HetLoRA 44.6%，SCAFFOLD 48.5%，5% 预算的 FedAvg+TopK 30.9%，固定 5% 预算的 CAFE 57.4%。
- 采用信道自适应预算时，CAFE 平均每轮 17.3 MB（范围 8.5-68.0 MB），成功率 59.2%；达到 50% 成功率用 78 轮，固定预算为 90 轮。
- 小区边缘场景 5% 预算下的消融：仅 Fisher 打分 36.4%，正交投影加 TopK 48.1%，两者结合 57.4%。

## Why it matters / what's new (EN)
The paper ties the choice of which model parameters to send to the instantaneous capacity of the uplink, for a vision-language-action model. All results are simulations; the regime labelled WiFi-6 is a channel configuration, not a measurement on Wi-Fi hardware.

## Why it matters / what's new (ZH)
论文针对视觉-语言-动作模型，把“上传哪些模型参数”与上行链路的瞬时容量绑定起来。全部结果来自仿真；标为 WiFi-6 的场景只是一种信道配置，并非在 Wi-Fi 硬件上的实测。

## Images
![CAFE system architecture | CAFE 系统架构](https://arxiv.org/html/2612.42494v1/fig1_0430.png)
