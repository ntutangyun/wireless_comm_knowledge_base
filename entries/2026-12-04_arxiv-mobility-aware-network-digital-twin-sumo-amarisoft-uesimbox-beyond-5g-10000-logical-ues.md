---
id: 2026-12-04_arxiv-mobility-aware-network-digital-twin-sumo-amarisoft-uesimbox-beyond-5g-10000-logical-ues
date_published: 2026-12-02
date_found: 2026-12-04
type: academic-paper
technology: cellular
title_en: "A Scalable Mobility-Aware Network Digital Twin for Full-Stack Beyond 5G Experimentation"
title_zh: "面向全栈 Beyond 5G 实验的可扩展移动性感知网络数字孪生"
url: "https://arxiv.org/abs/2612.03714"
source_quality: full
topics: [network digital twin, SUMO, Amarisoft, UE emulation, handover, 5G SA testbed, 6G-PATH]
topic_primary: 5g-nr
topics_secondary: [cellular-ai]
novelty_score: 3
cover: "https://arxiv.org/html/2612.03714v1/photograph.png"
cover_kind: figure
---

## Summary (EN)

The paper (Joao Su, Pedro Valente, Pedro Rito, Duarte Raposo and Susana Sargento; arXiv cs.NI, submitted 2 Dec 2026 to NOMS 2027; 8 pages plus appendix, supported by the EU 6G-PATH project) proposes a network digital twin (NDT) that couples urban mobility from the SUMO traffic simulator to a hardware-backed 5G Standalone testbed. The testbed has an Amarisoft AMARI UE Simbox E Series providing full-stack UE emulation and a configurable radio channel, and three real Amarisoft-based gNBs (two on USRP X310 front ends, one with a CableFree RF frontend) that provide four NR cells, cabled with 50 dB of attenuation per path. It extends the authors' earlier SUMO-UERANSIM platform to the radio layer.

Three mechanisms address the coordination problems of reusing a finite pool of emulated UEs for many simulated users: a mobility integration that converts SUMO trajectories into position, speed and direction updates for the emulated UEs; a lifecycle orchestration that assigns mobility profiles and traffic services to logical UEs, runs their traffic in per-UE Linux network namespaces, and reuses each emulated UE sequentially after confirmed power-off; and a measurement pipeline that correlates UE-side and gNB-side observations with logical users using radio identities and timestamped assignment intervals, since a reused UE identifier alone no longer identifies which simulated user produced a measurement.

Reported results: horizontal position deviation between SUMO and the UE Simbox is 0.532 m median and 2.27 m at the 95th percentile (maximum 8.02 m; larger errors tied to heading changes under a 1 Hz mobility update rate); 10,000 logical UEs run on 64 emulated UEs with no detected assignment inconsistencies, and for 1,000 logical UEs the run time falls from 257 to 43 minutes when the emulated pool grows from 8 to 64 (about sixfold). Measurement-triggered handovers across the four NR cells follow the configured A3 offset of 3 dB (observed RSRP steps of 3.5, 3.7 and 5.0 dB), and increasing offered UDP traffic fivefold exposes spatial bins where the network cannot sustain the requested throughput. Datasets and configuration files are referenced as available for reproduction.

## Summary (ZH)

论文（Joao Su、Pedro Valente、Pedro Rito、Duarte Raposo、Susana Sargento；arXiv cs.NI，2026 年 12 月 2 日提交至 NOMS 2027；正文 8 页加附录，由欧盟 6G-PATH 项目资助）提出一种网络数字孪生（NDT），把 SUMO 交通仿真器产生的城市移动性与有硬件支撑的 5G 独立组网（SA）测试床耦合。测试床包含提供全栈 UE 仿真和可配置无线信道的 Amarisoft AMARI UE Simbox E 系列，以及三个基于 Amarisoft 的真实 gNB（两个使用 USRP X310 射频前端，一个使用 CableFree 射频前端），共提供四个 NR 小区，各路径通过线缆连接并串接 50 dB 衰减。该工作把作者此前的 SUMO-UERANSIM 平台扩展到了无线电层。

针对用有限的仿真 UE 池服务大量模拟用户时的协调问题，论文给出三种机制：移动性集成，把 SUMO 轨迹转换为仿真 UE 的位置、速度和方向更新；生命周期编排，为逻辑 UE 分配移动性配置和业务，在各 UE 专属的 Linux 网络命名空间中运行其流量，并在确认关机后依次复用每个仿真 UE；以及测量管道，利用无线标识和带时间戳的分配区间，把 UE 侧与 gNB 侧的观测关联到逻辑用户，因为 UE 标识被复用后，仅凭它已无法判断某次测量来自哪个模拟用户。

报告的结果：SUMO 与 UE Simbox 之间的水平位置偏差中位数为 0.532 m，第 95 百分位为 2.27 m（最大 8.02 m；较大误差与航向变化及 1 Hz 的移动更新频率有关）；64 个仿真 UE 运行 10,000 个逻辑 UE，未发现分配不一致；对 1,000 个逻辑 UE，仿真 UE 池从 8 个增加到 64 个时运行时间由 257 分钟降至 43 分钟（约六倍）。四个 NR 小区之间由测量触发的切换符合配置的 3 dB A3 偏移（观测到的 RSRP 跳变为 3.5、3.7 和 5.0 dB），把所提供的 UDP 流量提高五倍后，暴露出网络无法维持所要求吞吐量的空间栅格。论文指出数据集和配置文件可供复现。

