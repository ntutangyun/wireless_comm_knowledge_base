---
id: 2026-12-26_arxiv-cloud-aware-ris-fso-rf-satellite
date_published: 2026-12-21
date_found: 2026-12-26
type: academic-paper
technology: satellite
title_en: "Cloud-Aware RIS-Assisted Coordinated FSO-RF Satellite Connectivity: Feasibility and Network Optimization"
title_zh: "考虑云衰减的 RIS 辅助光/射频协同卫星连接：可行性与网络优化"
url: "https://arxiv.org/abs/2612.34672"
source_quality: full
topics: [LEO, NTN, free-space-optics, RIS, HAP, Ka-band, resource-allocation]
topic_primary: leo-constellations
topics_secondary: []
novelty_score: 2
cover: "https://arxiv.org/html/2612.34672v1/SystemModel.png"
cover_kind: figure
---

## Summary (EN)
Tan and Safari (University of Edinburgh) and Hassan (Oxford Brookes University) (arXiv 21 Dec 2026) study a satellite-air-ground network in which clouds weaken the free-space optical (FSO) backhaul. Users are served first over a sub-6 GHz terrestrial access path fed by that backhaul, and then, among those left, over direct Ka-band satellite access.

The backhaul selects between a direct satellite-gateway optical route and routes reflected by reconfigurable intelligent surfaces (RISs) on high-altitude platforms (HAPs), modelled as ideal passive reflectors. The proposed QoS-Aware Resource Optimization (QARO) framework first admits as many users as possible on the primary path, then on the satellite path, and then jointly optimises bandwidth and power for throughput.

The evaluation is simulation only, using cloud data from ERA5 reanalysis over Edinburgh for January 2026.

## Summary (ZH)
爱丁堡大学的 Tan、Safari 与牛津布鲁克斯大学的 Hassan（arXiv 2026 年 12 月 21 日）研究一种天空地网络，其中云层会削弱自由空间光（FSO）回传。用户先经由该回传支撑的 6 GHz 以下地面接入链路获得服务，剩余用户再走 Ka 频段卫星直连。

回传在卫星到信关站的直接光路与经高空平台（HAP）上可重构智能表面（RIS）反射的路径之间选择，RIS 按理想无源反射器建模。所提 QoS 感知资源优化（QARO）框架先在主路径上接入尽可能多的用户，再在卫星路径上接入，最后联合优化带宽与功率以提升吞吐。

评估仅为仿真，采用爱丁堡 2026 年 1 月的 ERA5 再分析云数据。

## Key technical points (EN)
- Baseline: 48 satellites (6 planes of 8) at 600 km, 16 HAPs at 20 km, five sub-6 GHz APs, 200 users, 10 Mbps minimum rate.
- User-service outage probability is 5.0% for QARO, against 24.7% for equal allocation and 44.3% for proportional fairness allocation.
- HAP diversity improves backhaul reliability over the cloud-affected direct route, with diminishing gains; a gap to the clear-sky case remains.
- The authors say the gain assumes the dominant cloud attenuation is in elevated layers, with fog and thick near-ground cloud negligible.
- Future work: global-scale bidirectional service across multiple regions.

## Key technical points (ZH)
- 基线配置：600 km 高度 48 颗卫星（6 个轨道面、每面 8 颗），20 km 高度 16 个 HAP，5 个 6 GHz 以下接入点，200 个用户，最低速率 10 Mbps。
- 用户服务中断概率：QARO 为 5.0%，均分方案为 24.7%，比例公平方案为 44.3%。
- HAP 分集相对受云影响的直接光路提高了回传可靠性，但增益递减，与晴空情形仍有差距。
- 作者指出该增益的前提是云衰减主要来自较高云层，雾和近地厚云可忽略。
- 后续工作：扩展到多区域的全球尺度双向服务。

## Why it matters / what's new (EN)
It ties the optical feeder capacity, which changes with cloud cover, to the admission of users on the access side, and uses a separate Ka-band satellite path to pick up users the backhauled path cannot serve.

## Why it matters / what's new (ZH)
该工作把随云况变化的光回传容量与接入侧的用户接纳联系起来，并用独立的 Ka 频段卫星路径接纳主路径无法服务的用户。

## Images
![Integrated satellite-air-ground network architecture | 天空地一体化网络架构](https://arxiv.org/html/2612.34672v1/SystemModel.png)
