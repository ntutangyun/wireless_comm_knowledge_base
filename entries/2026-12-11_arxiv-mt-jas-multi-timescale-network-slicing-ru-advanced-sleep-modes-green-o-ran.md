---
id: 2026-12-11_arxiv-mt-jas-multi-timescale-network-slicing-ru-advanced-sleep-modes-green-o-ran
date_published: 2026-12-09
date_found: 2026-12-11
technology: cellular
type: academic-paper
title_en: "Multi-Timescale RAN Intelligent Control: Coordinating Network Slicing and Radio Unit Advanced Sleep Modes for Green O-RAN"
title_zh: "多时间尺度 RAN 智能控制：面向绿色 O-RAN 的网络切片与射频单元高级休眠模式协同"
url: "https://arxiv.org/abs/2612.14800"
source_quality: full
topics: [O-RAN, network-slicing, advanced-sleep-mode, energy-efficiency, DRL, PPO, near-RT-RIC, xApp, OpenAirInterface, FlexRIC]
topic_primary: network-slicing
topics_secondary: [open-ran, cellular-ai]
novelty_score: 3
cover: "https://arxiv.org/html/2612.14800v2/System_figure.png"
cover_kind: figure
---

## Summary (EN)

Lingyan Bao, Seong-Lyun Kim, Riku Jäntti and Jemin Lee (Yonsei University and Aalto University) study how to save energy in multi-cell O-RAN systems without breaking the quality of service of coexisting network slices. They formulate a constrained optimisation that jointly covers slice-aware radio resource scheduling, radio-unit (RU) advanced sleep mode (ASM) decisions and heterogeneous latency-sensitive traffic, maximising network-wide energy saving subject to a per-slice requirement satisfaction ratio (RSR).

The proposed multi-timescale joint ASM and network slicing framework (MT-JAS) splits the control. On the larger timescale a transformer-based multi-head PPO agent with an adaptive Lagrangian mechanism sets the inter-slice radio-resource partition and the target ASM depth of each RU. On the smaller timescale a buffer-aware finite state machine and an earliest-deadline-first scheduler turn those decisions into fine-grained sleep transitions and packet-level scheduling, accounting for sleep transition delays. Simulations use NVIDIA Sionna with the 3GPP TR 38.901 UMi street-canyon model, 3 RUs at 3.5 GHz, 2 slices (stochastic broadband and periodic latency-critical) and 200 ms control intervals, and compare against a slice-only baseline (no ASM) and an ASM-only baseline (equal PRB split). MT-JAS gives a better energy versus slice-QoS trade-off than the decoupled baselines in most of the settings, with the gap widening at heavier traffic loads; under a fully loaded interference model adaptive RU sleep also reduces persistent inter-cell interference.

The authors also implement the controller on an OpenAirInterface/FlexRIC emulation: five UEs and two slices on one gNB (band n78, 30 kHz SCS, 106 PRBs), with the PPO agent running as an xApp on the Near-RT RIC over E2. ASM is emulated inside the gNB MAC scheduler as a TDD-aware virtual sleep (uplink slots and downlink common signals stay active), so it is not a full RU shutdown. In that setup MT-JAS reaches an objective of about 2.09 versus about 1.94 (slice-only) and 1.97 (ASM-only), with millisecond-level decision latency. Evaluation on hardware O-RAN testbeds and with physical RU power-state control is left as future work.

## Summary (ZH)

来自延世大学和阿尔托大学的 Lingyan Bao、Seong-Lyun Kim、Riku Jäntti 和 Jemin Lee 研究如何在多小区 O-RAN 系统中节能，同时不损害共存网络切片的服务质量。他们建立了一个约束优化问题，联合考虑切片感知的无线资源调度、射频单元（RU）高级休眠模式（ASM）决策以及异构的时延敏感业务，在每个切片的需求满足率（RSR）约束下最大化全网节能。

所提出的多时间尺度联合 ASM 与网络切片框架（MT-JAS）将控制分为两层。大时间尺度上，带自适应拉格朗日机制、基于 Transformer 的多头 PPO 智能体决定切片间的无线资源划分以及各 RU 的目标 ASM 深度；小时间尺度上，缓冲区感知的有限状态机和最早截止时间优先调度器将这些决策转化为细粒度的休眠切换和分组级调度，并考虑休眠切换时延。仿真基于 NVIDIA Sionna 和 3GPP TR 38.901 UMi 街道峡谷模型，3 个 3.5 GHz RU、2 个切片（随机宽带与周期性低时延）、200 ms 控制间隔，并与仅切片（无 ASM）和仅 ASM（PRB 平均划分）两种基线比较。在大多数设置下，MT-JAS 的能耗与切片 QoS 折中优于解耦基线，业务负载越重优势越明显；在满载干扰模型下，自适应 RU 休眠还能降低持续的小区间干扰。

