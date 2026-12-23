---
id: 2026-12-09_arxiv-wilingo-nav-zero-shot-vlm-wifi-aoa-navigation-beyond-line-of-sight
date_published: 2026-12-06
date_found: 2026-12-09
technology: wifi
type: academic-paper
title_en: "Pinpointing Targets Beyond Line of Sight: Zero-Shot Wi-Fi Grounding for VLM Navigation"
title_zh: "定位视线之外的目标：面向 VLM 导航的零样本 Wi-Fi 接地"
url: "https://arxiv.org/abs/2612.09771"
source_quality: full
topics: [Wi-Fi sensing, CSI, angle of arrival, SpotFi, robot navigation, vision-language model, zero-shot]
topic_primary: sensing-csi
topics_secondary: []
novelty_score: 4
cover: "https://arxiv.org/html/2612.09771v1/fig2_method.png"
cover_kind: figure
---

## Summary (EN)
The paper (Lihao Wang, Jienan Chen, Yunze Xiao, Zihan Wang, Tianmin Shu and Renjie Zhao; Johns Hopkins University, Carnegie Mellon University and Abaka AI; arXiv 2612.09771, submitted 6 December 2026, cs.RO) proposes WiLingo-Nav, a system that lets a pre-trained vision-language model (VLM) use the Wi-Fi packets a target device emits to find and identify that device with a robot, without any Wi-Fi-specific training. The target carries a stationary Wi-Fi device (built in or a small tag); the robot is given the target category and the device's MAC address, only overhears its packets, and must stop at a viewpoint of the target and name the object the signal comes from. The authors state three challenges: a VLM is not trained to read Wi-Fi measurements, the measurements cannot be fully trusted (reflections, mirror directions), and ordinary navigation tools cannot improve doubtful Wi-Fi evidence.

