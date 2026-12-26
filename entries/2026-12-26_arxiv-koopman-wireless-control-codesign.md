---
id: 2026-12-26_arxiv-koopman-wireless-control-codesign
date_published: 2026-12-21
date_found: 2026-12-26
type: academic-paper
technology: edge-ai
title_en: "Learned state prediction cuts sensor uplinks in wireless networked control (simulated)"
title_zh: "用学习到的状态预测减少无线网络化控制中的传感器上行（仿真）"
url: "https://arxiv.org/abs/2612.34456"
source_quality: full
topics: [wireless-networked-control, Koopman, scheduling, communication-control-codesign]
topic_primary: task-oriented-communication
topics_secondary: []
novelty_score: 2
cover: "https://arxiv.org/html/2612.34456v1/Figures/systemModelRevised.jpg"
cover_kind: figure
---

## Summary (EN)
Rasika Vijithasena, Mehdi Bennis, Sumudu Samarakoon (University of Oulu) and Rafaela Scaciota (CEA-Leti) (arXiv 21 Dec 2026; the arXiv comment says it has been submitted to the IEEE) study a control loop in which sensor, controller and actuator are linked wirelessly. A deep model maps the nonlinear system into a space where it evolves linearly. The controller uses it to predict states it did not receive and to plan actions several steps ahead.

A scheduler based on Lyapunov optimization decides when the sensor transmits and at what power, trading control performance against communication and battery use.

Evaluation is simulation only, on a cart-pole and a double pendulum joined by a spring, over a modelled Rician fading channel.

## Summary (ZH)
Rasika Vijithasena、Mehdi Bennis、Sumudu Samarakoon（奥卢大学）与 Rafaela Scaciota（CEA-Leti）（arXiv 2026 年 12 月 21 日；arXiv 备注称已投稿 IEEE）研究传感器、控制器和执行器之间以无线方式连接的控制回路。一个深度模型把非线性系统映射到其演化呈线性的空间，控制器借此预测未收到的状态，并提前规划多步控制动作。

基于李雅普诺夫优化的调度器决定传感器何时发送、用多大功率，在控制性能与通信和电池消耗之间权衡。

评估仅为仿真，对象是小车倒立摆和以弹簧相连的双摆，信道为建模的莱斯衰落信道。

## Key technical points (EN)
- Unlike control-affine Koopman designs, control actions are embedded separately and decoded back to the real action space.
- Simulation parameters include 20 MHz bandwidth, a 6 GHz carrier, a 10 dB SNR threshold and 0.5 W maximum power.
- In the harder double-pendulum setting (the paper also tests a tanh control input) the proposed method schedules an average of 0.1947 sensor links against 0.2 for an age-of-information scheduler using the same model.
- Total cost there is 0.2061 against 0.2077, while its control cost alone is higher (0.0115 against 0.0078).
- The other four baselines have total costs in the thousands or more in that setting.

## Key technical points (ZH)
- 与控制仿射型 Koopman 设计不同，控制动作单独嵌入，再解码回真实动作空间。
- 仿真参数包括带宽 20 MHz、载频 6 GHz、SNR 门限 10 dB、最大功率 0.5 W。
- 在较难的双摆场景中（论文另测试了 tanh 控制输入），所提方法平均调度的传感器链路数为 0.1947，使用同一模型的信息年龄调度器为 0.2。
- 该场景总代价为 0.2061 对 0.2077，但单看控制代价，所提方法更高（0.0115 对 0.0078）。
- 该场景下另外四个基线的总代价为数千或更高。

## Why it matters / what's new (EN)
Prediction at the controller substitutes for some sensor transmissions, so model and radio schedule are designed for one goal. In the harder double-pendulum setting the margin over the age-based scheduler with the same model is small (0.2061 against 0.2077); with a tanh control input it is larger (0.0954 against 0.2084).

## Why it matters / what's new (ZH)
控制器侧的预测替代了部分传感器发送，使模型与无线调度服务于同一目标。在较难的双摆场景中，相对使用同一模型的信息年龄调度器优势很小（0.2061 对 0.2077）；在 tanh 控制输入下差距更大（0.0954 对 0.2084）。

## Images
![Wireless networked control system model | 无线网络化控制系统模型](https://arxiv.org/html/2612.34456v1/Figures/systemModelRevised.jpg)
