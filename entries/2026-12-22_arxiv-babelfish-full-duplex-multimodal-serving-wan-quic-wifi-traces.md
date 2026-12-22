---
id: 2026-12-22_arxiv-babelfish-full-duplex-multimodal-serving-wan-quic-wifi-traces
date_published: 2026-12-18
date_found: 2026-12-22
type: academic-paper
technology: edge-ai
title_en: "BabelFish: Decoupled Transport and Buffering for Full-Duplex Multimodal Serving Over Real WANs"
title_zh: "BabelFish：面向真实广域网全双工多模态服务的解耦传输与缓冲"
url: "https://arxiv.org/abs/2612.30159"
source_quality: full
topics: [full-duplex-multimodal-serving, QUIC, playout-buffer, AI-traffic, bandwidth-cliff, campus-Wi-Fi-traces]
topic_primary: edge-ai-networking
topics_secondary: [compute-offloading]
novelty_score: 3
---

## Summary (EN)
The paper (arXiv 2612.30159, single author Li Chen, Harnets.ai; 10 pages; code, traces and evaluation scripts released at github.com/li-ch/babelfish) looks at serving full-duplex multimodal models (continuous user speech and camera video in, spoken responses out on fixed 80 ms to 160 ms playout ticks) from a cloud GPU to a client over a wide-area network. The author argues that existing serving engines optimise token throughput inside datacentre networks and leave wide-area delivery to unmodified WebSockets, WebRTC or client-side jitter buffers.

BabelFish is a serving-engine-agnostic transport and playout layer built from standard QUIC primitives: no transport retransmission for real-time audio latents; audio and video objects mapped onto separate unidirectional QUIC streams with an application-level 200 ms stall gate; and a reactive client-side adaptive playout buffer with an immediate local flush when the user interrupts (barge-in). It is evaluated against WebSockets and WebRTC (LiveKit) with Qwen3-Omni-30B-A3B-Instruct on a single NVIDIA DGX Spark workstation.

Link: mixed, and not a wireless-radio result. Wireless enters through four 10-minute UDP probe traces from a laptop on a production campus Wi-Fi network (measured); the loss study uses emulated packet loss (0% to 15%, Gilbert-Elliott bursts, RTTs of 80 ms and 150 ms) on 69 dialogue clips; the transport study replays emulated Mahimahi link profiles (10 Mbps stable, competing Cubic or BBR flow, and a four-stage bandwidth cliff modelled, per the paper, on commercial 5G handoff drops); and a trace-driven discrete-event simulation covers 100 dialogue traces.

## Summary (ZH)
论文（arXiv 2612.30159，作者 Li Chen，Harnets.ai，独著；10 页；代码、轨迹与评测脚本发布于 github.com/li-ch/babelfish）研究如何通过广域网把全双工多模态模型（持续输入用户语音与摄像头视频，在固定 80 ms 至 160 ms 播放节拍上输出语音回复）从云端 GPU 送达客户端。作者指出，现有服务引擎只在数据中心网络内优化 token 吞吐，把广域传输交给未经修改的 WebSocket、WebRTC 或客户端抖动缓冲。

BabelFish 是一个与服务引擎无关的传输与播放层，由标准 QUIC 原语构成：对实时音频潜变量不做传输层重传；音频与视频对象分别映射到独立的单向 QUIC 流，并带应用层 200 ms 停滞闸门；客户端使用反应式自适应播放缓冲，用户打断（barge-in）时立即本地清空。评测在单台 NVIDIA DGX Spark 工作站上用 Qwen3-Omni-30B-A3B-Instruct，与 WebSocket 和 WebRTC（LiveKit）对比。

链路：混合，且不是无线射频结果。无线部分来自笔记本在生产校园 Wi-Fi 网络上采集的四段各 10 分钟 UDP 探测轨迹（实测）；丢包研究在 69 段对话片段上使用仿真丢包（0% 至 15%，Gilbert-Elliott 突发，RTT 80 ms 与 150 ms）；传输研究回放仿真的 Mahimahi 链路配置（稳定 10 Mbps、竞争 Cubic 或 BBR 流，以及按论文说法参照商用 5G 切换跌落建模的四阶段带宽悬崖）；另有覆盖 100 条对话轨迹的轨迹驱动离散事件仿真。

