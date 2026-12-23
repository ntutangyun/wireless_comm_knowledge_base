---
id: 2026-11-30_arxiv-mos-mixture-of-modality-streaming-video-llm-4g-5g-uplink
date_published: 2026-11-25
date_found: 2026-11-30
technology: edge-ai
type: academic-paper
title_en: "MoS: Mixture-of-Modality Streaming for Low-Latency Online Video LLM Analytics over Dynamic Networks"
title_zh: "MoS：面向动态网络上低时延在线视频大模型分析的混合模态流传输"
url: "https://arxiv.org/abs/2611.33898"
source_quality: full
topics: [video-LLM, device-cloud-split, modality-streaming, 4G-5G-uplink-traces, latency-SLO, drift-plus-penalty]
topic_primary: compute-offloading
topics_secondary: [task-oriented-communication, edge-ai-networking]
novelty_score: 3
cover: "https://arxiv.org/html/2611.33898v1/figs/illu_mos.png"
cover_kind: figure
---

## Summary (EN)

The paper (Zekai Li, Yifei Zhu at Shanghai Jiao Tong University; Xiaoyi Fan at Jiangxing Intelligence; arXiv cs.NI, 25 November 2026; 20 pages) targets online video LLMs, which are too heavy for the camera device and are therefore run in the cloud, so video must be streamed continuously over an uplink whose capacity fluctuates. Video-only streaming forces a trade-off between latency and accuracy when the network is constrained. MoS instead streams a combination of visual and derived textual modalities and chooses the mix according to the network.

Link: cellular uplink (4G/5G) and Wi-Fi, measured/replayed. The evaluation replays a public 4G/5G mmWave uplink trace dataset (static, walking and driving scenarios, with blockage and mobility); the motivation study also uses real 4G, 5G and Wi-Fi traces with average throughputs of 7.6, 14.7 and 30.6 Mbps. The compute split is: the device generates text descriptions (anchor-frame captions plus incremental captions on content change) and the cloud runs the video LLM. A joint profiler characterises accuracy and overhead of video/text configurations, and a stochastic-optimisation (drift-plus-penalty) modality controller picks modalities and settings using the profile, the asynchronous latency of the two modalities and the observed uplink goodput.

Across 500 StreamingBench video-question pairs, 4G/5G uplink traces and two backends (VideoLLM-Online and DisPider), the abstract reports latency-violation reductions of up to 94.3% and accuracy improvements of up to 60.4% relative to the evaluated streaming baselines (AWStream, CASVA, FHVAC and others). The device-side measurements use a Jetson Orin Nano, with a Google Pixel 10 deployment evaluated separately; the end-to-end latency SLO is 800 ms.

## Summary (ZH)

论文（上海交通大学 Zekai Li、Yifei Zhu；Jiangxing Intelligence 的 Xiaoyi Fan；arXiv cs.NI，2026 年 11 月 25 日；20 页）针对在线视频大模型：其对摄像终端过于沉重，因此在云端运行，视频必须经容量波动的上行链路持续传输。网络受限时，仅传视频会迫使时延与精度相互取舍。MoS 改为同时传输视觉与由其派生的文本两种模态，并根据网络状况选择组合。

所经链路：蜂窝上行（4G/5G）与 Wi-Fi，实测轨迹回放。评估回放公开的 4G/5G 毫米波上行轨迹数据集（静止、步行、驾车场景，含遮挡与移动性）；动机研究还使用真实 4G、5G 与 Wi-Fi 轨迹，平均吞吐分别为 7.6、14.7 和 30.6 Mbps。计算划分为：终端生成文本描述（锚点帧描述，加上内容变化时的增量描述），云端运行视频大模型。联合画像器刻画视频/文本配置的精度与开销，随机优化（drift-plus-penalty）模态控制器依据画像、两种模态的异步时延以及观测到的上行有效吞吐来选择模态与参数。

在 500 个 StreamingBench 视频-问题对、4G/5G 上行轨迹和两个后端（VideoLLM-Online 与 DisPider）上，摘要报告相对被评估的流传输基线（AWStream、CASVA、FHVAC 等），时延违约最多降低 94.3%，精度最多提升 60.4%。终端侧测量使用 Jetson Orin Nano，Google Pixel 10 部署单独评估；端到端时延 SLO 为 800 ms。

## Key technical points (EN)

- Setting: a battery-powered or embedded camera, queries arriving online, uplink capacity varying at sub-minute time scales, a much larger cloud model giving the answer. The paper scopes its claim to interactive edge-cloud video LLM services with constrained uplinks; offline batch understanding and fixed cameras on provisioned wired links are outside scope.
- Measurement study (Jetson Orin Nano device, two A800 GPUs in the cloud, VideoLLM-Online): reducing bitrate by 58.4% and 75.1% costs 12.1% and 26.3% accuracy; tightening the latency target from 1200 ms to 600 ms costs 10.3% to 30.2% accuracy.
- Device side: adaptive anchor-frame selection and incremental content tracking produce captions with low latency; the controller itself takes about 5 ms per decision under 4G conditions.
- Edge-only comparison: quantised VideoLLM-Online-8B on the Jetson violates the 800 ms SLO in 100% of requests; MoS on the same device reports 1.9% average violation.
- Evidence is trace-driven replay of real 4G/5G uplink data plus real device measurements, not a live over-the-air deployment.

## Key technical points (ZH)

- 场景：电池供电或嵌入式摄像头、在线到达的查询、亚分钟尺度变化的上行容量、由更大的云端模型给出答案。论文把结论限定在带受限上行的交互式边-云视频大模型服务；离线批处理理解以及有线专线上的固定摄像头不在范围内。
- 测量研究（Jetson Orin Nano 终端、云端两块 A800、VideoLLM-Online）：码率降低 58.4% 和 75.1% 分别导致精度下降 12.1% 和 26.3%；时延目标从 1200 ms 收紧到 600 ms，精度下降 10.3% 至 30.2%。
- 终端侧：自适应锚点帧选择与增量内容跟踪实现低时延描述生成；在 4G 条件下控制器每次决策约耗时 5 ms。
- 与纯端侧对比：Jetson 上量化后的 VideoLLM-Online-8B 在 100% 的请求中违反 800 ms SLO；同一设备上的 MoS 平均违约率为 1.9%。
- 证据为真实 4G/5G 上行数据的轨迹驱动回放加真实设备测量，并非实际空口部署。

## Why it matters / what's new (EN)

It is a concrete example of the device-cloud split being decided by the uplink: what the device computes (captions) and what it sends (video, text, or both) is chosen per segment from the measured goodput, with a latency SLO as the objective. Related entry in this KB: 2026-11-25_arxiv-cgspec-multi-client-edge-cloud-speculative-decoding-emulated-5g-4g (edge-cloud inference over emulated 5G/4G profiles). The result rests on the authors' own benchmark and baselines.

## Why it matters / what's new (ZH)

这是由上行链路决定端云划分的具体例子：终端计算什么（描述文本）、发送什么（视频、文本或两者），依据实测有效吞吐逐段选择，并以时延 SLO 为目标。本库相关条目：2026-11-25_arxiv-cgspec-multi-client-edge-cloud-speculative-decoding-emulated-5g-4g（基于仿真 5G/4G 配置的边云推理）。结论依赖作者自建的基准与基线。
