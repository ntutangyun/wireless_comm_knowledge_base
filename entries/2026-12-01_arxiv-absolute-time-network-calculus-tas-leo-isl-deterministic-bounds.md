---
id: 2026-12-01_arxiv-absolute-time-network-calculus-tas-leo-isl-deterministic-bounds
date_published: 2026-11-27
date_found: 2026-12-01
type: academic-paper
technology: satellite
title_en: "Absolute-Time Network Calculus for Deterministic Performance Analysis of LEO Satellite Networks with Time-Aware Shaping"
title_zh: "面向时间感知整形低轨卫星网络确定性性能分析的绝对时间网络演算"
url: "https://arxiv.org/abs/2611.36953"
source_quality: full
topics: [LEO, inter-satellite link, time-sensitive networking, time-aware shaping, network calculus, deterministic latency, gate control list]
topic_primary: leo-constellations
topics_secondary: []
novelty_score: 3
cover: "https://arxiv.org/html/2611.36953v1/system_model.png"
cover_kind: figure
---

## Summary (EN)

Yaohua Sun, Huiqi Feng, Xin'ao Feng and Mugen Peng (Beijing University of Posts and Telecommunications) address time-sensitive services in LEO satellite networks that need deterministic delay and jitter guarantees. They consider Time-Aware Shaping (TAS), which schedules transmissions through periodic Gate Control Lists (GCLs), and note that time-varying inter-satellite link (ISL) propagation delays shift downstream packet arrivals relative to GCL transmission windows, making valid and tight multihop bounds hard to derive.

The paper proposes an absolute-time network calculus framework: packet arrivals and GCL service are characterised over absolute time intervals to derive single-port bounds and per-flow output bounds, upstream output bounds are transformed into downstream arrival bounds under time-varying ISL delay, and packet ordering is used to exclude packets that cannot affect the target packet. The manuscript states it has been submitted to the IEEE for possible publication.

## Summary (ZH)

Yaohua Sun、Huiqi Feng、Xin'ao Feng 和 Mugen Peng（北京邮电大学）研究低轨卫星网络中需要确定性时延与抖动保证的时间敏感业务。他们考虑通过周期性门控列表（GCL）调度发送的时间感知整形（TAS），并指出随时间变化的星间链路（ISL）传播时延会使下游分组到达相对 GCL 发送窗口发生偏移，使得有效且紧致的多跳界难以推导。

论文提出绝对时间网络演算框架：在绝对时间区间上刻画分组到达和 GCL 服务，推导单端口界和单流输出界；在时变 ISL 时延下将上游输出界变换为下游到达界；并利用分组顺序排除不会影响目标分组的分组。稿件注明已提交 IEEE，可能发表。

## Key technical points (EN)

- Motivation cited by the paper: TSN is mainly terrestrial; an IEEE 802.1 contribution is cited as proposing a TSN profile for terrestrial-space and multi-orbit satellite-to-satellite communication, and Starlink measurements reporting globally synchronised latency and throughput changes at regular intervals are cited as suggesting periodic coordination.
- The framework yields bounds on end-to-end delay, jitter and throughput, and per-port backlog; it can check whether a routing and TAS configuration meets requirements and compare GCL parameter choices.
- Evaluation setting: Walker Delta constellation of 72 planes x 22 satellites at 550 km and 53 degrees inclination; 1 Gbps links, 1500-byte packets, 8 ms GCL period with two gate-open windows; three cases (four-hop and eight-hop paths with cross flows) over inter-plane links with varying propagation delay.
- Reported results against three network-calculus baselines: improvements of 26.0%-51.9% (delay), 68.8%-86.7% (jitter), 2.6%-24.1% (throughput) and 37.5%-73.8% (sum of per-port backlog bounds); the bounds closely match packet-level simulation, particularly for throughput and backlog. Sensitivity analysis over GCL window lengths and cross-traffic load showed consistent advantages.

## Key technical points (ZH)

- 论文给出的动机：TSN 主要用于地面网络；文中引用了一份提出面向地-空及多轨道星间通信 TSN 配置文件的 IEEE 802.1 提案，并引用了 Starlink 测量中报告的全球范围内时延和吞吐量按固定间隔同步变化，认为这暗示存在周期性协调。
- 该框架给出端到端时延、抖动、吞吐量以及单端口积压的界；可用于检验某一路由与 TAS 配置能否满足要求，并比较不同 GCL 参数。
- 评估设置：Walker Delta 星座，72 个轨道面 x 每面 22 颗卫星，高度 550 km，倾角 53 度；链路速率 1 Gbps，分组 1500 字节，GCL 周期 8 ms、含两个开门窗口；三种案例（四跳与八跳路径及交叉流），路径上均为传播时延变化的轨道面间链路。
- 与三种网络演算基线相比，报告的改进为：时延 26.0%-51.9%，抖动 68.8%-86.7%，吞吐量 2.6%-24.1%，各端口积压界之和 37.5%-73.8%；所得界与分组级仿真结果吻合良好，尤其是吞吐量和积压。对 GCL 窗口长度和交叉流负载的敏感性分析显示优势一致。

## Why it matters / what's new (EN)

The paper's stated gap is that existing network-calculus analysis does not preserve the timing relation between packet arrivals and GCL windows when ISL propagation delay varies, which it addresses with absolute-time characterisation and an arrival-bound transformation. The results are analytical bounds validated by simulation with fixed packet sizes and periodic flows; no deployed constellation is analysed.

## Why it matters / what's new (ZH)

论文指出的空白是：当 ISL 传播时延变化时，现有网络演算分析无法保持分组到达与 GCL 窗口之间的时间关系；论文通过绝对时间刻画和到达界变换来解决。结果为经仿真验证的解析界，采用固定分组长度和周期性流；并未分析任何实际部署的星座。

## Images

None.
