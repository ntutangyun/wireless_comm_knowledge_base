---
id: 2026-12-30_arxiv-automated-testbed-uwb-localization-ros2
date_published: 2026-03-04
date_found: 2026-12-30
type: academic-paper
technology: uwb
title_en: "Automated Testbed for Repeatable Evaluation of Ultra-Wideband Localization Performance"
title_zh: "用于可重复评估超宽带定位性能的自动化测试床"
url: "https://arxiv.org/abs/2603.03918"
source_quality: full
topics: [UWB, UWB-ranging, testbed, localization, DS-TWR]
topic_primary: uwb-ranging
topics_secondary: []
novelty_score: 2
cover: "https://arxiv.org/html/2603.03918v1/figures/testbed_overview_v3.png"
cover_kind: figure
---

## Summary (EN)
Researchers from Silicon Austria Labs, Johannes Kepler University Linz and Infineon Technologies Austria (Alexander Kemptner, Julian Karoliny, Hannah Brunner and co-authors) describe an automated testbed for UWB experiments. The arXiv version was submitted on 4 March 2026 and is marked as accepted at IEEE WFCS 2026.

The testbed is built on Robot Operating System 2 (ROS2) with a star topology around a central node. Each device under test is paired with a single-board computer that powers, resets and flashes it and collects its logs, over Wi-Fi or Ethernet so that management does not interfere with UWB. An optical reference system gives ground truth, an autonomous guided vehicle (AGV) positions devices, hosts are synchronized with NTP, and users script experiments through a REST API or a Python interface.

The authors report a positioning repeatability of 4.8 mm RMSE and an orientation repeatability of 0.493°. In an example campaign with four ceiling anchors and one tag on the AGV, using double-sided two-way ranging (DS-TWR) on channel 9, the localization RMSE across all grids was 14.56 cm.

## Summary (ZH)
来自 Silicon Austria Labs、林茨大学（JKU）与英飞凌奥地利公司的研究者（Alexander Kemptner、Julian Karoliny、Hannah Brunner 等）介绍了一套 UWB 实验自动化测试床。arXiv 版本提交于 2026 年 3 月 4 日，标注已被 IEEE WFCS 2026 录用。

测试床基于机器人操作系统 2（ROS2）构建，采用以中心节点为核心的星型拓扑。每个被测设备配一台单板计算机，负责供电、复位、烧录固件并采集日志；管理链路走 Wi-Fi 或以太网，因而不干扰 UWB。光学参考系统提供真值，自动导引车（AGV）负责摆放设备，各主机用 NTP 同步，用户通过 REST API 或 Python 接口编写实验脚本。

作者报告定位重复性的均方根误差为 4.8 mm，朝向重复性为 0.493°。在示例测量中（天花板上四个锚节点，AGV 上一个标签，信道 9，采用双边双向测距 DS-TWR），所有网格的定位均方根误差为 14.56 cm。

## Key technical points (EN)
- Hardware in the reported setup: Raspberry Pi 5 management hosts, PSOC6 CYBLE-416045 boards with Quorvo DWM3000EVB UWB modules, twelve OptiTrack Primex 22 cameras (±0.15 mm accuracy) and a Husarion ROSbot XL; software is containerized with Docker.
- Remote functions per device: USB power switching, serial logging, reset, flash erase and full or address-specific firmware writing.
- AGV repeatability over 100 alternating moves: 4.8 mm RMSE and about 9.32 mm CEP95 for position, about 0.493° RMSE for orientation.
- NTP synchronization across nodes: over 5 GHz 802.11ac, 95% of deviations are within 1.6 ms (RMSE about 0.81 ms); over Ethernet, within 0.67 ms (RMSE 0.36 ms).
- Example campaign: five 5×5 grids with 0.25 m spacing in a 6 m × 6 m area, 100 DS-TWR exchanges with each of 4 anchors per point, Levenberg-Marquardt position solving; average CEP95 radius 5.09 cm and mean offset between true position and median estimate 9.39 cm.

## Key technical points (ZH)
- 文中配置的硬件：Raspberry Pi 5 管理主机、搭载 Quorvo DWM3000EVB UWB 模块的 PSOC6 CYBLE-416045 开发板、十二台 OptiTrack Primex 22 相机（精度 ±0.15 mm）和一台 Husarion ROSbot XL；软件用 Docker 容器化。
- 每个设备的远程功能：USB 供电开关、串口日志、复位、Flash 擦除，以及整片或指定地址的固件写入。
- 100 次交替移动下的 AGV 重复性：位置均方根误差 4.8 mm、CEP95 约 9.32 mm，朝向均方根误差约 0.493°。
- 节点间 NTP 同步：经 5 GHz 802.11ac 时 95% 的偏差在 1.6 ms 以内（均方根约 0.81 ms）；经以太网时在 0.67 ms 以内（均方根 0.36 ms）。
- 示例测量：6 m × 6 m 区域内五个间距 0.25 m 的 5×5 网格，每点与 4 个锚节点各做 100 次 DS-TWR，用 Levenberg-Marquardt 解算位置；CEP95 半径平均 5.09 cm，真实位置与估计中位点的平均偏移 9.39 cm。

## Why it matters / what's new (EN)
The authors argue that existing literature gives only limited descriptions of fully integrated UWB testbeds, and publish the architecture and component choices so others can rebuild it. Re-running a measurement script lets different firmware versions or UWB chips be compared under the same positions. The paper's measurements use one chip module and a simple localization campaign; it does not compare chips or algorithms.

## Why it matters / what's new (ZH)
作者认为现有文献对全集成 UWB 测试床的描述有限，因此公开架构与组件选型，便于他人复现。重新运行测量脚本即可在相同位置上比较不同固件版本或 UWB 芯片。论文的测量只用了一种芯片模块和一次简单的定位测量，并未对芯片或算法做比较。

## Images
![Testbed architecture overview | 测试床总体架构](https://arxiv.org/html/2603.03918v1/figures/testbed_overview_v3.png)
![Information and command flow between central node and UWB node | 中心节点与 UWB 节点间的信息与指令流](https://arxiv.org/html/2603.03918v1/figures/detailedblockdiagram_v31.png)
