---
id: 2026-12-27_arxiv-satellite-direct-to-smartphone-agentic-ai
date_published: 2026-12-20
date_found: 2026-12-27
type: academic-paper
technology: satellite
title_en: "Satellite-Direct-to-Smartphone Connectivity: Evolution, Enablers, and Agentic-AI Orchestration"
title_zh: "卫星直连智能手机：演进、使能技术与智能体 AI 编排"
url: "https://arxiv.org/abs/2612.33698"
source_quality: full
topics: [LEO, NTN, direct-to-device, link-budget, DM-MIMO, STAR-RIS, agentic-AI]
topic_primary: sat-direct-device
topics_secondary: [sat-ai]
novelty_score: 2
cover: "https://arxiv.org/html/2612.33698v1/Figures/Fig_3_Refined.jpeg"
cover_kind: figure
---

## Summary (EN)
Alidadi Shamsabadi, Mwaba, Outaleb and Yanikomeroglu (arXiv, 20 Dec 2026) review satellite-direct-to-smartphone (SD2S) connectivity, work through its link budget and propose a hierarchical agentic-AI framework to coordinate the enabling technologies: advanced satellite antenna arrays, distributed massive MIMO (DM-MIMO) across satellites, simultaneously transmitting and reflecting reconfigurable intelligent surfaces (STAR-RIS) and spectrum sharing.

In the framework, an LLM-based orchestrator hosted on a high-altitude platform station sets policies and constraints, technology-specific agents optimise their own parameters at faster timescales, and a digital twin screens candidate policies before distribution.

A simulated case study uses a 30 x 30 km area, a 600 km LEO satellite at 2 GHz, 20 MHz in each direction and 100 smartphones. The authors state that the orchestrator decisions there come from a rule-based iterative procedure, not an LLM, so the results measure the gain of coordination rather than of LLM reasoning.

## Summary (ZH)
Alidadi Shamsabadi、Mwaba、Outaleb 与 Yanikomeroglu（arXiv，2026 年 12 月 20 日）综述卫星直连智能手机（SD2S）连接，分析其链路预算，并提出一个分层智能体 AI 框架来协调各项使能技术：先进星载天线阵列、跨卫星分布式大规模 MIMO（DM-MIMO）、同时透射与反射的智能超表面（STAR-RIS）以及频谱共享。

框架中，部署在高空平台上的 LLM 编排器下发策略和约束，各技术专用智能体在更快的时间尺度上优化自身参数，数字孪生在下发前筛查候选策略。

仿真案例采用 30 x 30 km 区域、600 km 低轨卫星、2 GHz、上下行各 20 MHz、100 部智能手机。作者说明其中的编排决策由基于规则的迭代过程给出，而非 LLM，因此结果衡量的是协调带来的增益，不是 LLM 推理的增益。

## Key technical points (EN)
- Link budget: an S-band (2 GHz) link to a 600 km satellite has about 170 dB total propagation loss. With 30 dBi satellite receive gain, the uplink is limited to about 0.27 Mbps even with abundant bandwidth.
- Lowering the altitude from 600 to 330 km reduces nadir free-space path loss by about 5 dB, at the cost of a denser constellation and more handovers.
- Case study configurations: a single 30 dBi beam (conventional), against a 45 dBi metamaterial-based array with nine beams sharing the same total power and four-colour reuse, 20 STAR-RISs in the urban core and three-satellite DM-MIMO serving at most 10 users.
- Scenario: half of the 100 smartphones are in a dense urban core of 3 km radius, where 60% of them suffer an additional 20 dB blockage loss.
- Median per-user downlink/uplink: 0.31/0.20 Mbps conventional, 0.43/0.46 Mbps enhanced without coordination, 1.05/0.79 Mbps orchestrated (factors of 2.4 and 1.7 over uncoordinated, same hardware), averaged over 100 random user distributions.
- The authors note that rates remain around 1 Mbps with 100 users sharing 20 MHz, and that an orchestration cycle of a few seconds still needs implementation-level validation.

## Key technical points (ZH)
- 链路预算：2 GHz 频段至 600 km 卫星的总传播损耗约 170 dB。卫星接收增益为 30 dBi 时，即使带宽充裕，上行也只有约 0.27 Mbps。
- 轨道高度从 600 km 降至 330 km，星下点自由空间损耗约减少 5 dB，代价是星座更密、切换更频繁。
- 案例配置：常规方案为单个 30 dBi 波束；增强方案为 45 dBi 超材料阵列（九个波束分享同样的总功率、四色复用）、20 个 STAR-RIS，以及最多服务 10 个用户的三星 DM-MIMO（STAR-RIS 部署在城区核心）。
- 场景：100 部手机中一半位于半径 3 km 的密集城区核心，其中 60% 另受 20 dB 遮挡损耗。
- 每用户下行/上行速率中位数：常规 0.31/0.20 Mbps，增强但不协调 0.43/0.46 Mbps，经编排 1.05/0.79 Mbps（硬件相同，为不协调时的 2.4 倍和 1.7 倍），取 100 次随机用户分布的平均。
- 作者指出 100 个用户共享 20 MHz 时速率仍只有约 1 Mbps；数秒级的编排周期还需实现层面的验证。

## Why it matters / what's new (EN)
In the case study, adding STAR-RIS and DM-MIMO without coordination contributes only 3% in the downlink and 2% in the uplink, because their agents serve users that are already well served; with orchestration they add 11% and 8%.

## Why it matters / what's new (ZH)
在该案例中，若不协调，STAR-RIS 与 DM-MIMO 的下行和上行增益仅为 3% 和 2%，原因是其智能体服务的是本已服务良好的用户；经编排后分别为 11% 和 8%。

## Images
![Hierarchical agentic-AI framework for satellite-direct-to-smartphone networks | 卫星直连手机网络的分层智能体 AI 框架](https://arxiv.org/html/2612.33698v1/Figures/Fig_3_Refined.jpeg)
