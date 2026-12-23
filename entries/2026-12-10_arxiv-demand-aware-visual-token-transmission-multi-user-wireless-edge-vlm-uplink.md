---
id: 2026-12-10_arxiv-demand-aware-visual-token-transmission-multi-user-wireless-edge-vlm-uplink
date_published: 2026-12-08
date_found: 2026-12-10
technology: edge-ai
type: academic-paper
title_en: "Demand-Aware Visual-Token Transmission for Multi-User Wireless-Edge VLM Inference"
title_zh: "面向多用户无线边缘 VLM 推理的需求感知视觉 token 传输"
url: "https://arxiv.org/abs/2612.12334"
source_quality: full
topics: [wireless-edge-inference, vision-language-model, visual-token-selection, uplink-bandwidth-allocation, goal-oriented-communication]
topic_primary: compute-offloading
topics_secondary: [task-oriented-communication]
novelty_score: 3
cover: "https://arxiv.org/html/2612.12334v1/systemmodel-cropped-0929-01.png"
cover_kind: figure
---

## Summary (EN)

Na Yan, Yansha Deng and Robert Schober study wireless-edge inference for vision-language models (VLMs), where resource-constrained devices send visual tokens to an edge server over a shared uplink. They argue that existing visual-token reduction methods optimise token selection for one request at a time and do not decide how limited wireless resources should be divided among several concurrent requests whose visual-information needs differ. Their framework has three parts: a training-free query-conditioned visual demand estimator (Q-VDE) that estimates each request's token demand before transmission, a Target-QoS-aware Resource Allocation (TQRA) that divides uplink bandwidth, and a diversity-preserving relevance-guided token selection (DPRG-TS) within each allocated budget.

Link: a simulated shared wireless uplink, not an over-the-air measurement. Each realization has 24 concurrent requests, with the estimated SNR uniformly distributed over 3 to 18 dB (2 dB Gaussian estimation error), an achievable rate of b log2(1 + SNR) for allocated bandwidth b, an available transmission time per request drawn uniformly from 80 to 120 ms, and 65,536 bits per visual token. The VLM is LLaVA-v1.5-7B on the 5,000 TextVQA validation pairs (576 visual tokens per image).

Against the best evaluated baseline, TQRA raises target-accuracy satisfaction by 13 percentage points at 60 MHz of total bandwidth (about 78% of requests against about 65%) and cuts the bandwidth needed for 85% target-accuracy satisfaction by about 46%.

## Summary (ZH)

Na Yan、Yansha Deng 和 Robert Schober 研究视觉-语言模型（VLM）的无线边缘推理：资源受限的设备通过共享上行链路把视觉 token 发送给边缘服务器。他们指出，现有视觉 token 缩减方法一次只为单个请求优化 token 选择，没有解决有限的无线资源应如何在多个视觉信息需求各不相同的并发请求之间分配。其框架有三部分：免训练的查询条件视觉需求估计器（Q-VDE），在传输前估计每个请求的 token 需求；目标 QoS 感知资源分配（TQRA），分配上行带宽；以及在每个分配到的预算内、保持多样性的相关性引导 token 选择（DPRG-TS）。

所经链路：仿真的共享无线上行链路，不是空口实测。每次实现含 24 个并发请求，估计 SNR 在 3 至 18 dB 间均匀分布（含 2 dB 高斯估计误差），分配带宽 b 对应的可达速率为 b log2(1 + SNR)，每个请求的可用传输时间在 80 至 120 ms 间均匀取值，每个视觉 token 为 65,536 比特。VLM 为 LLaVA-v1.5-7B，在 TextVQA 验证集的 5,000 个图文问题对上评估（每张图 576 个视觉 token）。

与评估的最佳基线相比，在总带宽 60 MHz 时 TQRA 把目标准确率满足率提高 13 个百分点（约 78% 对约 65% 的请求），并把达到 85% 目标准确率满足率所需带宽降低约 46%。

## Key technical points (EN)

- Q-VDE uses query-conditioned relevance over visual tokens to estimate how many tokens a request needs, then calibrates that into a target-dependent token requirement.
- TQRA allocates bandwidth using a conservative lower bound on SNR, so allocations account for channel uncertainty.
- The bandwidth sweep runs from 30 to 300 MHz with a 48% TextVQA accuracy target; the accuracy-target sweep fixes 110 MHz and varies the target from 44% to 48%.
- The calibration parameter is chosen offline from 500 scheduling realizations and evaluated on 1,200 disjoint ones.
- Baselines include Max-Min QoS, Demand-Only, Channel-Compensating and Equal Allocation.

## Key technical points (ZH)

- Q-VDE 利用查询条件下视觉 token 的相关性估计每个请求需要多少 token，再把它校准为与目标相关的 token 需求。
- TQRA 以 SNR 的保守下界分配带宽，因此分配考虑了信道不确定性。
- 带宽扫描范围为 30 至 300 MHz，TextVQA 目标准确率为 48%；准确率目标扫描固定 110 MHz，目标从 44% 变到 48%。
- 校准参数在 500 个调度实现上离线选取，并在 1,200 个互不相交的实现上评估。
- 基线包括 Max-Min QoS、Demand-Only、Channel-Compensating 和 Equal Allocation。

## Why it matters / what's new (EN)

The scheduling decision sits where communication and computation meet: how many bits each user's query deserves depends on what the query needs from the image, not only on channel quality. The result is from a simulated uplink with an idealised rate formula and no named radio, so it speaks to bandwidth allocation logic rather than to the behaviour of a specific Wi-Fi or cellular system.

## Why it matters / what's new (ZH)

调度决策位于通信与计算的交汇处：每个用户的查询应分得多少比特，取决于查询需要图像中的什么信息，而不仅仅取决于信道质量。结果来自采用理想化速率公式的仿真上行链路，未指明具体无线制式，因此反映的是带宽分配逻辑，而不是某个具体 Wi-Fi 或蜂窝系统的行为。

## Images

None.