## Key technical points (EN)

- Radio configuration: four SISO NR cells (PCIs 400 and 401 on one gNB, 40 MHz each; PCI 402 at 20 MHz; PCI 403 at 40 MHz), neighbour relations with Xn handovers, RSRP events A1 (-60 dBm), A2 (-70 dBm) and A3 (3 dB offset), time-to-trigger 100 ms, measurement-gap pattern 0. The emulator uses a 3GPP-based urban macro path-loss model PL(d) = 15.3 + 37.6 log10(d) with AWGN and isotropic antennas, and configured reference-signal powers set each cell's virtual coverage radius (about 300 to 550 m). Cell positions follow smart-lamppost locations.
- Measurement correlation: about 2% of gNB samples per run were discarded because of unresolved IMSI mappings in the radio-identity cache, which can occur when gNBs briefly retain outdated UE contexts or identities change during handover.
- Scalability (Table III): 8/16/32/64 emulated UEs for 1,000 logical UEs took 257/128/71/43 minutes; 64 emulated UEs for 5,000 and 10,000 logical UEs took 184 and 353 minutes with 5G-only datasets of 1.9 and 3.9 GB.
- Reproducibility over ten identical baseline runs (45 run pairs): samples at corresponding seconds still carry slightly different UE positions and so different RSRP under the distance-dependent path-loss model, and around handovers some runs are already on the target cell while others are still on the previous one.
- Under a fivefold UDP rate increase the median throughput ratio across 25 m x 25 m bins is only 2.11 and mean aggregated DL PHY throughput rises from 36.1 to 108.1 Mbit/s; the 20 MHz cell shows higher DL resource utilisation (71.7%) than a 40 MHz cell (68.6%) at lower mean throughput (23.26 versus 42.25 Mbit/s).
- Future work named by the authors: more mobility profiles from the smart lampposts, mission-critical scenarios, dynamic UE allocation, and closed-loop network management.

## Key technical points (ZH)

- 无线配置：四个 SISO NR 小区（PCI 400 和 401 同属一个 gNB，各 40 MHz；PCI 402 为 20 MHz；PCI 403 为 40 MHz），邻区关系通过 Xn 支持切换，RSRP 事件 A1（-60 dBm）、A2（-70 dBm）和 A3（3 dB 偏移），触发时间 100 ms，测量间隙模式 0。仿真仪采用基于 3GPP 的城市宏小区路径损耗模型 PL(d) = 15.3 + 37.6 log10(d)，信道为 AWGN、天线为全向，并通过配置参考信号功率设定各小区的虚拟覆盖半径（约 300 至 550 m）。小区位置对应智能路灯杆的位置。
- 测量关联：每次运行约有 2% 的 gNB 样本因无线标识缓存中无法解析 IMSI 映射而被丢弃，这可能发生在 gNB 在断开后短暂保留过期 UE 上下文，或切换期间无线标识改变时。
- 可扩展性（表 III）：对 1,000 个逻辑 UE，8/16/32/64 个仿真 UE 分别耗时 257/128/71/43 分钟；64 个仿真 UE 运行 5,000 和 10,000 个逻辑 UE 分别耗时 184 和 353 分钟，仅 5G 数据集为 1.9 GB 和 3.9 GB。
- 十次相同基线运行（45 对运行）的可复现性：对应秒的样本仍带有略微不同的 UE 位置，因而在随距离变化的路径损耗模型下 RSRP 也不同；在切换附近，有些运行已处于目标小区，而另一些仍在原小区。
- 在 UDP 速率提高五倍时，25 m x 25 m 栅格上的中位吞吐量比仅为 2.11，四小区聚合的平均下行 PHY 吞吐量由 36.1 升至 108.1 Mbit/s；20 MHz 小区的下行资源利用率（71.7%）高于 40 MHz 小区（68.6%），但平均吞吐量更低（23.26 对 42.25 Mbit/s）。
- 作者列出的后续工作：来自智能路灯杆的更多移动性配置、关键任务场景、动态 UE 分配，以及闭环网络管理。

## Why it matters / what's new (EN)

According to the paper, the difficulty is that reusing an emulated UE makes its identifier insufficient to attribute a measurement to a simulated user, so mobility, UE allocation and measurement correlation must be coordinated together; the paper contributes a platform design and measured fidelity, scalability and reproducibility figures for it. The evaluation uses a cabled testbed with SISO cells, an AWGN channel model and a simplified link budget, so radio realism is limited to the configured path-loss model.

## Why it matters / what's new (ZH)

按论文所述，难点在于仿真 UE 被复用后，其标识已不足以把测量归属于某个模拟用户，因此必须协同处理移动性、UE 分配和测量关联；论文贡献了一种平台设计，并给出其保真度、可扩展性和可复现性的实测数据。评估使用线缆连接的测试床，小区为 SISO、信道模型为 AWGN 并采用简化链路预算，因此无线电真实度仅限于所配置的路径损耗模型。

## Images

None.
