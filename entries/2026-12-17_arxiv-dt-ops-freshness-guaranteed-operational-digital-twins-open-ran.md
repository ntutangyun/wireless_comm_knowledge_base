---
id: 2026-12-17_arxiv-dt-ops-freshness-guaranteed-operational-digital-twins-open-ran
date_published: 2026-12-14
date_found: 2026-12-17
technology: cellular
type: academic-paper
title_en: "DT-Ops: Freshness-Guaranteed Operational Digital Twins for Real-Time Open RAN Control"
title_zh: "DT-Ops：面向实时 Open RAN 控制的、有新鲜度保证的运行态数字孪生"
url: "https://arxiv.org/abs/2612.23383"
source_quality: full
topics: [O-RAN, digital twin, xApp, per-TTI scheduling, EdgeRIC, OpenAirInterface, POWDER, srsRAN, counterfactual evaluation]
topic_primary: open-ran
topics_secondary: [cellular-ai, 5g-nr]
novelty_score: 4
---

## Summary (EN)

This paper (arXiv 2612.23383, submitted 14 Dec 2026, accepted by IEEE INFOCOM 2027; North Carolina State University and The Ohio State University) starts from the way operators approve O-RAN xApps: offline validation and staged rollouts that take days to weeks, while the channel keeps drifting. The authors open with two operator outages (a Rogers nationwide outage and an AT&T mobile-network disruption) whose validation, they say, was performed against a stale view of the network. They argue that a digital twin (DT) used to test candidate xApps must be both accurate and fresh, meaning its staleness is provably bounded, rather than only higher-fidelity.

DT-Ops is a real-time operational DT for O-RAN scheduling control. It keeps a streaming replica of the gNB's MAC state, updated from per-TTI metrics and periodically re-anchored to the physical RAN by a reconciliation protocol for which the authors prove a worst-case skew bound. A drift calibrator hard-codes the 3GPP MAC finite-state machine as a structural prior and learns only a scalar channel-amplitude correction online; a fidelity selector switches between three PHY abstraction tiers (full IQ, sparse-tap, MAC-only) to stay within the per-TTI compute budget on a commodity CPU; and a counterfactual evaluator replays each candidate xApp through parallel DT rollouts with percentile-bootstrap confidence intervals and approves it only if the interval shows a gain and no rollout violates a hard BLER safety predicate. DT-Ops consumes only a per-TTI metric stream and a scheduler-weight hook, which the authors describe as vendor- and stack-agnostic.

It is implemented on the POWDER outdoor testbed with OpenAirInterface 5G NR in band n78: one over-the-air USRP B210 link plus seven RFsim UEs sharing one gNB MAC, with the DT running the same OAI/RFsim stack on an 8-core x86 host without GPU. The base workload is twelve single-cell sessions over three days; further bundles add two-cell, mobile-UE, handover and srsRAN sessions. Five candidate xApps (equal-weight, proportional-fair, MaxCQI, a learned EdgeRIC PPO checkpoint and a deliberately unsafe MaxCQI variant) are ranked against ground truth obtained by deploying each on the real gNB in interleaved sub-windows. The authors report 74% average DT-to-real KPI similarity (79% CQI, 71% BLER, 73% throughput, 72% queue age), falling to 56% without drift calibration, 61% without reconciliation and 41% for a fully open-loop design, and 72% joint full-stack similarity against 45% open-loop. In a four-hour outdoor run the planted unsafe candidate was screened out at every invocation and no deployed policy degraded average UE throughput or the BLER tail beyond session-to-session noise; the same components ran unchanged on srsRAN with only the fidelity hook ported.

## Summary (ZH)

本文（arXiv 2612.23383，2026 年 12 月 14 日提交，已被 IEEE INFOCOM 2027 接收；北卡罗来纳州立大学与俄亥俄州立大学）从运营商审批 O-RAN xApp 的方式出发：离线验证加分阶段灰度发布，耗时数天到数周，而信道一直在漂移。作者开篇举了两起运营商网络中断事件（Rogers 全国性中断和 AT&T 移动网络故障），称其验证都是针对已过时的网络状态进行的。他们认为，用于测试候选 xApp 的数字孪生（DT）必须既准确又“新鲜”，即其陈旧度有可证明的上界，而不仅仅是更高保真度。

DT-Ops 是面向 O-RAN 调度控制的实时运行态数字孪生。它维护 gNB MAC 状态的流式副本，由每个 TTI 的指标更新，并通过一个作者证明了最坏情况偏移上界的对账协议定期与物理 RAN 重新对齐。漂移校准器把 3GPP MAC 有限状态机作为结构先验写死，仅在线学习一个标量的信道幅度修正；保真度选择器在三种 PHY 抽象层级（完整 IQ、稀疏抽头、仅 MAC）之间切换，使每个 TTI 的计算量在通用 CPU 的预算之内；反事实评估器通过并行的 DT 回放并配合百分位自助法置信区间评估每个候选 xApp，只有置信区间显示收益且没有任何回放违反硬性 BLER 安全判据时才批准。DT-Ops 仅需要每 TTI 的指标流和一个调度权重接口，作者称其与厂商和协议栈无关。

