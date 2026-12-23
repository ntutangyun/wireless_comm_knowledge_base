---
id: 2026-12-01_arxiv-congestion-aware-sequential-offloading-robot-vlm-private-5g-mec
date_published: 2026-11-27
date_found: 2026-12-01
technology: edge-ai
type: academic-paper
title_en: "Beyond Link Quality: Congestion-Aware Sequential Offloading of Robot VLM Inference over Private 5G"
title_zh: "超越链路质量：基于专用 5G 的机器人 VLM 推理拥塞感知序贯卸载"
url: "https://arxiv.org/abs/2611.37337"
source_quality: full
topics: [computation-offloading, vision-language-model, private-5G, 5G-SA, MEC, RRC-state, PPO, Jetson-AGX-Orin, server-load]
topic_primary: compute-offloading
topics_secondary: [edge-orchestration]
novelty_score: 4
cover: "https://arxiv.org/html/2611.37337v1/fig5_policy_emb.png"
cover_kind: figure
---

## Summary (EN)

The paper (Hyeju Shin, Jusung Kang, Gicheol Wang, Ryangsoo Kim, Jaein Kim and Hark Yoo, Edge Computing Application Service Research Section, ETRI, Gwangju, South Korea; arXiv cs.NI, v1 27 November 2026; accepted to the WLLFM 2026 workshop at IEEE BigData 2026) asks when a robot should run vision-language-model (VLM) inference locally and when it should offload to a private 5G multi-access edge computing (MEC) server. Its starting point is that existing policies weigh energy, latency and the link for one task at a time, whereas model compute decides whether link degradation or server load matters, and each choice changes the modem's radio resource control (RRC) state and so later costs.

Link: cellular, a real private 5G standalone (SA) network on 100 MHz of band n79, with the MEC server (RTX A6000) wired to the UPF so that the only wireless segment is one radio hop (ping RTT about 9 ms). The device is an NVIDIA Jetson AGX Orin with an HM962 5G modem, run in three power modes (MAXN, 30W, 15W). Measurements of object detection, pose estimation and tiny and small VLMs on this testbed show that, without server load, requests fall into local-favored, state-dependent and offload-favored regimes; link degradation changes the decision only in the state-dependent regime, whereas server load changes it even for the small VLM.

The authors formulate a constrained Markov decision process and train a PPO-based congestion-aware sequential offloading policy that observes the link metrics, task compute, power mode, RRC state and server load; its reward combines board energy, per-question-type latency violations and LLM-judged answer quality. In simulated replays of field drives it cuts the latency-violation rate under server load from 40.4% (SW-UCB baseline) to 23.6%; on the real device in MAXN mode it cuts the violation rate from 47.1% (SW-UCB) to 1.4% (mean over four seeds, replayed −8 dB trajectory with server load), at slightly lower long-question quality.

## Summary (ZH)

论文（Hyeju Shin、Jusung Kang、Gicheol Wang、Ryangsoo Kim、Jaein Kim、Hark Yoo，来自韩国光州 ETRI 边缘计算应用服务研究室；arXiv cs.NI，v1 2026 年 11 月 27 日；已被 IEEE BigData 2026 的 WLLFM 2026 研讨会接收）研究机器人何时应在本地运行视觉语言模型（VLM）推理、何时应卸载到专用 5G 多接入边缘计算（MEC）服务器。出发点是：现有策略一次只针对单个任务权衡能耗、时延与链路，而模型计算量决定了链路劣化或服务器负载是否重要，并且每次选择都会改变调制解调器的无线资源控制（RRC）状态，从而影响后续开销。

所经链路：蜂窝，真实的专用 5G 独立组网（SA）网络，使用 n79 频段 100 MHz，MEC 服务器（RTX A6000）有线连接到 UPF，因此唯一的无线段为一跳空口（ping 往返时延约 9 ms）。设备为配备 HM962 5G 调制解调器的 NVIDIA Jetson AGX Orin，运行于三种功耗模式（MAXN、30W、15W）。在该测试床上对目标检测、姿态估计以及微型和小型 VLM 的测量表明：无服务器负载时，请求分为本地占优、状态依赖和卸载占优三类；链路劣化只在状态依赖类中改变决策，而服务器负载连小型 VLM 的决策也会改变。

作者构建了约束马尔可夫决策过程，并训练基于 PPO 的拥塞感知序贯卸载策略，其观测包括链路指标、任务计算量、功耗模式、RRC 状态和服务器负载；奖励综合板级能耗、各类问题的时延违约以及由 LLM 评判的答案质量。在对现场路测的仿真回放中，服务器负载下的时延违约率从 40.4%（SW-UCB 基线）降到 23.6%；在真实设备 MAXN 模式下，违约率从 47.1%（SW-UCB）降到 1.4%（四个随机种子均值，回放 −8 dB 轨迹并施加服务器负载），长问题的答案质量略有下降。

