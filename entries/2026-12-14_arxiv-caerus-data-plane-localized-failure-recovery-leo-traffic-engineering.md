---
id: 2026-12-14_arxiv-caerus-data-plane-localized-failure-recovery-leo-traffic-engineering
date_published: 2026-12-10
date_found: 2026-12-14
type: academic-paper
technology: satellite
title_en: "Caerus: Data-Plane Localized Failure Recovery for LEO Satellite Traffic Engineering"
title_zh: "Caerus：面向低轨卫星流量工程的数据面本地化故障恢复"
url: "https://arxiv.org/abs/2612.16766"
source_quality: full
topics: [LEO traffic engineering, inter-satellite link failure, fast reroute, SRv6, local backup paths, multi-agent reinforcement learning, mega-constellation]
topic_primary: leo-constellations
topics_secondary: []
novelty_score: 3
cover: "https://arxiv.org/html/2612.16766v1/fig2_0.png"
cover_kind: figure
---

## Summary (EN)

Caerus (Zhang, Qian, Shang, Zhao, Gao, Qiu; cs.NI, arXiv 10 December 2026) addresses what happens to a pre-configured traffic-engineering (TE) allocation in a LEO constellation when an inter-satellite link (ISL) fails. The paper argues that centralised recovery is too slow and that end-to-end path reallocation adds control overhead and pushes traffic onto surviving paths, causing secondary congestion. Caerus instead pre-computes local backup paths for each protected ISL, and the upstream satellite steers traffic around the failed link in the data plane, using SRv6, without waiting for a controller; if no local detour exists it falls back to upstream rerouting.

Because the end-to-end path set stays logically intact after a local detour, a pre-trained learning-based TE policy (multi-agent RL with a message-passing network) can be reused without retraining. Backup state scales with node degree rather than constellation size. The evaluation is simulation-only: topologies generated with Hypatia from real orbital parameters (Iridium 66 nodes, a 140-node sampled Kuiper subset, Starlink 396 nodes, and a 1,584-satellite Starlink shell), gravity-model traffic, random link failures, and baselines LP (Gurobi), NCFlow, POP and Teal.

## Summary (ZH)

Caerus（Zhang、Qian、Shang、Zhao、Gao、Qiu；cs.NI，2026 年 12 月 10 日发布于 arXiv）研究低轨星座中星间链路（ISL）失效后，预先配置的流量工程（TE）分配如何恢复。论文认为集中式恢复过慢，而端到端路径重分配会带来控制开销，并把流量推向存活路径、引发二次拥塞。Caerus 为每条受保护的 ISL 预先计算本地备份路径，由上游卫星在数据面使用 SRv6 绕过故障链路，无需等待控制器；若不存在本地绕行路径，则回退为上游重路由。

由于本地绕行后端到端路径集合在逻辑上保持不变，预训练的学习型 TE 策略（带消息传递网络的多智能体强化学习）无需重新训练即可复用。备份状态规模取决于节点度数而非星座规模。评估仅基于仿真：使用 Hypatia 按真实轨道参数生成拓扑（Iridium 66 节点、Kuiper 的 140 节点采样子集、Starlink 396 节点，以及 1,584 颗卫星的 Starlink 子星座），流量采用重力模型，链路故障随机注入，对比基线为 LP（Gurobi）、NCFlow、POP 和 Teal。

## Key technical points (EN)

- **Local backup paths:** edge-disjoint shortest paths for end-to-end routes plus K-shortest-path local detours per protected link.
- **Data-plane recovery:** the upstream satellite reroutes via SRv6 with no controller in the loop; fallback to upstream rerouting when no detour exists.
- **Reuse of learned TE:** the logical path set is preserved, so the MARL-based TE model needs no retraining after a failure.
- **Reported results:** demand satisfaction close to LP (within 3.3% on Starlink-396); failure-induced newly congested links down 53.7% (Kuiper) and 34.8% (Starlink-396) versus Teal; about 48x faster than LP and 20x faster than POP on Starlink-396.
- **Scale test:** at 1,584 satellites with 3 to 10% link failures, localized rerouting (paired with WCMP) satisfies 8.9 to 41.0% more demand than end-to-end rerouting.
- **Caveats:** all simulated; failures are random rather than from measured ISL data; the 1,584-satellite comparison uses WCMP rather than the learned TE model; on-board memory and SRv6 overhead are argued analytically.

## Key technical points (ZH)

- **本地备份路径：** 端到端路由采用边不相交最短路径，并为每条受保护链路配置 K 最短路径本地绕行。
- **数据面恢复：** 上游卫星经 SRv6 重路由，无需控制器参与；无绕行路径时回退为上游重路由。
- **复用学习型 TE：** 逻辑路径集合保持不变，因此基于 MARL 的 TE 模型在故障后无需重新训练。
- **报告结果：** 需求满足率接近 LP（Starlink-396 上差距在 3.3% 以内）；相对 Teal，故障引发的新增拥塞链路在 Kuiper 上减少 53.7%、Starlink-396 上减少 34.8%；在 Starlink-396 上约比 LP 快 48 倍、比 POP 快 20 倍。
- **规模测试：** 1,584 颗卫星、3% 至 10% 链路故障时，本地重路由（配合 WCMP）比端到端重路由多满足 8.9% 至 41.0% 的需求。
- **局限：** 全部为仿真；故障为随机注入而非实测 ISL 数据；1,584 星对比使用 WCMP 而非学习型 TE 模型；星上内存与 SRv6 开销为分析论证而非实测。

## Why it matters / what's new (EN)

The contribution is separating failure handling from the TE optimiser: a local, data-plane detour keeps the controller's path allocation valid, so a learned TE policy is not invalidated by every ISL outage. Whether the simulated gains hold under real ISL failure patterns and onboard memory limits is not tested.

## Why it matters / what's new (ZH)

其贡献在于把故障处理与 TE 优化器解耦：本地数据面绕行使控制器的路径分配保持有效，学习型 TE 策略不会因每次 ISL 中断而失效。仿真增益在真实 ISL 故障模式和星上内存限制下能否成立，论文并未验证。

## Images

None.
