---
id: 2026-12-09_arxiv-samizdat-guard-stack-ble-wifi-p2p-smartphone-mesh-field-evaluation
date_published: 2026-12-05
date_found: 2026-12-09
type: academic-paper
technology: bluetooth
title_en: "Congestion-Aware and Trust-Guarded Forwarding for Smartphone Mesh Networks: Design and Field Evaluation"
title_zh: "面向智能手机网状网络的拥塞感知与可信转发：设计与现场评估"
url: "https://arxiv.org/abs/2612.09031"
source_quality: full
topics: [bluetooth-mesh, BLE, Wi-Fi-Peer-to-Peer, managed-flooding, broadcast-storm, trust-scoring, rate-limiting, field-evaluation, Android]
topic_primary: bt-mesh
topics_secondary: [bt-le]
novelty_score: 2
---

## Summary (EN)

The paper (National University of Computer and Emerging Sciences, Pakistan, and University of Tasmania) studies smartphone mesh networks assembled from commodity phones carrying Bluetooth Low Energy (BLE) and Wi-Fi Peer-to-Peer radios, used for disaster response, rural communication or campus-scale collaboration where cellular coverage is absent. The default forwarding strategy in this space is managed flooding (as standardised in the Bluetooth Mesh Profile, published 2017: every relay forwards every unseen packet, bounded by a TTL field and a recently-seen-packet cache), which the authors position as degrading sharply under burst traffic because the broadcast load multiplies with the number of neighbours at each hop.

The authors present a six-guard inbound forwarding stack — deduplication, per-peer tiered rate limiting, trust scoring, exponential-backoff blacklisting, zombie liveness detection, and store-and-forward fallback — applied in a fixed order to a single decision path, each guard targeting one field-observed failure mode. The stack is implemented in Samizdat, a Kotlin mesh-messaging Android application that transports packets over the Google Nearby Connections service, which runs over BLE and Wi-Fi Peer-to-Peer, tested on a 16-phone fleet mixing Samsung, Google, Xiaomi, realme, Infinix and vivo devices over a 12-day field deployment (27 Feb-10 Mar 2026). The contribution is fourfold: the guard-chain architecture itself; a work-optimality theorem which, the authors state, shows that ordering guards by decreasing rejection probability (and, within ties, increasing cost) minimises expected per-packet processing work; an amplification bound showing the ratio of forwarded to injected packets is at most cB/r_inj for forwarding budget B, cluster size c and injection rate r_inj; and the field evaluation, which attributes 102 emergency-broadcast drops, 432 rate-limit activations, 218 HMAC rejections and 14 zombie detections each to the guard designed to handle it.

## Summary (ZH)

本文（巴基斯坦国立计算机与新兴科学大学与塔斯马尼亚大学）研究由携带低功耗蓝牙（BLE）和 Wi-Fi 点对点（Wi-Fi Peer-to-Peer）无线电的商用手机组成的智能手机网状网络，用于蜂窝网络缺失或失效时的灾难响应、乡村通信或校园级协作场景。该领域默认的转发策略是受管洪泛（managed flooding，由 2017 年发布的蓝牙 Mesh 规范标准化：每个中继节点转发每个未见过的数据包，并用 TTL 字段和"最近已见"缓存加以约束），作者指出该策略在突发流量下会急剧退化，因为广播负载在每一跳都按邻居数量倍增。

作者提出一个六级入站转发防护栈——去重、按对等体分级的速率限制、信任评分、指数退避黑名单、僵尸存活检测，以及存储转发回退——以固定顺序应用于单一决策路径，每个防护环节针对一种在现场观测到的故障模式。该防护栈实现于 Samizdat，一款基于 Kotlin 的网状消息 Android 应用，通过 Google Nearby Connections 服务在 BLE 与 Wi-Fi 点对点之上传输数据包，在一支混合三星、谷歌、小米、realme、Infinix 和 vivo 机型的 16 台手机机队上进行了 12 天的现场部署测试（2026 年 2 月 27 日至 3 月 10 日）。论文的贡献为四方面：防护链架构本身；一个"工作最优性"定理，作者称其表明按拒绝概率递减排序防护环节（概率相同时按开销递增排序）可最小化每包期望处理开销；一个放大上界，证明在转发预算 B、集群规模 c 和注入速率 r_inj 下，转发量与注入量之比不超过 cB/r_inj；以及现场评估，将 102 次紧急广播丢失、432 次速率限制触发、218 次 HMAC 校验拒绝和 14 次僵尸检测分别归因于专门针对该故障设计的防护环节。

## Key technical points (EN)

