---
id: 2026-12-22_arxiv-starlink-in-a-box-paired-congestion-control-evaluation
date_published: 2026-12-18
date_found: 2026-12-22
type: academic-paper
technology: satellite
title_en: "Starlink in a Box: A Statistical Evaluation Framework for Testing Congestion Control"
title_zh: "Starlink in a Box：用于测试拥塞控制的统计评估框架"
url: "https://arxiv.org/abs/2612.30437"
source_quality: full
topics: [Starlink, congestion control, BBR, CUBIC, Reno, block bootstrap, trace-driven emulation, FAI, handover, measurement]
topic_primary: starlink
topics_secondary: [leo-constellations]
novelty_score: 4
---

## Summary (EN)

This arXiv paper (submitted 18 December 2026; Aalborg University and the University of Padova) addresses how to compare TCP congestion control algorithms (CCAs) fairly over Starlink, a proprietary network whose capacity and round-trip time (RTT) cannot be measured at the same moment, because saturating the link to measure capacity adds queuing delay to the RTT. Building on earlier measurements that found a 15 s periodic Fixed Assignment Interval (FAI), the authors model each FAI as quasi-stationary (and test this assumption), measure the two in alternating windows inside every FAI, and use stationary block bootstrapping to reconstruct the unobserved half, yielding joint capacity-and-RTT traces for 4381 periods. The code is released at github.com/andreascas/StarlinkInABox.

The reconstructed traces are replayed in a trace-driven emulator built on the TheaterQ framework that runs native kernel CCA implementations, so every algorithm sees the identical link realisation in each period and the comparison is paired. The paper validates the framework by testing BBR, CUBIC and Reno, reporting that the ordering and magnitude of results match those reported from live Starlink measurements in the literature, and uses boundary-aligned ensemble responses and CCA internal metrics to examine the behaviour at each FAI boundary.

Reported headline results: BBR reaches an average per-period utilisation of 0.77; the paper's text prints the CUBIC and Reno figures as "24" and "19" without a unit, and states they are lower than BBR's. Under paired comparison CUBIC beats Reno in 70% of individual periods, whereas the unpaired comparison (period indices shuffled to mimic live testing) cannot separate them. BBR recovers its plateau within a few hundred milliseconds after the FAI handover, while CUBIC and Reno never reach a steady state within a period.

## Summary (ZH)

这篇 arXiv 论文（2026 年 12 月 18 日提交，奥尔堡大学与帕多瓦大学）探讨如何在 Starlink 上公平比较 TCP 拥塞控制算法（CCA）。Starlink 是专有网络，其容量与往返时延（RTT）无法同时测量，因为为测容量而使链路饱和会给 RTT 引入排队时延。作者基于既有测量发现的 15 s 周期性固定分配间隔（FAI），将每个 FAI 建模为准平稳（并检验了该假设），在每个 FAI 内交替测量两者，并用平稳块自助法（block bootstrap）重建未观测的一半，得到覆盖 4381 个周期的容量-RTT 联合轨迹。代码发布于 github.com/andreascas/StarlinkInABox。

重建的轨迹在基于 TheaterQ 框架的轨迹驱动仿真环境中回放，该环境运行内核原生 CCA 实现，使每种算法在每个周期都面对完全相同的链路实现，因此比较是配对的。论文用 BBR、CUBIC 与 Reno 验证该框架，报告结果的排序与量级与文献中实际 Starlink 测量一致，并通过按边界对齐的集合响应与 CCA 内部指标考察每个 FAI 边界处的行为。

主要结果：BBR 的平均单周期利用率为 0.77；论文正文将 CUBIC 与 Reno 的数值印为“24”和“19”（未带单位），并称它们低于 BBR。配对比较下 CUBIC 在 70% 的单个周期内优于 Reno，而不配对比较（打乱周期索引以模拟实网测试）无法区分二者。BBR 在 FAI 切换后数百毫秒内恢复到平台，而 CUBIC 与 Reno 在一个周期内始终达不到稳态。

## Key technical points (EN)

