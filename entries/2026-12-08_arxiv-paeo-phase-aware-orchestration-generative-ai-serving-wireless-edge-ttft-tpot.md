---
id: 2026-12-08_arxiv-paeo-phase-aware-orchestration-generative-ai-serving-wireless-edge-ttft-tpot
date_published: 2026-12-03
date_found: 2026-12-08
technology: edge-ai
type: academic-paper
title_en: "Phase-Aware Orchestration for Generative AI Serving at the Wireless Edge"
title_zh: "无线边缘生成式 AI 服务的阶段感知编排"
url: "https://arxiv.org/abs/2612.06571"
source_quality: full
topics: [LLM-serving, MEC, TTFT, TPOT, KV-cache, chunked-prefill, state-migration, mobility, backhaul]
topic_primary: edge-orchestration
topics_secondary: [compute-offloading]
novelty_score: 3
---

## Summary (EN)

Chen, Wang, Hao and Cai (Illinois Institute of Technology, Columbia University, Northwest University) address interactive LLM serving across several MEC sites that differ in compute rate, KV-cache capacity and wireless access delay, with users who move between sites. They present PAEO (phase-aware edge orchestration), a rule-based online policy with four parts: cache-reserved admission using an estimated output length, backlog- and cache-aware placement, a deadline-guarded chunked prefill that runs a prefill chunk only if the earliest active decode deadline stays protected, and feasibility-gated migration of the KV state on handover versus continuing remotely. The metric is joint service success: the fraction of all arrivals (rejected and interrupted ones count as failures) that finish within both a TTFT and a TPOT limit. The paper is stated as accepted by IEEE Globecom 2026.

Link: wireless access and inter-edge backhaul, in a discrete-event simulation. Each node has a fixed wireless access delay (0.045 and 0.015 time units for the two nodes) and a remote-access penalty after an association change; moving a request's KV state takes its state size divided by an inter-edge bandwidth (3000 tokens per time unit by default). The simulation does not model wireless channel variation, GPU kernels or batching, and uses two nodes. The link shapes the computation in two places: placement weighs access delay against backlog and cache pressure, and migration happens only if the transfer time and target backlog beat the cost of staying remote.

Over 20 paired seeds, joint success at the highest load (0.80) is 69.9% for PAEO against 47.6% for decode-first, while decode-first retains lower TPOT (P99 maximum TPOT 0.059 against 0.352). At load 0.20 decode-first is narrowly ahead (88.0% against 87.4%). With bandwidth 3000 and 70% of sessions mobile, PAEO adds 45.7 points of mobile-session success over decode-first, but at 10% mobility it is 13.4 points behind, and at bandwidth 1000 (migration succeeding in about 69 to 71% of attempts) it stays behind decode-first throughout; the authors state the advantage disappears under constrained backhaul. In the stressed ablation, full PAEO reaches 64.7% against 13.9% without migration, 53.8% with static placement and 51.9% without the phase guard.

## Summary (ZH)

Chen、Wang、Hao 和 Cai（伊利诺伊理工学院、哥伦比亚大学、西北大学）研究在多个 MEC 站点上的交互式 LLM 服务，各站点的算力速率、KV 缓存容量和无线接入时延不同，用户会在站点间移动。他们提出 PAEO（阶段感知边缘编排），这是一个基于规则的在线策略，由四部分组成：基于估计输出长度的缓存预留准入、感知积压和缓存的放置、受截止期保护的分块预填充（仅当最早的活跃解码截止期仍受保护时才执行一个预填充块），以及切换时对 KV 状态“迁移或继续远程服务”的可行性门控。指标为联合服务成功率：所有到达请求（被拒绝和被中断的计为失败）中同时满足 TTFT 和 TPOT 限制并完成的比例。文中称该文已被 IEEE Globecom 2026 接收。

