---
id: 2026-12-17_arxiv-radiation-aware-satellite-edge-computing-saa-lyapunov-isl-offload
date_published: 2026-12-13
date_found: 2026-12-17
type: academic-paper
technology: satellite
title_en: "Radiation-Aware Green Satellite Edge Computing via Perturbed Lyapunov Control and Analytical Checkpointing"
title_zh: "基于扰动 Lyapunov 控制与解析检查点的辐射感知绿色卫星边缘计算"
url: "https://arxiv.org/abs/2612.21017"
source_quality: partial
topics: [satellite edge computing, South Atlantic Anomaly, single-event upset, DVFS, checkpointing, inter-satellite link offloading, Lyapunov optimization]
topic_primary: sat-ai
topics_secondary: [leo-constellations]
novelty_score: 3
cover: "https://arxiv.org/html/2612.21017v1/fig1.png"
cover_kind: figure
---

## Summary (EN)

This paper (arXiv 2612.21017, submitted 13 Dec 2026, Universidad Miguel Hernandez de Elche) addresses LEO satellites that run remote-sensing and IoT tasks on commercial off-the-shelf processors. Standard power controllers cut energy with dynamic voltage and frequency scaling (DVFS), but inside trapped-proton regions such as the South Atlantic Anomaly (SAA) and the polar horns, a lower supply voltage raises the rate of transient single-event upsets (SEUs), so crashes and restarts can cost more total delay and energy than running faster. The authors call this the "green backfire paradox".

Their radiation-aware Lyapunov controller (RA-GLyapunov) joins orbital radiation maps, voltage-dependent SEU rates and renewal checkpointing with Ka-band inter-satellite-link (ISL) offloading, under eclipse battery limits and a soft-error reliability bound. A satellite inside the SAA can hand work over a one-hop intra-plane ISL to a neighbour (about 2,700 km away in their example) that is outside the high-flux region. A perturbed quadratic Lyapunov function avoids idle stalling and splits each slot into an onboard-compute subproblem and a peer-dispatch subproblem; the checkpoint interval and the weighted ISL transmit power have closed-form Lambert-W optima. The paper proves mean-rate stability, zero SLA violation and a V-independent optimality bound.

Evaluation is simulated: five-seed single-orbit and five-orbit runs on a 16-satellite plane following Starlink Shell 1 geometry and 3GPP TR 38.811 Ka-band budgets, against four baselines. In the paper's Table IV, RA-GLyapunov uses 243.9 kJ per orbit against 248.9 kJ for the radiation-blind Lyapunov variant, with wasted-energy share 4.33% versus 10.46%, 10 s deadline satisfaction of 99.1% versus 98.6%, and no battery outages in the five-orbit test; disabling ISL offloading raises average delay (6.11 s versus 3.44 s) and lowers deadline satisfaction to 87.0%. The authors report that RA-GLyapunov's offload share rises by more than eleven percentage points from quiet regions to the SAA (44.1% to 55.7%), while the radiation-blind controller (RB-Lyapunov) stays almost flat (43.6% to 45.5%).

## Summary (ZH)

本文（arXiv 2612.21017，2026 年 12 月 13 日提交，埃尔切米格尔·埃尔南德斯大学）关注在商用现货处理器上运行遥感和物联网任务的 LEO 卫星。常规功耗控制器用动态电压频率调节（DVFS）降低能耗，但在南大西洋异常区（SAA）和极区等被捕获质子带内，较低的供电电压会使瞬态单粒子翻转（SEU）率上升，反复崩溃与重启造成的总延迟和能耗可能高于全速运行。作者将其称为"绿色反噬悖论"。

其辐射感知 Lyapunov 控制器（RA-GLyapunov）将轨道辐射图、与电压相关的 SEU 率和更新式检查点，与 Ka 频段星间链路（ISL）卸载结合，并受日蚀电池限制和软错误可靠性约束。处于 SAA 内的卫星可经单跳同轨道 ISL 把任务交给位于高通量区之外的邻星（示例中相距约 2,700 km）。扰动二次 Lyapunov 函数避免空闲停滞，并把每个时隙拆分为星上计算和对端分发两个子问题；检查点间隔和加权 ISL 发射功率有闭式的 Lambert-W 最优解。论文证明了平均速率稳定性、零 SLA 违规以及与 V 无关的最优性界。

