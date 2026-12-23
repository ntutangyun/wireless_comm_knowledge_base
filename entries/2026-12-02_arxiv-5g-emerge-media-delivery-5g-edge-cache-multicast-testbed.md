---
id: 2026-12-02_arxiv-5g-emerge-media-delivery-5g-edge-cache-multicast-testbed
date_published: 2026-11-30
date_found: 2026-12-02
type: academic-paper
technology: cellular
title_en: "5G-EMERGE: An Experimental Evaluation of Media Content Delivery in a Distributed 5G Network"
title_zh: "5G-EMERGE：分布式 5G 网络中媒体内容分发的实验评估"
url: "https://arxiv.org/abs/2611.41159"
source_quality: full
topics: [5G, MEC, edge computing, CDN, web cache, multicast, MBS, non-3GPP access, N3IWF]
topic_primary: mec
topics_secondary: [5g-nr, ntn]
novelty_score: 3
cover: "https://arxiv.org/html/2611.41159v1/figures/5g-edge-computing-1.png"
cover_kind: figure
---

## Summary (EN)

Verde, Roseti, Zampognaro and Luglio (University of Rome Tor Vergata, Link Campus University, RomARS) present and experimentally evaluate the media delivery strategies of 5G-EMERGE, a project funded by the European Space Agency. The ecosystem combines satellite-enabled edges, a commercial CDN, caching and multicast delivery inside a 5G system, following the 3GPP edge-computing framework (TS 23.548) and the Multicast/Broadcast Services framework (TS 23.247).

The testbed splits the 5G system between a near edge (control-plane functions of an HPE commercial 5G core) and a far edge (UPF, N3IWF and a Wi-Fi access point, with UEs attached through untrusted non-3GPP access). The two sites are linked either by a terrestrial backhaul or by a satellite backhaul; the data network hosts an origin server on AWS, a commercial CDN (Gcore), a Varnish cache in the local data network, and an edge server that receives live content by DVB-MABR satellite multicast. The UPF is a proprietary implementation with an IGMP manager that installs per-UE multicast replication rules over existing PDU sessions (the 3GPP individual delivery method, since shared delivery is limited to NG-RAN access).

Reported results: average time-to-first-byte is 123.4 ms when fetching DASH segments from the origin (of which about 44.7 ms is the measured round-trip time), 30.4 ms for a CDN hit, 160.7 ms for a CDN miss, and about 1.5 ms for a hit in the local data-network cache. Coalesced CDN requests (held while an earlier request for the same segment was pending) had an average TTFB of 549.6 ms. With multicast, the load on the UPF N6 interface stayed at about 1.2 Mbit/s when a second UE joined or left, unlike unicast, where it grows with the number of users.

## Summary (ZH)

Verde、Roseti、Zampognaro 和 Luglio（罗马第二大学 Tor Vergata、Link Campus 大学、RomARS）介绍并通过实验评估了 5G-EMERGE（欧洲航天局资助的项目）的媒体分发策略。该生态系统在 5G 系统内结合了卫星使能的边缘、商用 CDN、缓存与组播分发，遵循 3GPP 边缘计算框架（TS 23.548）和多播/广播业务框架（TS 23.247）。

测试床将 5G 系统分为近边缘（HPE 商用 5G 核心网的控制面功能）和远边缘（UPF、N3IWF 和 Wi-Fi 接入点，UE 通过非受信任的非 3GPP 接入接入），两地通过地面回传或卫星回传相连；数据网络中包括 AWS 上的源服务器、商用 CDN（Gcore）、本地数据网络中的 Varnish 缓存，以及通过 DVB-MABR 卫星组播接收直播内容的边缘服务器。UPF 为专有实现，带有 IGMP 管理器，在已有 PDU 会话上按 UE 安装组播复制规则（即 3GPP 的独立分发方式，因为共享分发仅限于 NG-RAN 接入）。