所经链路：无线接入与边缘间回传，在离散事件仿真中建模。每个节点有固定的无线接入时延（两个节点分别为 0.045 和 0.015 个时间单位）以及关联变化后的远程访问惩罚；迁移请求的 KV 状态所需时间等于状态大小除以边缘间带宽（默认每时间单位 3000 个 token）。仿真未建模无线信道变化、GPU 内核或批处理，且只有两个节点。链路在两处影响计算：放置时在接入时延与积压、缓存压力之间权衡；迁移仅在传输时间和目标积压优于继续远程服务的代价时才发生。

在 20 个配对随机种子上，最高负载（0.80）下 PAEO 的联合成功率为 69.9%，decode-first 为 47.6%，但 decode-first 的 TPOT 更低（P99 最大 TPOT 为 0.059，PAEO 为 0.352）。负载 0.20 时 decode-first 略优（88.0% 对 87.4%）。带宽 3000、70% 会话移动时，PAEO 的移动会话成功率比 decode-first 高 45.7 个百分点，但移动比例为 10% 时落后 13.4 个百分点；带宽为 1000（迁移成功率约 69% 至 71%）时始终落后于 decode-first，作者表示回传受限时优势消失。在高压消融实验中，完整 PAEO 为 64.7%，无迁移为 13.9%，静态放置为 53.8%，无阶段保护为 51.9%。

## Key technical points (EN)

- Admission reserves KV cache for prompt plus estimated output length (fixed estimate of 62 tokens in the experiments); if the realized output exceeds it, the reservation grows token by token and the request is interrupted rather than exceed capacity.
- Migration rule: transfer time within a limit, migration cost (transfer plus target backlog) lower than expected remote-access cost, and enough target cache; otherwise the session is served remotely.
- Evaluation: normalized simulator, two heterogeneous nodes, Poisson arrivals, 20 paired seeds, baselines are controlled policies and not reimplementations of production systems; configuration and per-request logs are said to be released with the manuscript.
- Cache sweep: more cache does not always raise success (PAEO 72.5% at 35% capacity versus 69.9% at baseline), because admitted work can move the bottleneck from memory to compute.
- Stated limitations: no hardware calibration, no time-varying radio or backhaul traces, fixed output estimator; the authors say it establishes mechanisms and trade-offs, not production speedups.

## Key technical points (ZH)

- 准入时为提示加估计输出长度预留 KV 缓存（实验中采用固定估计值 62 个 token）；若实际输出超出，预留按 token 逐步增长，且请求在超出容量前被中断。
- 迁移规则：传输时间在限制之内，迁移代价（传输加目标积压）低于预期的远程访问代价，且目标缓存足够；否则继续远程服务。
- 评估：归一化仿真器、两个异构节点、泊松到达、20 个配对种子；基线为受控的策略，并非对生产系统的复现；文中称配置与逐请求日志随稿件发布。
- 缓存扫描：更多缓存并不总能提高成功率（35% 容量时 PAEO 为 72.5%，基线容量时为 69.9%），因为被接纳的工作量可能把瓶颈从内存转移到计算。
- 说明的局限：无硬件校准，无时变的无线或回传轨迹，输出长度估计器固定；作者表示该研究确立的是机制与权衡，而非生产环境加速。

## Why it matters / what's new (EN)

The paper puts LLM prefill/decode scheduling, KV-cache memory and user mobility into one online policy for MEC sites and shows, in simulation, where moving the KV state over the backhaul pays off and where it does not. It adds an LLM-serving entry to the KB's edge orchestration topic; the radio is represented only as access delay, so the wireless element is limited to access delay and handover.

## Why it matters / what's new (ZH)

该文把 LLM 的预填充/解码调度、KV 缓存内存和用户移动性放进 MEC 站点的同一个在线策略，并通过仿真展示了在回传上迁移 KV 状态何时有效、何时无效。它为 KB 的边缘编排主题增加了一个 LLM 服务条目；无线部分仅以接入时延表示，因此无线要素限于接入时延和切换。
