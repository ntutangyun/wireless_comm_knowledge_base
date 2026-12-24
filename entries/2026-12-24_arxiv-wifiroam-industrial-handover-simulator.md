---
id: 2026-12-24_arxiv-wifiroam-industrial-handover-simulator
date_published: 2026-12-22
date_found: 2026-12-24
type: academic-paper
technology: wifi
title_en: "WifiRoam: An open-source simulator to optimize Wi-Fi handover in industrial networks"
title_zh: "WifiRoam：用于优化工业网络 Wi-Fi 切换的开源仿真器"
url: "https://arxiv.org/abs/2612.36973"
source_quality: full
topics: [Wi-Fi, roaming, handover, network-digital-twin, industrial, ns-3]
topic_primary: roaming-mobility
topics_secondary: []
novelty_score: 3
cover: "https://arxiv.org/html/2612.36973v1/num_tries_environment.png"
cover_kind: figure
---

## Summary (EN)
Researchers from CNR-IEIIT (Italy) and Universitat Pompeu Fabra (Spain) present WifiRoam, an event-based Python simulator (built on SimPy) for studying how a station, such as a mobile robot on a factory floor, should hand over between Wi-Fi access points. The station follows a randomly generated polygonal path in a 2D space with any number of APs, and new handover strategies can be plugged in.

Radio conditions come from per-AP grid maps of recorded packet outcomes. In this paper the maps are generated with ns-3, one independent run per 1 m x 1 m cell over a 100 m x 100 m area, with two interfering stations that create hidden-node regions; the authors say measurements from a real floor could be used instead. The ns-3 setup uses IEEE 802.11a at 5 GHz on one 20 MHz channel with Minstrel rate adaptation.

Three strategies are compared over a trajectory of about 72.5 km: an RSSI threshold, a distance rule, and a network-digital-twin (NDT) method that pre-selects, along each path segment, the AP with the fewest mean transmission attempts. The NDT method with a 0.2 s minimum switch interval gives the lowest mean, 99th and 99.9th percentile latency (258.4, 1875.2 and 16319.1 microseconds) but the highest packet loss ratio (0.32 %) because it hands over most. With a 10 s minimum interval, loss falls to 0.24 % with latency close to the 0.2 s variant. The RSSI rule at -80 dBm has the lowest loss (0.18 %) and the worst latency.

The authors call the tool preliminary: no packet queuing, a single mobile station, and only the simulated trajectory and traffic types described.

## Summary (ZH)
来自意大利 CNR-IEIIT 与西班牙庞培法布拉大学的研究者提出 WifiRoam：一个基于 SimPy 的事件驱动 Python 仿真器，用于研究终端（例如工厂车间里的移动机器人）应如何在 Wi-Fi 接入点之间切换。终端在二维空间内沿随机生成的折线轨迹移动，AP 数量任意，并可插入新的切换策略。

无线环境由每个 AP 的栅格地图描述，地图记录逐包传输结果。本文中地图由 ns-3 生成：在 100 m x 100 m 区域内对每个 1 m x 1 m 网格独立仿真，并加入两个干扰终端形成隐藏节点区域；作者称也可换用现场实测数据。ns-3 配置为 5 GHz 单个 20 MHz 信道上的 IEEE 802.11a，速率自适应采用 Minstrel。

作者在约 72.5 km 的轨迹上比较三种策略：RSSI 门限、距离规则，以及网络数字孪生（NDT）方法——沿每段路径预先选择平均传输次数最少的 AP。最短切换间隔为 0.2 秒的 NDT 方法取得最低的平均、99 分位和 99.9 分位时延（258.4、1875.2、16319.1 微秒），但因切换最频繁，丢包率最高（0.32%）。间隔设为 10 秒时丢包率降至 0.24%，时延与 0.2 秒版本接近。-80 dBm 的 RSSI 规则丢包率最低（0.18%），时延最差。

作者称该工具仍处于初步阶段：未实现排队，仅支持单个移动终端，轨迹与业务类型也有限。

## Key technical points (EN)
- Each transmission outcome is drawn by Monte Carlo sampling from the dataset of the grid cell the station is in (acknowledged, latency, number of tries, RSSI, noise).
- Handover duration is fixed at 200 ms in the experiments; packets sent during it count as lost.
- Five APs, each on its own non-interfering channel; the paper assumes a second MLO link could be used for scanning.
- RSSI at -75 dBm and the distance rule give nearly identical results, which the authors attribute to ns-3's default path-loss model making RSSI depend only on distance.
- Code: github.com/ptrchv/WifiRoam. MLO and trigger-based access are left as future work in the ns-3 setup.

## Key technical points (ZH)
- 每次传输结果按终端所在网格的数据集进行蒙特卡洛抽样（是否确认、时延、尝试次数、RSSI、噪声）。
- 实验中切换耗时固定为 200 ms，期间发送的包计为丢失。
- 五个 AP 各用互不干扰的信道；论文设想可用 MLO 的第二条链路做扫描。
- -75 dBm 的 RSSI 规则与距离规则结果几乎一致，作者归因于 ns-3 默认路径损耗模型使 RSSI 只取决于距离。
- 代码：github.com/ptrchv/WifiRoam。ns-3 配置中的 MLO 与触发式接入留作后续工作。

## Why it matters / what's new (EN)
A lightweight, open tool for testing handover policies before running full protocol simulations, aimed at industrial mobility. The reported gains are latency-percentile improvements bought with more handovers and higher loss, in a simplified 802.11a setting.

## Why it matters / what's new (ZH)
提供一个轻量、开源的工具，可在运行完整协议仿真之前检验切换策略，面向工业移动场景。所报告的收益是以更多切换和更高丢包换取时延分位数的改善，且基于简化的 802.11a 场景。

## Images
![RSSI spatial distribution of one AP map | 单个 AP 地图的 RSSI 空间分布](https://arxiv.org/html/2612.36973v1/rssi_map_0.png)
![Mean per-packet transmission attempts in the five-AP environment | 五 AP 环境下每包平均传输次数分布](https://arxiv.org/html/2612.36973v1/num_tries_environment.png)
