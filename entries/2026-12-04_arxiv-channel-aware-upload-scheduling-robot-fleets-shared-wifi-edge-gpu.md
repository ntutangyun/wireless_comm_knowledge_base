---
id: 2026-12-04_arxiv-channel-aware-upload-scheduling-robot-fleets-shared-wifi-edge-gpu
date_published: 2026-12-02
date_found: 2026-12-04
technology: edge-ai
type: academic-paper
title_en: "Feed the Hungriest Robot First, but Not All at Once: De-synchronising Uploads for Robot Fleets Sharing Wi-Fi and an Edge GPU"
title_zh: "先喂最饿的机器人，但别一拥而上：共享 Wi-Fi 与边缘 GPU 的机器人集群上传错峰调度"
url: "https://arxiv.org/abs/2612.03963"
source_quality: full
topics: [VLA, robot-fleet, 802.11ax, edge-GPU, batching, TCP, upload-scheduling, offloading]
topic_primary: compute-offloading
topics_secondary: [edge-orchestration, home-edge-ai]
novelty_score: 3
---

## Summary (EN)

Aun, Li, Zhou and Liew study robot fleets that offload vision-language-action (VLA) inference to one shared edge GPU over one shared Wi-Fi channel. GPU batching can make the robots' action buffers run empty at about the same time, so their next observation uploads coincide. On a shared Wi-Fi channel these bursts create correlated transfer delays that a fixed per-robot network model does not capture.

Link: Wi-Fi, simulated. The authors use an event-driven 802.11ax and TCP simulation (single AP, 80 MHz, one spatial stream, MCS 9, 480 Mbps PHY rate, stationary robots with good links, EDCA contention with BlockAck), parameterised with published L40S inference latencies and the observation payloads of open VLA serving software (25 KB, 300 KB and 600 KB; about 1.2 KB action return). The simulator was checked against Bianchi's saturation model for 1 to 32 stations (throughput error at most 1.8% relative). No over-the-air or physical-robot measurement is involved.

For a just-in-time scheduler that assumes a fixed 3.7 ms transfer delay, 57 to 98% of upload intervals overlap another robot's across uncompressed-payload configurations with four or more robots; for eight GR00T robots with 300 KB observations its p99 upload delay is about 57 ms (7.6 ms for an isolated upload), with a starvation rate of 28.8% against 0.0% on an ideal network. The authors then develop a channel-aware scheduler combining slack-based robot selection, staggered observation uploads (slot length 1.15 times the measured isolated upload time) and model-dependent batch sizing. Over held-out seeds it limits upload overlap to 0 to 13%, records no starvation for eight GR00T robots, and delivers the action chunk within 133 ms of observation capture for 90% of control steps, against 0% for earliest-deadline-first and Lookahead scheduling with one upload per chunk.

## Summary (ZH)

Aun、Li、Zhou 和 Liew 研究多机器人集群通过同一 Wi-Fi 信道，把视觉-语言-动作（VLA）推理卸载到同一块共享边缘 GPU 的场景。GPU 批处理可能使各机器人的动作缓冲区几乎同时耗尽，导致下一次观测上传同时发生；在共享 Wi-Fi 信道上，这些突发会造成相关的传输时延，而固定的单机器人网络模型无法刻画这一点。

所经链路：Wi-Fi（仿真）。作者使用事件驱动的 802.11ax 与 TCP 仿真（单 AP、80 MHz、单空间流、MCS 9、480 Mbps PHY 速率、位置固定且链路良好的机器人、EDCA 竞争与 BlockAck），并用已发表的 L40S 推理时延和开源 VLA 服务软件的观测载荷（25 KB、300 KB、600 KB；动作返回约 1.2 KB）作为参数。仿真器已与 Bianchi 饱和模型在 1 至 32 个站点上对照（吞吐误差相对不超过 1.8%）。不涉及空口实测或实体机器人。

对于假设固定 3.7 ms 传输时延的即时（just-in-time）调度器，在四个及以上机器人的未压缩载荷配置中有 57% 至 98% 的上传区间与其他机器人重叠；8 个 GR00T 机器人、300 KB 观测时其 p99 上传时延约 57 ms（单独上传为 7.6 ms），饥饿率为 28.8%，而理想网络下为 0.0%。作者随后提出信道感知调度器，结合基于余量的机器人选择、错峰观测上传（时隙长度为实测单独上传时间的 1.15 倍）和与模型相关的批大小选择。在留出的随机种子上，其上传重叠限制在 0 至 13%，8 个 GR00T 机器人无饥饿，90% 的控制步在观测采集后 133 ms 内交付动作块；而每个动作块上传一次的最早截止期优先（EDF）与 Lookahead 调度为 0%。

