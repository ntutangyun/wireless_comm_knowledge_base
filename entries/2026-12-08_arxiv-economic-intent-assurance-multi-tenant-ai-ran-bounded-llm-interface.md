---
id: 2026-12-08_arxiv-economic-intent-assurance-multi-tenant-ai-ran-bounded-llm-interface
date_published: 2026-12-03
date_found: 2026-12-08
type: academic-paper
technology: cellular
title_en: "Economic Intent Assurance for Multi-Tenant AI-RAN: A Bounded LLM Interface with Assurance-Gap Orchestration"
title_zh: "多租户 AI-RAN 的经济意图保障：有界 LLM 接口与保障缺口编排"
url: "https://arxiv.org/abs/2612.06565"
source_quality: full
topics: [AI-RAN, intent-based networking, LLM, multi-tenancy, residual compute, assurance gap, revenue, RAN carve-out, deadline scheduling]
topic_primary: cellular-ai
topics_secondary: [open-ran, mec]
novelty_score: 3
---

## Summary (EN)

The paper (Ziru Chen, Faquan Wang, Xing Hao and Lin X. Cai; Illinois Institute of Technology, Columbia University and Northwest University, Xi'an; arXiv cs.NI, submitted 3 Dec 2026, accepted by IEEE Globecom 2026) considers a shared AI-RAN accelerator pool whose capacity left over after time-critical RAN processing can serve revenue-generating AI requests from tenants. The question is how an operator's qualitative business intent, for example protecting premium tenants or preserving basic access under congestion, can become enforceable tenant policies without giving a language model authority over radio protection or numerical control.

The framework separates three roles. A large language model only extracts a bounded qualitative economic profile (one of four objectives plus qualitative levels). An operator-defined mapping and validator turns the profile into numerical tenant assurance targets for three tenant classes (Bronze, Silver, Gold) and rejects invalid profiles. An online assurance-gap executor then ranks active AI requests by a score combining assurance pressure (the gap between observed fulfilment and target), economic value per unit of work and deadline urgency, and allocates only the residual capacity left after a hard RAN carve-out. The authors state every allocation preserves the carve-out by construction.

Evaluation is synthetic. On 80 held-out synthetic English intents (from a curated set of 100, with 20 for calibration) free-form and schema-constrained extraction reach 92.50% and 91.25% full-profile accuracy against 23.75% for a frozen rule parser; schema constraints gave no observed accuracy improvement. In 280 paired runtime simulations (10 paired seeds, comparing Equal Share, earliest-deadline-first, Revenue Greedy and the proposed executor) raising the Bronze target from 0.2 to 0.8 raises Bronze fulfilment from 0.5790 to 0.6177 (+3.865 percentage points) while normalised revenue falls by 3.481% and complete-window joint policy satisfaction falls from 0.6444 to 0.0253. A 70-run ablation without the assurance factor attributes up to 3.927 points of Bronze gain and a 3.559% revenue loss to it, with a joint-attainment effect that depends on operating condition. All 280 runs record zero RAN-protection violations.

## Summary (ZH)

论文（Ziru Chen、Faquan Wang、Xing Hao 和 Lin X. Cai；伊利诺伊理工学院、哥伦比亚大学和西北大学（西安）；arXiv cs.NI，2026 年 12 月 3 日提交，已被 IEEE Globecom 2026 接收）考虑一个共享的 AI-RAN 加速器资源池：在满足时间关键的 RAN 处理之后剩余的容量可用于服务租户的创收型 AI 请求。问题在于，运营商的定性业务意图（例如保护高等级租户，或在拥塞时保障基本接入）如何转化为可执行的租户策略，同时不赋予语言模型对无线保护或数值控制的权力。

该框架把三种角色分开。大语言模型只提取有界的定性经济画像（四种目标之一加定性等级）。运营商定义的映射与校验器把画像转换为三个租户等级（Bronze、Silver、Gold）的数值保障目标，并拒绝无效画像。在线的保障缺口执行器再按一个得分对活跃 AI 请求排序，该得分综合保障压力（已观测满足率与目标之间的差距）、单位工作量的经济价值和截止期紧迫度，并且只在硬性 RAN 预留之后的剩余容量内分配。作者表示，所有分配按构造均保留 RAN 预留。

评估为合成数据。在 80 条留出的合成英文意图上（来自 100 条人工整理的意图，其中 20 条用于校准），自由格式和模式约束提取的完整画像准确率分别为 92.50% 和 91.25%，冻结规则解析器为 23.75%；模式约束未观察到准确率提升。在 280 次配对运行时仿真中（10 个配对随机种子，比较 Equal Share、最早截止期优先、Revenue Greedy 和所提执行器），把 Bronze 目标从 0.2 提高到 0.8 使 Bronze 满足率从 0.5790 升到 0.6177（+3.865 个百分点），归一化收益下降 3.481%，完整窗口的联合策略满足率从 0.6444 降到 0.0253。去掉保障因子的 70 次运行消融把最多 3.927 个点的 Bronze 提升和 3.559% 的收益损失归因于该因子，其对联合达成率的影响取决于运行条件。全部 280 次运行均记录到零次 RAN 保护违规。

## Key technical points (EN)

- Three validity layers are distinguished: semantic validity (does the extracted objective match the operator's statement), policy validity (schema, ranges, conflicts and the immutable RAN boundary are checked before a profile is admitted) and runtime attainability (whether targets can be met under realised capacity and load). Passing the first two authorises execution but does not certify the third.
- The assurance factor is monotone in the observed deficit and bounded, so it acts as a priority multiplier rather than an admission or feasibility mechanism; a price-dominance proposition states that, at equal slack, with the tested price and target mapping, a Bronze request cannot outrank a Silver or Gold request.
- No scheduler dominates: Revenue Greedy earns the highest revenue; the proposed executor exceeds Equal Share in joint satisfaction in every tested load and policy condition but its advantage over earliest-deadline-first is not uniform.
- The LLM was requested as "gpt-5.6-terra" through a Codex subscription interface, which exposed neither a verifiable model snapshot nor temperature control; prompts were developed only on the calibration split.
- Stated limitations: the intent corpus is synthetic, author-curated and English-only; the simulator uses Poisson arrivals, one periodic capacity trace, three tenant labels, fixed four-slot deadlines, normalised prices and ten seeds; no operator trace, hardware latency, energy or deployment result is claimed; the validator checks admissibility, not feasibility, and no stochastic service-level guarantee is provided.

## Key technical points (ZH)

- 论文区分三层有效性：语义有效性（提取的目标是否符合运营商的表述）、策略有效性（画像被接纳前检查模式、取值范围、冲突和不可变的 RAN 边界）以及运行时可达性（在实际容量和负载下目标能否达成）。通过前两层只是授权执行，并不证明第三层成立。
- 保障因子随已观测缺口单调且有界，因此起到优先级乘数的作用，而不是准入或可行性机制；价格主导命题指出，在松弛度相等且采用所测试的价格和目标映射时，Bronze 请求无法排在 Silver 或 Gold 请求之前。
- 没有任何调度器占优：Revenue Greedy 收益最高；所提执行器在每个测试的负载和策略条件下联合满足率都高于 Equal Share，但相对最早截止期优先的优势并不一致。
- LLM 通过 Codex 订阅接口以“gpt-5.6-terra”请求，该接口既不提供可验证的模型快照，也不提供温度控制；提示词仅在校准集上开发。
- 论文说明的局限：意图语料为合成、作者人工整理且仅为英文；仿真器采用泊松到达、一条周期性容量轨迹、三个租户标签、固定四时隙截止期、归一化价格和十个随机种子；未声称任何运营商轨迹、硬件时延、能耗或部署结果；校验器检查的是可接纳性而非可行性，也不提供随机服务级别保证。

## Why it matters / what's new (EN)

The paper's stated gap is the missing link between bounded economic-language interpretation, deterministic tenant targets, hard RAN protection and request-level evidence of the resulting revenue-assurance tradeoff in shared AI-RAN compute. Its own conclusion is a measurable tradeoff rather than a guarantee: tightening the Bronze target moves completions toward the lower-price class at a revenue cost, and the authors explicitly do not claim optimal revenue or guaranteed service-level fulfilment. All evidence is from a stylised simulator and a synthetic intent set with a single LLM interface, so it says nothing about real operator language, traffic or hardware.

## Why it matters / what's new (ZH)

论文所述的空白，是在共享 AI-RAN 算力中缺少一条把有界的经济语言解释、确定性的租户目标、硬性 RAN 保护以及由此产生的收益-保障权衡的请求级证据联系起来的环节。其自身结论是一种可度量的权衡而非保证：收紧 Bronze 目标会以收益为代价把完成量转向低价等级，作者明确表示不声称收益最优或服务级别必然达成。全部证据来自程式化的仿真器和合成意图集以及单一的 LLM 接口，因此不能说明真实的运营商语言、业务或硬件情况。

## Images

None.
