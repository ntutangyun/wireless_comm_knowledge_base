---
id: 2026-12-02_arxiv-astrallm-multi-turn-llm-serving-orbital-data-center-satellites
date_published: 2026-11-29
date_found: 2026-12-02
type: academic-paper
technology: satellite
title_en: "AstraLLM: Serving Multi-Turn LLM Sessions Across Orbital Data-Center Satellites"
title_zh: "AstraLLM：在轨道数据中心卫星间为多轮大模型会话提供服务"
url: "https://arxiv.org/abs/2611.40049"
source_quality: full
topics: [orbital data center, LLM serving, KV cache, inter-satellite links, Starlink, scheduling, ns-3]
topic_primary: sat-ai
topics_secondary: [leo-constellations, starlink]
novelty_score: 3
cover: "https://arxiv.org/html/2611.40049v1/fig_overview.png"
cover_kind: figure
---

## Summary (EN)

Hung-chun Lin, Ting-Wei Hsu, Ching-Lun Tai, Karthikeyan Sundaresan and Raghupathy Sivakumar (Georgia Institute of Technology; one independent researcher) study multi-turn LLM serving when the GPUs sit on orbital data-center satellites. Terrestrial serving systems reuse each session's key-value (KV) cache on a stationary server; in orbit the satellite holding the cache drifts away during the user's think time (the paper's example: about 800 km along a 288-satellite, 570 km dawn-dusk ring in the median 106 s), which the authors call the "drifting holder". The paper argues this is a load problem rather than a latency problem: returning to the holder, fetching the cache over ring lasers, or recomputing give similar per-turn time to first token (TTFT), but load GPUs and links very differently.

AstraLLM is a scheduler run independently by each gateway. For each turn it scores every (satellite, action) pair, with actions return, fetch or recompute, as the turn's own TTFT plus two parameter-free congestion prices (the extra wait the work imposes on later requests at a satellite's prefill groups, and the extra delay a cache fetch imposes on other transfers on the ring lasers), and picks among near-equal options at random with a spread that scales with the staleness of periodic load reports.

## Summary (ZH)

Hung-chun Lin、Ting-Wei Hsu、Ching-Lun Tai、Karthikeyan Sundaresan 和 Raghupathy Sivakumar（佐治亚理工学院；一位独立研究者）研究 GPU 位于轨道数据中心卫星上时的多轮大模型服务。地面服务系统在固定服务器上复用每个会话的键值（KV）缓存；在轨道上，持有缓存的卫星会在用户思考期间漂移远去（论文示例：在由 288 颗卫星、570 km 高度组成的晨昏轨道环上，中位思考时间 106 s 内约漂移 800 km），作者称之为“漂移持有者”。论文认为这是负载问题而非时延问题：回到持有者、通过环上激光链路拉取缓存、或重新计算，单轮首 token 时延（TTFT）相近，但对 GPU 和链路的负载差别很大。

AstraLLM 是由各网关独立运行的调度器。对每一轮，它为每个（卫星，动作）组合打分，动作为返回、拉取或重算，得分为该轮自身的 TTFT 加两个无参数的拥塞价格（该工作对卫星预填充组上后续请求造成的额外等待，以及一次缓存拉取对环上激光链路其他传输造成的额外延迟），并在得分相近的选项中随机选择，随机程度随周期性负载报告的陈旧程度而变化。

## Key technical points (EN)