## Key technical points (EN)

- Control loop: 30 Hz, 20-action chunks; a new request needs at least 5 newly executed actions; GPU batch size 1 to 5 (L40S profiles for pi0.5 and GR00T N1.7).
- Scheduler pieces: slack-based selection with deferral of robots whose slack exceeds twice the batch latency, staggered capture times with a 2 ms guard, and a batch size chosen to maximise executable actions per GPU second.
- Scaling for the fixed-delay scheduler (GR00T, 300 KB): from 2 to 16 robots, median upload delay rises from 5.5 to 38.8 ms and starvation from 0% to 49%.
- Transport sensitivity: with 8 GR00T robots the fixed-delay scheduler starves 28.8% with TCP, 14.7% with TCP restart-after-idle disabled and 12.8% with UDP-style transport; the proposed scheduler stays at 0.0% in all three.
- Evaluation: 60 s runs, tuned on seeds 1 to 3 and reported on seeds 4 to 8, 9,350 runs in total.
- Regimes where baselines win, as stated by the authors: 25 KB payloads with 12 to 16 GR00T robots, and 600 KB with 10 robots.
- Stated limitations: stationary robots with good links, no fading, rate adaptation, neighbouring networks or scheduled OFDMA; GPU timings are published profiles with batch sizes above 5 extrapolated; no physical-robot evaluation; the metric is action delivery, not task success.

## Key technical points (ZH)

- 控制回路：30 Hz，20 个动作为一块；新请求至少需要 5 个新执行的动作；GPU 批大小 1 至 5（pi0.5 与 GR00T N1.7 的 L40S 性能曲线）。
- 调度器组成：基于余量的选择（对余量超过两倍批时延的机器人推迟）、带 2 ms 保护间隔的错峰采集时刻，以及使每 GPU 秒可执行动作数最大的批大小。
- 固定时延调度器的规模效应（GR00T，300 KB）：机器人从 2 个增至 16 个时，上传时延中位数从 5.5 ms 升至 38.8 ms，饥饿率从 0% 升至 49%。
- 传输层敏感性：8 个 GR00T 机器人时，固定时延调度器在 TCP 下饥饿率 28.8%，禁用 TCP 空闲后重启时为 14.7%，UDP 式传输为 12.8%；所提调度器三种情形均为 0.0%。
- 评估：每次运行 60 s，在种子 1 至 3 上调参、种子 4 至 8 上报告，共 9,350 次运行。
- 作者指出基线占优的情形：25 KB 载荷搭配 12 至 16 个 GR00T 机器人，以及 600 KB 搭配 10 个机器人。
- 作者声明的局限：机器人静止且链路良好，未考虑衰落、速率自适应、邻近网络或调度式 OFDMA；GPU 时序来自已发表曲线，批大小超过 5 为外推；无实体机器人评估；指标为动作交付而非任务成功率。

## Why it matters / what's new (EN)

This is a Wi-Fi-specific view of offloaded AI inference: the compute-side batching schedule and the channel's contention behaviour are co-designed, and the paper shows that treating the Wi-Fi transfer as a fixed delay produces starvation that an ideal network would not. All results are simulated 802.11ax with stationary robots, so the numbers describe the authors' model rather than a measured deployment. Related KB entries on offloaded robot VLA inference run over private 5G or simulated cellular links, for example 2026-12-01_arxiv-congestion-aware-sequential-offloading-robot-vlm-private-5g-mec.

## Why it matters / what's new (ZH)

这是针对 Wi-Fi 的卸载式 AI 推理研究：计算侧的批处理调度与信道竞争行为被联合设计，论文表明把 Wi-Fi 传输当作固定时延会产生理想网络下不会出现的饥饿。全部结果来自带静止机器人的 802.11ax 仿真，因此数字反映的是作者的模型而非实测部署。KB 中关于机器人 VLA 卸载推理的相关条目运行在私有 5G 或仿真蜂窝链路上，例如 2026-12-01_arxiv-congestion-aware-sequential-offloading-robot-vlm-private-5g-mec。

## Images

![Figure 8: regimes where scheduling choices win or lose | 图 8：不同调度方案占优的区间](https://arxiv.org/html/2612.03963v1/regime.png)
