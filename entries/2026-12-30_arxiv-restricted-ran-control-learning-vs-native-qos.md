---
id: 2026-12-30_arxiv-restricted-ran-control-learning-vs-native-qos
date_published: 2026-12-29
date_found: 2026-12-30
type: academic-paper
technology: cellular
title_en: "When Does Learning Matter? Evaluating the Benefits and Costs of Learning under Restricted RAN Control"
title_zh: "学习何时有价值？受限 RAN 控制接口下学习控制的收益与代价评估"
url: "https://arxiv.org/abs/2612.46626"
source_quality: full
topics: [5G-NR, scheduling, QoS, deadline, O-RAN, machine-learning, 5G-LENA]
topic_primary: 5g-nr
topics_secondary: [cellular-ai, open-ran]
novelty_score: 3
cover: "assets/2026-12-30_arxiv-restricted-ran-control-learning-vs-native-qos/cover.png"
cover_kind: screenshot
---

## Summary (EN)
Gerasimos Papanikolaou-Ntais (University of Piraeus), Athanasios Kanavos and Alexandros Kaloxylos (University of Peloponnese) ask when a learned external controller is worth deploying if it can only act through a narrow interface. In their 5G NR downlink simulation, the controller sets per-user ceilings on physical resource blocks for new grants, while the base station keeps the final scheduling decisions. The aim is timely delivery of urgent packets.

The evaluation asks four things in order: whether the interface can affect the required service, whether an action can take effect before the deadline, whether a learned selector can choose useful actions, and whether the gain justifies processing cost, background-traffic risk and maintenance. Native schedulers, deterministic caps and learned caps are compared on matched traffic.

Under one second of overload, learned caps that react to observed packets delivered 13.77% of urgent packets on time, against 7.23% for deterministic caps and 99.80% for the scheduler's native quality-of-service ranking. In a scenario the authors say they constructed to favor foresight, where urgent and bulk data share one flow and a stable pattern announces each burst, a learned forecast delivered 94.97% on time against 71.13% for native ranking. No tested regime met the authors' full deployment criteria.

## Summary (ZH)
Gerasimos Papanikolaou-Ntais（比雷埃夫斯大学）、Athanasios Kanavos 与 Alexandros Kaloxylos（伯罗奔尼撒大学）研究：当学习型外部控制器只能通过一个狭窄接口作用时，何时值得部署。在其 5G NR 下行仿真中，控制器只能为新授权设置每用户的 PRB 上限，最终调度决定仍由基站做出，目标是让紧急分组按时送达。

评估依次回答四个问题：该接口能否影响所需服务；动作能否在时限前生效；学习型选择器能否选出有用动作；收益是否抵得过处理开销、背景业务风险与维护成本。原生调度器、确定性上限与学习型上限在相同业务轨迹上对比。

在持续 1 秒的过载下，基于已观测分组做反应的学习型上限按时送达了 13.77% 的紧急分组，确定性上限为 7.23%，调度器原生 QoS 排序为 99.80%。在作者明确为有利于预见能力而构造的场景中（紧急与批量数据共享一个流，且每次突发有稳定的预告模式），学习型预测按时送达 94.97%，原生排序为 71.13%。所有测试工况均未满足作者的完整部署标准。

## Key technical points (EN)
- Simulator: ns-3.49 with 5G-LENA NR v5.3; 3.5 GHz, 10 MHz channel, 30 kHz subcarrier spacing, single gNB with static UEs.
- In the shared-flow case the learned cap also beat native deadline ranking by 8.54 percentage points; a deterministic rule told the true pattern delivered 93.60%.
- If the streams use separate flows, native QoS alone delivers 96.73%.
- If announcements stop identifying the receiver, the unchanged learned cap falls to 52.62%, below proportional fair at 69.07%.
- Authors' advice: first check whether native scheduling can identify the urgent data.
- Limits stated by the authors: one simulator, one cell, static users, and no telemetry or command-transport delay because the controller runs inside the simulated base station.

## Key technical points (ZH)
- 仿真平台：ns-3.49 与 5G-LENA NR v5.3；3.5 GHz、10 MHz 带宽、30 kHz 子载波间隔，单 gNB、静止 UE。
- 在共享流场景中，学习型上限还比原生时限排序高 8.54 个百分点；被告知真实模式的确定性规则可达 93.60%。
- 若两类数据使用独立的流，仅靠原生 QoS 即可达 96.73%。
- 若预告不再能识别接收用户，未经修改的学习型上限降至 52.62%，低于比例公平的 69.07%。
- 作者建议：先确认原生调度能否识别出紧急数据。
- 作者说明的局限：单一仿真器、单小区、静止用户；控制器运行在仿真基站进程内，未计入遥测与命令传输时延。

## Why it matters / what's new (EN)
It reports a largely negative result with matched native baselines: where urgent data had its own QoS flow, the scheduler's built-in ranking was enough, and learning beat native ranking only in the constructed case where the urgent data was hidden from the scheduler and its pattern was predictable far enough ahead.

## Why it matters / what's new (ZH)
论文在与原生基线严格对齐的条件下给出了以否定为主的结果：紧急数据有独立 QoS 流时，调度器内置排序已足够；只有在作者构造的、紧急数据对调度器不可见且其模式可提前足够时间预测的场景中，学习才优于原生排序。

## Images
None.
