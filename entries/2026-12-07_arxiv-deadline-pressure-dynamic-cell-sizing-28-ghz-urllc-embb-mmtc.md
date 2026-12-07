---
id: 2026-12-07_arxiv-deadline-pressure-dynamic-cell-sizing-28-ghz-urllc-embb-mmtc
date_published: 2026-12-02
date_found: 2026-12-07
type: academic-paper
technology: cellular
title_en: "Dynamic Cell Sizing Beyond Load: Deadline Pressure for Heterogeneous 6G Traffic"
title_zh: "超越负载的动态小区调整：面向异构 6G 业务的截止期压力"
url: "https://arxiv.org/abs/2612.04586"
source_quality: full
topics: [dynamic cell sizing, cell zooming, cell breathing, deadline pressure, URLLC, eMBB, mMTC, mmWave, 28 GHz, EDF scheduling]
topic_primary: 6g-vision
topics_secondary: [5g-nr]
novelty_score: 2
---

## Summary (EN)

The paper (Sneihil Gopal, IEEE Senior Member, and Webert Montlouis, IEEE Fellow, no institution given; arXiv cs.NI, submitted 2 Dec 2026, 6 pages, accepted for presentation at IEEE CCNC 2027) asks whether aggregate load is an adequate control signal for dynamic cell sizing (DCS, also called cell zooming or cell breathing) when a cell carries deadline-constrained traffic of mixed classes. It studies a packet-level, slotted two-cell downlink at 28 GHz serving URLLC, eMBB and mMTC traffic with Poisson arrivals, with 3GPP urban-microcell LoS propagation, directional beams with a limited number of spatial streams, SINR-dependent block error and a handover model. The authors state the goal is not a new class of DCS algorithm but to isolate how the control signal affects behaviour while keeping the resizing mechanism and network conditions "broadly consistent".

They define a cell-level deadline-pressure metric. A demand-side term sums the queued bits of backlogged users weighted by how close each packet is to its deadline, normalised by a nominal service capacity based on the available spatial streams and bandwidth; a contention-side term counts backlogged users per spatial stream; a weighted, capped combination gives the cell pressure. The controller averages and smooths pressure over control intervals, designates the higher-pressure cell as donor and the other as receiver, contracts the donor and expands the receiver by a step when donor and receiver thresholds, a pressure ratio and persistence over consecutive intervals are met, and accepts a user transfer only if peak pressure and inter-cell imbalance both improve and the user's estimated rate is retained. The load-only baseline uses backlogged users per spatial stream and the same radius-adjustment structure, with its own thresholds, but without the effective-rate check or the pressure objective used to accept transfers.

Evaluation uses ten scenarios with 100 Monte Carlo trials each, paired across fixed-cell, load-only and deadline-pressure modes, with earliest-deadline-first scheduling held fixed after a scheduler comparison (EDF, proportional fair, round robin, FCFS) under fixed cells. In S1 to S6 the gains are modest and neither signal dominates. In the high-stress scenarios deadline-pressure DCS reduces URLLC deadline misses by 40.8% to 60.3% and mMTC misses by 45.2% to 79.7% with positive throughput gains; eMBB improvements are more variable because its fixed-cell miss rate is already low in several scenarios. The largest reductions are in S7, where load-only DCS also cuts URLLC misses by 30.8% and mMTC misses by 33.3%. In S8 to S10 both cells sit near one queued user per spatial stream, so the load signal sees them as similarly occupied while their deadline pressures differ strongly (about 3.5 against 0.6); load-only DCS accepts only 0.05 to 0.08 radius updates per trial and its reductions stay near 2% or below. Sensitivity to the radius step and an ablation of persistence and a prediction-augmented variant indicate, according to the authors, that the main benefit comes from the deadline-pressure representation.

## Summary (ZH)

论文（Sneihil Gopal（IEEE 高级会员）和 Webert Montlouis（IEEE Fellow），未给出机构；arXiv cs.NI，2026 年 12 月 2 日提交，共 6 页，已被 IEEE CCNC 2027 接收展示）研究当小区承载多种带截止期的混合业务时，聚合负载是否足以作为动态小区调整（DCS，又称小区缩放或小区呼吸）的控制信号。研究对象是 28 GHz 的分组级、分时隙双小区下行链路，服务 URLLC、eMBB 和 mMTC 业务（泊松到达），采用 3GPP 城市微小区 LoS 传播、空间流数量有限的定向波束、与 SINR 相关的误块率以及切换模型。作者说明目标不是提出新型 DCS 算法，而是在调整机制和网络条件大体一致的前提下考察控制信号的影响。

作者定义了小区级的截止期压力指标。需求侧项把积压用户排队比特按每个分组距截止期的紧迫程度加权求和，再除以基于可用空间流和带宽的名义服务容量；竞争侧项统计每个空间流上的积压用户数；加权并设上限的组合给出小区压力。控制器在控制周期内对压力取平均并平滑，把压力较高的小区指定为施让方、另一个为受让方；当施让方和受让方阈值、压力比以及连续周期的持续性条件都满足时，施让方收缩、受让方扩张一个步长，且只有在峰值压力和小区间不平衡都得到改善、用户的估计速率得以保持时才接受用户转移。仅负载的基线使用每个空间流上的积压用户数以及相同的半径调整结构，阈值另设，但不使用接受用户转移时的有效速率检查和压力目标函数。

