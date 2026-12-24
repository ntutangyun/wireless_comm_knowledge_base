---
id: 2026-12-24_arxiv-handover-aware-kv-cache-auction-vehicular
date_published: 2026-12-22
date_found: 2026-12-24
type: academic-paper
technology: edge-ai
title_en: "Learning Bundle Auctions for KV-Cache Trading Across Handovers in Vehicular Edge LLM Services"
title_zh: "车联网边缘大模型服务中跨切换 KV 缓存交易的组合拍卖学习（蜂窝切换与服务器间回传，仿真）"
url: "https://arxiv.org/abs/2612.37445"
source_quality: full
topics: [MEC, vehicular, edge-LLM, handover, KV-cache, auction]
topic_primary: edge-orchestration
topics_secondary: [compute-offloading]
novelty_score: 3
cover: "https://arxiv.org/html/2612.37445v1/fig1_system.png"
cover_kind: figure
---

## Summary (EN)
Thuan Van Le (arXiv, 22 Dec 2026; submitted to IEEE) studies in-vehicle assistant services that offload multi-turn LLM requests to edge servers at roadside units. Keeping the key-value (KV) cache between turns shortens time to first token (TTFT), but a vehicle may hand over to other cells before its next prompt, so the cache must move over the backhaul or be rebuilt by prefill. The link is cellular/roadside handover plus the backhaul between edge servers, modelled as a fixed rate (1 Gb/s by default) with 5 ms per hop; prompt uplink delay cancels out of the TTFT saving and is not modelled. It is an analytical simulation, not a radio measurement.

An edge computing provider sells KV memory units on consecutive servers to competing LLM service providers. The paper derives each provider's value for a set of units from the TTFT saved along a vehicle's path, including several handovers between turns, and shows that these bundle values are monotone and superadditive when session values are separable. Its handover-aware KV auction (HA-KVA) learns a lottery over allocations and payments capped by budgets.

The evaluation uses three edge servers along a road, four providers and synthetic sessions. In the default market HA-KVA earns 31.5% more revenue at truthful bids than the same design restricted to single-server bids, and 57.4% more than budget-clipped VCG. The author states that the auction is not dominant-strategy truthful.

## Summary (ZH)
Thuan Van Le（arXiv，2026 年 12 月 22 日；已投稿 IEEE）研究把多轮大模型请求卸载到路侧单元边缘服务器的车载助手服务。在两轮之间保留键值（KV）缓存可缩短首 token 时延（TTFT），但车辆可能在下一次提问前切换到其他小区，缓存要么经回传链路迁移，要么靠预填充重建。链路是蜂窝/路侧切换加边缘服务器之间的回传，回传按固定速率建模（默认 1 Gb/s，每跳 5 ms）；提示词上行时延在 TTFT 节省量中相互抵消，未建模。评估是解析模型仿真，不是无线实测。

边缘算力提供方把相邻服务器上的 KV 内存单元卖给相互竞争的大模型服务商。论文按车辆路径上节省的 TTFT（含两轮之间的多次切换）推导服务商对一组单元的估值，并证明当会话价值可分时，这种组合估值是单调且超可加的。所提的切换感知 KV 拍卖（HA-KVA）学习分配结果上的抽签规则，以及以预算为上限的支付规则。

评估设置为沿道路的三台边缘服务器、四家服务商和合成会话。默认市场下，HA-KVA 在如实报价时的收益比只允许单服务器报价的同一设计高 31.5%，比按预算截断的 VCG 高 57.4%。作者明确指出该拍卖不满足占优策略真实性。

## Key technical points (EN)
- TTFT model with the defaults: full prefill of a 6,000-token conversation plus a 300-token prompt takes 1.54 s, a turn with the cache at the serving server 0.12 s, and migrating the cache over a 1 Gb/s backhaul 6.3 s. Migration can proceed during the user's think time.
- Revenue gain over the handover-blind auction versus backhaul rate: 6.0% at 0.25 Gb/s, 31.5% at 1 Gb/s, 42.0% at 2 Gb/s, 0.8% at 10 Gb/s.
- Versus vehicle speed: from -3.7% to 10.2% up to 10 m/s; 32.1%, 52.8% and 64.2% at 15, 20 and 30 m/s.
- HA-KVA reaches 87.5% of a full-information lottery bound, with estimated regret of 5.8% of revenue; under simultaneous approximate best-response deviations the gain over the handover-blind auction is 14.8%.
- A penalty-based learned auction and unclipped VCG earn slightly more at truthful bids but exceed budgets (in 10.2% and 24.0% of provider-profile pairs).

## Key technical points (ZH)
- 默认参数下的 TTFT 模型：6,000 token 对话加 300 token 提示的完整预填充需 1.54 s，缓存就在服务节点时一轮需 0.12 s，经 1 Gb/s 回传迁移缓存需 6.3 s。迁移可在用户思考时间内进行。
- 相对不感知切换的拍卖，收益增幅随回传速率变化：0.25 Gb/s 时 6.0%，1 Gb/s 时 31.5%，2 Gb/s 时 42.0%，10 Gb/s 时 0.8%。
- 随车速变化：10 m/s 及以下为 -3.7% 至 10.2%；15、20、30 m/s 时为 32.1%、52.8%、64.2%。
- HA-KVA 达到全信息抽签上界的 87.5%，估计遗憾值为收益的 5.8%；在各方同时做近似最优响应偏离时，相对不感知切换拍卖的增幅为 14.8%。
- 基于惩罚项的学习型拍卖和未截断的 VCG 在如实报价时收益略高，但会超出预算（分别在 10.2% 和 24.0% 的服务商-样本对中）。

## Why it matters / what's new (EN)
The KB holds handover-time KV transfer work: ImpactHO (entry 2026-08-14_arxiv-impactho-kv-cache-edge-llm-handover, published 11 Aug 2026) and cctHO (entry 2026-12-23_arxiv-cctho-compressed-kv-cache-handover, published 21 Dec 2026) decide what to send over the backhaul. This paper instead addresses who gets KV memory at which server and at what price, with mobility making units on nearby servers worth more together than separately.

## Why it matters / what's new (ZH)
本知识库已收录切换时 KV 传输的工作：ImpactHO（条目 2026-08-14_arxiv-impactho-kv-cache-edge-llm-handover，发表于 2026 年 8 月 11 日）和 cctHO（条目 2026-12-23_arxiv-cctho-compressed-kv-cache-handover，发表于 2026 年 12 月 21 日）决定经回传发送什么。本文讨论的则是哪家服务商在哪台服务器上以什么价格获得 KV 内存，移动性使相邻服务器上的单元组合起来比单独更有价值。

## Images
![System model: auction of KV memory units across three roadside edge servers with proactive migration | 系统模型：三台路侧边缘服务器上的 KV 内存单元拍卖与主动迁移](https://arxiv.org/html/2612.37445v1/fig1_system.png)
