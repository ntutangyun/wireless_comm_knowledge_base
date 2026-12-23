---
id: 2026-12-07_arxiv-latentduet-streaming-video-edge-generation-cloud-corrections-cellular-traces
date_published: 2026-12-01
date_found: 2026-12-07
technology: edge-ai
type: academic-paper
title_en: "LatentDuet: Streaming Autoregressive Video with Edge Generation and Cloud Corrections"
title_zh: "LatentDuet：边缘生成、云端校正的流式自回归视频"
url: "https://arxiv.org/abs/2612.02544"
source_quality: full
topics: [video-diffusion, edge-cloud-collaborative-inference, residual-coding, adaptive-bitrate, cellular-traces, split-deployment, KV-cache]
topic_primary: compute-offloading
topics_secondary: [edge-ai-networking, edge-orchestration]
novelty_score: 3
cover: "https://arxiv.org/html/2612.02544v1/outage_0372_rec_out6_rf.png"
cover_kind: figure
---

## Summary (EN)

LatentDuet (Zhou, Zhang, Xu, Jin, Qin, Xu and Zeng; The Chinese University of Hong Kong, Shanghai Jiao Tong University and Beijing Normal-Hong Kong Baptist University) is a split deployment of autoregressive video diffusion across a network. A small edge model (Self-Forcing 1.3B) always generates the next chunk, and a large cloud model (Krea Realtime 14B) sends a correction before that chunk is shown. Both sides write the corrected chunk into their history. If a correction is late, the edge displays its own chunk and moves on, so a late correction costs fidelity rather than a playback stall.

Link: cellular, trace-driven. The network evaluation replays 86 Norwegian HSDPA commute throughput traces (430 sessions of 120 s, five random offsets per trace, median per-chunk throughput 821 kbps, round-trip time fixed at 80 ms). The authors say the replay omits packet loss and TCP dynamics, and that it assumes the cloud meets its generation deadline; on the single GPU used, the 14B cloud model takes 3.20 s per 0.75 s chunk and is not real-time. The model-quality and bitrate numbers come from real model runs.

Because the cloud runs a replica of the edge predictor, it sends only a transform-coded residual (training-free block DCT). The residual costs 13 to 39% fewer bits than coding the cloud latent with the same codec. At 1.25 Mbps the corrected video scores MUSIQ 71.4 against 71.5 for the cloud model. Below about 1 Mbps it is closer to the cloud's output than H.264 at the same bitrate, and above about 1.3 Mbps H.264 is closer. In the trace replay, chunk-wise H.264 streaming of the cloud output is stalled for 17.8% of session time, while LatentDuet never stalls (24.5% of chunks use edge fallback) and has a higher fidelity-based QoE than H.264 in 92% of sessions at the measured bandwidth (100% at half of it, 70% at twice).

## Summary (ZH)

LatentDuet（Zhou、Zhang、Xu、Jin、Qin、Xu 和 Zeng；香港中文大学、上海交通大学、北师香港浸会大学）是跨网络部署的自回归视频扩散拆分方案。小型边缘模型（Self-Forcing 1.3B）始终生成下一个视频块，大型云端模型（Krea Realtime 14B）在该块播放之前发送校正；双方都把校正后的块写入各自的历史。校正若迟到，边缘端就显示自己生成的块并继续，因此迟到的校正只损失保真度，而不会造成播放卡顿。

所经链路：蜂窝网络（基于轨迹回放）。网络评估回放 86 条挪威 HSDPA 通勤吞吐轨迹（430 个会话，每个 120 s，每条轨迹 5 个随机偏移，每块吞吐中位数 821 kbps，往返时延固定为 80 ms）。作者指出该回放未考虑丢包和 TCP 动态，并假设云端按时完成生成；在所用的单块 GPU 上，14B 云端模型每 0.75 s 的块需要 3.20 s，并非实时。模型质量与码率数字来自真实模型运行。

