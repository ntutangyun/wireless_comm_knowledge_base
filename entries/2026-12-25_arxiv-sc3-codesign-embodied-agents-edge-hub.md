---
id: 2026-12-25_arxiv-sc3-codesign-embodied-agents-edge-hub
date_published: 2026-12-24
date_found: 2026-12-25
type: academic-paper
technology: edge-ai
title_en: "Mission-Time-Constrained SC3 Co-Design for the Internet of Embodied AI Agents"
title_zh: "任务时限下的具身智能体互联网感知-通信-计算-控制协同设计（仿真）"
url: "https://arxiv.org/abs/2612.40344"
source_quality: full
topics: [embodied-AI, edge-information-hub, UAV, control, resource-allocation]
topic_primary: edge-orchestration
topics_secondary: [edge-ai-networking]
novelty_score: 2
cover: "assets/2026-12-25_arxiv-sc3-codesign-embodied-agents-edge-hub/cover.png"
cover_kind: screenshot
---

## Summary (EN)
Yueshan Lin and co-authors (Tsinghua University and other institutions, arXiv 24 Dec 2026) consider rescue agents served by an edge information hub carried on an autonomous aerial vehicle. In each closed loop, one agent uploads sensing data, the hub runs inference and produces a command, and a second agent carries it out. The loops share the hub's bandwidth, transmit power and computing capacity.

Because a rescue mission has limited time, the authors optimise over a finite number of control cycles rather than long-run averages. They jointly set cycle-time shares, bandwidth, hub transmit power, computing frequency and control estimation error to minimise the mean linear quadratic regulator (LQR) cost, using successive convex approximation.

In simulation the co-design lowers mean LQR cost by 24% on average against four benchmarks. The setup is illustrative: five loops and 20 cycles of 0.1 s, with 1 kHz total bandwidth and 0.01 GHz total computing frequency; the authors say these small budgets are not intended to represent the full capacity of a practical hub.

## Summary (ZH)
Yueshan Lin 等（清华大学等机构，arXiv 2026 年 12 月 24 日）考虑由自主飞行器搭载的边缘信息枢纽为救援智能体提供服务。每个闭环中，一个智能体上传感知数据，枢纽运行推理并生成指令，另一个智能体执行。各闭环共享枢纽的带宽、发射功率和计算能力。

由于救援任务时间有限，作者在有限个控制周期内做优化，而非按长期平均。联合配置周期时间分配、带宽、枢纽发射功率、计算频率和控制估计误差，以最小化平均线性二次型（LQR）代价，用逐次凸逼近求解。

仿真中该协同设计相对四个基准平均降低 LQR 代价 24%。设置仅为示意：5 个闭环、20 个 0.1 s 周期、总带宽 1 kHz、总计算频率 0.01 GHz；作者说明这些较小的资源预算并不代表实际枢纽的全部带宽或算力。

## Key technical points (EN)
- Link model: a simulated air-to-ground channel at 5.8 GHz with line-of-sight and non-line-of-sight losses; the hub is fixed at 200 m altitude and agents are spread over a 3,000 m radius.
- For fixed resource allocations the optimal cycle-time split has a closed form.
- The algorithm reaches its stopping criterion within 11 iterations in ten random systems.
- The gain grows as the bandwidth budget shrinks.

## Key technical points (ZH)
- 链路模型：5.8 GHz 仿真空地信道，含视距与非视距损耗；枢纽固定在 200 m 高度，智能体分布在半径 3,000 m 范围内。
- 资源分配固定时，最优周期时间划分有闭式解。
- 在十组随机系统中，算法在 11 次迭代内达到停止条件。
- 带宽预算越小，增益越明显。

## Why it matters / what's new (EN)
The objective is the control cost of the physical task within its time window, so radio and computing shares are set by how much each loop's control benefits. Inference is represented only by an illustrative computing intensity per bit, not by a specific AI model.

## Why it matters / what's new (ZH)
优化目标是任务时间窗内物理任务的控制代价，因此无线与计算资源按各闭环控制获益多少来分配。推理仅以示意性的每比特计算强度表示，并未使用具体 AI 模型。

## Images
None.
