---
id: 2026-11-30_arxiv-hierarchical-multi-timescale-drl-qos-aware-ran-configuration-ns3-5g-lena
date_published: 2026-11-23
date_found: 2026-11-30
type: academic-paper
technology: cellular
title_en: "Hierarchical Multi-Timescale Deep Reinforcement Learning for QoS-Aware AI-RAN Configuration"
title_zh: "面向 QoS 感知 AI-RAN 配置的分层多时间尺度深度强化学习"
url: "https://arxiv.org/abs/2611.30695"
source_quality: full
topics: [AI-RAN, O-RAN, DRL, PPO, BWP, numerology, MCS, ns-3, 5G-LENA, QoS]
topic_primary: cellular-ai
topics_secondary: [open-ran, 5g-nr]
novelty_score: 3
---

## Summary (EN)

Navid Keshtiarast, Amirhassan Babazadeh Darabi, Cem Tarhan, Martin Stahn, Ljiljana Simic and Marina Petrova (RWTH Aachen University, with T-Labs for one author) present a hierarchical deep reinforcement learning framework for joint, QoS-aware configuration of a multi-cell 5G NR downlink. The structure follows the O-RAN control loops, which the paper says AI-RAN also adopts: real-time loops below 10 ms, near-real-time loops between 10 ms and 1 s, and non-real-time loops above 1 s. Three PPO agents act at these three timescales on coupled radio parameters that a single flat agent would have to handle at one rate.

The real-time agent picks the MCS index (0-28) of each UE every 10 ms, replacing the default CQI-based link adaptation. The near-real-time agent acts every 50 ms and selects each UE's serving bandwidth part (BWP) and each cell's per-BWP transmit power (33-43 dBm). The non-real-time agent acts once per 2 s episode and sets the numerology (mu in {0,1,2}) and a bandwidth weight (1-10) for each BWP, which fixes the BWP layout for the episode. All three share one reward built from throughput-demand satisfaction, delay-budget overshoot and a logarithmic reliability overshoot, with class weights set from 3GPP 5QI characteristics (TS 23.501).

The authors extend ns-3 5G-LENA so these controls can be changed at run time and connect it to Ray RLlib through ns3-ai. The evaluation uses nine cells (three tri-sector sites) at 3.3 GHz with 20 MHz per cell, 5-15 UEs per cell, 3GPP Urban Macro propagation and four traffic classes (URLLC, gaming, conversational video, video streaming). Baselines are 5G-NR round-robin, proportional-fair and QoS-aware scheduling with one BWP, numerology 1 and 43 dBm fixed power; results are over 50 evaluation episodes. The paper states that, to the authors' knowledge, no earlier work jointly learns link adaptation, BWP-level resource management and carrier configuration across all three timescales under one QoS objective; this is the authors' own claim.

## Summary (ZH)

Navid Keshtiarast、Amirhassan Babazadeh Darabi、Cem Tarhan、Martin Stahn、Ljiljana Simic 与 Marina Petrova（亚琛工业大学，其中一位作者来自 T-Labs）提出一种分层深度强化学习框架，用于多小区 5G NR 下行的联合 QoS 感知配置。其结构对应 O-RAN 控制环路（论文称 AI-RAN 亦采用）：实时环路低于 10 ms、近实时环路 10 ms 至 1 s、非实时环路高于 1 s。三个 PPO 智能体分别在这三个时间尺度上作用于相互耦合的无线参数，而单一扁平智能体只能以同一速率处理这些参数。

实时智能体每 10 ms 为每个 UE 选择 MCS 索引（0-28），取代默认的基于 CQI 的链路自适应。近实时智能体每 50 ms 动作一次，为每个 UE 选择服务带宽部分（BWP），并为各小区的每个 BWP 选择发射功率（33-43 dBm）。非实时智能体每个 2 s 回合只动作一次，为每个 BWP 设定参数集（mu 取 0、1、2）与带宽权重（1-10），从而确定该回合的 BWP 布局。三者共享同一奖励，由吞吐需求满足度、时延预算超出量与对数形式的可靠性超出量构成，各业务类别的权重依据 3GPP 5QI 特性（TS 23.501）设定。

作者扩展了 ns-3 5G-LENA 使这些控制量可在运行时修改，并通过 ns3-ai 接入 Ray RLlib。评估采用九个小区（三个三扇区站点），载频 3.3 GHz，每小区 20 MHz，每小区 5-15 个 UE，3GPP 城区宏小区传播模型，四类业务（URLLC、游戏、会话视频、视频流）。基线为 5G-NR 轮询、比例公平与 QoS 感知调度，使用单个 BWP、参数集 1 与固定 43 dBm 功率；结果基于 50 个评估回合。论文声称据作者所知此前没有工作在同一 QoS 目标下跨三个时间尺度联合学习链路自适应、BWP 级资源管理与载波配置，这是作者自己的说法。