报告的结果：从源服务器获取 DASH 分片时平均首字节时间（TTFB）为 123.4 ms（其中实测往返时间约 44.7 ms），CDN 命中为 30.4 ms，CDN 未命中为 160.7 ms，本地数据网络缓存命中约 1.5 ms。被 CDN 请求合并挂起的请求，平均首字节时间为 549.6 ms。使用组播时，第二个 UE 加入或离开时 UPF N6 接口上的负载保持在约 1.2 Mbit/s，而单播的负载随用户数增长。

## Key technical points (EN)

- Connectivity model: distributed anchor point, chosen because it is transparent to the UE and the 5G core. The paper describes the Release 17 EASDF (acting as DNS resolver) as the 3GPP enabler for steering traffic to local servers; in the cache test a static DNS rule forwarded requests to the Varnish cache.
- Unicast tests: three independent runs of about 180 s per configuration over the terrestrial backhaul; a second UE starting playback after the first produces CDN misses then hits, validated through cache-status headers. According to the paper, satellite backhaul gave similar results apart from the added delay.
- Request coalescing: the CDN holds a second request for a segment not yet cached and polls its queue about every 500 ms; the Varnish cache handled concurrent requests event-driven without holds.
- Multicast: edge server receives content once over satellite and streams multicast UDP to 5G users; edge-server and backhaul load stay constant regardless of the number of users. This test ran over the satellite backhaul; the paper reports similar results with a terrestrial backhaul.
- Future work named in the paper: failover with hybrid terrestrial/satellite backhaul, loss probability and its QoE impact, and dynamic selection among local data network, CDN and origin.

## Key technical points (ZH)

- 连接模型：采用分布式锚点，因其对 UE 和 5G 核心网透明。论文将 Release 17 的 EASDF（作为 DNS 解析器）描述为把流量引导到本地服务器的 3GPP 使能功能；在缓存测试中，则用静态 DNS 规则把请求转发到 Varnish 缓存。
- 单播测试：经地面回传，每种配置做三次独立运行、每次约 180 s；第二个 UE 在第一个之后开始播放，先出现 CDN 未命中后出现命中，并通过缓存状态头验证。据论文，卫星回传的结果与之相近，仅多出额外时延。
- 请求合并：CDN 对尚未缓存的分片的第二个请求会挂起，并约每 500 ms 轮询一次队列；Varnish 缓存以事件驱动方式处理并发请求，没有挂起。
- 组播：边缘服务器通过卫星一次性接收内容并向 5G 用户以组播 UDP 方式转发；无论用户数多少，边缘服务器和回传的负载保持不变。该测试经卫星回传进行；论文称使用地面回传时结果相近。
- 论文提到的后续工作：混合地面/卫星回传下的故障切换、丢包概率及其对 QoE 的影响，以及在本地数据网络、CDN 与源站之间的动态选择。

## Why it matters / what's new (EN)

The paper documents measured latency and load numbers for edge caching and multicast on a real distributed 5G testbed with non-3GPP (Wi-Fi) access and an optional satellite backhaul, and reports an implementation- or configuration-related CDN behaviour (request coalescing) that raised latency. It is a short testbed paper (6 pages) built on the authors' earlier work on local edge services and multicast over non-3GPP access; the results come from three runs per unicast case and a single multicast trace on one proprietary UPF/N3IWF implementation, so they illustrate the architecture rather than a general performance bound.

## Why it matters / what's new (ZH)

论文给出了在带非 3GPP（Wi-Fi）接入和可选卫星回传的真实分布式 5G 测试床上，边缘缓存与组播的实测时延与负载数据，并报告了一种与实现或配置相关、导致时延上升的 CDN 行为（请求合并）。这是一篇简短的测试床论文（6 页），建立在作者此前关于本地边缘服务以及非 3GPP 接入上组播的工作之上；结果来自单一专有 UPF/N3IWF 实现下每种单播情形三次运行和一次组播测试，因此是对该架构的说明，而非通用性能界限。

## Images

None.
