---
id: 2026-12-23_arxiv-drivecache-onboard-compute-caching-vec
date_published: 2026-12-21
date_found: 2026-12-23
type: academic-paper
technology: edge-ai
title_en: "DriveCache: On-Board Compute Caching for Scalable Vehicular Edge Computing Networks"
title_zh: "DriveCache：面向可扩展车载边缘计算网络的车端计算缓存（双节点试验床经 5G 路由器连接）"
url: "https://arxiv.org/abs/2612.34149"
source_quality: full
topics: [vehicular-edge-computing, compute-offloading, compute-caching, V2I]
topic_primary: compute-offloading
topics_secondary: [edge-orchestration]
novelty_score: 3
cover: "https://arxiv.org/html/2612.34149v1/architecture.png"
cover_kind: figure
---

## Summary (EN)
Sarkar, Gupta, Kashyap and Sahu (IIT Guwahati, arXiv 21 Dec 2026) target vehicles that offload perception to roadside base stations. Before a trip the vehicle pre-downloads geo-tagged frames of frequent routes with their perception results; while driving it compares each live frame with the cached one, reuses the result if similar, and otherwise sends the frame to the base station for object detection and depth estimation.

The vehicle-to-base-station link is emulated on a two-node testbed: the paper says the nodes are "connected via a 5G router" and also that they communicate "through a router with a 10 Gbps backhaul link". It reports no radio-channel measurements, so the latency figures should not be read as over-the-air 5G results.

Matching uses histogram similarity with an adaptive threshold. After a mismatch, a LIVE_WINDOW mode compares consecutive live frames (10-frame horizon in the prototype) before returning to the pre-downloaded reference. Footage was recorded with a vehicle-mounted camera.

## Summary (ZH)
Sarkar、Gupta、Kashyap 与 Sahu（印度理工学院古瓦哈提分校，arXiv 2026 年 12 月 21 日）针对把感知任务卸载到路侧基站的车辆。出行前，车辆预下载常走路线的带地理标签视频帧及其感知结果；行驶中将每个实时帧与缓存帧比较，相似则复用结果，否则把该帧发给基站做目标检测和深度估计。

车辆到基站的链路在双节点试验床上模拟：论文称两节点"经 5G 路由器连接"，又称其"通过带 10 Gbps 回传链路的路由器"通信。论文未给出无线信道测量，因此时延数值不应视为 5G 空口实测结果。

匹配采用带自适应阈值的直方图相似度。发生不匹配后，LIVE_WINDOW 模式比较相邻实时帧（原型中窗口为 10 帧），之后回到预下载参考帧。素材由车载相机录制。

## Key technical points (EN)
- The reuse decision is made on the vehicle, so hits never use the uplink; baselines include offload-everything and a base-station-side caching scheme.
- Abstract: mean latency reduced by 66.26–78.22% and base-station bandwidth/processing scalability raised 3.94–6.75 times versus vehicular edge computing without vehicle-side caching and pre-processing.
- Mean end-to-end latency at 80 KB per frame: 8.03 ms, versus 29.12 ms with no pre-download and 23.26 ms with base-station-side caching.
- Pre-downloading costs extra traffic on a single traversal; the bandwidth gain appears with repeated trips over the same route.
- The authors note that lane drift, viewpoint, weather, illumination and scene changes can reduce similarity.

## Key technical points (ZH)
- 复用判决在车端做出，命中时不占用上行；对比基线包括全部卸载和基站侧缓存方案。
- 摘要结果：相对没有车端缓存与预处理的车载边缘计算，平均时延降低 66.26–78.22%，基站带宽/处理可扩展性提升 3.94–6.75 倍。
- 每帧 80 KB 时端到端平均时延 8.03 ms，不预下载为 29.12 ms，基站侧缓存为 23.26 ms。
- 单次行驶时预下载带来额外流量；同一路线多次行驶后才体现带宽收益。
- 作者指出车道偏移、视角、天气、光照和场景变化会降低相似度。

## Why it matters / what's new (EN)
The paper moves compute-result reuse from the base station to the vehicle so redundant frames are filtered before they consume network and server resources. The evidence is a two-server testbed with recorded footage, not a vehicle on a live cellular network.

## Why it matters / what's new (ZH)
该文把计算结果复用从基站移到车端，使冗余帧在消耗网络和服务器资源之前就被过滤掉。证据来自使用录制素材的双服务器试验床，而非运行在现网蜂窝上的车辆。

## Images
![System architecture: city map with base-station coverage zones | 系统架构：带基站覆盖区的城市地图](https://arxiv.org/html/2612.34149v1/architecture.png)
![DriveCache pipeline flowchart | DriveCache 处理流程图](https://arxiv.org/html/2612.34149v1/FC_DC_3.png)
