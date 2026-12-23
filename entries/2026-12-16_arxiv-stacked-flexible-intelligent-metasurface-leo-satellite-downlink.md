---
id: 2026-12-16_arxiv-stacked-flexible-intelligent-metasurface-leo-satellite-downlink
date_published: 2026-12-13
date_found: 2026-12-16
type: academic-paper
technology: satellite
title_en: "3D Beamforming in Space: Stacked Flexible Intelligent Metasurface for Satellite Communications"
title_zh: "太空中的三维波束成形：面向卫星通信的堆叠柔性智能超表面"
url: "https://arxiv.org/abs/2612.20625"
source_quality: partial
topics: [stacked flexible intelligent metasurface, SFIM, LEO downlink, Ka-band, max-min energy efficiency, channel aging, meta deep reinforcement learning]
topic_primary: leo-constellations
topics_secondary: [sat-ai]
novelty_score: 3
cover: "https://arxiv.org/html/2612.20625v1/convergence.png"
cover_kind: figure
---

## Summary (EN)

This paper (Zarini and Kazemi, Sharif University of Technology; arXiv eess.SP, 13 Dec 2026, submitted to IEEE) studies a multi-user Ka-band downlink from a LEO satellite whose payload is a stacked flexible intelligent metasurface (SFIM). The authors describe the motivation as the cost of fully-digital arrays, which need a dedicated RF chain per element and so impose power, mass and thermal loads; an SFIM combines multi-layer wave-domain processing with mechanical surface morphing, so RF chains scale only with the number of user streams. They state that, to the best of their knowledge, SFIM architectures had not yet been studied for downlink LEO satellite communication.

The system model includes directional beam roll-off, Shadowed-Rician fading, rain attenuation, joint channel-estimation error and Doppler-induced channel aging, user mobility and hardware impairments. The objective is to maximize the minimum per-user energy efficiency (MM-EE) by jointly choosing the downlink transmit power, the multi-layer SFIM phase shifts and the terminal-layer surface morphing. The problem is non-convex and fractional.

The solution is a hybrid offline-online framework. Offline, a two-tier generalized Dinkelbach and block-coordinate-descent solver, run at ground gateways, produces convergent solutions that form an expert dataset. Online, that dataset trains an off-policy meta-softmax deep double deterministic policy gradient (Meta-SD3) agent intended to adapt quickly to unseen orbital passes for onboard control. In simulation the agent tracks the offline solver closely with sub-millisecond inference latency, outperforms model-free reinforcement-learning baselines (TD3 and DDPG), and achieves higher MM-EE and lower communication power than rigid stacked metasurface, single-layer flexible metasurface and beamspace designs.

## Summary (ZH)

本文（Zarini 与 Kazemi，Sharif 理工大学；arXiv eess.SP，2026 年 12 月 13 日，已投 IEEE）研究 LEO 卫星多用户 Ka 频段下行链路，卫星载荷为堆叠柔性智能超表面（SFIM）。作者给出的动机是全数字阵列每个阵元都需要独立射频链路，带来功耗、质量与热负载；SFIM 将多层波域处理与机械表面形变结合，射频链路数仅随用户数据流数量增长。作者称，据其所知，SFIM 架构此前尚未被研究用于 LEO 卫星下行通信。

系统模型包含方向性波束滚降、Shadowed-Rician 衰落、雨衰、信道估计误差与多普勒引起的信道老化联合作用、用户移动以及硬件非理想。目标是联合选择下行发射功率、多层 SFIM 相移与终端层表面形变，使每用户能效的最小值（MM-EE）最大。该问题为非凸分式规划。

求解采用离线-在线混合框架。离线阶段，在地面信关站运行两层广义 Dinkelbach 与块坐标下降求解器，得到收敛解并构成专家数据集。在线阶段，用该数据集训练离策略的元-softmax 深度双重确定性策略梯度（Meta-SD3）智能体，使其能快速适应未见过的过境轨道，用于星上控制。仿真中，该智能体以亚毫秒推理时延紧密跟随离线求解器，优于无模型强化学习基线（TD3 与 DDPG），并且在 MM-EE 与通信功率上优于刚性堆叠超表面、单层柔性超表面与波束空间设计。

## Key technical points (EN)

- Payload: a stacked flexible intelligent metasurface with multi-layer phase shifts and a morphable terminal layer, performing precoding in the wave domain instead of in a digital baseband.
- Channel model: Shadowed-Rician fading, rain attenuation, directional beam roll-off, estimation error plus Doppler-induced aging, user mobility, transceiver impairments.
- Objective: maximize the minimum per-user energy efficiency over a visibility pass, under onboard power limits.
- Offline phase: generalized Dinkelbach transform and block coordinate descent (a difference-of-concave (D.C.) successive convex approximation for power, a layer-wise quadratic-transform majorization-minimization for phase shifts, and an adaptive-curvature proximal SCA for morphing), run at ground gateways.
- Online phase: the offline solutions train a Meta-SD3 agent, with behavioural-cloning guidance in meta-training and onboard meta-adaptation; the paper reports sub-millisecond online latency and states that this is over three orders of magnitude faster than the offline GD-BCD solver.
- Baselines in the comparison: rigid stacked intelligent metasurface, single-layer flexible metasurface, beamspace, and model-free TD3 and DDPG agents.
- Not read in detail: the numeric tables and figures of the evaluation (the HTML rendering used for reading did not preserve the equations and parameter values), so this entry reports only claims from the abstract, introduction and contribution list, section structure, the latency remark in Section V and the conclusion.

## Key technical points (ZH)

- 载荷：带多层相移和可形变终端层的堆叠柔性智能超表面，在波域而非数字基带中完成预编码。
- 信道模型：Shadowed-Rician 衰落、雨衰、方向性波束滚降、估计误差与多普勒信道老化、用户移动、收发信机非理想。
- 目标：在星上功率限制下，使一次可见弧段内每用户能效的最小值最大。
- 离线阶段：广义 Dinkelbach 变换与块坐标下降（功率采用凹函数差（D.C.）逐次凸近似，相移采用逐层二次变换的 MM，形变采用自适应曲率近端 SCA），在地面信关站运行。
- 在线阶段：离线解训练 Meta-SD3 智能体，元训练中引入行为克隆引导，并在星上进行元自适应；论文报告在线时延为亚毫秒，并称比离线 GD-BCD 求解器快三个数量级以上。
- 对比基线：刚性堆叠智能超表面、单层柔性超表面、波束空间设计，以及无模型的 TD3 与 DDPG 智能体。
- 未细读部分：评估部分的数值表格与图（用于阅读的 HTML 渲染未保留公式与参数数值），因此本条目仅报告摘要、引言与贡献列表、章节结构、第五节中的时延说明以及结论中的论述。

## Why it matters / what's new (EN)

The paper proposes a hardware-light payload concept for LEO downlinks and a way to make its optimisation fast enough for onboard use: solve slowly and accurately on the ground, then distil into a meta-learned policy. All reported results are simulations of the authors' own model, and the evaluation numbers were not examined here. The "not studied before" statement is the authors' own claim.

## Why it matters / what's new (ZH)

论文提出了面向 LEO 下行链路的轻硬件载荷概念，以及使其优化速度满足星上使用的方式：在地面缓慢而准确地求解，再蒸馏为元学习策略。所报告的结果均为作者自建模型的仿真，评估数值在此未作核查。"此前未被研究"属于作者自己的说法。

## Images

None.