评估基于仿真：在 16 颗卫星的轨道面上进行五种子单轨道和五轨道运行，几何参数参照 Starlink 第 1 壳层，Ka 频段链路预算采用 3GPP TR 38.811，并与四个基线比较。论文表 IV 中，RA-GLyapunov 每轨道耗能 243.9 kJ，辐射盲 Lyapunov 变体为 248.9 kJ；浪费能耗占比 4.33% 对 10.46%，10 秒期限满足率 99.1% 对 98.6%，五轨道测试中无电池中断；关闭 ISL 卸载则平均延迟升高（6.11 s 对 3.44 s），期限满足率降至 87.0%。作者报告，RA-GLyapunov 的卸载比例从平静区域到 SAA 提高了十一个百分点以上（44.1% 升至 55.7%），而辐射盲控制器（RB-Lyapunov）几乎持平（43.6% 对 45.5%）。

## Key technical points (EN)

- Problem: DVFS-based energy saving backfires in high-radiation arcs because SEU rate rises exponentially as supply voltage drops (authors' model, citing prior soft-error work), inflating rollback and restart waste.
- Mechanism 1: renewal checkpointing with a closed-form optimal checkpoint interval (Lambert-W), accounting for write energy and leakage.
- Mechanism 2: one-hop Ka-band ISL offloading to a clean neighbour, with the weighted ISL power also solved in closed form under a slot airtime cap.
- Controller: perturbed quadratic Lyapunov function; drift-plus-penalty over multi-slot frames for quasi-periodic orbits; per-slot compute stated as sub-millisecond on one CPU thread (0.22 ms slot time in Table IV).
- Baselines: RB-Lyapunov (radiation-blind), RA-Local (no ISL), Conservative-MaxFreq and Static-Greedy. Conservative-MaxFreq uses far more energy (428.4 kJ per orbit) and had battery outages in the five-orbit test; Static-Greedy and RB-Lyapunov fail the segment SLA.
- Reported SEUs per Mbit: 0.0249 for RA-GLyapunov versus 0.1617 for RB-Lyapunov and 0.1259 for Static-Greedy.
- Scope: simulation with Poisson task arrivals; radiation parameters from published Starlink-telemetry SAA mapping and soft-error literature. Read coverage: abstract, introduction, system model, theorem statements, evaluation text and Table IV; some table parameter values and proof details were not read.

## Key technical points (ZH)

- 问题：基于 DVFS 的节能在高辐射弧段适得其反，因为供电电压下降时 SEU 率呈指数上升（作者的模型，引用既有软错误研究），回滚与重启浪费增加。
- 机制一：更新式检查点，检查点间隔具有闭式最优解（Lambert-W），并计入写入能耗与漏电。
- 机制二：经单跳 Ka 频段 ISL 向"干净"邻星卸载，在时隙空口时间上限下，加权 ISL 功率同样有闭式解。
- 控制器：扰动二次 Lyapunov 函数；针对准周期轨道在多时隙帧上做漂移加惩罚；单时隙计算在单个 CPU 线程上为亚毫秒级（表 IV 中时隙耗时 0.22 ms）。
- 基线：RB-Lyapunov（辐射盲）、RA-Local（无 ISL）、Conservative-MaxFreq 和 Static-Greedy。Conservative-MaxFreq 耗能高得多（每轨道 428.4 kJ），且在五轨道测试中出现电池中断；Static-Greedy 与 RB-Lyapunov 未通过分段 SLA。
- 报告的每 Mbit SEU 数：RA-GLyapunov 为 0.0249，RB-Lyapunov 为 0.1617，Static-Greedy 为 0.1259。
- 范围：带泊松任务到达的仿真；辐射参数来自已发表的 Starlink 遥测 SAA 测绘与软错误文献。阅读范围：摘要、引言、系统模型、定理陈述、评估文字和表 IV；部分表格参数值与证明细节未读。

## Why it matters / what's new (EN)

The authors say prior orbital-offloading designs omit the coupling among spatial radiation, voltage-scaled soft errors and rollback waste; this paper makes the radiation environment part of the offloading decision and gives ISL transmission a role as a way to move work out of high-flux arcs. The gains in total energy are modest (the authors call the total-energy savings modest, though outside the tight paired confidence intervals); the larger effects are on wasted energy, SEU exposure and delay. Everything is simulated, so on-orbit behavior of COTS processors under this control is untested here. The same author posted a companion LEO-RIS energy-control paper the same week.

## Why it matters / what's new (ZH)

作者称，此前的轨道卸载设计忽略了空间辐射、电压缩放软错误与回滚浪费之间的耦合；本文把辐射环境纳入卸载决策，并让 ISL 传输承担把任务移出高通量弧段的作用。总能耗的收益较小（作者称总能耗节省幅度不大，但超出紧致的配对置信区间）；更大的效果体现在浪费能耗、SEU 暴露和延迟上。全部结果来自仿真，因此该控制下 COTS 处理器的在轨表现在此未经验证。同一作者在同一周还发布了一篇关于 LEO-RIS 能量控制的姊妹论文。

## Images

None.