- Transport: Samizdat uses the Google Nearby Connections service over BLE and Wi-Fi Peer-to-Peer; the paper does not break traffic down by radio. The comparison with published baselines, including evaluations of the Bluetooth Mesh Profile's managed flooding and BLE-periodic-advertising flooding schemes (Baghel and Shan), is qualitative.
- Guard order (fixed): (1) blacklist on connection-service endpoint identity — 50 rate-limit violations in a session auto-bans for 1 h, doubling per repeat offence up to 24 h, manual bans permanent; (2) per-peer rate limiter with five traffic tiers (PROTOCOL/EMERGENCY/CONTROL/DATA/BULK) at 10/5/50/200/500 packets/s/peer and a 100 packets/s/peer forwarding budget; (3) crypto verification — ECDH P-256 identity exchange, AES-256-GCM + HMAC-SHA256 encrypt-then-MAC, relays cannot decrypt; (4) LRU deduplication, 2,000-entry cache, 10-minute entry TTL, oldest-25% eviction when full (audio frames exempt). Route learning (score = min(ttl,10)x100 + RSSI/10) and zombie liveness detection (disconnect after max(heartbeat_interval x 6, 45000) ms of silence) run after/alongside the four gates.
- Work-optimality theorem (the authors' claim, argued by pairwise swaps): expected per-packet work W = sum_i c_i * prod_{j<i}(1-p_j) is minimised when guards are ordered by decreasing rejection probability p_i, ties broken by increasing cost c_i. The deployed order does not strictly follow this rule: the blacklist runs before the rate limiter, which has the higher measured rejection rate.
- Amplification bound (proved): forwarded/injected <= cB/r_inj. Instantiated for the deployment with B=100, c<=4 (Nearby Connections limits each cluster to roughly 4 direct peers), r_inj>=1, giving a bound of 400; the paper gives the observed ratio as 16,133/71,326 ~= 0.226, but 16,133 is its dropped-packet count; elsewhere it says forwarded packets held at roughly three-quarters of packets sent.
- Field totals over the 12-day, 1,812-snapshot deployment: 71,326 packets sent, 16,133 dropped (22.6% drop ratio), 15,125,627 bytes sent / 4,015,615 received, 123 connection establishments vs 146 losses. 96.9% of packets sent fell on a single 09-10 March burst window; a partition during that window queued 34 store-and-forward entries against 60 deliveries, with 580 valid round-trip-latency samples recording an 11.6 s median, 33.8 s 90th-percentile and 45.9 s maximum.
- Field-quotable incident catalogue (after triage of the raw 7,339-entry log down to 677 unique events, with two pre-fix defects excluded): 102/102 emergency-broadcast drops (all inside one partition window, spanning 8 devices, 3 devices accounting for 67.6%); 432/432 rate-limit activations across 12 source devices (196 PONG, 156 PING, 43 IDENTITY, 37 ROUTE_ANNOUNCE); 218/651 HMAC-invalid events quotable (433 of 651, or 66.5%, traced to one device's clock-drift regime and excluded); 30/30 DECRYPT_FAIL; 14 of the 141 entries in the OTHER category quotable, all liveness (zombie) detections, firing on 7 distinct neighbours.
- Instantiated guard costs/rejection rates from the field data: blacklist p1 ~= 7.0e-4, rate limiter p2 ~= 6.1e-3 (both near-zero cost, hash lookup / counter), HMAC verification p3 ~= 3.1e-3 (nonzero crypto cost, the dominant work term, running on ~99.3% of packets). The two zero-cost gates filter ~0.7% of packets before the expensive HMAC check; the paper calculates that reversing the order would increase expected work by a factor of ~1.007.
- The deployment's own route-table telemetry: 30 route entries across 21 snapshots (7 of 16 devices), 24 single-hop, 2 two-hop, 4 four-hop; every multi-hop entry fell in a 16-minute window inside the partition, and all four four-hop entries resolved toward one tablet device outside the phone fleet.

## Key technical points (ZH)

- 传输层：Samizdat 通过 Google Nearby Connections 服务在 BLE 与 Wi-Fi 点对点之上运行；论文未按无线电类型拆分流量。论文与已发表基线（包括对蓝牙 Mesh 规范受管洪泛的评估以及 Baghel 与 Shan 的 BLE 周期性广播洪泛方案）的对比是定性的。
- 防护顺序（固定）：(1) 基于连接服务端点身份的黑名单——会话内 50 次速率限制违规自动封禁 1 小时，每次重犯翻倍至最多 24 小时，手动封禁永久有效；(2) 按对等体分五档（PROTOCOL/EMERGENCY/CONTROL/DATA/BULK）的速率限制，分别为每对等体每秒 10/5/50/200/500 包，转发预算为每对等体每秒 100 包；(3) 加密校验——ECDH P-256 身份交换，AES-256-GCM + HMAC-SHA256 先加密后鉴权，中继节点无法解密；(4) LRU 去重，2000 条缓存，条目 10 分钟过期，满载时清除最旧的 25%（音频帧豁免）。路由学习（评分 = min(ttl,10)x100 + RSSI/10）和僵尸存活检测（心跳静默超过 max(心跳间隔x6, 45000) 毫秒后断开）在四个关卡之后/并行运行。
- 工作最优性定理（作者的主张，以相邻交换方式论证）：每包期望开销 W = Σ_i c_i * Π_{j<i}(1-p_j) 在防护环节按拒绝概率 p_i 递减排序（概率相同时按开销 c_i 递增排序）时取得最小值。实际部署的顺序并不严格符合这一规则：黑名单先于实测拒绝率更高的速率限制器运行。
- 放大上界（已证明）：转发量/注入量 <= cB/r_inj。代入部署参数 B=100、c<=4（Nearby Connections 将每个集群限制在约 4 个直连对等体）、r_inj>=1，得到上界 400；论文给出的实测比值为 16,133/71,326 ≈ 0.226，但 16,133 是其丢弃包数；论文另处称转发量约为发送量的四分之三。
- 12 天、1,812 份遥测快照的部署总量：发送 71,326 包，丢弃 16,133 包（丢弃率 22.6%），发送 15,125,627 字节/接收 4,015,615 字节，123 次连接建立对 146 次连接丢失。96.9% 的发送包集中在 3 月 9-10 日单次突发窗口；该窗口内的一次网络分区导致 34 条存储转发条目排队，对应 60 次送达，580 个有效往返延迟样本的中位数为 11.6 秒，90 百分位为 33.8 秒，最大值为 45.9 秒。
- 现场可引用的事件目录（对原始 7,339 条日志进行分类，剔除两类修复前缺陷后得到 677 条独立事件）：102/102 次紧急广播丢失（全部落在同一分区窗口内，涉及 8 台设备，其中 3 台占 67.6%）；432/432 次速率限制触发，分布在 12 台源设备上（196 PONG、156 PING、43 IDENTITY、37 ROUTE_ANNOUNCE）；651 次 HMAC 校验失败中 218 次可引用（其余 433 次即 66.5% 可追溯到单一设备的时钟漂移问题而被排除）；30/30 次 DECRYPT_FAIL；141 次其他事件中 14 次僵尸（存活）检测可引用，涉及 7 个不同邻居。
- 根据现场数据实例化的防护开销/拒绝率：黑名单 p1 ≈ 7.0×10⁻⁴，速率限制器 p2 ≈ 6.1×10⁻³（二者开销近似为零，分别是哈希查找和计数器），HMAC 校验 p3 ≈ 3.1×10⁻³（加密开销非零，是主要开销项，作用于约 99.3% 的数据包）。两个零开销关卡在昂贵的 HMAC 校验前过滤约 0.7% 的数据包；论文计算若颠倒顺序，期望开销将增至约 1.007 倍。
- 部署自身的路由表遥测：21 份快照（16 台设备中的 7 台）共 30 条路由条目，其中 24 条单跳、2 条两跳、4 条四跳；所有多跳条目都落在分区窗口内的一个 16 分钟时间段，且全部 4 条四跳条目都指向机队之外的同一台平板设备。

## Why it matters / what's new (EN)

Per the authors, prior Bluetooth-mesh forwarding literature (Baert et al.'s baseline evaluation of the Bluetooth Mesh Profile, Lin and Su's congestion-adaptive relaying, Baghel and Shan's improved BLE-periodic-advertising flooding, HosseinKhani/Gomez/Nabi's mobile Bluetooth mesh feasibility study) evaluates individual mechanisms in isolation, mostly in simulation or on purpose-built nRF52840 radios under light traffic, and none evaluates a coordinated per-peer rate-limiting/trust/blacklisting/liveness stack on real multi-vendor Android hardware under burst, multi-hop and partition-recovery conditions. This paper's stated contribution is to combine six mechanisms into one ordered decision path with a claimed work-optimality theorem and an amplification bound, and to evaluate it in a 12-day uncontrolled field deployment rather than simulation. The paper also states that deduplication was not exercised in the incident catalogue, that seven of the twelve days recorded no traffic, and that an uncontrolled deployment cannot separate the effect of any single mechanism from the environment. The authors are explicit that absolute delivery numbers are not transferable across their commodity-phone fleet and the purpose-built-radio baselines, so the comparison is qualitative (same saturation shape) rather than head-to-head.

## Why it matters / what's new (ZH)

据作者所述，此前的蓝牙网状转发文献（Baert 等人对蓝牙 Mesh 规范的基线评估、Lin 与 Su 的拥塞自适应中继、Baghel 与 Shan 改进的 BLE 周期性广播洪泛方案、HosseinKhani/Gomez/Nabi 的移动蓝牙网状可行性研究）均孤立评估单一机制，多数依赖仿真或在轻负载下使用专用 nRF52840 无线电板，没有一项工作在真实多厂商 Android 硬件、突发流量、多跳及分区恢复条件下评估协同的按对等体速率限制/信任/黑名单/存活检测防护栈。本文的贡献在于将六种机制整合进一条带顺序的决策路径，并给出作者所称的工作最优性定理和放大上界，同时在 12 天的非受控现场部署而非仿真中进行评估。论文也说明：事件目录中去重环节未被触发，十二天中有七天没有流量，且非受控部署无法把单一机制的效果与环境影响区分开。作者明确指出，其商用手机机队与专用无线电基线之间的绝对投递数字不可直接迁移比较，因此两者的对比是定性的（相同的饱和形态），而非直接对等比较。

## Images
No figures are embedded; see the arXiv HTML rendering (https://arxiv.org/html/2612.09031v1) for the paper's field-data figures (cumulative packet curves, emergency-drop timeline, TTL-expiry timeline, per-device incident concentration).
