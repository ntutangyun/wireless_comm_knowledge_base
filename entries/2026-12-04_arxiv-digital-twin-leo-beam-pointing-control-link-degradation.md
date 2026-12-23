---
id: 2026-12-04_arxiv-digital-twin-leo-beam-pointing-control-link-degradation
date_published: 2026-12-01
date_found: 2026-12-04
type: academic-paper
technology: satellite
title_en: "A Digital-Twin Framework for Resilient LEO Beam Pointing Under Control-Link Degradation"
title_zh: "控制链路退化下的低轨波束指向韧性数字孪生框架"
url: "https://arxiv.org/abs/2612.01643"
source_quality: full
topics: [LEO, beam pointing, digital twin, angle of departure, Kalman filter, KalmanNet, GRU, STK, phased array]
topic_primary: leo-constellations
topics_secondary: [sat-ai]
novelty_score: 3
cover: "https://arxiv.org/html/2612.01643v1/Figures/Scenario.png"
cover_kind: figure
---

## Summary (EN)

Mohammad Sajid Shahriar, Sambrama Hegde and Shih-Chun Lin (NC State University) treat LEO beam pointing under a degraded control link as a state-estimation problem. The phased-array satellite needs its angle of departure (AoD) recomputed at every step and delivered over a control channel; when that link degrades the AoD goes stale and link gain falls. The paper proposes a digital twin (DT) on the satellite that keeps a predicted AoD so that, in the authors' words, the beamformer is agnostic to whether its input arrives from measurement or prediction.

The system has three nodes: the LEO satellite, a receiving Earth terminal, and a ground control terminal that propagates the satellite with TLE/SGP4, computes the AoD and uplinks it (the satellite does not compute its own pointing). The downlink and control link use widely separated bands, so the control link can fail without affecting data. Two impairments are studied: jittery updates (irregular intervals, variable latency) and prolonged outage. Five estimators run inside the DT in closed loop with STK satellite data: a Kalman filter (KF), Batch-LS, Trigger-LS, KalmanNet (learned Kalman gain) and a GRU (2 layers, 64 hidden units, about 38k parameters).

## Summary (ZH)

北卡罗来纳州立大学的 Mohammad Sajid Shahriar、Sambrama Hegde 和 Shih-Chun Lin 将控制链路退化下的低轨波束指向视为状态估计问题。相控阵卫星需要在每一步重新计算离开角（AoD）并经控制信道送达；链路退化时 AoD 变得陈旧，链路增益下降。论文提出在卫星上部署数字孪生（DT）来保持预测的 AoD，用作者的话说，使波束赋形器“不关心输入来自测量还是预测”。

系统包含三个节点：低轨卫星、接收地球终端，以及地面控制终端；控制终端用 TLE/SGP4 传播卫星、计算 AoD 并上行发送（卫星自身不计算指向）。下行与控制链路使用相距很远的频段，因此控制链路可以失效而不影响数据。研究两类损伤：抖动更新（间隔不规则、时延可变）和长时间中断。五种估计器在 DT 内与 STK 卫星数据闭环运行：卡尔曼滤波（KF）、Batch-LS、Trigger-LS、KalmanNet（学习卡尔曼增益）以及 GRU（2 层、64 隐单元、约 3.8 万参数）。

## Key technical points (EN)

- **DT operators:** Predict, Assimilate, Diagnose (optional), Correct (optional) and Emit; state stacks angle, rate and bias per component. AoD is defined in 1D (one off-boresight angle) and 2D (azimuth-elevation).
- **Setup:** 1 s time step, 1 degree convergence threshold, 50 s outage window (t = 10 s to 60 s), jitter bound 0-5 s, 30 Monte Carlo seeds, 100 training passes from other satellites (Table I suggests 7) and one held-out test satellite with 13 passes.
- **Convergence (1D):** at a 1 degree offset all methods converge in about 1 s; at 5 and 10 degree offsets the KF fails, while Batch-LS and the GRU converge in 1 s, KalmanNet in 3-4 s and Trigger-LS in 9 s.
- **Outage:** in elevation at 30 s model-based methods peak at 0.93 degrees and reach 2.4-2.7 degrees at 50 s; the GRU peaks at 0.10 degrees at 30 s and 1.0 degree at 50 s, which the paper reads as extending the tolerable gap to about 50 s versus 28-30 s for model-based methods. In azimuth the GRU degrades (RMSE 6.9 degrees at 60 s) while model-based filters stay at 4.7-5.0 degrees.
- **Jitter (bound 5 s):** elevation RMSE is lowest for the KF (0.199 degrees) against 0.649 degrees for the GRU (raw measurement 0.654); azimuth 0.40 degrees (KF) versus 1.72 degrees (GRU).
- **Link budget (STK):** 1D with no estimator shows mean loss 12.2 dB and worst 57.5 dB; filters and KalmanNet 0.6-0.7 dB mean (worst 1.7-2.0 dB); GRU 0.05 dB mean (worst 0.46 dB). In 2D the GRU has the largest estimator loss (mean 1.85 dB, worst 9.64 dB) against 0.9-1.1 dB mean for the filters.
- **Caveats in the text:** one held-out satellite and one STK setup; the abstract's gap figures read ambiguously, and the body shows the 50 s figure belongs to the GRU.