## Key technical points (EN)

- Training: 50 parallel ns-3 workers, mean network reward over 29 million basic intervals rises from about 0.37 to about 0.55 and exceeds the QoS-aware baseline reward after about 10 million intervals; learning rates are 2e-4 (RT), 3e-5 (near-RT) and 1e-5 (non-RT) as shown in the paper's framework figure.
- URLLC: median per-flow delay falls from about 6 ms under all three baselines to about 2.7 ms; the lowest achieved URLLC delay reaches the 1 ms budget but the typical delay stays above it. Gaming median delay falls from about 4.5 ms to about 2.5 ms.
- Conversational video: median delay about 4 ms versus about 7 ms for round-robin and proportional-fair and about 17 ms for the QoS-aware baseline; the upper whisker still exceeds the 150 ms budget for a few flows.
- Reliability and fairness: the interquartile range of residual BLER after HARQ sits at the lower plotting limit for all classes (the agents choose lower, more robust MCS values for small packets and adapt power), and the weakest flows, which drop to about 1e-3 Mbit/s under the baselines, gain at least an order of magnitude in lower-whisker throughput.
- Trade-off the paper reports: for video streaming the learned configuration has higher delay than the baselines, with a median above the 300 ms budget, because in heavily loaded episodes offered traffic can exceed the 20 MHz per cell and the agents prioritise delay-sensitive flows.

## Key technical points (ZH)

- 训练：50 个并行 ns-3 工作进程，平均网络奖励在 2,900 万个基本间隔内由约 0.37 升至约 0.55，并在约 1,000 万个间隔后超过 QoS 感知基线的奖励；如论文框架图所示，学习率为 2e-4（实时）、3e-5（近实时）与 1e-5（非实时）。
- URLLC：单流时延中位数由三种基线下的约 6 ms 降至约 2.7 ms；最低 URLLC 时延可达 1 ms 预算，但典型时延仍高于该值。游戏业务时延中位数由约 4.5 ms 降至约 2.5 ms。
- 会话视频：时延中位数约 4 ms，对比轮询与比例公平的约 7 ms、QoS 感知基线的约 17 ms；少数流的上须仍超出 150 ms 预算。
- 可靠性与公平性：HARQ 后残余 BLER 的四分位距在所有类别上都位于绘图下限（智能体为小包选择更低、更稳健的 MCS 并调整功率）；基线下降至约 1e-3 Mbit/s 的最弱流，其下须吞吐至少提升一个数量级。
- 论文报告的代价：视频流业务的时延高于基线，中位数超过 300 ms 预算，原因是高负载回合中的到达业务量可超出每小区 20 MHz 的容量，智能体优先保障对时延敏感的业务。

## Why it matters / what's new (EN)

The KB already holds AI-RAN and O-RAN control entries (for example 2026-10-20_arxiv-x-ric-agentic-ran-intelligent-controller-barx-benchmark on agentic RAN control). This paper's stated point of difference, per its own related-work section, is that earlier learning-based RAN control addresses a single radio function or a single control loop; its contribution is a timescale-aligned PPO hierarchy over MCS, BWP assignment, power and numerology in a nine-cell ns-3 5G-LENA model with a per-class QoS objective. Results are simulation-only, from one 20 MHz carrier setup, and the paper itself reports a slight trade-off: higher video-streaming delay (median above the 300 ms budget) and lower median streaming throughput than round-robin and proportional-fair (though higher than the QoS-aware baseline) under capacity-limited conditions.

## Why it matters / what's new (ZH)

KB 中已有 AI-RAN 与 O-RAN 控制类条目（如 2026-10-20_arxiv-x-ric-agentic-ran-intelligent-controller-barx-benchmark，关于智能体式 RAN 控制）。按其相关工作部分，此前基于学习的 RAN 控制只处理单一无线功能或单一控制环路；该论文的贡献是：在九小区 ns-3 5G-LENA 模型中，按时间尺度对齐地用 PPO 分层控制 MCS、BWP 分配、功率与参数集，并采用分业务类别的 QoS 目标。结果仅来自仿真与一种 20 MHz 载波配置，论文自身也报告了轻微的取舍：在容量受限时，视频流时延更高（中位数超过 300 ms 预算），中位吞吐低于轮询与比例公平（但高于 QoS 感知基线）。

## Images

None.
