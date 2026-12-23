---
id: 2026-12-08_arxiv-crc-cloud-assisted-vla-latent-tokens-small-vla-robot-network-delay
date_published: 2026-12-01
date_found: 2026-12-08
technology: edge-ai
type: academic-paper
title_en: "Resource-Efficient Cloud-Assisted VLA Robot Manipulation Robust Against Communication Delay"
title_zh: "对通信时延鲁棒且节省资源的云辅助 VLA 机器人操作"
url: "https://arxiv.org/abs/2612.00984"
source_quality: full
topics: [vision-language-action, split-inference, latent-token-compression, communication-delay, age-of-information, server-occupancy, robot-manipulation]
topic_primary: compute-offloading
topics_secondary: [task-oriented-communication]
novelty_score: 3
cover: "https://arxiv.org/html/2612.00984v1/crc_overview_1col.png"
cover_kind: figure
---

## Summary (EN)

Kamiguchi and Nishio (Institute of Science Tokyo) propose Cloud-assisted Robot Control (CRC). A robot uploads an observation to a remote server only once every tp control steps. The server runs the VLM of the pi0.5 vision-language-action model, reduces its last-layer representation to 16 latent tokens, compresses each from 2048 to 20 dimensions with an autoencoder and sends them back. On the robot, a small VLA (Octo-Small) takes the decoded tokens in place of the language instruction and generates every action chunk (4 steps) from the latest local observation, so late or stale tokens are only an input and never the action itself. The server VLM (LoRA-adapted), the compression and the small VLA are trained end-to-end with simulated delays, with the age of the tokens drawn at random during training.

Link: an emulated Internet-style network path, not a wireless link. Round-trip times follow a gamma-plus-Pareto model whose form follows a published Internet measurement study, in an Uncongested profile (mean 146 ms, 99th percentile 291 ms) and a Congested profile (mean 176 ms, 99th percentile 618 ms), plus a no-delay case; bandwidth is explicitly not simulated. The link shapes the computation by setting the age of the latent tokens the robot must act on, and the work measures the resulting uplink and downlink volume and the server occupancy per robot. Evaluation ran the simulator in real time at 20 Hz on separate GPUs of one cluster, with simulated LIBERO tasks; no physical robot was used.

On LIBERO-Long, CRC keeps a success rate of 76% or higher at all tested transmission periods and delay conditions. At tp=20 steps (one query per second) under both delay profiles it reaches 91%, against 82% for Octo-Small alone, 79% and 83% for synchronous pi0.5 and exceeds an AsyncVLA reimplementation by 9 to 11 points; periodic pi0.5 falls to 11% or lower for tp of 20 or more. Server inference per call is 26 to 27 ms for CRC against 51 to 52 ms for pi0.5, and its server occupancy at tp=20 is 2.6 to 2.7% against 5.0 to 5.6% for periodic pi0.5 and AsyncVLA, and about one quarter of the synchronous pi0.5 occupancy under the Uncongested profile. Per-episode traffic at tp=20 is 27% below AsyncVLA and 59% below synchronous pi0.5 (lossless JPEG 2000 uplink images, 132 kB per message, 1.34 kB downlink). On the LIBERO-PRO Object perturbation all methods are low and AsyncVLA is at or above CRC in 23 of 24 conditions.

## Summary (ZH)

Kamiguchi 和 Nishio（东京科学大学）提出云辅助机器人控制（CRC）。机器人每隔 tp 个控制步才向远端服务器上传一次观测。服务器运行 视觉-语言-动作模型 pi0.5 的 VLM，把最后一层表示压缩为 16 个潜变量 token，再用自编码器把每个 token 从 2048 维压到 20 维后回传。在机器人端，小型 VLA（Octo-Small）用解码后的 token 代替语言指令输入，并基于最新的本地观测生成每个动作块（4 步），因此迟到或过时的 token 只是输入，而非动作本身。服务器端 VLM（LoRA 微调）、压缩模块和小型 VLA 在模拟时延下端到端联合训练，训练时随机抽取 token 的年龄。

