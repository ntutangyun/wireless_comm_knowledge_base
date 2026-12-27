---
id: 2026-12-27_arxiv-cloud-robotics-inference-request-scheduling
date_published: 2026-12-22
date_found: 2026-12-27
type: academic-paper
technology: edge-ai
title_en: "Deciding when a robot car should ask the cloud for a second perception estimate (simulated, fixed delay)"
title_zh: "机器人小车何时向云端请求第二份感知估计（仿真，固定时延）"
url: "https://arxiv.org/abs/2612.37979"
source_quality: full
topics: [cloud-robotics, edge-cloud-inference, offloading, scheduling]
topic_primary: compute-offloading
topics_secondary: []
novelty_score: 2
cover: "https://arxiv.org/html/2612.37979v1/cloud_calls_density_panels.png"
cover_kind: figure
---

## Summary (EN)
Cem Baykal, Prateek Ganguli, Tingan Zhu and Samarjit Chakraborty (UNC Chapel Hill, TUM Institute for Advanced Study) (arXiv 22 Dec 2026) study a robot car that runs a neural network on board for every LiDAR scan and sends only some scans to a cloud network for a second estimate. The arXiv comment says a shorter version appeared at IEEE COINS 2026.

Their Shift-Response Policy (SRP) decides when to ask, using how much both the local perception output and the issued driving command have changed. Only one request may be pending at a time.

The edge-cloud link is modelled as a fixed reply delay counted in control periods, with no specific radio. Evaluation is closed-loop simulation on the F1TENTH platform.

## Summary (ZH)
Cem Baykal、Prateek Ganguli、Tingan Zhu 与 Samarjit Chakraborty（北卡罗来纳大学教堂山分校、慕尼黑工业大学高等研究院）（arXiv 2026 年 12 月 22 日）研究一种机器人小车：车上神经网络处理每一帧激光雷达扫描，只把部分扫描发给云端网络做第二份估计。arXiv 备注称较短版本发表于 IEEE COINS 2026。

所提出的 Shift-Response Policy（SRP）根据本地感知输出和已下发驾驶指令这两者的变化量来决定何时请求。同一时间只允许一个未返回的请求。

端云链路建模为以控制周期计的固定回复时延，不涉及具体无线制式。评估为 F1TENTH 平台上的闭环仿真。

## Key technical points (EN)
- Parameters are chosen on 10 circuits and tested on 7 held-out ones; the delay is 20 steps in the main test.
- SRP asks the cloud on 4.367% of steps, against 6.670% for the lowest-rate periodic policy evaluated (every 15 steps): 34.5% fewer requests per step.
- Mean maximum cross-track error is 53.067 cm against 55.824 cm, while root mean square error is 0.088 cm higher (10.447 against 10.359 cm).
- A Monte Carlo dropout uncertainty policy gets a lower mean maximum error (49.921 cm) with 15.857% of steps.
- With one pending request and a 20-step delay the request rate cannot exceed 5%, so this rule alone accounts for a substantial part of the reduction against always calling.
- Delays of 10, 40 and 80 steps are also tested.

## Key technical points (ZH)
- 参数在 10 条赛道上选定，在另外 7 条留出赛道上测试；主实验时延为 20 步。
- SRP 在 4.367% 的控制步请求云端，所评估的最低频周期策略（每 15 步一次）为 6.670%：每步请求数减少 34.5%。
- 最大横向偏差的均值为 53.067 cm 对 55.824 cm，而均方根误差高 0.088 cm（10.447 对 10.359 cm）。
- 基于蒙特卡洛 dropout 不确定性的策略最大偏差均值更低（49.921 cm），请求占比为 15.857%。
- 在只允许一个未返回请求、时延 20 步的条件下，请求率不可能超过 5%，因此相对“每步都请求”的下降有相当一部分来自这条规则本身。
- 另测试了 10、40、80 步时延。

## Why it matters / what's new (EN)
The robot keeps driving on its local estimate, and the paper studies when to request a cloud estimate, given that the answer arrives late. The authors note that the periodic policies were not held to the same one-request limit, so the separate effect of choosing which scan to send is not yet isolated. They also say network variability and onboard execution times still need measuring.

## Why it matters / what's new (ZH)
机器人始终能靠本地估计继续行驶，论文研究的是在回复会迟到的情况下何时请求云端估计。作者指出周期策略并未受到同样的“单一请求”限制，因此“选哪一帧发送”的单独贡献尚未分离出来；网络波动和车载执行时间也仍需实测。

## Images
![Where requests are sent on two tracks, SRP against every 15 steps | 两条赛道上的请求分布：SRP 与每 15 步一次](https://arxiv.org/html/2612.37979v1/cloud_calls_density_panels.png)