## Key technical points (ZH)

- **DT 算子：** 预测、同化、诊断（可选）、校正（可选）和输出；状态按分量堆叠角度、角速率和偏置。AoD 定义为一维（偏离视轴的单一角度）和二维（方位-俯仰）。
- **设置：** 时间步长 1 s，收敛门限 1 度，50 s 中断窗口（t = 10 s 至 60 s），抖动上界 0-5 s，30 个蒙特卡洛种子，来自其他卫星的 100 次训练过境（表 I 显示约 7 颗卫星），以及 1 颗留出测试卫星（13 次过境）。
- **收敛（一维）：** 偏移 1 度时所有方法约 1 s 收敛；偏移 5 度和 10 度时 KF 失败，Batch-LS 与 GRU 在 1 s 内收敛，KalmanNet 需 3-4 s，Trigger-LS 需 9 s。
- **中断：** 俯仰方向在 30 s 时模型类方法峰值为 0.93 度，50 s 时达 2.4-2.7 度；GRU 在 30 s 时峰值 0.10 度，50 s 时 1.0 度，论文据此认为可容忍中断扩展至约 50 s，而模型类方法为 28-30 s。方位方向 GRU 退化（60 s 时 RMSE 为 6.9 度），模型类滤波器保持在 4.7-5.0 度。
- **抖动（上界 5 s）：** 俯仰 RMSE 以 KF 最低（0.199 度），GRU 为 0.649 度（原始测量 0.654）；方位为 0.40 度（KF）对 1.72 度（GRU）。
- **链路预算（STK）：** 一维无估计器时平均损失 12.2 dB、最差 57.5 dB；滤波器与 KalmanNet 平均 0.6-0.7 dB（最差 1.7-2.0 dB）；GRU 平均 0.05 dB（最差 0.46 dB）。二维下 GRU 的估计器损失最大（平均 1.85 dB、最差 9.64 dB），滤波器平均 0.9-1.1 dB。
- **文中局限：** 仅一颗留出卫星和一种 STK 设置；摘要中的中断时长数字表述含混，正文表明 50 s 属于 GRU。

## Why it matters / what's new (EN)

The KB's LEO beam entries concern beam hopping, placement and tracking from the receiver side (for example 2026-10-19_arxiv-sim-leo-broadcasting-one-shot-beam-tracking); this one looks at the satellite's own pointing input arriving over a ground-to-satellite control link and what the satellite does when it stops. The outcome depends on the axis and the disturbance: the GRU holds over longer outages in elevation but loses to the KF under jitter and in azimuth, and the paper's conclusion proposes combining GRU holdover with filter jitter rejection as future work. Evidence is simulation with a single test satellite.

## Why it matters / what's new (ZH)

知识库中的低轨波束条目多涉及波束跳变、布置以及接收端侧的跟踪（例如 2026-10-19_arxiv-sim-leo-broadcasting-one-shot-beam-tracking）；本条关注的是卫星自身指向输入经地面到卫星的控制链路送达、链路中断后卫星如何应对。结果取决于坐标轴与扰动类型：GRU 在俯仰方向可撑过更长的中断，但在抖动和方位方向不及 KF；论文结论把 GRU 保持与滤波器抗抖动的结合列为后续工作。证据来自仿真，且仅有一颗测试卫星。

## Images

None.
