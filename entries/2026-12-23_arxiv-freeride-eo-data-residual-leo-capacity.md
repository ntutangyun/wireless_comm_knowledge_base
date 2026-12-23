---
id: 2026-12-23_arxiv-freeride-eo-data-residual-leo-capacity
date_published: 2026-12-20
date_found: 2026-12-23
type: academic-paper
technology: satellite
title_en: "FreeRide: Custody-and-Drain Earth Observation Data Transport over Residual Low Earth Orbit Services"
title_zh: "FreeRide：利用低轨星座剩余服务能力对地观测数据进行“托管-排出”传输"
url: "https://arxiv.org/abs/2612.32881"
source_quality: full
topics: [LEO, Earth observation, inter-satellite links, routing, store-carry-forward, Starlink]
topic_primary: leo-constellations
topics_secondary: [starlink]
novelty_score: 4
cover: "https://arxiv.org/html/2612.32881v1/figures/fig10.png"
cover_kind: figure
---

## Summary (EN)

Bo Wu and Pengfei Zhou (University of Pittsburgh) study a "residual-service" contract in which a LEO constellation operator serves its primary users first and offers Earth observation (EO) tenants only preemptible relay and storage opportunities. Once busy satellites are excluded, the remaining network is fragmented, unstable and often short of ground-station egress.

FreeRide combines three mechanisms. Residual admission accepts a contact only if the serving satellite is likely to stay usable over a contact-relevant horizon, also using night-time low-load windows and whether the fragment can reach a ground station. Routing selects geographic multipath anycast intents using delay, persistence, load exposure and fragment reachability. Custody splits EO data by acquisition metadata: urgent data drains immediately, while bulk data is sharded across satellites currently inside a fixed geographic cell, handed over before a custodian leaves the cell, and drained when capacity returns.

Evaluation uses Starlink two-line element sets, public ground-station locations, population-derived demand and EO workload replay, plus container-backed custody emulation. Across 600 source–time pairs, mean deadline-aware goodput is 28.94% above a TinyLEO-based geographic routing baseline and 27.28% above the strongest other reference policy. In a custody replay over 98 cells, source-cell-only storage keeps the whole 914.4 GB bundle in 24 cells, and adding one helper cell raises that to 97. In a 100-satellite EO replay at 500 GB per satellite per day, urgent data has an 8-minute 90th-percentile latency and 1.14 GB per satellite remains queued after 24 hours.

The authors state that demand, residual-capacity budgets and ISL/ground connectivity are modelled, and that verifying primary-service isolation and on-orbit performance needs operator telemetry and deployment access.

## Summary (ZH)

匹兹堡大学的 Bo Wu 与 Pengfei Zhou 研究一种“剩余服务”契约：低轨星座运营商优先服务自身主用户，仅向对地观测（EO）租户提供可被抢占的中继与存储机会。剔除繁忙卫星后，剩余网络呈碎片化、不稳定，且常缺少地面站出口。

FreeRide 结合三种机制。剩余资源准入仅在服务卫星很可能于接触相关时间内保持可用时接纳连接，同时利用夜间低负载窗口，并考虑所在碎片能否到达地面站。路由按时延、持续性、负载暴露和碎片可达性选择地理多径任播意图。托管机制依据采集元数据划分 EO 数据：紧急数据立即下传；批量数据分片存放在当前位于某固定地理小区内的多颗卫星上，在保管卫星离开小区前完成交接，容量恢复时再排出。

评估使用 Starlink 两行轨道根数、公开地面站位置、由人口推导的需求和 EO 负载回放，并用容器进行托管仿真。在 600 组源-时间对上，平均的时限感知有效吞吐量比基于 TinyLEO 的地理路由基线高 28.94%，比其他参照策略中最强者高 27.28%。在 98 个小区的托管回放中，仅用源小区存储时有 24 个小区能完整保留 914.4 GB 数据包，增加一个辅助小区后升至 97 个。在 100 颗 EO 卫星、每星每天 500 GB 的回放中，紧急数据的 90 分位时延为 8 分钟，24 小时后每星仍有 1.14 GB 排队。

作者指出，需求、剩余容量预算以及星间/地面连接均为建模所得，验证主业务隔离和在轨性能需要运营商遥测和部署权限。

## Key technical points (EN)

- Contract: operator-issued, bounded, preemptible relay, storage and egress budgets; primary traffic always has priority.
- Data are bound to a geographic cell, not to a moving satellite.
- Custody replay: all 102 measured handoffs succeeded; maximum modelled handoff time 4.86 s against a 30 s lead time.
- A satellite-bound custody baseline keeps 24.6% of the bundle on average, versus 99.87% with cell-centric custody and one helper.
- Orbit-aware placement cuts median bulk latency from 3.52 h to 0.10 h and 90th percentile from 7.35 h to 4.75 h.

## Key technical points (ZH)

- 契约：由运营商发布的有界、可抢占的中继、存储与出口预算；主业务始终优先。
- 数据绑定到地理小区，而非某颗移动中的卫星。
- 托管回放：实测的 102 次交接全部成功；建模的最大交接时间 4.86 秒，提前量为 30 秒。
- 卫星绑定式托管基线平均只保留 24.6% 的数据，按小区托管加一个辅助小区为 99.87%。
- 轨道感知的放置使批量数据中位时延从 3.52 小时降到 0.10 小时，90 分位从 7.35 小时降到 4.75 小时。

## Why it matters / what's new (EN)

The paper treats a communication constellation as a relay and temporary-storage service for another class of space users without giving them priority over primary traffic, and keeps the raw EO data rather than requiring onboard inference. The results come from trace-driven models and container emulation, not from an operating constellation.

## Why it matters / what's new (ZH)

论文把通信星座视为其他空间用户的中继与临时存储服务，同时不让其优先于主业务，并且保留原始 EO 数据，不要求在轨推理。结果来自轨迹驱动模型和容器仿真，并非在运营星座上实测。

## Images
![Example of time-window reactivation of residual satellites (Fig. 10) | 时间窗口重新启用剩余卫星的示例（图 10）](https://arxiv.org/html/2612.32881v1/figures/fig10.png)
![Diurnal spare-capacity rhythm in Starlink (Fig. 3) | Starlink 剩余容量的昼夜节律（图 3）](https://arxiv.org/html/2612.32881v1/fig03.png)
