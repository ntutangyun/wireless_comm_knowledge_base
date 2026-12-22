---
id: 2026-12-22_arxiv-noma-adaptive-semantic-comm-uav-mec-ana-p3o
date_published: 2026-12-18
date_found: 2026-12-22
type: academic-paper
technology: edge-ai
title_en: "NOMA-Assisted Adaptive Semantic Communication for Multimodal UAV Edge Computing in Low-Altitude 3D Urban Networks"
title_zh: "面向低空三维城市网络多模态无人机边缘计算的 NOMA 辅助自适应语义通信"
url: "https://arxiv.org/abs/2612.30881"
source_quality: full
topics: [semantic-communication, UAV-MEC, task-offloading, NOMA, adaptive-symbol-count, reinforcement-learning]
topic_primary: task-oriented-communication
topics_secondary: [compute-offloading]
novelty_score: 3
---

## Summary (EN)
The paper (arXiv 2612.30881, 6 pages, 10 figures; Anamika Mangore, Bodhisattwa Baidya and Ayan Mondal; Indian Institute of Technology Indore and Ramakrishna Mission Vidyamandira) states that it is accepted for presentation at IEEE ANTS 2026. It treats a rotary-wing UAV acting as a mobile aerial edge server for K = 5 ground devices that each produce text and image tasks. A device either executes a task locally or offloads it to the UAV, sending semantic symbols (produced by a DeepSC-VQA codec) instead of raw data.

The authors name two limitations of earlier UAV semantic-communication MEC work: only one device can offload per time slot, and the number of semantic symbols is a fixed parameter. They propose power-domain NOMA with successive interference cancellation so several devices transmit in the same slot, and they make the symbol count a time-varying optimisation variable. A neural surrogate trained offline on DeepSC-VQA data (R^2 = 0.9995, RMSE = 0.0052) models semantic accuracy as a differentiable function of symbol count and channel quality. NOMA power, symbol counts, UAV 3D trajectory, offloading indicators and computing resources are optimised jointly by ANA-P3O, which combines an exact-penalty discrete optimiser with a soft-penalty PPO agent acting over a 23-dimensional continuous action space.

Link: simulated only. The air-ground channel is a probabilistic line-of-sight model (LoS probability a sigmoid of elevation angle, with separate LoS and NLoS path-loss exponents) over a 10 MHz channel, noise power -110 dBm and a 2.5 W NOMA power budget, in a 500 m x 500 m area with UAV altitude 50 to 100 m. No radio measurement is reported.

## Summary (ZH)
论文（arXiv 2612.30881，6 页、10 幅图；作者 Anamika Mangore、Bodhisattwa Baidya、Ayan Mondal；印度理工学院 Indore 分校与 Ramakrishna Mission Vidyamandira）称已被 IEEE ANTS 2026 接收，将在会上报告。研究对象是一架旋翼无人机，作为移动空中边缘服务器，服务 K = 5 个地面设备，每个设备产生文本与图像任务。设备要么本地执行，要么卸载到无人机，卸载时发送由 DeepSC-VQA 编码器产生的语义符号而非原始数据。

作者指出此前无人机语义通信 MEC 工作的两点局限：每个时隙只允许一个设备卸载，且语义符号数是固定参数。论文提出采用带连续干扰消除的功率域 NOMA，使多个设备在同一时隙内传输，并把符号数作为随时间变化的优化变量。一个在 DeepSC-VQA 数据上离线训练的神经代理模型（R^2 = 0.9995，RMSE = 0.0052）把语义精度表示为符号数与信道质量的可微函数。NOMA 功率、符号数、无人机三维轨迹、卸载指示与计算资源由 ANA-P3O 联合优化，该算法把精确罚函数离散优化器与软罚函数 PPO 智能体结合，后者作用于 23 维连续动作空间。

链路：仅仿真。空地信道为概率视距模型（视距概率是仰角的 sigmoid 函数，视距与非视距路径损耗指数不同），信道带宽 10 MHz，噪声功率 -110 dBm，NOMA 功率预算 2.5 W，区域 500 m x 500 m，无人机高度 50 至 100 m。未报告任何射频实测。