由于云端运行边缘预测器的副本，它只发送经变换编码（免训练的分块 DCT）的残差。在相同编码器下，残差比直接编码云端隐变量少 13% 至 39% 的比特。在 1.25 Mbps 时，校正后视频的 MUSIQ 为 71.4，云端模型为 71.5；低于约 1 Mbps 时，它比同码率的 H.264 更接近云端输出，高于约 1.3 Mbps 则 H.264 更接近。在轨迹回放中，对云端输出做逐块 H.264 流式传输的卡顿时间占会话的 17.8%，而 LatentDuet 从不卡顿（24.5% 的块使用边缘回退），在实测带宽下 92% 的会话基于保真度的 QoE 高于 H.264（带宽减半时为 100%，加倍时为 70%）。

## Key technical points (EN)

- Why not ship state: the KV cache of one chunk is 1440 times the size of its latent (0.86 GB for the 1.3B model), so only latents or residuals can cross the network.
- Predictor versus sampler: distilling the edge model to minimise residual bits cuts the residual rate by 7 to 34% but makes it a poor stand-alone generator (MUSIQ falls from 68 to 25), so two low-rank adapters on one backbone give it separate predictor and sampler roles.
- Rate ladder: skip levels send a residual for every k-th chunk (0.30 and 0.16 Mbps for skip-2 and skip-4) plus a zero-rate level; the authors report ladder levels from about 1.6 down to 0.16 Mbps for a standard adaptive-bitrate controller.
- Outages: across a 9.75 s outage the mean per-chunk MUSIQ is 0.43 points below the cloud model; a refresh after each outage adds about 2% to the bitrate.
- Replay exactness: replay on a second GPU of the same generation matched bit for bit (704 chunks).
- Stated limitations: the cloud model is not real-time on the single GPU used, the edge is real-time on an RTX 5090 with a margin of only 8%, network results are trace-driven with a fixed RTT, and one model pair is evaluated. The authors also note the fidelity win rate against H.264 falls to 21% if a fallback chunk is compared with an independent cloud-only run.

## Key technical points (ZH)

- 为何不传状态：一个块的 KV 缓存是其隐变量的 1440 倍（1.3B 模型为 0.86 GB），因此网络上只能传隐变量或残差。
- 预测器与采样器：为最小化残差比特而蒸馏边缘模型，可使残差码率降低 7% 至 34%，但其单独生成质量很差（MUSIQ 由 68 降至 25），所以在同一骨干上使用两个低秩适配器，分别承担预测器和采样器两种角色。
- 码率阶梯：跳过级别每隔 k 个块发送一次残差（skip-2 与 skip-4 分别为 0.30 与 0.16 Mbps），另有零码率级别；作者给出标准自适应码率控制器可用的码率阶梯约从 1.6 Mbps 到 0.16 Mbps。
- 中断：在 9.75 s 的中断期间，逐块 MUSIQ 平均比云端模型低 0.43 分；每次中断后的刷新约增加 2% 的码率。
- 重放一致性：在同代的第二块 GPU 上重放，704 个块逐比特一致。
- 作者声明的局限：所用单块 GPU 上云端模型并非实时；边缘端在 RTX 5090 上为实时，余量仅 8%；网络结果基于轨迹回放且往返时延固定；仅评估了一对模型。作者还指出，如果把回退块与独立运行的纯云端结果比较，对 H.264 的保真度胜率降至 21%。

## Why it matters / what's new (EN)

This is communication-aware split generation: the design is shaped by what can cross a wide-area link (latents and residuals rather than KV state), and the link's throughput variation determines how often the edge model's own output is shown. The contribution is evaluated on real models but over replayed cellular throughput traces, with a fixed round-trip time and an assumed on-time cloud, so the stall and QoE figures describe that simulation rather than a live network.

## Why it matters / what's new (ZH)

这是感知通信的拆分生成：设计由能够跨广域链路传输的内容（隐变量和残差，而非 KV 状态）决定，链路吞吐的波动决定了展示边缘模型自身输出的频率。该工作在真实模型上评估，但网络部分是回放的蜂窝吞吐轨迹，往返时延固定且假设云端按时完成，因此卡顿与 QoE 数字描述的是该仿真，而不是实际网络。