## Key technical points (EN)

- Real-testbed measurement: a remote 7B VLM takes 0.55 the latency and 0.17 the energy of the local 3B VLM (Qwen2.5-VL-3B); lightweight object detection runs faster locally. On the Jetson in its highest-performance mode the small VLM takes about 1.5 s and 77 J per question; in the 15W mode it takes over 8 s.
- Link stress is emulated, not mobile: weak signal is produced by uplink outages (tc filter) following a field RSRP trace of -109 dBm to -77 dBm; the paper states this has no mobility or handover, and the simulator synthesises SINR from RSRP.
- RRC effect: reconnections were rare (1 of 180) for idle gaps up to 10 s but occurred in about 60% of cases (62 of 105) at 11-20 s, adding about 330 ms for pose estimation and about 300 ms for the small VLM; the modem does not report its RRC state, so this is inferred.
- Server load: with 0, 2, 5 and 10 concurrent clients the median remote latency grew from 57 ms to 172 ms for pose estimation and from 0.83 s to 10.1 s for the shared 7B server.
- The authors state a greedy myopic policy without exploration can lock into local execution under RRC power saving, and that a load-threshold rule tuned per task and power mode on the same state performs about as well as PPO in simulation (23.4% vs 23.6% violations) and on the real device (32.7% vs 33.2% mean over power modes); the PPO policy's advantage is one policy for four tasks and three power modes.
- Limitations stated: the policy observes the server load exactly (ideal load report), must be retrained when hardware, models, network or server capacity change, and real-device 5G uplink latency was about 250-400 ms in those runs against about 100 ms in earlier runs.

## Key technical points (ZH)

- 真实测试床测量：远端 7B VLM 的时延为本地 3B VLM（Qwen2.5-VL-3B）的 0.55 倍、能耗为其 0.17 倍；轻量目标检测在本地更快。Jetson 在最高性能模式下，小型 VLM 每个问题约需 1.5 s、77 J；在 15W 模式下需超过 8 s。
- 链路压力为仿真而非移动场景：弱信号通过沿现场 RSRP 轨迹（-109 dBm 至 -77 dBm）的上行中断（tc 过滤）产生；论文指出这不含移动或切换，且仿真器由 RSRP 合成 SINR。
- RRC 影响：空闲间隔不超过 10 s 时重连很少（1/180），在 11–20 s 时约 60% 的情况出现重连（62/105），使姿态估计增加约 330 ms、小型 VLM 增加约 300 ms；调制解调器不报告 RRC 状态，因此为推断所得。
- 服务器负载：并发客户端为 0、2、5、10 时，姿态估计的远端中位时延从 57 ms 增至 172 ms，共享 7B 服务器的中位时延从 0.83 s 增至 10.1 s。
- 作者指出，不带探索的贪心短视策略可能在 RRC 省电机制下陷入本地执行；按任务和功耗模式调参、基于同一状态的负载阈值规则在仿真（违约率 23.4% 对 23.6%）和真实设备（三种模式均值 32.7% 对 33.2%）上与 PPO 表现相近；PPO 策略的优势是一个策略覆盖四类任务和三种功耗模式。
- 论文自述的局限：策略能精确观测服务器负载（理想负载上报）；硬件、模型、网络或服务器容量变化时需重新训练；这些真实设备运行中 5G 上行时延约为 250–400 ms，而此前运行约为 100 ms。

## Why it matters / what's new (EN)

The link is a real 5G SA hop, and it is part of the evaluation: the policy's state includes RSRP and the inferred RRC state, and the measurements isolate when the link matters compared with model compute and shared-server load. The authors write that, to their knowledge, no prior work jointly measures on a real 5G SA link the RRC state changed by offloading and the shared-server load created by other clients, and validates a policy that observes them. The headline real-device gain applies to the MAXN mode, where the local model already meets the latency constraint; on 30W and 15W the gain is small because the local 3B model violates every latency constraint.

## Why it matters / what's new (ZH)

链路为真实的 5G SA 空口一跳，并且是评估的一部分：策略状态包含 RSRP 和推断的 RRC 状态，测量区分了链路相对于模型计算量和共享服务器负载何时起作用。作者写道，据其所知，此前尚无工作在真实 5G SA 链路上联合测量由卸载改变的 RRC 状态和其他客户端造成的共享服务器负载，并验证了能观测这些量的策略。真实设备上的主要收益出现在 MAXN 模式（本地模型本身即满足时延约束）；在 30W 和 15W 模式下，由于本地 3B 模型违反所有时延约束，收益较小。
