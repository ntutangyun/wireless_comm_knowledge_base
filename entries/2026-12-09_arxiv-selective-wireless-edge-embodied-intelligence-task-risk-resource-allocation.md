---
id: 2026-12-09_arxiv-selective-wireless-edge-embodied-intelligence-task-risk-resource-allocation
date_published: 2026-11-30
date_found: 2026-12-09
technology: edge-ai
type: academic-paper
title_en: "Selective Wireless Edge for Embodied Intelligence"
title_zh: "面向具身智能的选择性无线边缘"
url: "https://arxiv.org/abs/2612.00574"
source_quality: full
topics: [task-risk-aware-scheduling, wireless-resource-allocation, mobile-edge-computing, robotics, bidirectional-link, energy-minimization]
topic_primary: edge-orchestration
topics_secondary: [compute-offloading]
novelty_score: 2
---

## Summary (EN)

A team from South China University of Technology, Harbin Institute of Technology (Shenzhen), Queen Mary University of London, Khalifa University and West Virginia University studies task-risk-aware resource allocation for locally autonomous robots that share bidirectional wireless links and a reserved edge processor. The system model gives each robot a conservative Shannon-type payload equation over its link, with bandwidth, noise power spectral density, channel gain and transmission energy as explicit variables, plus a peak-power limit. Robots run a fixed local controller; a request for assistance crosses the link both ways (an uplink observation, a downlink correction), and the paper takes as input conditional bounds on task-failure probability under local execution, successful assistance, and fallback after a service failure, then minimizes reserved radio energy subject to a joint task-failure constraint under a batch delivery protocol.

Link: an explicit, named wireless resource-allocation model (bandwidth, noise, channel gain, transmission energy, peak power), not a named radio standard, evaluated through simulation rather than over the air. The closed-loop study simulates a one-dimensional stopping task with a 20 ms control interval, a fixed controller, and 1,000 calibration plus 2,000 test trajectories per task class; bias-affected local position estimates are corrected by one external observation delivered at six candidate arrival times (60 to 800 ms). For a class with initial position 1 m and bias standard deviation 0.30 m, local execution alone fails in 62.2% of test episodes, while successful correction delivered at 400, 600 and 800 ms lowers failure to 0.15%, 2.7% and 12.1% respectively.

In the 5-robot communication scenario the paper sets bandwidth W=1 MHz, a 2 ms fixed overhead, 32-byte uplink/downlink application payloads, per-robot uplink/downlink channel-gain-to-noise ratios drawn uniformly, uplink transmission power 0.3 W, downlink power 1 W, and a 20,000-cycle localization-correction workload against a 2 Gcycles/s computation ceiling. The paper's own scope statement: this examines wireless allocation for autonomous robots using supplied risk bounds and a fixed controller; it does not establish a general embodied-AI framework or validate a learned robotic policy.

## Summary (ZH)

来自华南理工大学、哈尔滨工业大学（深圳）、伦敦玛丽女王大学、哈利法大学和西弗吉尼亚大学的团队研究面向本地自主机器人的任务风险感知资源分配，这些机器人共享双向无线链路和一个预留的边缘处理器。系统模型为每个机器人在其链路上给出一个保守的香农型有效载荷方程，带宽、噪声功率谱密度、信道增益和发射能量均为显式变量，并有峰值功率限制。机器人运行固定的本地控制器；一次辅助请求双向经过链路（上行观测、下行修正），论文以本地执行、成功辅助和服务失败后回退三种情形下任务失败概率的条件上界为输入，并在批量交付协议下，在联合任务失败约束下最小化预留的无线电能量。

所经链路：一个显式命名的无线资源分配模型（带宽、噪声、信道增益、发射能量、峰值功率），并非具体命名的无线制式，通过仿真而非空中实测评估。闭环研究仿真了一个一维停止任务，控制间隔 20 ms，固定控制器，每个任务类别使用 1000 条校准轨迹和 2000 条测试轨迹；受偏差影响的本地位置估计由一次在六个候选到达时刻（60 至 800 ms）之一送达的外部观测修正。对于初始位置 1 m、偏差标准差 0.30 m 的类别，仅本地执行在测试回合中的失败率为 62.2%，而在 400、600、800 ms 送达的成功修正分别将失败率降至 0.15%、2.7% 和 12.1%。

在 5 机器人通信场景中，论文设定带宽 W=1 MHz、固定开销 2 ms、上下行应用层载荷各 32 字节、每个机器人上下行信道增益噪声比均匀抽样、上行发射功率 0.3 W、下行功率 1 W，以及 20000 周期的定位修正计算量与 2 Gcycles/s 的计算上限。论文自述的范围：本研究基于给定的风险上界和固定控制器研究自主机器人的无线分配，并不建立通用的具身智能框架，也未验证学习式机器人策略。

## Key technical points (EN)

- The optimization is a mixed-integer convex radio-energy problem over robot selection and duration allocation, with exact fixed-set feasibility and a unique duration allocation characterized by one multiplier for constant risks.
- Affine risk models induce an effective delivery deadline; an extended cost model adds computation, sensing/processing and active-circuit costs, under which using all available transmission time is not always optimal.
- Delay-dependent risk and calibration-shift sensitivity tests are reported as explicit limits of the supplied risk interface, not validated end to end with a learned policy or vision pipeline.
- The paper separates assistance selection from duration allocation and finds that in the simulated stopping task optimal durations save only about 0.006% radio energy over equal durations, with simple uncertainty-based selection matching the exact choice; larger gains appear with bigger assumed payloads and in separate synthetic instances with tighter resource competition.

## Key technical points (ZH)

- 该优化是一个关于机器人选择和时长分配的混合整数凸无线电能量问题，对于常数风险情形存在精确的固定集合可行性条件和由单一乘子刻画的唯一时长分配。
- 仿射风险模型会导出一个有效送达期限；一个扩展代价模型加入了计算、感知/处理和有源电路成本，在该模型下并非总是用满可用传输时间才是最优。
- 时延相关风险和校准偏移的敏感性测试被作为所给风险接口的显式局限列出，并未用学习式策略或视觉流水线做端到端验证。
- 论文将辅助选择与时长分配分开处理，并发现在仿真停止任务中，最优时长相对等分时长仅节省约 0.006% 的无线电能量，基于不确定度的简单选择与精确选择一致；更大的增益出现在假设载荷更大时，以及资源竞争更紧张的另一组合成算例中。

## Why it matters / what's new (EN)

The work models the wireless link explicitly as a resource-allocation variable (bandwidth, power, channel gain) for deciding which robots get remote assistance and when. The controller is fixed, not learned, and the numbers come from simulation, not over-the-air measurement.

## Why it matters / what's new (ZH)

该工作把无线链路明确建模为一个资源分配变量（带宽、功率、信道增益），用以决定哪些机器人在何时获得远程辅助。控制器是固定的而非学习得到，数字来自仿真，而非空中实测。
