---
id: 2026-12-16_arxiv-rainscout-rain-aware-satellite-selection-leo-networks
date_published: 2026-12-14
date_found: 2026-12-16
type: academic-paper
technology: satellite
title_en: "RainScout: Rain-Aware Satellite Selection for LEO Networks"
title_zh: "RainScout：面向 LEO 网络的雨衰感知卫星选择"
url: "https://arxiv.org/abs/2612.22020"
source_quality: full
topics: [LEO satellite selection, rain attenuation, Ka-band, handover, shared reports, kriging, knowledge gradient]
topic_primary: leo-constellations
topics_secondary: []
novelty_score: 3
---

## Summary (EN)

RainScout (Dong, Kahveci, Wang, Cai, Baydas and Akan; University of Cambridge, Bilkent University and Koc University; arXiv cs.NI, 14 Dec 2026) addresses a LEO terminal that can see several satellites at once while rain fades its serving link. Two downlinks to the same terminal may cross different parts of a rain cell, so a candidate link can stay usable while the serving link fails. RainScout lets the network choose a satellite from routine signal and outage reports shared by other terminals, and decide whether a terminal should spend receive time measuring an alternative candidate directly. An outage report is treated as a lower bound on signal loss relative to the historical link budget rather than discarded.

The evaluation is a simulation: radar-driven Ka-band rain fields built from NOAA MRMS precipitation products, 12 test events in 2025-2026 (144 half-hour windows), terminals with one RF chain, 15 s selection slots, a 20 GHz downlink, a common Starlink orbit epoch and a Ka-band user downlink following the Kuiper authorization. At 5 s access time, sharing raises availability during convective rain by 3.26 percentage points over clear-sky margin selection (1.30 points at 0.5 s access); over all terminal time the gain is 0.41 points at 5 s access. In a comparison of estimators, simple kriging that keeps outage bounds retains 95% of the sharing gain at 5 s access, against 60% for kriging without the bounds.

For direct measurements, the paper values each reading in seconds of service using a knowledge-gradient rule and shows that a pair of readings can pay even when neither reading pays alone. With operator preference, 100 terminals, 5 s access and a network limit of 20 requests per slot, the rule gains 1.45 s per terminal-hour over a tuned threshold while taking a quarter fewer readings. The authors state limits: when path dependence between rain-faded links is weakened in their test, clear-sky selection with exact signals known at loss does better than sharing, and field measurements of joint fades would be needed to translate the gains to deployed systems.

## Summary (ZH)

RainScout（Dong、Kahveci、Wang、Cai、Baydas、Akan；剑桥大学、Bilkent 大学与 Koc 大学；arXiv cs.NI，2026 年 12 月 14 日）面向这样的场景：LEO 终端同时可见多颗卫星，而降雨使其服务链路衰落。到达同一终端的两条下行链路可能穿过雨团的不同部分，因此在服务链路失效时，候选链路仍可能可用。RainScout 让网络利用其他终端上报的常规信号与中断报告来选择卫星，并决定终端是否应花费接收时间直接测量某个备选卫星。中断报告并不被丢弃，而是被当作相对历史链路预算的信号损耗下界。

评估为仿真：基于 NOAA MRMS 降水产品构建的雷达驱动 Ka 频段雨场，2025-2026 年 12 个测试事件（144 个半小时窗口），终端为单射频链路，选择时隙 15 s，下行 20 GHz，采用统一的 Starlink 轨道历元，用户下行为 Ka 频段并参照 Kuiper 授权。接入时间为 5 s 时，共享报告使对流降雨期间的可用性比晴空余量选择提高 3.26 个百分点（接入时间 0.5 s 时为 1.30 个百分点）；在全部终端时间上，5 s 接入时增益为 0.41 个百分点。在估计器对比中，保留中断下界的简单克里金在 5 s 接入时保留了共享增益的 95%，不保留下界时为 60%。

对于直接测量，论文以服务秒数衡量每次读数的价值，采用知识梯度规则，并说明一对读数即使单个读数都不划算也可能划算。在运营商偏好、100 个终端、5 s 接入、每时隙网络限额 20 次请求的设置下，该规则比调优阈值每终端每小时多获得 1.45 s 服务，读数减少四分之一。作者也指出了局限：在其测试中弱化降雨衰落链路之间的路径相关性后，已知失效时刻精确信号的晴空选择优于共享；要把这些增益转化为实际部署，还需要联合衰落的现场测量。