系统在 POWDER 室外测试床上基于 OpenAirInterface 5G NR（n78 频段）实现：一条空口 USRP B210 链路加七个共享同一 gNB MAC 的 RFsim UE，DT 在无 GPU 的 8 核 x86 主机上运行同一套 OAI/RFsim 协议栈。基础负载为三天内录制的十二个单小区会话；另有双小区、移动 UE、切换和 srsRAN 会话作为扩展。五个候选 xApp（等权重、比例公平、MaxCQI、一个学习得到的 EdgeRIC PPO 检查点，以及一个刻意设计为不安全的 MaxCQI 变体）与真实 gNB 上在交错子窗口中逐一部署得到的真值排序对比。作者报告 DT 与真实 KPI 的平均相似度为 74%（CQI 79%、BLER 71%、吞吐 73%、队列时延 72%），去掉漂移校准降至 56%，去掉对账降至 61%，完全开环设计为 41%；全栈联合相似度闭环为 72%，开环为 45%。在四小时室外运行中，植入的不安全候选在每次调用时都被拦截，且所有已部署策略都没有使平均 UE 吞吐或 BLER 尾部超出会话间噪声范围；相同组件移植到 srsRAN 时仅需改写保真度钩子。

## Key technical points (EN)

- Problem framing: validation against a stale snapshot; the authors compare three DT families (task-oriented, replay-based, world-model) and argue none provides a bounded-staleness, per-TTI, safety-checked verdict.
- Reconciliation: a protocol with a proven worst-case metrics-layer skew bound (stated in TTIs); measured per-UE skew in experiments stays below that bound, including multi-cell and handover cases.
- Drift: a joint-histogram KL trigger detects injected channel steps; the authors report it suppressed false positives against a legacy CQI mean-squared-error detector while keeping full detection recall.
- Fidelity tiers: full-IQ, sparse-tap and MAC-only PHY abstraction; a rule-based selector and a learned MLP selector are compared with an oracle.
- Safety: a hard per-TTI BLER predicate combined with a bootstrap interval; adaptive-horizon escalation catches an unsafe candidate missed at a fixed horizon.
- Scalability: per-invocation time grows roughly linearly with the number of UEs; at U=32 the host saturates near 96% and Spearman correlation drops to 0.74.
- Caveat: a hybrid cell with one over-the-air UE and seven emulated UEs; the authors note broader multi-UE over-the-air validation remains future work. Reported figures: the proved staleness bound is 103 TTI; measured per-UE skew has p99 36 TTI (multi-cell p99 47, handover worst case 76); the xApp evaluator reaches Spearman 0.83 with 85% top-1 accuracy over 40 invocations.

## Key technical points (ZH)

- 问题设定：针对陈旧快照做验证；作者比较了三类数字孪生（任务导向、回放式、世界模型），认为都不能提供有陈旧度上界、逐 TTI、含安全检查的判定。
- 对账：该协议具有已证明的最坏情况指标层偏移上界（以 TTI 计）；实验中测得的每 UE 偏移始终低于该上界，包括多小区与切换场景。
- 漂移：联合直方图 KL 触发器可检测注入的信道阶跃；作者报告相比传统的 CQI 均方误差检测器，它抑制了误报并保持完整的检测召回。
- 保真度层级：完整 IQ、稀疏抽头与仅 MAC 的 PHY 抽象；比较了基于规则的选择器、学习得到的 MLP 选择器以及事后最优选择器。
- 安全：硬性逐 TTI BLER 判据结合自助法置信区间；自适应时域升级可拦截固定时域下漏掉的不安全候选。
- 可扩展性：每次调用的耗时随 UE 数量大致线性增长；在 U=32 时主机饱和于约 96%，Spearman 相关性降至 0.74。
- 局限：采用一个空口 UE 加七个仿真 UE 的混合小区；作者指出更广泛的多 UE 空口验证仍是未来工作。报告的数字：证明的陈旧度上界为 103 TTI；实测逐 UE 偏移 p99 为 36 TTI（多小区 p99 为 47，切换最坏情况 76）；xApp 评估器在 40 次调用中 Spearman 为 0.83、top-1 准确率 85%。

## Why it matters / what's new (EN)

The KB already covers AI-RAN safety and xApp conflict topics (for example the 2026-07-28, 2026-10-14 and 2026-11-12 xApp-conflict entries, one of which is about twin fidelity); DT-Ops addresses a different step, the pre-deployment check of per-TTI scheduling xApps, with a stated formal staleness bound and an over-the-air POWDER evaluation. The authors claim it is the first deployed system to satisfy all four of their requirements (freshness, fidelity, affordability, safety) in a per-TTI O-RAN control loop on commodity hardware (their claim). The evaluation is a hybrid cell with seven emulated UEs, and the text also contains an AI-use disclosure section.

## Why it matters / what's new (ZH)

知识库已涵盖 AI-RAN 安全与 xApp 冲突的主题（例如 2026 年 7 月 28 日、10 月 14 日和 11 月 12 日的 xApp 冲突条目，其中一篇涉及孪生保真度）；DT-Ops 处理的是另一个环节，即逐 TTI 调度 xApp 的部署前检查，给出了明确的陈旧度形式化上界，并在 POWDER 上做了空口评估。作者声称这是首个在通用硬件的逐 TTI O-RAN 控制环路中同时满足其四项要求（新鲜度、保真度、经济性、安全性）的已部署系统（作者自述）。评估采用含七个仿真 UE 的混合小区，文中还包含 AI 使用披露一节。

## Images

None.
