---
id: 2026-12-10_arxiv-leapbot-ce-cloud-edge-planning-token-codec-campus-wifi-world-action-model
date_published: 2026-12-08
date_found: 2026-12-10
technology: edge-ai
type: academic-paper
title_en: "LeapBot-CE: Learning Cloud-Edge Interfaces for Asynchronous World Action Models"
title_zh: "LeapBot-CE：面向异步世界动作模型的云边接口学习"
url: "https://arxiv.org/abs/2612.13438"
source_quality: full
topics: [cloud-edge-split, world-action-model, robot, planning-token-codec, stale-representation, campus-Wi-Fi, payload-compression]
topic_primary: compute-offloading
topics_secondary: [edge-orchestration]
novelty_score: 3
cover: "https://arxiv.org/html/2612.13438v2/fig1_main_system.png"
cover_kind: figure
---

## Summary (EN)

A team from The Hong Kong University of Science and Technology (Guangzhou), Southeast University and Leapmotor presents LeapBot-CE, a training and deployment interface that splits a robot's world action model (WAM) between a cloud GPU and a local action expert. Remote inference latency can make cloud representations stale before the robot uses them. A planning-token codec compresses the cloud video expert's per-layer states into compact tokens, and the local action expert combines them with current visual and proprioceptive inputs. A paired-age training scheme feeds the expert fresh and stale cloud representations with the same current observations, so the interface tolerates delay.

Link: a measured campus Wi-Fi link plus injected delay. The cloud side is an RTX 4090D GPU and the robot side is a Jetson AGX Orin, connected over campus Wi-Fi. The paper's Wi-Fi throughput measurements (three 30-second runs per direction) are reported as a 'before' mean and an 'after' mean: 11.37 and 13.44 Mbit/s from Jetson to cloud, and 86.94 and 93.65 Mbit/s from cloud to Jetson. Delay tolerance is evaluated on the LIBERO and RoboTwin benchmarks with a frame-delay window, and on a real robot with random additional network delay of 0 to 400 ms.

The codec cuts the dynamic planning payload from 36.1 MB to 0.34 MB (105 times). On the measured link the median payload delivery falls from 3,166.88 ms to 42.86 ms, and the median serial end-to-end latency is 2.36 s with the codec against 5.80 s with the raw cache. At a 40-step delay window (twice the training window) it retains 77.7% of synchronous success on LIBERO and 93.8% on RoboTwin. In 20 real-robot trials with injected delay it succeeded in 17 (85%), against 6 (30%) for the FastWAM baseline.

## Summary (ZH)

来自香港科技大学（广州）、东南大学和零跑汽车的团队提出 LeapBot-CE，一个把机器人世界动作模型（WAM）拆分在云端 GPU 与本地动作专家之间的训练与部署接口。远程推理时延可能使云端表示在被机器人使用前就已过时。规划 token 编解码器把云端视频专家的逐层状态压缩为紧凑 token，本地动作专家再将其与当前的视觉与本体感知输入结合。配对时龄训练方案用同一当前观测配对输入新鲜与过时的云端表示，使接口能够容忍时延。

所经链路：实测的校园 Wi-Fi 链路加注入时延。云端为 RTX 4090D GPU，机器人端为 Jetson AGX Orin，二者通过校园 Wi-Fi 连接。论文的 Wi-Fi 吞吐测量（每个方向三次、每次 30 秒）显示，以“之前”和“之后”两个均值报告：Jetson 到云端为 11.37 和 13.44 Mbit/s，云端到 Jetson 为 86.94 和 93.65 Mbit/s。时延容忍度在 LIBERO 与 RoboTwin 基准上用帧延迟窗口评估，并在真实机器人上用 0 至 400 ms 的随机附加网络时延评估。

编解码器把动态规划载荷从 36.1 MB 降至 0.34 MB（105 倍）。在实测链路上，载荷传输的中位时延从 3,166.88 ms 降至 42.86 ms，串行端到端中位时延为使用编解码器 2.36 s、使用原始缓存 5.80 s。在 40 步延迟窗口（训练窗口的两倍）下，它在 LIBERO 上保持同步成功率的 77.7%，在 RoboTwin 上为 93.8%。在注入时延的 20 次真实机器人试验中成功 17 次（85%），FastWAM 基线为 6 次（30%）。

## Key technical points (EN)

- A 5B-parameter cloud backbone and a 1.02B-parameter local action expert; the raw layer-wise cache is about 36 MB per replan, the dynamic planning payload after the codec is 344,064 bf16 bytes.
- The static instruction context is cached for the episode, so only the dynamic planning payload crosses the network at each replan.
- Removing stale-condition supervision drops LIBERO success from 70.7% to 4.4% at the 40-step delay window.
- Median serial throughput is 0.423 completed replans per second with the codec and 0.170 with the raw cache.
- The Orin's 10-step action denoising averages 1,990 ms, so after the codec the largest measured cost is local compute rather than communication.
- Without injected delay both LeapBot-CE and FastWAM succeed in 19 of 20 real-robot trials.

## Key technical points (ZH)

- 云端主干为 5B 参数，本地动作专家为 1.02B 参数；每次重规划的原始逐层缓存约 36 MB，经编解码器后的动态规划载荷为 344,064 个 bf16 字节。
- 静态指令上下文在整个回合内缓存，因此每次重规划只有动态规划载荷需要经过网络。
- 去掉过时条件监督后，在 40 步延迟窗口下 LIBERO 成功率从 70.7% 降至 4.4%。
- 串行吞吐的中位值为使用编解码器每秒 0.423 次完成的重规划，使用原始缓存为 0.170 次。
- Orin 上 10 步动作去噪平均耗时 1,990 ms，因此使用编解码器后，实测的最大开销是本地计算而不是通信。
- 在不注入时延时，LeapBot-CE 与 FastWAM 在 20 次真实机器人试验中均成功 19 次。

## Why it matters / what's new (EN)

The split between cloud and robot is designed around what the link can carry and how old the data is when it arrives: the interface is compressed and trained for delay rather than assuming a fresh, fast hop. A measured Wi-Fi link supplies the payload-delivery numbers, but the delay range in the real-robot test is injected rather than observed, and the compute-versus-communication split shown is for one model pair on one campus Wi-Fi link.

## Why it matters / what's new (ZH)

云端与机器人之间的拆分围绕链路能承载什么、数据到达时有多旧来设计：接口被压缩并针对时延训练，而不是假设一条新鲜、快速的链路。实测的 Wi-Fi 链路给出了载荷传输数字，但真实机器人试验中的时延范围是注入的而非观测到的，所示的计算与通信分工仅针对一对模型和一条校园 Wi-Fi 链路。

## Images

None.
