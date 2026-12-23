---
id: 2026-12-23_arxiv-sparc-priority-safe-sparse-leo-control
date_published: 2026-12-22
date_found: 2026-12-23
type: academic-paper
technology: satellite
title_en: "Priority-Safe Control of Sparse LEO Satellite Networks with Federated Capacity Booking"
title_zh: "带联邦容量预订的稀疏低轨卫星网络优先级安全控制"
url: "https://arxiv.org/abs/2612.36263"
source_quality: full
topics: [LEO, inter-satellite links, traffic engineering, gateway diversity, federated learning, topology design]
topic_primary: leo-constellations
topics_secondary: [sat-ai]
novelty_score: 3
cover: "https://arxiv.org/html/2612.36263v1/figs/fig5_map_compare.png"
cover_kind: figure
---

## Summary (EN)

Hassan Khodaiemehr and co-authors at the University of British Columbia (Okanagan) address sparse LEO constellations, where the inter-satellite topology can disconnect, a few gateways become bottlenecks and capacity must be booked before mission traffic appears. The paper formulates multi-class control as a lexicographic program, decomposes it by timescale and presents a framework called Sparc.

Sparc has four parts. A polynomial heuristic builds a topology within the optical-terminal budget, with certificates for connectivity or two-edge-connectivity of the output. Traffic engineering uses gateway-diverse candidate paths and a sequence of linear programs that the authors prove keeps higher-class totals unaffected by lower-class demand; they also show that fixed class weights can invert priorities on long paths. A staged access change prepares the next satellite path while the old one still carries traffic. Capacity booking uses conditional quantiles, approximated by a federated forecaster (FL-Book) with shared layers and a site-specific output layer.

The case study is 198 satellites in two shells modelled on public Telesat Lightspeed parameters, with four Canadian Arctic sites, five gateways and 32 demands in five classes; traffic volumes and capacities are planning assumptions. At three times the planned load and with 30 matched seeds, Sparc delivers a mean per-minute fraction of 99.7–100% across seven scenarios, against 3–4% for TinyLEO, 31–48% for an in-project weighted-priority baseline and 62–72% for max-min fair traffic engineering. TinyLEO's traffic-driven plan leaves 79 satellites without a link in this thin-demand case.

The authors also report limits. The topology comparison is not at equal optical power. In a packet emulator the route-stability term reduces route changes and C2 loss but lengthens the longest receipt gap in every seed of a three-seed comparison. FL-Book beats a recent-traffic booking rule by 1.8–3.2 points at equal unused allocation, but an equally informed local model does slightly better than the federated one, so the authors attribute the gain to notice-aware quantile booking rather than parameter sharing.

## Summary (ZH)

不列颠哥伦比亚大学（Okanagan 校区）的 Hassan Khodaiemehr 等人研究稀疏低轨星座：星间拓扑可能断开，少数信关站成为瓶颈，且必须在任务流量出现之前预订容量。论文将多类别控制建模为字典序规划，按时间尺度分解，并提出框架 Sparc。

Sparc 包含四部分。多项式启发式算法在光终端数量预算内构建拓扑，并对输出给出连通性或双边连通性证明。流量工程使用信关站多样化的候选路径，以及一组线性规划；作者证明低优先级需求不会影响高优先级的总分配量，并指出固定类别权重在长路径上可能造成优先级倒置。分阶段接入切换在旧路径仍承载流量时先准备好下一颗卫星的路径。容量预订采用条件分位数，由带共享层和站点专属输出层的联邦预测器（FL-Book）近似。

案例为按公开的 Telesat Lightspeed 参数建模的两层 198 颗卫星，含 4 个加拿大北极站点、5 个信关站和五类共 32 个业务需求；业务量与容量属于规划假设。在计划负载 3 倍、30 个配对随机种子下，Sparc 在七种场景中的平均逐分钟交付比例为 99.7–100%，TinyLEO 为 3–4%，项目内实现的加权优先级基线为 31–48%，最大最小公平流量工程为 62–72%。在该稀疏需求场景下，TinyLEO 的流量驱动方案使 79 颗卫星没有任何链路。

作者同时给出局限。拓扑对比并非在相同光功率下进行。在报文级仿真器中，路由稳定项减少了路由变化与 C2 丢包，但在三个种子的对比中最长接收间隙在每个种子上都更长。在相同未用分配量下，FL-Book 比按近期流量预订的规则多交付 1.8–3.2 个百分点，但信息相同的本地模型略优于联邦模型，因此作者将收益归因于感知任务通知的分位数预订，而非参数共享。

## Key technical points (EN)

- Problem: terminal-limited ISL planning is NP-hard on general candidate graphs; Sparc uses in-plane rings plus two Kruskal passes over planes.
- On fixed candidate paths, lexicographic allocation raises C2 delivery from 63.0% to 99.99% with unchanged total (scenario S5); gateway diversity, together with a re-split penalty change, raises the total by 37.05 points.
- One decision for 198 satellites and 32 demands takes 0.032 s on one CPU core.
- Packet emulation: a staged access change cut one gap at Alert from 10.2 s to 0.34 s; changes coinciding with an ISL or feeder change still reached 14.5 s.
- Stability term: avoidable route changes fall from 0.083 to 0.026 per flow per minute in the flow simulator.
- Code, inputs and results are published by the authors.

## Key technical points (ZH)

- 问题：一般候选图上的终端受限星间链路规划为 NP 难；Sparc 采用轨道面内环加两轮跨面 Kruskal 过程。
- 在固定候选路径上，字典序分配使 C2 交付从 63.0% 提高到 99.99%，总量不变（场景 S5）；信关站多样化与再分配惩罚的改动合计使总量提高 37.05 个百分点。
- 198 颗卫星、32 个需求的一次决策在单个 CPU 核上耗时 0.032 秒。
- 报文仿真：分阶段接入切换使 Alert 站的一次中断从 10.2 秒降至 0.34 秒；与星间链路或馈电链路变更同时发生的情况仍达 14.5 秒。
- 稳定项：流级仿真中可避免的路由变化从每流每分钟 0.083 降至 0.026。
- 作者公开了代码、输入与结果。

## Why it matters / what's new (EN)

The paper targets a regime it distinguishes from mega-constellation work: a few hundred satellites, few gateways and a mission traffic mix with strict priority. It reports separate effects for priority ordering (who is served at a bottleneck) and gateway diversity (how much is served), plus packet-level checks showing that fewer simulated route changes did not shorten packet interruptions in its small sample.

## Why it matters / what's new (ZH)

论文针对的情形与巨型星座研究不同：数百颗卫星、少量信关站、带严格优先级的任务业务组合。它分别报告了优先级排序（瓶颈处服务谁）和信关站多样化（服务多少）的作用，并通过报文级验证表明，在其小样本中，仿真里路由变化减少并未缩短报文中断时间。

## Images
![TinyLEO plan (no route from Alert) versus Sparc route from Alert to Ottawa (Fig. 4) | TinyLEO 方案（Alert 无路由）与 Sparc 从 Alert 到 Ottawa 的路由对比（图 4）](https://arxiv.org/html/2612.36263v1/figs/fig5_map_compare.png)
