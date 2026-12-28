---
id: 2026-12-28_arxiv-uwb-lidar-odometry-relative-localization-robots
date_published: 2026-10-08
date_found: 2026-12-28
type: academic-paper
technology: uwb
title_en: "Distributed Relative Localization for Homogeneous Multi-Robot Systems through UWB Ranging and Limited Communications"
title_zh: "基于 UWB 测距与受限通信的同构多机器人分布式相对定位"
url: "https://arxiv.org/abs/2610.11308"
source_quality: full
topics: [UWB, UWB-ranging, relative-localization, multi-robot, LiDAR-fusion, pose-graph-optimization]
topic_primary: uwb-ranging
topics_secondary: []
novelty_score: 2
cover: "https://arxiv.org/html/2610.11308v1/overview.png"
cover_kind: figure
---

## Summary (EN)
Zhiqiang Cao, Ran Liu, Billy Pik Lik Lau, Chau Yuen and U-Xuan Tan propose a fully distributed method by which each robot in a team of look-alike robots estimates the relative poses of its teammates without external infrastructure, using LiDAR, UWB and wheel odometry. arXiv lists the paper as published in IEEE/ASME Transactions on Mechatronics; the arXiv version was submitted on 8 October 2026.

The problem the authors address is that LiDAR gives accurate positions but cannot tell identical robots apart, while UWB ranging carries unique IDs but no bearing. Each robot tracks anonymous LiDAR clusters and identifies which cluster is which teammate by a joint matching strategy: the shape of the teammate's shared odometry trajectory is compared with the cluster trajectory, and the UWB range series is compared with the cluster's distance series, both with dynamic time warping. A pose-graph optimization then fuses odometry, LiDAR detections and UWB ranges. The only data exchanged is odometry, sent over the UWB units themselves at 8 bytes per robot per message.

The experiments use three TurtleBot2 robots, each with a Nooploop LinkTrack UWB node and a Velodyne VLP-16 (one scan channel used). The authors report an average translational error of 0.126 m and rotational error of 2.275° in a 17.1 m × 6.2 m indoor environment, and 0.11 m and 2.12° in a 14.2 m × 14.2 m environment with static and moving obstacles. Gazebo simulations extend the team from 3 to 10 robots.

## Summary (ZH)
Zhiqiang Cao、Ran Liu、Billy Pik Lik Lau、Chau Yuen 与 U-Xuan Tan 提出一种全分布式方法：在由外形相同的机器人组成的团队中，每台机器人利用 LiDAR、UWB 与轮式里程计估计队友的相对位姿，无需外部基础设施。arXiv 注明该论文已发表于 IEEE/ASME Transactions on Mechatronics；arXiv 版本提交于 2026 年 10 月 8 日。

作者针对的问题是：LiDAR 位置精确但无法区分外形相同的机器人，UWB 测距带有唯一 ID 但没有方位信息。每台机器人跟踪匿名的 LiDAR 点簇，并用联合匹配策略判断哪个点簇是哪个队友：将队友共享的里程计轨迹形状与点簇轨迹比较，将 UWB 测距序列与点簇的距离序列比较，两者均用动态时间规整。随后用位姿图优化融合里程计、LiDAR 检测与 UWB 测距。唯一交换的数据是里程计，直接经 UWB 模块发送，每条消息每台机器人 8 字节。

实验使用三台 TurtleBot2 机器人，各装一个 Nooploop LinkTrack UWB 节点和一台 Velodyne VLP-16（仅用一个扫描线束）。作者报告：在 17.1 m × 6.2 m 的室内环境中平均平移误差 0.126 m、旋转误差 2.275°；在含静态与移动障碍物的 14.2 m × 14.2 m 环境中为 0.11 m 与 2.12°。Gazebo 仿真将团队规模从 3 台扩展到 10 台。

## Key technical points (EN)
- UWB range pre-processing: a low-pass filter smooths raw ranges and rejects outliers; ranges also pre-filter which LiDAR clusters are candidate teammates.
- The extrinsic transform between a teammate's odometry trajectory and a tracked cluster trajectory is estimated with the Kabsch algorithm, because initial poses are unknown.
- Teammate identification seen from Robot 1 (threshold 0.005 for joint matching, 0.3 for each single criterion): joint matching had 0 outliers for both teammates; distance matching alone had 80 and 259, trajectory matching alone 0 and 279.
- Ablation from Robot 1's view: translational error for Robot 2 / Robot 3 is 0.15 / 0.31 m with odometry constraints only, 0.11 / 0.21 m with UWB added, and 0.09 / 0.14 m with UWB and LiDAR added.
- Average tracker time is about 50 ms per teammate with all constraints; total exchange is 0.48 KB/s for three robots at 20 Hz; average packet loss was about 0.476%.
- Compared with a UWB-plus-odometry method and SLAM Toolbox (which assumes known initial poses), the authors report the highest translational accuracy; SLAM Toolbox has higher rotational accuracy.

## Key technical points (ZH)
- UWB 测距预处理：低通滤波器平滑原始测距并剔除离群值；测距值还用于预筛选哪些 LiDAR 点簇可能是队友。
- 由于初始位姿未知，用 Kabsch 算法估计队友里程计轨迹与被跟踪点簇轨迹之间的外参变换。
- Robot 1 视角的队友识别（联合匹配阈值 0.005，单一准则阈值 0.3）：联合匹配对两个队友的离群关联均为 0；仅距离匹配为 80 与 259，仅轨迹匹配为 0 与 279。
- Robot 1 视角的消融：Robot 2 / Robot 3 的平移误差在仅用里程计约束时为 0.15 / 0.31 m，加入 UWB 后为 0.11 / 0.21 m，再加入 LiDAR 后为 0.09 / 0.14 m。
- 使用全部约束时每个队友的跟踪器平均耗时约 50 ms；三台机器人在 20 Hz 下总数据交换量为 0.48 KB/s；平均丢包率约 0.476%。
- 与一种“UWB 加里程计”方法及假设初始位姿已知的 SLAM Toolbox 相比，作者报告本方法平移精度最高；SLAM Toolbox 的旋转精度更高。

## Why it matters / what's new (EN)
The work uses one UWB module for two jobs, ranging and the only inter-robot data link, and shows how range series help resolve which anonymous LiDAR detection belongs to which robot. The evidence is from 2D indoor experiments with three robots, plus simulation for larger teams. The authors name 3D operation with an IMU and larger teams as future work.

## Why it matters / what's new (ZH)
该工作让同一个 UWB 模块承担两项任务：测距，以及机器人间唯一的数据链路；并展示了测距序列如何帮助判定哪个匿名 LiDAR 检测属于哪台机器人。证据来自三台机器人的二维室内实验，更大规模团队仅有仿真。作者将借助 IMU 的三维运行和更大规模团队列为未来工作。

## Images
![Relative localization problem from Robot 1's perspective | 从 Robot 1 视角看的相对定位问题](https://arxiv.org/html/2610.11308v1/overview.png)
![Architecture of the five-module distributed pipeline | 五模块分布式处理流程架构](https://arxiv.org/html/2610.11308v1/flow_graph.png)
![Experiment environment with three mobile robots | 三台移动机器人的实验环境](https://arxiv.org/html/2610.11308v1/experiment_environment.png)