- Measurement testbed: a Raspberry Pi 5 client and a co-located server at Aalborg University with a Starlink terminal; RTT measured with IRTT at 2 ms resolution, capacity estimated from saturating UDP iperf3 traffic with per-millisecond byte counts; experiments run between 11 PM and 7 AM to limit interference. Capacity is the service rate granted to the terminal under saturated load, not the physical-layer capacity.
- Alternating protocol: within each 15 s FAI, capacity is sampled during [0,5) s and [12,15) s and RTT during [5,12) s. Boundary transients are taken from earlier work as confined to the first 140 ms and last 75 ms of each FAI. Packet loss at the FAI boundary is about 33% in the guard interval in the authors' measurements (the introduction says 30%).
- Validation of the stationarity assumption on 1917 period pairs: median Kolmogorov-Smirnov statistic below 0.09 for both capacity and RTT; median Wasserstein distance about 6% of mean capacity and 2% of mean RTT. Capacity autocorrelation peaks every 160 ms and the first RTT autocorrelation peak is at 74 ms, so bootstrap block lengths are set to 160 ms (capacity) and 74 ms (RTT). RTT and capacity are negatively correlated within periods (Spearman about -0.49 across 4614 periods), so they are not drawn independently.
- Emulator calibration: for 99% of rate transitions the rate change takes effect within 12 microseconds of schedule; a rate-dependent correction cuts residual rate error to at most 0.6 percentage points. The bottleneck is modelled as a DropTail queue of about 254 MTU-sized packets (about 359 kB), derived from the 99th-percentile loaded-minus-unloaded RTT gap of about 8.4 ms and median capacity 331.3 Mb/s.
- Evaluation: three measurement campaigns totalling 20 hours, single TCP flow per run, periods with average capacity below 5 Mb/s excluded. Saturating UDP achieves 0.998 utilisation in the emulator. BBR sustains more than 1000 retransmissions per second, while loss-based algorithms incur close to none. The largest CUBIC and Reno window decreases are attributed in the paper to false congestion associated with the handover.
- Stated limitations: DropTail replaces Starlink's fq_codel queue management; the injected loss profile is real but uncorrelated with the replayed capacity and RTT; one dataset collected three months later showed 30% less capacity than the other two.

## Key technical points (ZH)

- 测量平台：奥尔堡大学的一台 Raspberry Pi 5 客户端与同地服务器，连接 Starlink 终端；RTT 用 IRTT 以 2 ms 分辨率测量，容量由饱和 UDP iperf3 流量及逐毫秒字节计数估计；实验在晚 11 点至早 7 点之间进行以减少干扰。这里的容量是终端在饱和负载下获得的服务速率，而非物理层容量。
- 交替测量协议：在每个 15 s FAI 内，容量在 [0,5) s 与 [12,15) s 采样，RTT 在 [5,12) s 采样。边界瞬态沿用已有工作的结论，限定在每个 FAI 的前 140 ms 与后 75 ms。作者测得保护间隔内丢包率约 33%（引言中写作 30%）。
- 在 1917 对周期上验证平稳性假设：容量与 RTT 的 Kolmogorov-Smirnov 统计量中位数均低于 0.09；Wasserstein 距离中位数约为平均容量的 6%、平均 RTT 的 2%。容量自相关每 160 ms 出现峰值，RTT 自相关第一峰在 74 ms，故块自助法的块长取 160 ms（容量）与 74 ms（RTT）。周期内 RTT 与容量呈负相关（4614 个周期上 Spearman 约 -0.49），因此二者不能独立抽样。
- 仿真环境标定：对 99% 的速率变化，生效时间与计划时刻相差在 12 微秒内；依速率的修正使残余速率误差至多 0.6 个百分点。瓶颈被建模为约 254 个 MTU 大小报文（约 359 kB）的 DropTail 队列，依据加载与空载 RTT 差的第 99 百分位约 8.4 ms 及容量中位数 331.3 Mb/s 推得。
- 评估：三次测量共 20 小时，每次运行单条 TCP 流，平均容量低于 5 Mb/s 的周期被剔除。饱和 UDP 在仿真环境中利用率为 0.998。BBR 每秒重传超过 1000 次，而基于丢包的算法几乎没有重传。论文将 CUBIC 与 Reno 的最大窗口下降归因于与切换相关的虚假拥塞。
- 作者声明的局限：以 DropTail 代替 Starlink 的 fq_codel 队列管理；注入的丢包轨迹是真实的，但与回放的容量与 RTT 实现不相关；三个月后采集的一组数据容量比另外两组低 30%。

## Why it matters / what's new (EN)

The KB already holds several Starlink measurement and transport-layer entries; what this paper adds is a methodology: a paired, trace-driven way to compare CCAs on the same reconstructed link realisation, which the authors argue live tests (a different channel realisation per algorithm) cannot provide, and which existing simulation and trace-driven emulation do not reproduce (time volatility and RTT–capacity correlation). The framework's reconstruction depends on the quasi-stationarity assumption within each FAI and on a DropTail stand-in for Starlink's queue management, both flagged by the authors, so absolute utilisation figures come from the emulator rather than from live per-algorithm runs.

## Why it matters / what's new (ZH)

知识库中已有若干 Starlink 测量与传输层条目；本文新增的是一种方法学：在同一重建链路实现上配对、基于轨迹地比较 CCA，作者认为实网测试（各算法面对不同信道实现）无法做到，现有仿真与轨迹驱动仿真也未能再现（时间波动性与 RTT-容量相关性）。该框架的重建依赖 FAI 内的准平稳假设，并以 DropTail 近似 Starlink 的队列管理，两者均已被作者指出，因此绝对利用率数字来自仿真环境，而非各算法的实网逐一测试。

## Images

None.
