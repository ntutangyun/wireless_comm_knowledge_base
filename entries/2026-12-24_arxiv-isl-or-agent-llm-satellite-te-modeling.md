---
id: 2026-12-24_arxiv-isl-or-agent-llm-satellite-te-modeling
date_published: 2026-12-21
date_found: 2026-12-24
type: academic-paper
technology: satellite
title_en: "ISL-OR-Agent: Autonomous Optimization Modeling for Traffic Engineering in LEO Satellite Networks"
title_zh: "ISL-OR-Agent：面向 LEO 卫星网络流量工程的自主优化建模"
url: "https://arxiv.org/abs/2612.34426"
source_quality: full
topics: [LEO, ISL, traffic-engineering, LLM-agent, gateway-selection]
topic_primary: sat-ai
topics_secondary: [leo-constellations, starlink]
novelty_score: 3
cover: "https://arxiv.org/html/2612.34426v1/Fig/isl_or_agent_framework.png"
cover_kind: figure
---

## Summary (EN)

Pengcheng Luo and Bowen Zhang (Ningbo Artificial Intelligence Institute / Shanghai Jiao Tong University) use a large language model agent to turn service rules for multi-gateway satellite traffic engineering into optimization constraints and solver code. The problem jointly decides which flows to admit, which ground gateway each uses, and the rate on each candidate inter-satellite-link path, under delay limits, shared capacity and rules such as protection against a single gateway outage. The agent runs positive and negative checks derived from the specification, refines the model, and then freezes a program that is reused on new network snapshots. An independent verifier checks each allocation.

The evaluation uses regional 256- and 512-satellite subnets built from Starlink orbital elements. Over 108 instances, the frozen program has the highest mean weighted admission of guaranteed traffic among the compared traffic-engineering methods, 98.88% against 98.71% for the next best (SRR); total demand served is 80.69% for both. In the modeling tests, the three LLM modeling baselines also pass all 15 sessions, so ISL-OR-Agent matches rather than beats them there.

## Summary (ZH)

宁波人工智能研究院／上海交通大学的 Pengcheng Luo 与 Bowen Zhang 使用大语言模型智能体，把多信关站卫星流量工程的业务规则转成优化约束和求解器代码。问题联合决定接纳哪些流、每条流使用哪个地面信关站，以及各候选星间链路路径上的速率，约束包括时延上限、共享容量，以及单信关站故障保护等规则。智能体运行由规格导出的正例与反例检查来修正模型，随后冻结程序，并在新的网络快照上复用；分配结果由独立校验器检查。

评估使用由星链轨道根数构建的 256 星与 512 星区域子网。在 108 个实例上，冻结程序的保证业务加权接纳率均值在所比较的流量工程方法中最高，为 98.88%，次优的 SRR 为 98.71%；总需求满足率两者同为 80.69%。在建模测试中，三个 LLM 建模基线同样通过全部 15 次会话，因此 ISL-OR-Agent 在此项上是持平而非超过。

## Key technical points (EN)

- One generated program finds optimal allocations on all 54 scalability instances; 95th-percentile allocation time rises from 0.415 s (96 flows) to 0.916 s (384 flows). The HAPS baseline is faster (0.215 s at 384 flows) and matches both optima on 52 of 54.
- Gateway selection raises weighted guaranteed admission by 7.84 percentage points over nearest-gateway assignment in congested instances.
- Splitting a flow across paths to the same gateway gains 0.06 points at nominal capacity and 3.73 points when inbound inter-satellite links are constrained.
- The modeling runs use Codex with GPT-6.2-Sol and the COPT 8.0.7 solver.
- Simulation only; gateway maintenance and recovery policies that span multiple orbital snapshots are listed as future work.

## Key technical points (ZH)

- 同一个生成程序在全部 54 个可扩展性实例上取得最优分配；95 分位分配时间从 0.415 s（96 条流）升至 0.916 s（384 条流）。HAPS 基线更快（384 条流时 0.215 s），在 54 个实例中有 52 个达到两项最优。
- 在拥塞实例中，相比就近信关站分配，信关站选择使保证业务加权接纳率提高 7.84 个百分点。
- 同一信关站内多路径分流在标称容量下仅增 0.06 个百分点，入向星间链路受限时增 3.73 个百分点。
- 建模实验使用 Codex（GPT-6.2-Sol）与 COPT 8.0.7 求解器。
- 仅为仿真；跨多个轨道快照的信关站维护与恢复策略列为后续工作。

## Why it matters / what's new (EN)

The LLM is used at modeling time and the per-instance decisions come from a solver program, which separates the agent from the online control path. Related KB work on LEO traffic engineering covers failure recovery (2026-12-14_arxiv-caerus-data-plane-localized-failure-recovery-leo-traffic-engineering) and MEO-controlled segment routing (2026-11-26_arxiv-persistent-fov-multipath-segment-routing-meo-controlled-leo-traffic-engineering).

## Why it matters / what's new (ZH)

LLM 只在建模阶段使用，逐实例决策由求解器程序给出，智能体因而与在线控制路径分离。KB 中相关的 LEO 流量工程工作包括故障恢复（2026-12-14_arxiv-caerus-data-plane-localized-failure-recovery-leo-traffic-engineering）与 MEO 控制的分段路由（2026-11-26_arxiv-persistent-fov-multipath-segment-routing-meo-controlled-leo-traffic-engineering）。

## Images
![ISL-OR-Agent workflow for generating and reusing a solver program | ISL-OR-Agent 生成并复用求解程序的流程](https://arxiv.org/html/2612.34426v1/Fig/isl_or_agent_framework.png)
![Rerouting an emergency video flow through an alternative gateway after a local outage | 局部故障后经备用信关站改道应急视频流](https://arxiv.org/html/2612.34426v1/Fig/isl_or_agent_intro.png)