评估使用十个场景、每个场景 100 次蒙特卡洛试验，在固定小区、仅负载和截止期压力三种模式之间配对，并在比较了固定小区下的调度器（EDF、比例公平、轮询、FCFS）后固定使用最早截止期优先调度。S1 至 S6 中增益较小，两种信号都没有明显占优。在高压力场景中，截止期压力 DCS 将 URLLC 截止期错失率降低 40.8% 至 60.3%、mMTC 降低 45.2% 至 79.7%，吞吐量增益为正；eMBB 的改善更不稳定，因为多个场景中其固定小区错失率本来就低。最大降幅出现在 S7，该场景中仅负载 DCS 也使 URLLC 和 mMTC 错失率分别降低 30.8% 和 33.3%。在 S8 至 S10 中，两个小区都接近每个空间流一个排队用户，负载信号认为它们占用相近，而截止期压力差别很大（约 3.5 对 0.6）；仅负载 DCS 每次试验只接受 0.05 至 0.08 次半径更新，降幅约在 2% 或以下。作者称，对半径步长的敏感性分析以及对持续性要求和带预测的变体的消融实验表明，主要收益来自截止期压力这一表示本身。

## Key technical points (EN)

- Setup: two cells, 28 GHz, slotted time, ten scenarios; S1 to S3 use 200 MHz and S4 to S10 use 400 MHz, and the number of active traffic sources is capped in the largest scenarios rather than assuming all users are active. Results are sample means with confidence intervals over paired trials, and relative reductions are averaged per paired trial.
- Handling of reassociation: association uses a normalised distance with a hysteresis margin, radius adaptation also changes the transmit-power offset, and candidate users are ranked by how strongly the new geometry favours the receiver, with an effective-rate retention check.
- Load-only DCS is described as becoming almost inactive in certain high-density situations because the cells seem similarly occupied despite significantly different deadline pressures; the paper adds that deadline-pressure DCS reduced peak mean pressure and accepted more radius updates in those scenarios.
- Ablation: removing the persistence requirement gave performance close to the pressure-only controller; adding prediction-based acceptance changed the class-level trade-off without a consistent advantage. The paper also says deadline-pressure DCS stays conservative (inactive in S5, few updates in S6) when the deadline burden is limited.
- Stated extensions: more than two cells, class-weighted pressure, and online adaptation of thresholds.

## Key technical points (ZH)

- 设置：两个小区、28 GHz、分时隙、十个场景；S1 至 S3 使用 200 MHz，S4 至 S10 使用 400 MHz，最大场景中活跃业务源数量设有上限，而不是假设所有用户同时活跃。结果为配对试验上的样本均值及置信区间，相对降幅按每对试验分别计算后取平均。
- 重新关联的处理：关联采用带滞回余量的归一化距离，半径调整同时改变发射功率偏置，候选用户按新几何关系对受让方的有利程度排序，并做有效速率保持检查。
- 论文描述仅负载 DCS 在某些高密度情形下几乎不作为，因为各小区看起来占用相近，而截止期压力却差别显著；论文补充说，在这些场景中截止期压力 DCS 降低了峰值平均压力，并接受了更多半径更新。
- 消融：去掉持续性要求后性能接近仅压力控制器；加入基于预测的接受准则改变了各类业务之间的取舍，但没有一致的优势。论文还指出，当截止期负担有限时，截止期压力 DCS 保持保守（S5 中不作为，S6 中更新很少）。
- 论文列出的后续扩展：两个以上小区、按业务类别加权的压力，以及阈值的在线自适应。

## Why it matters / what's new (EN)

The authors position the work as a controlled comparison of which network-state signal should drive coverage resizing in a mmWave network, noting that deadline urgency has been used at the scheduling layer (for example earliest deadline first) but not, in the work they cite, as a control signal for adapting cell coverage. The evidence is simulation only, on a two-cell topology chosen to isolate the control signal, with the load-only baseline using separately set thresholds because the two signals sit on different numerical scales; gains are concentrated in high-stress scenarios and are not uniform across traffic classes. The paper frames the setting as 6G traffic but the mechanism is evaluated on a 28 GHz 3GPP-style link model and does not describe a standardised procedure.

## Why it matters / what's new (ZH)

作者把这项工作定位为受控比较：在毫米波网络中应以哪种网络状态信号驱动覆盖调整。他们指出截止期紧迫性已用于调度层（如最早截止期优先），但在其所引文献中尚未被用作调整小区覆盖的控制信号。证据仅来自仿真，且拓扑为刻意选择以分离控制信号的双小区；由于两种信号的数值尺度不同，仅负载基线使用单独设定的阈值；收益集中在高压力场景，各业务类别间并不均匀。论文把场景定位为 6G 业务，但机制是在 28 GHz 的 3GPP 风格链路模型上评估的，并未描述标准化流程。

## Images

None.
