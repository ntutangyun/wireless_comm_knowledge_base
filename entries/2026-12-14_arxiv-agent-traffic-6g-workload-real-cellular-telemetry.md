---
id: 2026-12-14_arxiv-agent-traffic-6g-workload-real-cellular-telemetry
date_published: 2026-09-04
date_found: 2026-12-14
type: academic-paper
technology: edge-ai
title_en: "Agent Traffic as a 6G Workload: A Two-Level Empirical Characterization from Real Platform Telemetry"
title_zh: "智能体流量作为 6G 工作负载：基于真实平台遥测的两级实证刻画"
url: "https://arxiv.org/abs/2612.15561"
source_quality: full
topics: [agent-traffic, 6G, traffic-characterization, cellular]
topic_primary: edge-ai-networking
topics_secondary: [compute-offloading]
novelty_score: 4
---

## Summary (EN)
The author presents this letter as the first empirical characterization of the arrival process a deployed autonomous AI agent actually generates on a real radio link, rather than in a controlled wired testbed. The agent runs on a PC whose only path to its LLM backend is a real 5G cellular link, so every agent step is a closed loop over that uplink/downlink: a request goes up, the model generates tokens on the server, tokens stream back down, and the agent acts and requests again — meaning generation delay and wireless transmission delay are coupled on the same radio bottleneck, exactly the AI-native user-plane scenario 6G networks must plan for. The author observes this at the source via the WorkBuddy agent platform's OpenTelemetry-style execution-trace telemetry (spans with start time, duration, parent/child links, call type, and token counts) rather than packet capture, extracting a dataset on 2026-09-04 covering 631 agent tasks (20,128 spans, 5,305 LLM calls).

The paper proposes a two-level traffic model for inter-LLM-call inter-arrival times (IAT): Level 1 (within-task, i.e. successive calls inside one agent task) and Level 2 (pooled across all tasks, which is what a base station actually schedules against). Maximum-likelihood fitting selects log-normal IATs at both levels and decisively rejects the Poisson model classical for human web traffic (KS p = 7.9×10⁻¹²³ at the pooled level). The law of total variance shows the pooled (Level 2) heavy tail is explained by within-task log-variance (~83%) plus a smaller cross-task heterogeneity contribution (~17%). Pooled IAT percentiles: p50 ≈ 13.7 s, p90 ≈ 86.5 s, p95 ≈ 132.6 s, p99 ≈ 288 s. Real per-call payloads show a coupled, uplink-dominant request/response pair (median uplink about 89× the downlink payload) — the reverse of the classic download-dominant human-web pattern — because the agent's outgoing prompt (often carrying accumulated context) outweighs the generated completion. The author derives p99-based uplink capacity-planning heuristics for 6G edge clients from these measurements, while noting the study covers only application/transport-layer telemetry from a single deployed platform over one 5G link, with no RAN/PHY/scheduling data collected.

## Summary (ZH)
作者称本文是首次对真实部署的自主 AI 智能体在真实无线链路上实际产生的到达过程进行实证刻画，而非在受控有线测试床中测量。该智能体运行在一台 PC 上，其唯一通往 LLM 后端的路径是一条真实的 5G 蜂窝链路，因此智能体的每一步都构成该上/下行链路上的一个闭环：请求经上行发出，模型在服务器端生成 token，生成结果经下行流式返回，智能体据此行动并再次发起请求——这意味着生成时延与无线传输时延耦合在同一个无线瓶颈上，正是 6G 网络必须规划应对的"AI 原生用户面"场景。作者通过 WorkBuddy 智能体平台的 OpenTelemetry 风格执行追踪遥测（记录起始时间、时长、父子调用关系、调用类型与 token 数的 span）在源头进行观测，而非抓包，于 2026-09-04 提取了涵盖 631 个智能体任务（20,128 个 span，5,305 次 LLM 调用）的数据集。

