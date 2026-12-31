---
id: 2026-12-31_arxiv-sovra-sovereign-ai-6g
date_published: 2026-12-26
date_found: 2026-12-31
type: academic-paper
technology: cellular
title_en: "Sovereign AI for 6G Wireless Networks: Reference Architecture, Measurable Indicators, and Empirical Trade-offs"
title_zh: "面向 6G 无线网络的主权 AI：参考架构、可度量指标与实证权衡"
url: "https://arxiv.org/abs/2612.42581"
source_quality: full
topics: [O-RAN, 3GPP, NWDAF, AI-governance, energy-saving, 6G]
topic_primary: cellular-ai
topics_secondary: [open-ran, 6g-vision, cellular-security]
novelty_score: 3
cover: "https://arxiv.org/html/2612.42581v2/fig2_architecture.png"
cover_kind: figure
---

## Summary (EN)
Kapal Dev, Sunder Ali Khowaja and Joongheon Kim define AI sovereignty for an operator as the measurable ability to retain control, verify compliance and replace external AI dependencies without unacceptable performance degradation. Their reference architecture, SOVRA, adds six functions and two reference points to O-RAN and 3GPP systems while leaving existing functions and interfaces where the standards put them. Eleven indicators cover control, verifiability, substitutability and cost. The authors label them proposed, not standardised KPIs.

The case study uses Telecom Italia traffic from Milan (and Trento) split into three operator domains. A small domain with eight cells and one week of data forecasts cell load so that an rApp can switch off spare carriers. Across four test periods, isolation raises that domain's forecasting error by 14 to 32%, and importing a partner model recovers more than half of the loss without exporting raw data. In the main test, after the external forecasting service is withdrawn, the imported model saves 20.9% of carrier-hours, with 15.7% of switched-off hours overloaded (13.0% with the external service).

Five SOVRA functions were also run as services in front of two A1 simulators from the O-RAN Software Community. All 2,000 openly unauthorised requests were blocked at a median overhead of 3.4 ms per request, while two attack types got through: false forecasts sent with valid credentials and raw data mislabelled as models. The attested training step is design only, and the latency and energy overheads come from a queueing model with assumed parameters.

## Summary (ZH)
Kapal Dev、Sunder Ali Khowaja 与 Joongheon Kim 将运营商的 AI 主权定义为一种可度量的能力：保有控制权、核验合规性，并能在性能下降可接受的前提下替换外部 AI 依赖。其参考架构 SOVRA 在 O-RAN 与 3GPP 系统上增加六个功能和两个参考点，现有功能和接口仍按标准布置。十一项指标覆盖控制、可核验性、可替代性与代价；作者说明这些是建议指标，并非标准化 KPI。

案例研究把意大利电信在米兰（及特伦托）的话务数据划分为三个运营商域。一个只有八个小区、一周数据的小域预测小区负荷，供 rApp 关断备用载波。在四个测试时段中，孤立训练使该域预测误差上升 14% 至 32%；导入合作方模型可弥补一半以上损失，且原始数据不出域。主测试中，在外部预测服务撤出后，导入模型节省 20.9% 的载波小时，关断小时中有 15.7% 过载（使用外部服务时为 13.0%）。

SOVRA 的五个功能还以服务形式部署在 O-RAN 软件社区的两个 A1 模拟器之前。2,000 个明显未授权的请求全部被拦截，每请求中位开销 3.4 ms；但有两类攻击得逞：用有效凭证发送的虚假预测，以及被错标为模型的原始数据。经认证的训练步骤仅为设计，时延与能耗开销来自采用假设参数的排队模型。

## Key technical points (EN)
- Six added functions include a sovereignty policy engine, boundary gateway, model registry, digital twin, agent authority and audit function; new reference points SV1 and SV2.
- Indicator example: 0.57 of portability drills pass with dynamic 8-bit conversion and none with static 8-bit, against all 30 models in single precision.
- Poisoned updates: all 150 (10% to 70% poisoning strength) rejected by the twin replay in the import comparison, at the price of rejecting 7 of 30 clean updates.
- Modelled price of keeping inference in-domain: at most 2.6% more latency for a latency-minimising operator, 13.0 to 15.0% more energy for an energy-minimising one.
- Lowering the carrier switch-off limit from 0.30 to 0.25 of peak cuts overloads from 15.7% to 2.3% and savings from 20.9% to 13.3%.

## Key technical points (ZH)
- 新增六个功能包括主权策略引擎、边界网关、模型注册库、数字孪生、智能体授权与审计功能；新增参考点 SV1、SV2。
- 指标示例：动态 8 位转换下可移植性演练通过比例为 0.57，静态 8 位为 0，单精度下 30 个模型全部通过。
- 投毒更新：在导入对比中，150 个（投毒强度 10% 至 70%）全部被孪生回放拒绝，代价是 30 个正常更新中有 7 个被拒。
- 推理留在域内的模型化代价：以时延最小化为目标时时延至多增加 2.6%，以能耗最小化为目标时能耗增加 13.0% 至 15.0%。
- 将载波关断门限从峰值的 0.30 降到 0.25，过载比例从 15.7% 降到 2.3%，节省从 20.9% 降到 13.3%。

## Why it matters / what's new (EN)
The paper turns a policy term into counted quantities tied to O-RAN and 3GPP functions, and reports what they cost on one traffic data set. The limits are stated by the authors: the data come from one operator in 2013, the small domain has eight cells, and attestation, location and jurisdiction checks were not tested.

## Why it matters / what's new (ZH)
论文把一个政策概念落到可计数的量上，并与 O-RAN、3GPP 功能对应，还在一套话务数据上给出代价。作者自述的局限是：数据来自 2013 年的单一运营商，小域仅八个小区，认证、位置与司法辖区检查未经测试。

## Images
![SOVRA functions on top of the O-RAN and 3GPP architecture | SOVRA 在 O-RAN 与 3GPP 架构上的功能](https://arxiv.org/html/2612.42581v2/fig2_architecture.png)
![Case study: forecast error, supplier withdrawal and poisoned updates | 案例研究：预测误差、供应商撤出与投毒更新](https://arxiv.org/html/2612.42581v2/fig3_case_study.png)
