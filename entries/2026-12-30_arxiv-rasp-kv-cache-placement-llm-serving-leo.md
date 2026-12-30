---
id: 2026-12-30_arxiv-rasp-kv-cache-placement-llm-serving-leo
technology: satellite
date_published: 2026-12-28
date_found: 2026-12-30
type: academic-paper
title_en: "Where Conversations Wait: Return-Aware KV Cache Placement for LLM Serving in LEO Networks"
title_zh: "对话在哪里等待：面向低轨网络大模型服务的回访感知 KV 缓存放置"
url: "https://arxiv.org/abs/2612.45497"
source_quality: full
topics: [LEO, inter-satellite-links, handover, LLM-serving, KV-cache]
topic_primary: sat-ai
topics_secondary: [leo-constellations]
novelty_score: 3
cover: "assets/2026-12-30_arxiv-rasp-kv-cache-placement-llm-serving-leo/cover.png"
cover_kind: screenshot
---

## Summary (EN)
Shuyang Li, Qiang Wu, Ran Wang and co-authors (Nanjing University of Aeronautics and Astronautics, Zhejiang University and others) study where to keep the key-value (KV) cache of a conversation when satellites with onboard computing serve large language model requests. Between two turns of a conversation the user's access satellite can change. Migrating the cache at every handover may move it several times before it is reused, while fetching it only when the follow-up arrives adds to the time to first token (TTFT).

Their method, Return-Aware State Placement (RASP), works at the end of each turn. It predicts the return time by adding the median of the last 512 completed pauses to the turn's end, looks up which satellite will serve the user's cell then (the access timeline follows from ephemeris and the selection rule), and uses load forecasts to choose that satellite or an eligible one-hop inter-satellite-link neighbour. The cache is then transferred once, directly, skipping the intermediate access satellites.

The evaluation is a trace-driven, flow-level simulation of the first Starlink shell (72 planes of 22 satellites at 550 km), with each satellite running Llama-3-8B on an 80 GiB A100, under two access models: re-selection every 15 s and sticky handover. Against migration at every handover, RASP moves 58.0% and 10.2% less idle-cache data under the two models and raises the share of requests meeting the service-level objective from 85.08% to 99.15% and from 85.84% to 99.08%.

The authors also report costs. Compared with fetching on arrival, RASP lowers median follow-up TTFT but raises TTFT at the 75th to 95th percentiles and moves more idle-cache data. Keeping the cache on the original satellite and relaying output tokens meets the objective for 99.11% and 98.84% of requests with no idle-cache transfer, at more GPU time per request.

## Summary (ZH)
Shuyang Li、Qiang Wu、Ran Wang 等人（南京航空航天大学、浙江大学等）研究：当带星上算力的卫星处理大语言模型请求时，一段对话的键值（KV）缓存应放在哪里。两轮对话之间，用户的接入卫星可能已经改变。每次切换都迁移缓存，可能在被复用前搬运多次；等后续请求到达时再拉取，则会增加首 token 时延（TTFT）。

他们提出的回访感知状态放置（RASP）在每轮结束时执行：用最近 512 次已完成停顿的中位数加到本轮结束时刻，预测用户返回时间；查出届时服务该用户小区的卫星（接入时间表可由星历和选星规则算出）；再依据负载预测，选择该卫星或满足条件的一跳星间链路邻居。随后缓存直接传输一次，跳过中间的接入卫星。

评估采用由请求轨迹驱动的流级仿真：Starlink 第一壳层（72 个轨道面、每面 22 颗、550 km），每颗卫星在 80 GiB 的 A100 上运行 Llama-3-8B，接入模型有两种，即每 15 s 重选和黏性切换。与每次切换都迁移相比，RASP 在两种模型下搬运的空闲缓存数据分别少 58.0% 和 10.2%，满足服务等级目标的请求占比分别从 85.08% 提高到 99.15%、从 85.84% 提高到 99.08%。

作者同时给出代价：与到达时拉取相比，RASP 降低了后续轮次 TTFT 的中位数，但 75 至 95 分位的 TTFT 更高，空闲缓存流量也更大。把缓存留在原卫星、仅转发输出 token 的做法可让 99.11% 和 98.84% 的请求达标且不传输空闲缓存，但每个请求占用的 GPU 时间更多。

## Key technical points (EN)
- Return time is estimated from a rolling median of observed pauses (default 120 s before any observation); no client typing hint is needed.
- A neighbour qualifies if it lends at least half its GPU time and KV memory at the relevant instants; the default overflow load threshold is 2 arrivals/s.
- At most one cache transfer succeeds per idle period; if admission fails, the host keeps the cache and can retry at a later handover.
- With overflow, follow-up P99 TTFT falls by 14.5 ms and 6.7 ms under the two access models, at added GPU time and cache traffic.
- RASP with overflow predicts the access satellite at return correctly in 35.8% and 57.5% of measured cases.
- Limits named by the authors: return-time prediction, demand confined to one study region, no energy or thermal model, and hardware and partial-state assumptions.

## Key technical points (ZH)
- 返回时间由已观测停顿的滚动中位数估计（尚无观测时默认 120 s），不需要客户端的输入提示。
- 邻居须在相关时刻出借至少一半的 GPU 时间和 KV 内存才算合格；默认溢出负载阈值为每秒 2 个到达。
- 每个空闲期至多成功传输一次缓存；若准入失败，当前持有者保留缓存，可在之后的切换时重试。
- 启用溢出后，两种接入模型下后续轮次的 P99 TTFT 分别降低 14.5 ms 和 6.7 ms，代价是更多的 GPU 时间和缓存流量。
- 启用溢出的 RASP 对返回时接入卫星的预测正确率分别为 35.8% 和 57.5%。
- 作者指出的局限：返回时间预测、需求仅来自一个研究区域、未建模能耗与热约束，以及硬件与部分状态传输方面的假设。

## Why it matters / what's new (EN)
The KB already covers multi-turn LLM serving across orbital data-center satellites (2026-12-02_arxiv-astrallm-multi-turn-llm-serving-orbital-data-center-satellites). This paper addresses the idle cache between turns when the access satellite changes: it ties the placement decision to the predicted return time and the future access window. The results are simulation only, and the manuscript states it has been submitted to the IEEE.

## Why it matters / what's new (ZH)
知识库此前已收录面向在轨数据中心卫星的多轮大模型服务研究（2026-12-02_arxiv-astrallm-multi-turn-llm-serving-orbital-data-center-satellites）。本文针对接入卫星变化时两轮之间的空闲缓存：把放置决策与预测的返回时间和未来接入窗口挂钩。结果均来自仿真，稿件注明已投往 IEEE。

## Images
None.
