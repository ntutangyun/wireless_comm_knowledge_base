---
id: 2026-12-08_arxiv-ares-agentic-workflow-edge-cloud-microservice-scheduling-cross-tier-context-transfer
date_published: 2026-12-03
date_found: 2026-12-08
technology: edge-ai
type: academic-paper
title_en: "Agentic AI over Edge-Cloud Networks: Task-Centric Microservice Orchestration under Communication Constraints"
title_zh: "边缘-云网络上的智能体 AI：通信约束下以任务为中心的微服务编排"
url: "https://arxiv.org/abs/2612.05769"
source_quality: full
topics: [agentic-AI, edge-cloud, workflow-scheduling, MILP, context-transfer, reliability, LLM-agents]
topic_primary: edge-ai-networking
topics_secondary: [edge-orchestration, compute-offloading]
novelty_score: 3
cover: "https://arxiv.org/html/2612.05769v1/revised_figures/edge-cloud-scene.png"
cover_kind: figure
---

## Summary (EN)

Yu, Zhang, Zhang and Song (Peking University) consider agentic AI workflows in which a user intent is decomposed into a DAG of interdependent service requests, each mapped to an edge or a cloud LLM agent, and each request needs the outputs and accumulated context of its predecessors. The cross-tier transfer of that growing context is the communication cost they put at the centre. They formulate a scheduling problem that maximizes end-to-end workflow success probability under latency and edge-energy constraints, with a bounded number of attempts per request (two by default in the experiments; a retry may move between edge and cloud), and propose ARES (Agentic Reliability-aware Edge-cloud Scheduling), which optimizes a lower bound of workflow reliability and turns it into a mixed-integer linear program solved to global optimality. Part of the work is stated to have been accepted at IEEE GLOBECOM 2026.

Link: a generic cross-tier edge-to-cloud link, simulated. The paper models the link rate with a Shannon-type expression (bandwidth, channel gain, noise, SNR) plus a fixed setup latency, treats intra-tier transfer as zero latency, and in the simulation sets a primary cross-tier effective rate of 1 MiB/s, a retry-migration rate of 20 MiB/s, 0.1 s setup latency and an edge communication-energy coefficient of 0.11 J/MiB. No specific radio technology is modelled. The link shapes the computation by deciding how many requests can viably be placed on stronger cloud agents within the latency budget: in the bandwidth sweep, reliability rises from a very limited to a moderate bandwidth and changes little beyond that, and the share of requests whose primary site is the cloud follows the same trend.

Task-model success probabilities are informed by API profiling of edge and cloud models on GSM8K, HumanEval, WinoGrande, ARC-C and HotpotQA, with scenario calibration of token size and computational workload; the scheduling results themselves are simulated. Against FrugalGPT-inspired and DyLAN-inspired heuristics and the classical HEFT, Min-Min and CPOP schedulers, the abstract reports at least 50% average improvement in workflow reliability in large-scale instances (12-node DAG, 9 candidate agents). In the small 8-node, 5-agent setting, where exhaustive search is feasible, ARES shows a mean pointwise relative improvement of 10.67% over the strongest baseline and mean and maximum relative losses of 2.17% and 5.37% against exhaustive search.

## Summary (ZH)

Yu、Zhang、Zhang 和 Song（北京大学）研究智能体 AI 工作流：用户意图被分解为由相互依赖的服务请求组成的 DAG，每个请求映射到边缘或云端的 LLM 智能体，且每个请求需要前序请求的输出和累积上下文。他们把这种不断增长的上下文在跨层之间的传输作为通信代价的核心。他们建立的调度问题在时延与边缘能耗约束下最大化端到端工作流成功概率，每个请求的尝试次数有上限（实验默认两次；重试可在边缘与云之间迁移），并提出 ARES（智能体可靠性感知的边-云调度），它优化工作流可靠性的下界，并将其转化为可求得全局最优解的混合整数线性规划。文中称部分工作已被 IEEE GLOBECOM 2026 接收。

所经链路：通用的边缘到云跨层链路（仿真）。论文用香农型表达式（带宽、信道增益、噪声、信噪比）加固定建立时延来建模链路速率，同层内传输视为零时延；仿真中主要跨层有效速率为 1 MiB/s，重试迁移速率为 20 MiB/s，建立时延 0.1 s，边缘通信能耗系数 0.11 J/MiB。文中未建模具体的无线技术。链路对计算的影响体现在：它决定了在时延预算内有多少请求可以可行地放到更强的云端智能体上；带宽扫描中，可靠性在带宽由极低升到中等时明显提高，之后变化很小，主要执行位置在云端的请求占比也呈相同趋势。

任务-模型成功概率参考了对边缘与云端模型在 GSM8K、HumanEval、WinoGrande、ARC-C 和 HotpotQA 上的 API 评测统计，并对 token 大小与计算负载做了场景校准；调度结果本身为仿真。与受 FrugalGPT、DyLAN 启发的启发式方法以及经典的 HEFT、Min-Min、CPOP 调度器相比，摘要报告在大规模实例（12 节点 DAG、9 个候选智能体）中工作流可靠性平均至少提高 50%。在可穷举搜索的小规模设置（8 节点、5 个智能体）中，ARES 相对最强基线的平均逐点相对提升为 10.67%，相对穷举搜索的平均与最大相对损失分别为 2.17% 和 5.37%。

## Key technical points (EN)

- Each request has candidate edge or cloud agents; the primary attempt plus a retry may use edge-to-cloud or cloud-to-edge migration, with a separate (faster) retry-migration rate in the simulation.
- Latency model: link latency is a fixed setup time plus payload over a Shannon-type rate; the control-plane delay of intent decomposition and scheduling is treated as a constant overhead and not modelled.
- ARES optimizes a lower bound of workflow reliability and evaluates the result against the true end-to-end success probability; each agent can host at most two primary requests in the experiments.
- Latency budget plays the dominant role over the tested regime; bandwidth mainly matters because it lets more requests be offloaded to the cloud without violating the latency constraint (conclusion of the paper).
- Limits of the evidence (this entry's reading, not a list in the paper): simulation with profiled task-model statistics, a single generic link model, and no deployment on a real wireless network.

## Key technical points (ZH)

- 每个请求有边缘或云端候选智能体；主尝试与重试可采用边到云或云到边迁移，仿真中重试迁移速率另设（更快）。
- 时延模型：链路时延为固定建立时间加上基于香农型速率的负载传输时间；意图分解与调度的控制面时延视为常数开销，未做建模。
- ARES 优化工作流可靠性的下界，并以真实端到端成功概率评估结果；实验中每个智能体最多承载两个主请求。
- 在所测范围内时延预算起主导作用；带宽的作用主要在于让更多请求可被卸载到云端而不违反时延约束（论文结论）。
- 证据的局限（本条目的归纳，并非论文所列）：基于画像统计的仿真、单一的通用链路模型，未在真实无线网络上部署。

## Why it matters / what's new (EN)

The paper treats the context that grows through an agent workflow as the traffic that an edge-cloud link must carry, and shows in simulation how link bandwidth changes where the agents are placed. It adds an agent-workflow example to the KB's edge and cloud orchestration entries; the link is abstract rather than a named radio, so the findings are about the scheduling model.

## Why it matters / what's new (ZH)

该文把智能体工作流中不断增长的上下文视为边-云链路必须承载的流量，并通过仿真展示链路带宽如何改变智能体的放置位置。它为 KB 中的边缘与云编排条目增加了一个智能体工作流示例；链路是抽象的而非某种具体无线技术，因此结论针对的是调度模型。