## Key technical points (EN)

- Selection policy: rank candidate satellites by an estimated availability probability using serving-link reports from all terminals; a report from an outage enters as a lower bound on loss relative to a historical link budget fitted by robust regression over the past 24 h.
- Result stated in the abstract: under joint Gaussianity, when all mean margins are at the decoding threshold, the sign of a measurement innovation gives the same selection gain as its exact value.
- Estimators compared: nearest neighbour, inverse distance and kriging, each with and without outage bounds, plus a rain-field estimator. Adding bounds helps convective-time availability more than replacing kriging with the field estimator; in paired gains at 5 s access, bounds add 1.15 points to kriging (interval 0.89 to 1.44).
- Measurement cost model: a candidate reading takes a receive gap that also occupies satellite beam time shared with other terminals; scan time after a loss and access/recovery time are charged to service.
- Report density: gain from sharing rises as the nearest report gets closer; a spread-threshold measurement policy gains more availability when it can measure freely (about 48 times as many readings as the rule in the clear-sky access study) but trails the measurement rule under a request limit.
- Overhead stated by the authors: routine reports need under three bits per second per terminal before headers; field estimation, projection and planning together took under a second per slot on one CPU thread at the highest density.
- Model check: simulated path correlations were compared with one-minute Ku-band attenuation measurements from 215 geostationary links in southern France (Aug-Dec 2022).
- Rate side effect: two of the rankings (operator preference and load-aware) lose rate under beam sharing even as availability improves.

## Key technical points (ZH)

- 选择策略：利用所有终端的服务链路报告，按估计的可用概率对候选卫星排序；中断报告作为相对历史链路预算（对过去 24 h 做稳健回归得到）的损耗下界进入模型。
- 摘要中给出的结论：在联合高斯假设下，当所有平均余量都处于解码门限时，测量新息的符号带来的选择增益与其精确值相同。
- 比较的估计器：最近邻、反距离加权与克里金（各自有无中断下界），以及雨场估计器。加入下界对对流时段可用性的帮助大于用雨场估计器替换克里金；5 s 接入下的配对增益中，下界使克里金增加 1.15 个百分点（区间 0.89 至 1.44）。
- 测量成本模型：一次候选读数需要接收间隙，同时占用与其他终端共享的卫星波束时间；失效后的扫描时间及接入/恢复时间计入服务损失。
- 报告密度：最近报告越近，共享增益越高；扩散阈值测量策略在可自由测量时可用性增益更大（在晴空接入研究中读数约为该规则的 48 倍），但在请求限额下落后于测量规则。
- 作者给出的开销：常规报告在加头部之前每终端每秒不到 3 比特；在最高密度下，雨场估计、投影与规划合计在单个 CPU 线程上每时隙不到 1 s。
- 模型校验：将仿真路径相关性与法国南部 215 条地球同步卫星链路的 1 分钟 Ku 频段衰减实测（2022 年 8-12 月）进行比较。
- 速率副作用：运营商偏好与负载感知两种排序在波束共享下，虽然可用性提高，速率却下降。

## Why it matters / what's new (EN)

The paper takes a weather-driven angle on satellite selection: using rain-fade reports from nearby terminals to screen candidate satellites before the serving link fails, and pricing direct measurements against beam time. All results are simulations driven by radar rain fields and stated assumptions (one RF chain, fixed terminals, report delay of one slot); the authors themselves note that the gain shrinks when nearby paths fade less often together, and that real joint-fade measurements are still needed.

## Why it matters / what's new (ZH)

本文从天气角度处理卫星选择：利用附近终端的雨衰报告，在服务链路失效前筛选候选卫星，并将直接测量按波束时间定价。全部结果均来自由雷达雨场驱动、带明确假设（单射频链路、固定终端、报告延迟一个时隙）的仿真；作者自己也指出，附近路径同时衰落的频率越低，增益越小，且仍需要真实的联合衰落测量。

## Images

![Satellite selection during a rain fade: a terminal can reselect after link loss or measure a candidate directly (Fig. 1) | 降雨衰落期间的卫星选择：终端可在链路丢失后重选，或直接测量候选卫星（图 1）](https://arxiv.org/html/2612.22020v1/fig01.png)
