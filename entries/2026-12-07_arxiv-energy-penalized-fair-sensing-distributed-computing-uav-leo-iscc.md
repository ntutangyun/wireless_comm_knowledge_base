---
id: 2026-12-07_arxiv-energy-penalized-fair-sensing-distributed-computing-uav-leo-iscc
date_published: 2026-12-02
date_found: 2026-12-07
technology: edge-ai
type: academic-paper
title_en: "Energy-Penalized Fair Sensing and Distributed Computing in UAV-Assisted Space-Air-Ground ISCC Networks"
title_zh: "UAV 辅助空天地 ISCC 网络中的能耗惩罚公平感知与分布式计算"
url: "https://arxiv.org/abs/2612.03053"
source_quality: full
topics: [ISCC, UAV, LEO-offloading, satellite-edge-computing, trajectory-optimization, integrated-sensing-communication-computing, energy]
topic_primary: compute-offloading
topics_secondary: [edge-orchestration]
novelty_score: 3
cover: "https://arxiv.org/html/2612.03053v1/System_Model_SAG_ISCC.png"
cover_kind: figure
---

## Summary (EN)

Hong, Wang, Wu and Ge (East China Normal University, Shanghai Jiao Tong University and Nanyang Technological University) study an integrated sensing, communication and computing (ISCC) service chain in a space-air-ground network. A rotary-wing UAV uses dual-functional beams for simultaneous target probing and downlink control, executes part of the resulting workload onboard, and offloads the rest to low-Earth-orbit (LEO) edge servers. The computation demand is endogenous: the UAV trajectory and beam power determine how much sensing information is collected and when workload enters the buffer.

Links: a 28 GHz sensing and downlink link on a 100 MHz bandwidth between the UAV and ground users, and a 2 GHz UAV-to-LEO offloading link on a 40 MHz bandwidth, with LEO satellites at 800 km. All results are numerical simulation (MATLAB, 400 m by 400 m area, 200 s mission in 100 slots); nothing is measured over the air. The workload is generic computation (1000 cycles per bit; UAV and satellite CPU capacities of 1.5 and 10 GHz), not AI inference; the authors describe the sensing data as workload-equivalent rather than an ADC bit stream.

The authors formulate a mission-level model coupling UAV kinematics, radar and communication links, local execution, satellite offloading and one-slot-delayed information causality, with an energy-penalized fair sensing utility. They solve the non-convex design with an alternating surrogate-based algorithm (ASTRO) that they state converges to a stationary point. In simulation ASTRO reaches a sensing yield of 117.6 Mbit against 116.7 Mbit for a soft actor-critic competitor (SAC-JTRA) while using 26.4 kJ instead of 30.6 kJ, i.e. 0.8% higher sensing yield and 13.7% lower UAV energy.

## Summary (ZH)

Hong、Wang、Wu 和 Ge（华东师范大学、上海交通大学、南洋理工大学）研究空天地网络中的感知-通信-计算一体化（ISCC）服务链。旋翼无人机利用双功能波束同时进行目标探测和下行控制，在机载执行一部分由此产生的工作负载，并把其余部分卸载到低轨（LEO）边缘服务器。计算需求是内生的：无人机轨迹和波束功率决定了采集到多少感知信息以及工作负载何时进入缓冲区。

所经链路：无人机与地面用户之间 28 GHz、100 MHz 带宽的感知与下行链路，以及 2 GHz、40 MHz 带宽的无人机到 LEO 卸载链路，LEO 卫星高度 800 km。所有结果均为数值仿真（MATLAB，400 m × 400 m 区域，200 s 任务分为 100 个时隙），没有空口测量。工作负载是通用计算（1000 周期/比特；无人机与卫星 CPU 能力分别为 1.5 与 10 GHz），而非 AI 推理；作者把感知数据描述为等效于工作负载，而不是 ADC 比特流。

作者建立了耦合无人机运动学、雷达与通信链路、本地执行、卫星卸载以及一时隙延迟的信息因果性的任务级模型，并采用能耗惩罚的公平感知效用。他们用交替代理优化算法（ASTRO）求解该非凸设计，并声明其收敛到驻点。在仿真中，ASTRO 的感知收益为 117.6 Mbit，基于软演员-评论家的对比方案（SAC-JTRA）为 116.7 Mbit，而能耗分别为 26.4 kJ 和 30.6 kJ，即感知收益高 0.8%，无人机能耗低 13.7%。

## Key technical points (EN)

- Four controlled ablations: straight-line flight, fly-hover-communicate (FHC), local-computing-only (LCO) and full-satellite-offloading (FSO), each using the same geometry, channel realisation, QoS requirement and hardware limits.
- Yield versus cost: FHC reaches the highest raw yield (117.9 Mbit), only 0.25% above ASTRO, at 42.8% more energy; LCO is limited by the onboard processor to 61.7 Mbit.
- Satellite selection: the offloading share shifts toward the satellite with the better ephemeris-driven link over the mission, while the cubic CPU energy cost and the 1.5 GHz limit keep local execution smoother.
- Stated scope: the algorithm is meant for offline mission planning; the authors claim feasibility preservation and convergence to a KKT-satisfying stationary point under stated regularity conditions, not global optimality.

## Key technical points (ZH)

- 四个受控消融方案：直线飞行、飞行-悬停-通信（FHC）、仅本地计算（LCO）和全卫星卸载（FSO），均使用相同的几何、信道实现、QoS 要求和硬件限制。
- 收益与代价：FHC 的原始收益最高（117.9 Mbit），仅比 ASTRO 高 0.25%，但多耗 42.8% 的能量；LCO 受机载处理器限制，仅为 61.7 Mbit。
- 卫星选择：任务期间卸载份额向星历驱动下链路更好的卫星转移，而 CPU 能耗的三次方代价与 1.5 GHz 上限使本地执行更平滑。
- 声明的范围：算法面向离线任务规划；作者主张在所述正则条件下保持可行性并收敛到满足 KKT 条件的驻点，而非全局最优。

## Why it matters / what's new (EN)

The paper treats offloading to LEO edge servers as a mission-level co-design problem in which the computation demand itself depends on the trajectory and beam power. It is generic (non-AI) computation over simulated satellite and aerial links, so it is a satellite-offloading data point rather than evidence about AI workloads, and the numbers describe the authors' MATLAB model only.

## Why it matters / what's new (ZH)

论文把向 LEO 边缘服务器的卸载视为任务级协同设计问题，其中计算需求本身取决于轨迹和波束功率。它研究的是仿真的卫星与空中链路上的通用（非 AI）计算，因此是一个卫星卸载的数据点，而不是关于 AI 工作负载的证据，数字仅描述作者的 MATLAB 模型。