论文为"相邻 LLM 调用到达间隔"（IAT）提出了两级流量模型：第一级（任务内，即单个智能体任务内的连续调用）和第二级（跨任务汇聚，即基站实际需要调度应对的流量）。极大似然拟合在两级上均选中对数正态分布，并明确拒绝了经典人类 Web 流量所用的泊松模型（汇聚级别 KS 检验 p = 7.9×10⁻¹²³）。全方差公式表明，汇聚（第二级）的重尾现象主要由任务内对数方差（约 83%）加上较小的跨任务异质性贡献（约 17%）共同解释。汇聚 IAT 的分位数为：p50 约 13.7 秒，p90 约 86.5 秒，p95 约 132.6 秒，p99 约 288 秒。真实的单次调用载荷呈现出耦合的、以上行为主的请求/响应配对（上行载荷中位数约为下行的 89 倍）——这与经典人类 Web 流量下行主导的模式正好相反，原因是智能体发出的提示（常携带累积上下文）超过了生成结果本身的体量。作者据此为 6G 边缘客户端推导了基于 p99 的上行容量规划经验法则，同时指出该研究仅覆盖单一已部署平台在一条 5G 链路上的应用/传输层遥测，未采集 RAN/物理层/调度层数据。

## Key technical points (EN)
- The author describes it as the first empirical characterization of real agent traffic from a deployed platform over a real cellular (5G) link, extending prior controlled wired-testbed measurements to a live wireless edge client.
- Measured via application-layer OpenTelemetry-style telemetry (WorkBuddy platform), not packet capture; dataset extracted 2026-09-04.
- Two-level IAT model: within-task (Level 1) vs. cross-task pooled (Level 2), linked by the law of total variance.
- Both levels best-fit log-normal; Poisson decisively rejected (pooled KS p = 7.9×10⁻¹²³).
- Pooled log-variance split: ~83% within-task, ~17% cross-task heterogeneity.
- Pooled IAT: p50 ≈ 13.7 s, p90 ≈ 86.5 s, p95 ≈ 132.6 s, p99 ≈ 288 s; CV ≈ 1.974.
- Uplink-dominant payload asymmetry (median uplink ≈89× downlink), inverting the classic human-web download-dominant pattern.
- Yields p99-based uplink capacity-planning heuristics for 6G edge clients; explicitly scoped as planning heuristics, not validated RAN/PHY conclusions (single platform, single 5G link, no RAN/PHY data).

## Key technical points (ZH)
- 作者称其为首次对一个真实部署平台在真实蜂窝（5G）链路上产生的智能体流量进行实证刻画，将以往受控有线测试床的测量扩展到真实的无线边缘客户端。
- 通过应用层 OpenTelemetry 风格遥测（WorkBuddy 平台）测量，而非抓包；数据集于 2026-09-04 提取。
- 两级 IAT 模型：任务内（第一级）与跨任务汇聚（第二级），通过全方差公式关联。
- 两级均以对数正态分布拟合最佳；泊松模型被明确拒绝（汇聚级 KS 检验 p = 7.9×10⁻¹²³）。
- 汇聚对数方差拆分：约 83% 来自任务内，约 17% 来自跨任务异质性。
- 汇聚 IAT：p50 约 13.7 秒，p90 约 86.5 秒，p95 约 132.6 秒，p99 约 288 秒；变异系数 CV 约 1.974。
- 载荷呈上行主导的非对称性（上行中位数约为下行的 89 倍），与经典人类 Web 流量的下行主导模式相反。
- 据此为 6G 边缘客户端推导出基于 p99 的上行容量规划经验法则；作者明确说明这仅为规划性经验法则，而非经过验证的 RAN/物理层结论（单一平台、单条 5G 链路，未采集 RAN/物理层数据）。

## Why it matters / what's new (EN)
Most KB entries on "AI traffic over wireless networks" (edge-ai-networking bin) to date have been simulation-based or architectural-vision papers. This is a measured result: real telemetry from a live agent on a real 5G link, giving a concrete, falsifiable traffic model (log-normal, not Poisson) and a per-call measurement of uplink-dominant asymmetry (median uplink ≈89× downlink) — a reversal of the download-dominant assumption baked into most radio access network capacity planning.

## Why it matters / what's new (ZH)
迄今知识库中"无线网络上的 AI 流量"（edge-ai-networking 分类）条目大多基于仿真或架构愿景类论文。本文则是一个实测结果：基于真实 5G 链路上真实智能体的真实遥测数据，给出了具体、可证伪的流量模型（对数正态而非泊松），在单次调用层面实测了上行主导的非对称性（上行中位数约为下行的 89 倍）——这与大多数无线接入网容量规划中默认的下行主导假设正好相反。

## Images

None.