- System model: two dawn-dusk compute rings above Starlink's communication shell, requests reaching the rings through Starlink relay satellites and a cross-layer laser; each compute satellite carries a 72-GPU NVLink rack, with prefill groups and one decode instance, and reuses the first system-prompt tokens that are replicated on every satellite. KV caches can migrate only along the holder's own ring.
- Evaluation: packet-level ns-3 simulation using real Starlink orbits and production multi-turn chat traces (Alibaba Qwen Bailian) injected through 260 Starlink gateways, modelling Kimi K2 prefill on satellite GPUs. Reported: mean TTFT 2.5x, 2.9x and 4.7x lower than SGLang, Mooncake and llm-d on average; 1.7x and 2.3x the request rate of SGLang and Mooncake; at least a third fewer satellites for a target workload. AstraLLM's mean TTFT is about 40 ms, of which 29 ms is the access round-trip delay.
- Problems the paper isolates: a greedy minimum-TTFT rule gave an average GPU wait of 82 ms versus 3.5 ms with GPU pricing; fetches bottlenecked on the worst laser waited 730 ms on average versus at most 7.7 ms with link pricing; stale shared reports let a satellite receive up to 9.4 times its mean arrivals, with 59% of time slots empty.
- Ablation: removing GPU pricing raises mean TTFT to 1.9x of full AstraLLM; removing link pricing adds a 15% penalty at the lowest load; removing randomised spreading raises mean TTFT by 277% at ρ_rec = 1.35. As report period grows from 0.01 s to 1 s, Mooncake's mean TTFT rises from 81 ms to 605 ms while AstraLLM's goes from 40 ms to 42 ms.

## Key technical points (ZH)

- 系统模型：两条位于 Starlink 通信层之上的晨昏计算环，请求经 Starlink 中继卫星和跨层激光链路进入计算环；每颗计算卫星装有 72 GPU 的 NVLink 机架，含预填充组和一个解码实例，并复用在每颗卫星上都有副本的系统提示词开头部分的缓存。KV 缓存只能沿持有者所在的环迁移。
- 评估：基于真实 Starlink 轨道和经 260 个 Starlink 网关注入的生产环境多轮对话流量（阿里巴巴 Qwen Bailian），使用包级 ns-3 仿真，并对卫星 GPU 上的 Kimi K2 预填充建模。报告结果：平均 TTFT 相比 SGLang、Mooncake 和 llm-d 平均分别降低 2.5 倍、2.9 倍和 4.7 倍；请求速率分别为 SGLang 和 Mooncake 的 1.7 倍和 2.3 倍；达到目标负载所需卫星数至少减少三分之一。AstraLLM 的平均 TTFT 约 40 ms，其中 29 ms 为接入往返时延。
- 论文分离出的问题：贪心的最小 TTFT 规则下 GPU 平均等待为 82 ms，引入 GPU 定价后为 3.5 ms；在最忙激光链路上受阻的拉取平均等待 730 ms，引入链路定价后最多 7.7 ms；共享的陈旧报告使卫星可能收到平均到达量的最多 9.4 倍，59% 的时间片为空。
- 消融：去掉 GPU 定价使平均 TTFT 升至完整 AstraLLM 的 1.9 倍；去掉链路定价在最低负载下带来 15% 的惩罚；去掉随机分散使 ρ_rec = 1.35 时的平均 TTFT 增加 277%。报告周期从 0.01 s 增至 1 s 时，Mooncake 的平均 TTFT 从 81 ms 升至 605 ms，而 AstraLLM 从 40 ms 升至 42 ms。

## Why it matters / what's new (EN)

Related KB entries examine orbital LLM serving from the simulator side ([2026-12-01_arxiv-astermind-v1-orbital-llm-serving-constellation-simulator](2026-12-01_arxiv-astermind-v1-orbital-llm-serving-constellation-simulator.md)); this paper contributes a concrete gateway-side scheduler and quantifies how inter-satellite laser and GPU contention interact with session-state reuse. The authors describe AstraLLM as the first scheduler for multi-turn LLM serving in orbital data centers (their claim). All figures come from simulation of a hypothetical compute layer, not in-orbit hardware.

## Why it matters / what's new (ZH)

KB 中相关条目从仿真器角度讨论了在轨大模型服务（[2026-12-01_arxiv-astermind-v1-orbital-llm-serving-constellation-simulator](2026-12-01_arxiv-astermind-v1-orbital-llm-serving-constellation-simulator.md)）；本文给出具体的网关侧调度器，并量化了星间激光链路与 GPU 争用如何与会话状态复用相互作用。作者称 AstraLLM 是首个面向轨道数据中心多轮大模型服务的调度器（作者自述）。所有数字均来自对假想计算层的仿真，而非在轨硬件。

## Images

None.
