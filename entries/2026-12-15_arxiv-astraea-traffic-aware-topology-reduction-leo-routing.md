---
id: 2026-12-15_arxiv-astraea-traffic-aware-topology-reduction-leo-routing
date_published: 2026-12-11
date_found: 2026-12-15
type: academic-paper
technology: satellite
title_en: "Astraea: Traffic-Aware Topology Reduction for Scalable Routing in LEO Satellite Networks"
title_zh: "Astraea：面向 LEO 卫星网络可扩展路由的流量感知拓扑精简"
url: "https://arxiv.org/abs/2612.18034"
source_quality: full
topics: [LEO, scalable routing, logical topology, inter-satellite links, Starlink, Qianfan, Telesat]
topic_primary: leo-constellations
topics_secondary: [starlink]
novelty_score: 3
cover: "https://arxiv.org/html/2612.18034v1/regional_traffic_distribution.png"
cover_kind: figure
---

## Summary (EN)

The paper (Zhaoqing Jiang, Lin Shang, Jingyi Qian, Jin Zhao, Kun Qiu, Yue Gao; Fudan University, Shanghai Spacesail Technologies, Tongji University; arXiv cs.NI, submitted 11 Dec 2026) addresses the cost of recomputing routes over the full physical graph of an ultra-dense LEO constellation as topology and traffic change. Astraea is a traffic-aware hierarchical routing architecture: it identifies demand-critical key satellites under traffic and visibility constraints, builds a sparse logical topology over them, precomputes and stores the physical paths between key satellites offline, and at run time computes routes over the logical graph and expands each logical edge into its stored physical path, with a local corridor search when a stored path is missing or invalid.

The motivating profiling in the paper: over its generated traffic matrix, the top 20% most heavily loaded satellites carry 55.6% of the hop-weighted relay load and the bottom 20% carry 1.76%. Evaluation covers four constellation configurations (Telesat, Qianfan, Starlink-4,236 and Starlink-9,602; only the last is built from TLE records, the others from predefined orbital parameters) over six snapshots of a 24-hour traffic trace, implemented in Python.

For Starlink-9,602 the physical topology of 9,602 satellites is reduced to an average of 3,110 key satellites (3.09x reduction, 67.6% fewer nodes). Compared with routing over the original topology, the routing success ratio drops by 0.52 percentage points on average, while average speedups are 6.12x, 4.86x and 2.90x for Dijkstra, Yen and Full-edge routing. The paper notes added path delay, particularly in the largest constellation. At a 5% random ISL failure rate Astraea shows 5.2% demand loss versus 4.6% for original-topology routing; at a 5% key-satellite failure rate, 12.2% versus 10.6%.

## Summary (ZH)

论文（Zhaoqing Jiang、Lin Shang、Jingyi Qian、Jin Zhao、Kun Qiu、Yue Gao；复旦大学、上海垣信卫星科技、同济大学；arXiv cs.NI，2026 年 12 月 11 日提交）针对超密集 LEO 星座在拓扑和流量变化时，需在完整物理图上反复计算路由的开销。Astraea 是一种流量感知的分层路由架构：在流量和可见性约束下识别需求关键卫星，在其上构建稀疏逻辑拓扑，离线预计算并存储关键卫星之间的物理路径；在线则在逻辑图上计算路由，并把每条逻辑边展开为已存储的物理路径，路径缺失或失效时进行局部走廊搜索。

论文中的动因性剖析：在其生成的流量矩阵上，负载最重的前 20% 卫星承担 55.6% 的按跳数加权中继负载，最轻的后 20% 仅承担 1.76%。评估涵盖四种星座配置（Telesat、千帆、Starlink-4,236 和 Starlink-9,602；仅最后一种基于 TLE 记录重建，其余使用预设轨道参数），在 24 小时流量轨迹的六个快照上用 Python 实现。

对 Starlink-9,602，9,602 颗卫星的物理拓扑平均被缩减为 3,110 颗关键卫星（缩减 3.09 倍，节点减少 67.6%）。与原始拓扑路由相比，路由成功率平均仅下降 0.52 个百分点，而 Dijkstra、Yen 和 Full-edge 路由的平均加速分别为 6.12 倍、4.86 倍和 2.90 倍。论文指出路径时延有所增加，在最大星座中尤为明显。在 5% 随机 ISL 故障率下，Astraea 需求损失 5.2%，原始拓扑路由为 4.6%；在 5% 关键卫星故障率下分别为 12.2% 和 10.6%。

## Key technical points (EN)

- **Pipeline:** demand-driven key-satellite extraction (grid-level population-based demand, visibility constraints), logical graph with traffic-affinity-scored edges, offline physical-path realisation, online two-stage hierarchical route realisation with cached validation and corridor fallback.
- **Evaluation setup:** each satellite up to four ISLs of 200 Gbps and one 96 Gbps user access link; 100 Mbps per user terminal, so up to 960 concurrent users per satellite; 4,050 geographic cells.
- **Headline numbers:** 9,602 to 3,110 key satellites; 6.12x Dijkstra speedup; 0.52 percentage point average success-ratio decrease.
- **Robustness:** demand loss of 5.2% (5% ISL failures) and 12.2% (5% key-satellite failures), against 4.6% and 10.6% for full-topology routing.

## Key technical points (ZH)

- **流程：** 需求驱动的关键卫星提取（基于网格人口的需求、可见性约束）、以流量亲和度评分构建逻辑图边、离线物理路径实现、在线两阶段分层路由实现（带缓存校验和走廊回退）。
- **评估设置：** 每颗卫星最多四条 200 Gbps ISL 和一条 96 Gbps 用户接入链路；每用户终端 100 Mbps，故每颗卫星最多同时服务 960 个用户；4,050 个地理网格。
- **核心数字：** 关键卫星由 9,602 颗减为 3,110 颗；Dijkstra 加速 6.12 倍；成功率平均下降 0.52 个百分点。
- **鲁棒性：** 5% ISL 故障时需求损失 5.2%，5% 关键卫星故障时为 12.2%；全拓扑路由分别为 4.6% 和 10.6%。

## Why it matters / what's new (EN)

Contributes a route-computation-scalability angle to the leo-constellations bin: shrinking the search graph rather than the constellation. The paper's own trade-off is stated openly (small success-ratio loss, added path delay, somewhat higher loss under failures). Results are simulation-based on a traffic matrix the authors generated.

## Why it matters / what's new (ZH)

为 leo-constellations 主题增加了路由计算可扩展性的角度：缩小的是搜索图而非星座本身。论文明确说明了其权衡（成功率小幅下降、路径时延增加、故障下损失略高）。结果基于作者生成的流量矩阵的仿真。

## Images

None.