## Key technical points (EN)
- Workload: P0 audio latent frames of 160 B every 80 ms (16 kbps) and P2 video frames of 96 KB every 480 ms (1.6 Mbps) share one client-to-server path; the paper describes a 100x byte-volume asymmetry.
- Measured campus Wi-Fi (laptop, UDP probes): unloaded RTT 4.70 ms minimum, 7.05 ms median, 20.61 ms p99 at 80 ms cadence, with rare p99.9 spikes of 104.35 ms; with competing uplink bulk traffic the median rises to 386.05 ms and p99 to 503.53 ms.
- Reliable retransmission (ARQ) over 6,675 emulated network cells: 0.00% deadline misses at 0% loss, but a mean 92.82% playout deadline-miss rate across the 24 non-zero-loss cells, and 0.95 to 15.79 s/min of stall; the authors say the jump is independent of RTT.
- BabelFish on a clean 10 Mbps link: 122.0 ms p99.9 audio delay (WebSockets 46.1 ms, WebRTC 112.3 ms), within the 160 ms budget; with an injected 200 ms stall it delivers 125 of 125 audio frames on time.
- Failure under the bandwidth cliff (10 Mbps to 500 kbps to 20 kbps to 5 Mbps), five seeds: BabelFish p99.9 audio delay 15.6 to 120.5 s (mean 75,139.4 ms) with video stuck at 0.0 fps after recovery to 5 Mbps; WebRTC 51,400.5 ms mean and also no video recovery; WebSockets 1,595.9 ms mean and 2.082 fps. The authors trace it to hundreds of unfinished 96 KB video streams contending for one shared QUIC congestion window.
- The reactive client playout buffer stayed pinned at its 80 ms floor on 100 dialogue traces, giving 0.00% compute savings over a static 80 ms buffer, because the jitter term peaked at 68.1 ms.
- Server-side tick-aware scheduling is only motivated by an unprofiled discrete-event simulation using nominal GPU step latencies (for example, at 128 sessions goodput 1.000 versus 0.383 for FIFO on fiber-only links and 0.289 versus 0.086 on cellular-heavy links); the paper presents these strictly as motivation.
- Four open cross-layer problems listed by the author: wire-level stream priority with bounded in-flight video shedding, server-side KV-cache rollback on barge-in, multi-tenant tick-aware GPU scheduling, and loss-resilient neural audio coding without ARQ.

## Key technical points (ZH)
- 工作负载：P0 音频潜变量帧每 80 ms 一个、每帧 160 B（16 kbps），P2 视频帧每 480 ms 一个、每帧 96 KB（1.6 Mbps），二者共用同一客户端到服务器路径；论文称两类流量的字节量相差约 100 倍。
- 校园 Wi-Fi 实测（笔记本，UDP 探测）：空载时 80 ms 节拍下 RTT 最小 4.70 ms、中位 7.05 ms、p99 为 20.61 ms，p99.9 偶发尖峰达 104.35 ms；加入竞争上行大流量后，中位升至 386.05 ms，p99 升至 503.53 ms。
- 可靠重传（ARQ）在 6,675 个仿真网络单元上的结果：0% 丢包时错过截止 0.00%；24 个非零丢包单元平均错过播放截止率 92.82%，停顿 0.95 至 15.79 s/min；作者称该跳变与 RTT 无关。
- 干净 10 Mbps 链路上的 BabelFish：p99.9 音频时延 122.0 ms（WebSocket 46.1 ms，WebRTC 112.3 ms），在 160 ms 预算内；注入 200 ms 停滞时 125 个音频帧全部准时送达。
- 带宽悬崖（10 Mbps 到 500 kbps 到 20 kbps 再到 5 Mbps，五个随机种子）下的失效：BabelFish p99.9 音频时延 15.6 至 120.5 s（均值 75,139.4 ms），带宽恢复到 5 Mbps 后视频仍停在 0.0 fps；WebRTC 均值 51,400.5 ms，同样无法恢复视频；WebSocket 均值 1,595.9 ms、视频 2.082 fps。作者将原因归结为数百个未完成的 96 KB 视频流争用同一个 QUIC 拥塞窗口。
- 在 100 条对话轨迹上，反应式客户端播放缓冲始终停在 80 ms 下限，相对静态 80 ms 缓冲计算节省为 0.00%，因为抖动项峰值仅 68.1 ms。
- 服务端按节拍调度仅由一个未做性能剖析、采用名义 GPU 步延迟的离散事件仿真给出动机（例如 128 个会话时，仅光纤链路上吞吐 1.000 对 FIFO 的 0.383，蜂窝为主的链路上 0.289 对 0.086）；论文明确仅把它们当作动机。
- 作者列出的四个跨层开放问题：线路级流优先级与有界在途视频丢弃、用户打断时服务端 KV 缓存回滚、多租户按节拍的 GPU 调度、无 ARQ 的抗丢包神经音频编码。

## Why it matters / what's new (EN)
This is AI traffic over a lossy, variable last-mile link: the model's output has hard per-frame playout deadlines, so how it is transported, buffered and cancelled interacts with how it is served. The paper is notable for reporting where its own design fails (post-cliff congestion lockup, an inert adaptive buffer) alongside what works (dropping ARQ for audio).

Scope caution: the link here is an emulated or traced WAN with one set of measured campus Wi-Fi RTT traces, and the design is a QUIC-level transport; the results are not wireless-radio results and the server-side scheduling gain is simulated only. It is a marginal fit for the communication-computing scope and is kept because the link's loss, bandwidth cliffs and jitter are the measured variables and the compute side (serving, KV cache, GPU scheduling) is part of the stated problem.

## Why it matters / what's new (ZH)
这是在有损、多变的最后一公里链路上的 AI 流量：模型输出有逐帧的硬性播放截止，因此传输、缓冲与取消的方式与服务方式相互影响。论文的可取之处在于，既报告有效之处（对音频取消 ARQ），也如实报告自身设计的失效（带宽悬崖后的拥塞锁死、失去作用的自适应缓冲）。

范围提示：这里的链路是仿真或轨迹回放的广域网，加上一组实测的校园 Wi-Fi RTT 轨迹，设计在 QUIC 层面；结果不是无线射频结果，服务端调度收益仅来自仿真。它与通算一体范围只是勉强契合，保留的理由是丢包、带宽悬崖与抖动是被测量的变量，且计算侧（服务、KV 缓存、GPU 调度）属于论文自述的问题。

## Images
None.
