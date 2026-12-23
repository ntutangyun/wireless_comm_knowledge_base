---
id: 2026-12-10_arxiv-orbit-battery-aware-scheduling-collaborative-vlm-inference-solar-powered-leo
date_published: 2026-12-08
date_found: 2026-12-10
type: academic-paper
technology: satellite
title_en: "ORBIT: Online Robust Battery-Aware Scheduling for Collaborative VLM Inference over Solar-Powered LEO Satellite Networks"
title_zh: "ORBIT：面向太阳能供电低轨卫星网络协同视觉语言模型推理的在线鲁棒电池感知调度"
url: "https://arxiv.org/abs/2612.13674"
source_quality: full
topics: [LEO, vision-language model, split inference, Lyapunov scheduling, eclipse, inter-satellite link, Jetson Orin NX]
topic_primary: sat-ai
topics_secondary: []
novelty_score: 3
cover: "https://arxiv.org/html/2612.13674v1/3_challenge.png"
cover_kind: figure
---

## Summary (EN)

Junfei Zhan, Hanlin Cai, Tengjiao He and Ozgur B. Akan (arXiv 2612.13674, cs.NI, 8 December 2026) consider LEO satellites that process imagery in orbit instead of downlinking raw data. A larger vision-language model (VLM) may not fit on one satellite, so inference is split across satellites, which must cope with periodic eclipse, instantaneous power caps and time-varying inter-satellite links (ISLs).

ORBIT is a two-timescale scheduler: hardware profiling picks a compact set of deployable configurations, and a per-slot online Lyapunov scheduler controls task admission, model tier and serving mode from the current state. The authors derive an O(1/V) total-quality gap to the best cycle-level zero-deficit comparator and an O(V) average virtual-queue backlog, with the control weight V setting the trade-off, plus a disturbance-aware recovery condition for queue stability across zero-harvest eclipse intervals.

Costs are calibrated on an NVIDIA Jetson Orin NX (15 W mode, 4-bit quantisation) with six VLMs from 2B to 7B parameters on 1,300 RESISC45 images, and evaluation uses real Starlink ephemeris traces. The 7B tier is deployed as a split pipeline because it exceeds the memory for standalone execution; its peak power is 6.37 W against a 3.77 W median, and the split output matched the monolithic model on all twenty test cases. On the four-satellite mainline, ORBIT sustains the 7B split with 2.0% downtime and satisfies a 5% service-level agreement with less battery capacity than the evaluated baselines.

## Summary (ZH)

Junfei Zhan、Hanlin Cai、Tengjiao He 与 Ozgur B. Akan（arXiv 2612.13674，cs.NI，2026 年 12 月 8 日）研究在轨处理图像而非下传原始数据的低轨卫星。较大的视觉语言模型（VLM）可能无法装入单颗卫星，因此推理被拆分到多颗卫星上，需应对周期性星蚀、瞬时功率上限和时变星间链路（ISL）。

ORBIT 是双时间尺度调度器：硬件剖析选出一小组可部署配置，逐时隙在线 Lyapunov 调度器根据当前状态控制任务准入、模型档位和服务模式。作者推导出相对最佳周期级零亏空对照的 O(1/V) 总质量差距和 O(V) 平均虚拟队列积压（控制权重 V 决定折中），以及跨越零收获星蚀区间的队列稳定性扰动感知恢复条件。

推理开销在 NVIDIA Jetson Orin NX（15 W 模式、4 比特量化）上以 6 个 2B 至 7B 参数的 VLM 在 1,300 张 RESISC45 图像上标定，评估使用真实 Starlink 星历轨迹。7B 档因超出单机内存而以拆分流水线部署；其峰值功率 6.37 W，中位数 3.77 W，拆分输出在 20 个测试用例上与整体模型一致。在四星主场景中，ORBIT 以 2.0% 的停机率维持 7B 拆分，并满足 5% 服务等级协议，所需电池容量少于被评估的基线。

## Key technical points (EN)

- **Two timescales:** offline profiling of deployable tiers; per-slot Lyapunov control of admission, tier and serving mode.
- **Guarantees:** O(1/V) quality gap, O(V) backlog; cycle-level recovery condition across eclipse.
- **Hardware calibration:** Jetson Orin NX, six VLMs 2B-7B, 4-bit; 7B tier split across two satellites.
- **Result:** 7B split at 2.0% downtime, meets 5% SLA; orbit-scale lookahead is stated to be less fair and often exceeds the decision deadline.
- **Stated future work:** adaptive battery reserves, concurrent constellation scheduling, prefill-decode separation for long-output workloads.

## Key technical points (ZH)

- **双时间尺度：** 离线剖析可部署档位；逐时隙 Lyapunov 控制准入、档位和服务模式。
- **保证：** O(1/V) 质量差距、O(V) 积压；跨星蚀的周期级恢复条件。
- **硬件标定：** Jetson Orin NX，6 个 2B-7B VLM，4 比特；7B 档拆分在两颗卫星上。
- **结果：** 7B 拆分停机率 2.0%，满足 5% SLA；文中称轨道级前瞻调度公平性较差且常超过决策期限。
- **所述后续工作：** 自适应电池储备、并发星座调度、长输出下的 prefill-decode 分离。

## Why it matters / what's new (EN)

The inference costs are measured on real hardware, while the constellation, energy and ISL behaviour are simulated on Starlink ephemeris traces. It couples model splitting to the ISL and power constraints of an orbit, which is why it is also relevant to communication-computing work.

## Why it matters / what's new (ZH)

推理开销来自实机测量，而星座、能量和 ISL 行为则在 Starlink 星历轨迹上仿真。它把模型拆分与轨道上的 ISL 和功率约束耦合，因此也与通算一体相关。