## Key technical points (EN)
- Link: simulated NOMA air-ground uplink (probabilistic LoS model, 10 MHz, -110 dBm noise, 2.5 W power budget); devices to a UAV edge server. Not measured over a real radio.
- Offloading decision per device per slot (binary indicator): local execution versus semantic offload to the UAV.
- Semantic symbol count per device, text and image separately, is an optimisation variable (text range 5 to 30, image range 500 to 10,000 in the simulation parameters), tied to channel quality through the learned accuracy surrogate; accuracy floor 0.8.
- ANA-P3O: stage 1 resolves offloading indicators and NOMA power (closed-form inverse-gain SIC allocation); stage 2 is a PPO agent for trajectory, per-device computing resources and symbol counts; 4,000 training episodes.
- Reported results at lambda = 0.5 (delay-energy weight): smoothed reward -50.95 for ANA-P3O versus -76.81 for the PA-P3O baseline (a gain of 25.86 reward points); mean task delay 0.7734 s versus 0.7900 s (2.1% lower); energy about 104,141 J versus 103,118 J per episode (1.0% more).
- The authors note that the AdapSem-P3O ablation (adaptive symbols, single-channel access) scores the highest reward (-27.90) and that NOMA without symbol adaptation gives negligible benefit (NOMA-P3O -77.07 versus PA-P3O -76.81) at K = 5.
- The authors report that ANA-P3O averages 0.12 offloading devices per slot while PA-P3O stays at zero, which they attribute to a fixed codec not reaching the accuracy floor at typical UAV-device distances.
- Reported behaviour: the trained agent raises text symbol counts when the UAV is close to the devices and compresses harder at range (the authors call it a codec-position coupling effect).
- Stated limitations: simulation only, single UAV, K = 5 devices.

## Key technical points (ZH)
- 链路：仿真的 NOMA 空地上行（概率视距模型、10 MHz、噪声 -110 dBm、功率预算 2.5 W），设备到无人机边缘服务器。非真实射频实测。
- 每设备每时隙的卸载决策（二值指示）：本地执行或语义卸载到无人机。
- 每设备的语义符号数（文本与图像分别）是优化变量（仿真参数中文本范围 5 至 30，图像范围 500 至 10,000），通过学习得到的精度代理模型与信道质量关联；精度下限 0.8。
- ANA-P3O：第一阶段求解卸载指示与 NOMA 功率（按增益反比的闭式 SIC 分配）；第二阶段由 PPO 智能体处理轨迹、各设备计算资源与符号数；训练 4,000 回合。
- 在 lambda = 0.5（时延-能耗权重）下的报告结果：ANA-P3O 平滑奖励 -50.95，PA-P3O 基线 -76.81（奖励提高 25.86 分）；平均任务时延 0.7734 s 对 0.7900 s（低 2.1%）；每回合能耗约 104,141 J 对 103,118 J（高 1.0%）。
- 作者指出，AdapSem-P3O 消融（自适应符号、单信道接入）奖励最高（-27.90），而在 K = 5 时不做符号自适应的 NOMA 收益可忽略（NOMA-P3O 为 -77.07，PA-P3O 为 -76.81）。
- 作者报告 ANA-P3O 平均每时隙 0.12 个设备卸载，PA-P3O 始终为零，并将其归因于固定编码器在典型无人机-设备距离下达不到精度下限。
- 报告的行为：训练后的智能体在无人机靠近设备时提高文本符号数，在远距离时更强压缩（作者称之为编码-位置耦合效应）。
- 作者自述局限：仅仿真、单无人机、K = 5 个设备。

## Why it matters / what's new (EN)
The compute-communication coupling is explicit: the amount of semantic data sent for a task is chosen jointly with where the UAV edge server flies and which tasks are offloaded, with the link modelled in the accuracy constraint and the delay. It sits in the semantic, task-oriented family already in this KB (for example the 2026-12-21 energy-calibrated multi-UAV edge-inference entry), here with multi-device NOMA access.

Read the numbers in context: the headline delay reduction is 2.1% and comes with 1.0% more energy (the authors call this trade-off a good deal for delay-sensitive deployments); the authors' stated limits are simulation only, one UAV and five devices, and the adaptive-symbols-without-NOMA ablation scores higher on reward. The channel is a statistical model, not a radio measurement.

## Why it matters / what's new (ZH)
计算与通信的耦合是显式的：任务发送的语义数据量与无人机边缘服务器的飞行位置及卸载哪些任务共同决定，链路被建模进精度约束与时延中。它属于本知识库已有的语义/任务导向类（例如 2026-12-21 的能量校准多无人机边缘推理条目），这里加入了多设备 NOMA 接入。

请结合上下文读数字：时延降低 2.1%，同时能耗增加 1.0%（作者认为这一权衡对时延敏感部署是划算的）；作者自述的局限是仅仿真、一架无人机、五个设备，且只做符号自适应、不用 NOMA 的消融在奖励上更高。信道是统计模型，不是射频实测。

## Images
![System model: rotary-wing UAV serving K = 5 devices via NOMA | 系统模型：旋翼无人机通过 NOMA 服务 K = 5 个设备](https://arxiv.org/html/2612.30881v1/Figures/fig1_system_model_2.png)
![Adaptive semantic symbol count over time | 语义符号数随时间的自适应变化](https://arxiv.org/html/2612.30881v1/Figures/fig9_adaptive_phi.png)