所经链路：仿真的互联网式网络路径，并非无线链路。往返时间采用gamma 加 Pareto 模型（其形式参照一项已发表的互联网测量研究），分为未拥塞（均值 146 ms，99 分位 291 ms）和拥塞（均值 176 ms，99 分位 618 ms）两种配置，另有零时延情形；文中明确未模拟带宽。链路对计算的影响体现在：它决定了机器人所依据的潜变量 token 的年龄，论文度量了由此产生的上行与下行数据量以及单机器人的服务器占用。评估在同一集群的不同 GPU 上以 20 Hz 实时运行仿真器，使用仿真的 LIBERO 任务，未使用实体机器人。

在 LIBERO-Long 上，CRC 在所有测试的发送周期和时延条件下成功率均不低于 76%。在 tp=20 步（约每秒一次查询）时，两种时延配置下均达到 91%，Octo-Small 单独为 82%，同步 pi0.5 为 79% 和 83%，比 AsyncVLA 复现版高 9 至 11 个百分点；周期性 pi0.5 在 tp 不小于 20 时降至 11% 或更低。每次调用的服务器推理时间 CRC 为 26 至 27 ms，pi0.5 为 51 至 52 ms，tp=20 时 CRC 的服务器占用为 2.6% 至 2.7%，周期性 pi0.5 和 AsyncVLA 为 5.0% 至 5.6%；在未拥塞配置下约为同步 pi0.5 占用的四分之一。tp=20 时每回合流量比 AsyncVLA 少 27%，比同步 pi0.5 少 59%（上行为无损 JPEG 2000 图像，每条消息 132 kB，下行 1.34 kB）。在 LIBERO-PRO 的 Object 扰动上所有方法都较低，24 个条件中有 23 个 AsyncVLA 不低于 CRC。

## Key technical points (EN)

- The server sends compressed latent tokens (K=16, 2048 to 20 dimensions per token), about 1/98 of the uncompressed tokens' size; downlink is negligible against 132 kB of uplink images, so traffic is set by the number of uplink messages, i.e. by tp.
- Server occupancy per robot is the total server inference time divided by episode wall-clock time; the paper reads 1/occupancy as a rough measure of robots one server could serve (future work includes a shared server and a physical robot).
- Training draws token age from a distribution covering short and long staleness, so the small VLA learns to act on stale tokens plus the current image.
- Delay model: round-trip time starts at 100 ms plus a gamma/Pareto mixture, capped at 1 s (Uncongested) or 2 s (Congested); all methods share the same delay sequence per trial; 100 episodes per tp and condition.
- Limits of the evidence (this entry's reading, not a list in the paper): simulation only, delay but no bandwidth or loss, one trial per initial state, and generalization bounded by the small robot-side model.

## Key technical points (ZH)

- 服务器发送压缩后的潜变量 token（K=16，每个 token 从 2048 维压到 20 维），约为未压缩 token 大小的 1/98；下行相对于 132 kB 的上行图像可忽略，因此流量由上行消息数量即 tp 决定。
- 单机器人的服务器占用为服务器总推理时间除以回合的墙钟时间；论文将占用的倒数粗略视为一台服务器可服务的机器人数量（未来工作包括多机器人共享服务器和实体机器人验证）。
- 训练时 token 年龄取自覆盖短、长过期程度的分布，使小型 VLA 学会基于过期 token 加当前图像来行动。
- 时延模型：往返时间为 100 ms 加 gamma/Pareto 混合，上限为 1 s（未拥塞）或 2 s（拥塞）；每次试验所有方法共用同一时延序列；每个 tp 与条件 100 个回合。
- 证据的局限（本条目的归纳，并非论文所列）：仅为仿真，只有时延而无带宽或丢包，每个初始状态一次试验，泛化能力受限于机器人端小模型。

## Why it matters / what's new (EN)

The work designs for a delayed server link and infrequent server queries: sending compressed latent features of a large VLM at a low query rate lets a small on-robot policy keep acting with fresh observations. It adds a robotics example of split large-model inference to the KB's offloading entries. The link is an emulated wide-area delay without bandwidth limits, not a measured wireless link, so it is relevant to wireless deployments only as a delay-tolerance result.

## Why it matters / what's new (ZH)

该工作针对存在时延的服务器链路和低频的服务器查询进行设计：以低查询率发送大型 VLM 的压缩潜变量特征，使机器人端小型策略能继续基于最新观测行动。它为 KB 的卸载条目增加了一个机器人领域的大模型拆分推理示例。链路是不带带宽限制的仿真广域时延，并非实测无线链路，因此对无线部署而言仅具有时延容忍性结果的参考意义。