作者还在 OpenAirInterface/FlexRIC 仿真平台上实现了该控制器：一个 gNB（n78 频段、30 kHz 子载波间隔、106 个 PRB）连接 5 个终端和 2 个切片，PPO 智能体作为 xApp 运行在 Near-RT RIC 上，通过 E2 接口与 gNB 通信。ASM 在 gNB MAC 调度器内以感知 TDD 的虚拟休眠方式仿真（上行时隙和下行公共信号保持开启），因此并非完整的 RU 关断。在该设置下，MT-JAS 的目标函数值约为 2.09，而仅切片和仅 ASM 基线分别约为 1.94 和 1.97，决策时延为毫秒级。基于硬件 O-RAN 测试床和真实 RU 功率状态控制的评估留作未来工作。

## Key technical points (EN)

- Two-timescale control: transformer multi-head PPO with adaptive Lagrangian multipliers (slice RSR constraints) at the large timescale; buffer-aware FSM plus EDF scheduler at the small timescale.
- Joint decision variables: inter-slice PRB partition and target ASM depth per RU (ASM1-ASM3 plus idle state in the emulation).
- Simulation: Sionna, TR 38.901 UMi, 3 RUs, 30 m height, 150 m minimum spacing, 33 dBm, 8 UEs per cell, 15 kHz SCS on a reduced FFT-128 grid; the paper notes this is a system-level abstraction, not an NR bandwidth configuration.
- Ablation: the dynamic Lagrangian update mainly helps the stricter, delay-sensitive slice (Slice 2 RSR) compared with fixed multipliers.
- Emulation: OAI gNB and core, FlexRIC Near-RT RIC with the agent as an xApp over E2; objective about 2.09 versus 1.94 and 1.97 for the baselines.
- Limitation stated: the emulation is a downlink TDD-aware virtual sleep model with a single cell, not a physical RU shutdown.

## Key technical points (ZH)

- 双时间尺度控制：大时间尺度为带自适应拉格朗日乘子（切片 RSR 约束）的 Transformer 多头 PPO；小时间尺度为缓冲区感知 FSM 加 EDF 调度器。
- 联合决策变量：切片间 PRB 划分和各 RU 的目标 ASM 深度（仿真中包含 ASM1-ASM3 及空闲状态）。
- 仿真：Sionna、TR 38.901 UMi、3 个 RU、高度 30 m、最小间距 150 m、33 dBm、每小区 8 个用户、15 kHz 子载波间隔、简化的 FFT-128 资源网格；论文指出这是系统级抽象，并非 NR 带宽配置。
- 消融：与固定乘子相比，动态拉格朗日更新主要改善要求更严格的时延敏感切片（切片 2 的 RSR）。
- 仿真平台：OAI gNB 与核心网、FlexRIC Near-RT RIC，智能体作为 xApp 通过 E2 接口运行；目标函数值约 2.09，基线为 1.94 和 1.97。
- 论文自述的局限：仿真为单小区、下行、感知 TDD 的虚拟休眠模型，而非物理 RU 关断。

## Why it matters / what's new (EN)

Sleep-mode and slicing controllers are usually studied separately; here they are coordinated across two timescales and the trade-off against per-slice latency requirements is evaluated both in a system-level simulator and in an OAI/FlexRIC stack where the RIC xApp drives MAC-level behaviour. The authors position this against ASM-only and slice-only baselines, and are explicit that the protocol-stack result is a single-cell emulation rather than hardware, so the reported energy gains remain simulation results.

## Why it matters / what's new (ZH)

休眠模式控制器与切片控制器通常被分开研究；本文在两个时间尺度上对二者进行协同，并同时在系统级仿真器以及由 RIC xApp 驱动 MAC 层行为的 OAI/FlexRIC 协议栈中评估其与各切片时延需求之间的权衡。作者与仅 ASM 和仅切片基线进行了对比，并明确说明协议栈结果为单小区仿真而非硬件实测，因此所报告的节能收益仍属仿真结果。

## Images

None.
