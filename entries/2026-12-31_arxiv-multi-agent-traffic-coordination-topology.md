---
id: 2026-12-31_arxiv-multi-agent-traffic-coordination-topology
date_published: 2026-08-20
date_found: 2026-12-31
type: academic-paper
title_en: "Towards Traffic Modelling of Multi-Agent Systems: The Role of Coordination Topology"
title_zh: "面向多智能体系统的流量建模：协作拓扑的作用"
url: "https://arxiv.org/abs/2608.20494"
source_quality: full
topics: [agent-traffic, traffic-model, multi-agent, inter-arrival-time, LLM]
topic_primary: edge-ai-networking
topics_secondary: []
technology: edge-ai
novelty_score: 2
cover: "https://arxiv.org/html/2608.20494v1/cross_layer_spearman_heatmap_no_ttft.png"
cover_kind: figure
---

## Summary (EN)
In a multi-agent LLM system one user task produces a structured sequence of model calls whose timing is set by the coordination logic rather than by user arrivals. This paper, from authors at UPC BarcelonaTech, Cisco and the Budapest University of Technology and Economics, and published at the ACM SIGCOMM 2026 Workshop on Networks for AI Computing according to the arXiv record, measures the inter-arrival times of those calls under sequential, star and full-mesh coordination, with 500 runs per topology.

The testbed is a single host: AgentVerse with four recruited subagents, a shared vLLM 0.5 backend serving Llama-3.2-3B, and containers joined by Docker bridge networks with passive packet capture. No wireless or wide-area link is involved.

The authors report that fan-out makes the arrival distribution of star and full-mesh topologies bimodal, with one peak from calls dispatched almost together and another from model generation and context growth. For the reasoning-phase gaps (above 50 ms) a log-normal fits best by AIC and the exponential (Poisson) model is rejected for all three topologies. In their summary table the median gap is 4.49 s for sequential, 0.40 ms for star and 236 ms for full mesh, and the 95th percentile is 8.52 s, 16.20 s and 2.82 s. The running text gives different values for some of these figures, and the authors say the parameter values are not meant to generalise beyond this configuration.

## Summary (ZH)
在多智能体大模型系统中，一个用户任务会产生一串有结构的模型调用，其时间分布由协作逻辑决定，而非由用户到达决定。本文作者来自加泰罗尼亚理工大学、思科和布达佩斯技术与经济大学，arXiv 记录显示发表于 ACM SIGCOMM 2026 的 AI 计算网络研讨会。论文在顺序、星形和全互联三种协作方式下测量这些调用的到达间隔，每种拓扑运行 500 次。

测试床是单台主机：AgentVerse 招募四个子智能体，共享一个运行 Llama-3.2-3B 的 vLLM 0.5 后端，各容器经 Docker 网桥网络互连并做被动抓包。不涉及无线或广域链路。

作者报告：扇出使星形和全互联拓扑的到达分布呈双峰，一峰来自几乎同时发出的调用，另一峰来自模型生成与上下文增长。对推理阶段间隔（大于 50 ms），按 AIC 对数正态拟合最好，三种拓扑下指数（泊松）模型都被拒绝。汇总表中，间隔中位数在顺序、星形、全互联下分别为 4.49 s、0.40 ms、236 ms，95 分位为 8.52 s、16.20 s、2.82 s。正文对其中部分数字给出了不同数值；作者还说明这些参数值不应推广到该配置之外。

## Key technical points (EN)
- Model class and devices: a 3B model on one host; agent traffic between containers.
- Link: a local Docker bridge (measured, single host); no radio.
- Full mesh makes about twice as many LLM requests per run as sequential (29.99 against 14.03) and finishes sooner (31.6 s against 81.1 s).
- The analysis code is released at github.com/dlamagna/agentraffic.

## Key technical points (ZH)
- 模型类别与设备：单机上的 3B 模型；容器间的智能体流量。
- 链路：本地 Docker 网桥（单机实测），无无线链路。
- 全互联每次运行的大模型请求数约为顺序方式的两倍（29.99 对 14.03），但完成更快（31.6 s 对 81.1 s）。
- 分析代码发布于 github.com/dlamagna/agentraffic。

## Why it matters / what's new (EN)
`2026-12-14_arxiv-agent-traffic-6g-workload-real-cellular-telemetry` fits log-normal inter-arrival times to one agent platform on a real 5G link. This paper varies the coordination topology under controlled conditions and shows it changes the shape of the arrival process.

## Why it matters / what's new (ZH)
`2026-12-14_arxiv-agent-traffic-6g-workload-real-cellular-telemetry` 对真实 5G 链路上一个智能体平台的调用间隔做了对数正态拟合。本文在受控条件下改变协作拓扑，说明拓扑会改变到达过程的形状。

## Images
![Rank correlations between application, inference and network metrics | 应用、推理与网络层指标的秩相关](https://arxiv.org/html/2608.20494v1/cross_layer_spearman_heatmap_no_ttft.png)
