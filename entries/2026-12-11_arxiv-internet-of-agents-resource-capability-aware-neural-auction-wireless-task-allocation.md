---
id: 2026-12-11_arxiv-internet-of-agents-resource-capability-aware-neural-auction-wireless-task-allocation
date_published: 2026-12-09
date_found: 2026-12-11
technology: edge-ai
type: academic-paper
title_en: "Agent Capability as a Resource: Feasibility-Oriented Neural Auction for Capability-aware Task Allocation in the Internet of Agents"
title_zh: "将智能体能力视为资源：智能体互联网中面向可行性的神经拍卖式能力感知任务分配"
url: "https://arxiv.org/abs/2612.14229"
source_quality: full
topics: [internet-of-agents, task-allocation, neural-auction, wireless-uplink-downlink-resources, llm-agent-computation-memory-requirements]
topic_primary: edge-orchestration
topics_secondary: [edge-ai-networking]
novelty_score: 3
cover: "https://arxiv.org/html/2612.14229v1/A2A_system_model_draft4.png"
cover_kind: figure
---

## Summary (EN)

Yongju Tong, Jiawen Kang, Ying-Jun Angela Zhang, Jianhang Tang and co-authors consider an Internet of Agents (IoA) in which heterogeneous AI agents on vehicles, UAVs, roadside units and edge servers collaborate on distributed tasks over wired and wireless connectivity. They argue that executing a task in such a network depends on wireless communication and computing resources and also on each agent's perception, reasoning and execution capabilities. The framework describes demand-side requirements (communication, computation, memory) and supply-side physical resources and capabilities, derives pairwise resource-capability feasibility, and casts allocation as a unit-demand auction solved by a feasibility-oriented neural auction. The mechanism learns randomised allocation and payment rules that maximise expected platform revenue under a feasibility constraint, with approximate incentive compatibility pursued through empirical regret constraints and a hybrid multi-start best-misreport search.

Link: a simulated wireless link between demand and supply agents, not an over-the-air measurement. Uplink and downlink rates follow R = W log2(1 + SNR) with allocated bandwidth of 1 to 10 MHz, uplink transmit power of 20 to 26 dBm and downlink of 23 to 30 dBm, a path-loss model (3.0 exponent, 47.8 dB at 1 m reference) with shadowing, and Rician or Rayleigh small-scale fading. Supply-agent compute is set at 9 to 45 TFLOP/s, and task requirements include bytes per model parameter and per KV-cache element.

The reported results are that mean empirical regret falls by 97.9% at the cost of a 2.0% revenue decrease, and that in a vehicular driving-assistance demo it has the highest conditional task success rate (79.84% vs 74.11–76.78% for the three baselines) and end-to-end success rate (76.98%), though its matching rate (96.42%) is below the baselines' 100%.

## Summary (ZH)

Yongju Tong、Jiawen Kang、Ying-Jun Angela Zhang、Jianhang Tang 等人考虑一个智能体互联网（IoA）：车辆、无人机、路侧单元和边缘服务器上的异构 AI 智能体通过有线和无线连接协作完成分布式任务。他们认为，这类网络中任务的执行既取决于无线通信和计算资源，也取决于各智能体的感知、推理和执行能力。该框架刻画了需求侧的要求（通信、计算、内存）以及供给侧的物理资源和能力，推导成对的资源-能力可行性，并把分配问题表述为单位需求拍卖，由面向可行性的神经拍卖机制求解。该机制在可行性约束下学习随机化的分配规则和支付规则，以最大化平台期望收益，并通过经验遗憾约束和混合多起点最优谎报搜索来逼近近似的占优策略激励相容。

所经链路：需求智能体与供给智能体之间的仿真无线链路，不是空口实测。上、下行速率按 R = W log2(1 + SNR) 计算，分配带宽为 1 至 10 MHz，上行发射功率 20 至 26 dBm，下行 23 至 30 dBm，路径损耗模型（指数 3.0，1 m 参考点 47.8 dB）含阴影衰落，小尺度衰落为莱斯或瑞利。供给智能体算力设为 9 至 45 TFLOP/s，任务需求中包含每个模型参数和每个 KV 缓存元素的字节数。

报告的结果是：平均经验遗憾降低 97.9%，代价是收益下降 2.0%；在车载辅助驾驶演示中，其条件任务成功率（79.84%，三个基线为 74.11%–76.78%）和端到端成功率（76.98%）最高，但匹配率（96.42%）低于基线的 100%。

## Key technical points (EN)

- Feasibility is checked pairwise: a demand agent's requirements in compute, uplink, downlink, memory, perception, reasoning and execution must be met by a supply agent's resources and capabilities.
- The allocation and payment rules are learned by a neural network and trained under regret constraints for approximate dominant-strategy incentive compatibility.
- The hybrid multi-start best-misreport search combines global exploration with local gradient refinement to estimate regret more reliably than single-start gradient search.
- Training runs 600,000 iterations; the revenue figures under uniform and realistic valuation distributions are not directly comparable, as the paper notes.

## Key technical points (ZH)

- 可行性按成对方式检查：需求智能体在算力、上行、下行、内存、感知、推理和执行方面的要求必须由供给智能体的资源与能力满足。
- 分配规则和支付规则由神经网络学习，并在遗憾约束下训练，以逼近占优策略激励相容。
- 混合多起点最优谎报搜索把全局探索与局部梯度细化结合，比单起点梯度搜索更可靠地估计遗憾。
- 训练进行 600,000 次迭代；如论文所述，均匀和真实估值分布下的收益数字不能直接比较。

## Why it matters / what's new (EN)

Where an AI agent's task runs is decided jointly by the wireless rates between agents and by the compute and memory the task needs, so link capacity is a feasibility condition rather than a background assumption. The evaluation is a simulation with a standard path-loss and fading model and no named radio, and the gains are in auction-design metrics (regret, revenue) rather than end-to-end task latency measured over a real network.

## Why it matters / what's new (ZH)

AI 智能体的任务在哪里运行，由智能体之间的无线速率以及任务所需的算力和内存共同决定，链路容量因此是可行性条件，而不是背景假设。评估为采用标准路径损耗和衰落模型的仿真，没有指明具体无线制式，收益体现在拍卖机制设计指标（遗憾、收益）上，而不是在真实网络上测得的端到端任务时延。

## Images

None.
