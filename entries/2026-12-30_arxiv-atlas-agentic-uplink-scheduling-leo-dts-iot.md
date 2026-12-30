---
id: 2026-12-30_arxiv-atlas-agentic-uplink-scheduling-leo-dts-iot
technology: satellite
date_published: 2026-12-29
date_found: 2026-12-30
type: academic-paper
title_en: "ATLAS: Per-Terminal Agentic Uplink Scheduling for LEO Direct-to-Satellite IoT"
title_zh: "ATLAS：面向低轨直连卫星物联网的逐终端智能体上行调度"
url: "https://arxiv.org/abs/2612.47128"
source_quality: full
topics: [direct-to-satellite, IoT, LoRa, LEO, NTN, uplink-access]
topic_primary: sat-iot
topics_secondary: [leo-constellations]
novelty_score: 3
cover: "assets/2026-12-30_arxiv-atlas-agentic-uplink-scheduling-leo-dts-iot/cover.png"
cover_kind: screenshot
---

## Summary (EN)
Mostafa Darabi and Jalal Jalali (JuliaSpace) and Adnan Shahid (Ghent University - imec) address uplink access for low-power terminals that talk directly to LEO satellites. In sparse constellations a terminal sees a satellite for minutes between gaps of hours, so the energy spent per delivered message is the figure of merit, and the best access rule depends on constellation density, blockage, terminal motion and load.

ATLAS splits control into two loops. A planner at the network server keeps a predictive world model that combines orbital geometry with plausible terminal trajectories to estimate uplink and beacon reception probabilities over coming passes. It either picks one of the tuned access rules or builds a multi-pass plan (skip a window, transmit at its peak, or listen for a beacon), and sends it to the terminal in the acknowledgment. The terminal runs it and uses beacons to check that the link is there. The authors describe the agent loop as deterministic receding-horizon planning with an acceptance test, plus policies that expire into a fallback rule and an interface for a language model.

In simulations with LoRa SF12 near 915 MHz, at comparable latency ATLAS uses 6-9% less energy per delivered message than the best access rule optimised separately for each scenario, for sparse coverage with blockage or for high mobility. It saves 9% over the best common rule for a mix of terminal types and stays within 0.7% of the best-tuned rule in dense constellations.

The gain has limits that the paper states: with tight delivery deadlines part of the saving is bought with reliability (98% delivery), and beyond about 150 messages per hour in the tested region collisions build up backlog that the collision model does not include.

## Summary (ZH)
Mostafa Darabi、Jalal Jalali（JuliaSpace）与 Adnan Shahid（根特大学 - imec）研究低功耗终端直接与低轨卫星通信时的上行接入。在稀疏星座中，终端只能在间隔数小时的空档之间看到卫星几分钟，因此每条成功送达消息的能耗是评价指标；而最优接入规则随星座密度、遮挡、终端移动和负载而变化。

ATLAS 把控制分为两个环路。网络服务器上的规划器维护一个预测性世界模型，结合轨道几何与终端可能的运动轨迹，估计后续各次过境中上行和信标的接收概率。它要么从调优过的接入规则中选一条，要么生成跨多次过境的计划（跳过某窗口、在峰值发射、或监听信标），并在确认帧中下发给终端。终端执行该策略，并用信标确认链路是否存在。作者说明，这一智能体环路是带接受检验的确定性滚动时域规划，另加到期后回退到某条规则的策略和一个面向语言模型的接口。

在 915 MHz 附近 LoRa SF12 的仿真中，对稀疏覆盖加遮挡或高移动性场景，在时延相当的条件下，ATLAS 每条送达消息的能耗比逐场景单独优化的最优接入规则低 6-9%。对混合类型终端，它比最优的统一规则节能 9%；在稠密星座中与最优调优规则的差距在 0.7% 以内。

论文也给出局限：送达期限很紧时，部分节能是以可靠性换来的（送达率 98%）；在测试区域内超过约每小时 150 条消息后，冲突造成的积压会超出其冲突模型的描述范围。

## Key technical points (EN)
- A plan assigns one action to each contact window and is solved by backward induction with a price on each hour of delay.
- The plan is shipped only if its expected cost, including the download overhead, beats the cheapest rule; otherwise a one-byte rule index is appended to the acknowledgment.
- Four rule families are the benchmarks: blind access, beacon-triggered access, pass selection and gated listening.
- Under load, the agent ships only rules that do not put all terminals of a region on the same pass peaks.
- The terminal needs no positioning receiver; the server uses its estimate of the last known position.
- The authors publish an interactive simulator and code at atlassat.github.io.

## Key technical points (ZH)
- 计划为每个接触窗口指定一个动作，通过后向归纳求解，并对每小时时延定价。
- 只有当计划的期望代价（含下发开销）优于最便宜的规则时才下发；否则仅在确认帧中附带一个字节的规则序号。
- 对比基准为四类规则：盲接入、信标触发接入、过境选择和门控监听。
- 有负载时，智能体只下发不会让区域内终端都挤在同一过境峰值上的规则。
- 终端不需要定位接收机，服务器使用其对终端最后已知位置的估计。
- 作者在 atlassat.github.io 公开了交互式仿真器和代码。

## Why it matters / what's new (EN)
The paper plans access per terminal and per pass instead of fixing one rule for a whole deployment, and it shows where this stops paying: dense constellations, tight deadlines and heavy load. All results are from simulation, and the forecast shares the simulation's channel model.

## Why it matters / what's new (ZH)
本文按终端、按过境来规划接入，而不是为整个部署固定一条规则，并指出收益消失的情形：稠密星座、紧时限和重负载。结果全部来自仿真，且预测与仿真使用同一信道模型。

## Images
None.