The method grounds Wi-Fi for the VLM in three ways. Spatial grounding: for each overheard packet, channel state information (CSI) from a four-antenna linear array is turned into an angle-of-arrival spectrum with SpotFi, and the spectra are accumulated by Bayes' rule into a belief over the device's position on a 0.5 m grid, drawn on the top-view map beside the objects the camera has detected, with each object receiving a "support" share of the belief. Language grounding: a system prompt defines what each quantity establishes and does not, with six hand-designed examples of Wi-Fi and camera disagreeing. Action grounding: the VLM calls tools executed by a path planner, including two active Wi-Fi tools, measure (moves to a place where one more reading would separate the two strongest belief peaks) and verify (steps out and back in four directions to check that signal strength peaks at the robot's position).

In simulation (1009 tasks in 42 HSSD homes in Habitat, 5.8 GHz propagation simulated with Sionna RT, a four-antenna linear array, 500-step budget, Qwen3.8-27B FP8 as the single VLM), WiLingo-Nav reaches and identifies the target in 55.7% of tasks versus 16.4% for the same VLM without Wi-Fi, and reaches the target in 64.2% versus 50.2% for a trained Wi-Fi reinforcement-learning policy and 16.3% for the zero-shot VLFM baseline; a rule-based policy using the same estimate reaches 44.0% success and 51.9% reach. In four real trials on a TurtleBot 4 with a commodity Wi-Fi router as the CSI receiver, with a phone on a tripod 3 m from the start (two in line of sight, two behind a cubicle partition), the robot stopped by itself 0.6 to 0.9 m from the phone and identified it after 5 to 11 decisions.

## Summary (ZH)
论文（Lihao Wang、Jienan Chen、Yunze Xiao、Zihan Wang、Tianmin Shu、Renjie Zhao；约翰斯·霍普金斯大学、卡内基梅隆大学、Abaka AI；arXiv 2612.09771，2026 年 12 月 6 日提交，cs.RO）提出 WiLingo-Nav：让预训练视觉语言模型（VLM）利用目标设备发出的 Wi-Fi 数据包，通过机器人找到并识别该设备，且无需任何针对 Wi-Fi 的训练。目标携带一个静止的 Wi-Fi 设备（内置或小型标签）；机器人获知目标类别和设备的 MAC 地址，只被动监听其数据包，并须在目标的观察视点停下，指出信号来自哪个物体。作者提出三个挑战：VLM 没有被训练去理解 Wi-Fi 测量；测量不能完全信任（反射、镜像方向）；普通导航工具无法改善存疑的 Wi-Fi 证据。

方法从三方面为 VLM 做 Wi-Fi 接地。空间接地：对每个监听到的数据包，用四天线线阵的信道状态信息（CSI）经 SpotFi 得到到达角谱，并通过贝叶斯规则累积为 0.5 m 网格上的设备位置信念，与相机检测到的物体一起画在俯视地图上，每个物体获得信念的一个"支持度"份额。语言接地：系统提示定义每个量能说明什么、不能说明什么，并给出六个手工设计的 Wi-Fi 与相机不一致的示例。动作接地：VLM 调用由路径规划器执行的工具，包括两个主动 Wi-Fi 工具——measure（移动到再测一次即可区分信念两个最强峰的位置）和 verify（向四个方向外出再返回，检验信号强度是否在机器人所在位置达到峰值）。

在仿真中（Habitat 中 42 个 HSSD 住宅的 1009 个任务，用 Sionna RT 仿真 5.8 GHz 传播，四天线线阵，500 步预算，唯一的 VLM 为 Qwen3.8-27B FP8），WiLingo-Nav 在 55.7% 的任务中到达并识别目标，而不用 Wi-Fi 的同一 VLM 为 16.4%；到达目标的比例为 64.2%，对比经训练的 Wi-Fi 强化学习策略的 50.2% 和零样本 VLFM 基线的 16.3%；使用同一估计的基于规则策略成功率为 44.0%、到达率为 51.9%。在 TurtleBot 4 上的四次真实试验中，以商用 Wi-Fi 路由器作为 CSI 接收端，手机置于距起点 3 m 的三脚架上（两次视距内、两次在隔间隔断之后），机器人在距手机 0.6 至 0.9 m 处自行停下，并在 5 至 11 次决策后识别出手机。

## Key technical points (EN)
- Setting: robot only overhears packets from a stationary target device (MAC address known); success needs stopping within 0.1 m of a target viewpoint and correct identification.
- Belief: SpotFi angle-of-arrival spectra from a four-antenna linear array, Bayesian update on a 0.5 m grid; linear-array mirror ambiguity and multipath reflections are why the belief, not a single estimate, is shown to the VLM.
- Tools: six navigation tools (explore, go_to, look, look_at, observe, stop) plus active Wi-Fi tools measure and verify.
- Table I (simulation, 1009 tasks): success 55.7%, reach 64.2%, SPL 32.4, any-object 70.4% for the full system; without Wi-Fi 16.4%, 17.4%, 9.8, 45.4%.
- Ablations: giving only the latest angle-of-arrival spectrum drops reach to 16.7%; removing the definitions, the examples or the Wi-Fi tools lowers success by 4.7, 6.6 and 6.6 points and reach by 5.7, 7.6 and 8.5 points respectively.
- Real robot: four trials, stops at 0.6 to 0.9 m; median single-reading angle error 5.3 degrees in line of sight and 9.6 degrees behind a partition; final estimate on average 0.2 m and 0.7 m from the phone.

## Key technical points (ZH)
- 设置：机器人只被动监听静止目标设备的数据包（已知 MAC 地址）；成功需要在距目标观察视点 0.1 m 内停下并正确识别。
- 信念：四天线线阵的 SpotFi 到达角谱，在 0.5 m 网格上做贝叶斯更新；线阵的镜像模糊和多径反射正是向 VLM 展示信念而非单一估计的原因。
- 工具：六个导航工具（explore、go_to、look、look_at、observe、stop）加上主动 Wi-Fi 工具 measure 和 verify。
- 表 I（仿真，1009 个任务）：完整系统成功率 55.7%、到达率 64.2%、SPL 32.4、任一物体 70.4%；不用 Wi-Fi 时分别为 16.4%、17.4%、9.8、45.4%。
- 消融：只提供最新到达角谱时到达率降至 16.7%；去掉定义、示例或 Wi-Fi 工具，成功率分别下降 4.7、6.6 和 6.6 个百分点，到达率分别下降 5.7、7.6 和 8.5 个百分点。
- 真实机器人：四次试验，停在 0.6 至 0.9 m；单次读数角度误差中位数视距内 5.3 度、隔断后 9.6 度；最终估计与手机的平均距离分别为 0.2 m 和 0.7 m。

## Why it matters / what's new (EN)
The paper turns CSI-derived angle-of-arrival evidence from a commodity-router receiver into something a pre-trained VLM can use without training, with the robot only listening to the target's packets. The authors' own limitations are that all simulation results use one simulator, one robot and one VLM, they did not compare with recent agentic navigation systems, and the four real trials took place in one office with the device 3 m from the start.

## Why it matters / what's new (ZH)
论文把商用路由器接收端得到的 CSI 到达角证据转化为预训练 VLM 无需训练即可使用的形式，机器人只被动监听目标的数据包。作者自述的局限包括：所有仿真结果使用同一个仿真器、一种机器人和一个 VLM，未与近期的智能体式导航系统比较，且四次真实试验在同一间办公室进行，设备距起点 3 m。
