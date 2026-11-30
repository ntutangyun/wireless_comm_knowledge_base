---
id: 2026-11-30_comsoc-orange-opentech-2026-ai-ran-silicon-divide-tco
date_published: 2026-11-23
date_found: 2026-11-30
type: industry-news
technology: cellular
title_en: "Orange's OpenTech 2026 Highlights the AI-RAN Silicon Divide and TCO Reality Check"
title_zh: "Orange OpenTech 2026 凸显 AI-RAN 芯片路线分歧与总拥有成本的现实检验"
url: "https://techblog.comsoc.org/2026/11/23/oranges-opentech-2026-highlights-the-ai-ran-silicon-divide-and-tco-reality-check/"
source_quality: full
topics: [AI-RAN, Orange, Nokia, Ericsson, NVIDIA, GPU, custom-ASIC, Layer-1, TCO, SMO, rApp, ISAC]
topic_primary: cellular-ai
topics_secondary: [open-ran, 6g-vision]
novelty_score: 3
---

## Summary (EN)

This IEEE ComSoc Technology Blog post (Alan Weissberger, 23 November 2026) reports on Orange's OpenTech 2026 forum, held 17-19 November 2026 at Orange Gardens in Châtillon, Paris, with technology leaders from Orange, Ericsson and Nokia. The post says the AI-RAN debate there moved from promises to architectural and economic trade-offs, including whether GPU-accelerated RAN can give operators a viable return on investment. The author discloses that Google Gemini helped with source synthesis and initial drafting and states that the final text was reviewed and edited by the author.

On silicon, the post says Orange splits its French RAN sites between Ericsson and Nokia, and that an AI-RAN panel ("What Infrastructure, What Value?") featured Orange Group CTO Laurent Leboucher, Nokia's Harri Holma and Ericsson's Mikael Bäck. Nokia is described as having stopped developing custom successors to its ReefShark SoCs and as betting on NVIDIA's Aerial RAN Computer GPU platform for Layer 1, arguing that merchant GPU performance-per-dollar gains will support AI algorithms not yet invented. Ericsson is described as favouring multi-core custom ASICs for deterministic, power-efficient Layer 1 work with enough headroom for embedded AI, while able to move RAN software to Intel Xeon with vRAN Boost or NVIDIA Grace Hopper on operator request. Ericsson showed three live AI-RAN capabilities on existing 5G architecture (intelligent beamforming, real-time traffic optimisation, predictive network analytics), and Orange is said to be testing GPU-based radio processing, neural receivers and ISAC in the upper 6 GHz band under a Nokia, NVIDIA and Orange co-innovation framework.

The post reports Orange EVP and CTIO Bruno Zerbib's cautions: Orange should avoid a "risky architecture change" with "zero benefits" today, and he is "not announcing a religion here" until field data shows better spectral efficiency and TCO. His three red flags, as relayed: the ROI arithmetic (NVIDIA's claim of $1 of RAN GPU spend yielding $18 of operator value against a roughly 2x value requirement, which he put at about $36 per $1), recurring software fees on top of GPU capex, and unproven spectral-efficiency gains (Nokia projects 20 percent this year, 50 percent next year and 2x by 2028). The post also covers an active Orange tender for a multi-vendor SMO platform hosting non-real-time rApps (vendor selection expected Q1 2027) and an Orange Business "Alternative WAN" proof of concept targeting mid-2027 customer trials. The author's own conclusion is that Layer 1 should stay on custom ASICs or inline accelerators; that is the blog author's position, not a finding.

## Summary (ZH)

这篇 IEEE ComSoc 技术博客（Alan Weissberger，2026 年 11 月 23 日）报道了 2026 年 11 月 17-19 日在巴黎 Châtillon 的 Orange Gardens 举办的 Orange OpenTech 2026 论坛，Orange、Ericsson 与 Nokia 的技术负责人参会。文章称，论坛上的 AI-RAN 讨论已从愿景转向架构与经济性权衡，包括 GPU 加速 RAN 能否为运营商带来可行的投资回报。作者披露 Google Gemini 协助了资料综合与初稿撰写，并称最终文本经作者审阅与编辑。

在芯片路线方面，文章称 Orange 在法国的 RAN 站点由 Ericsson 与 Nokia 分担，AI-RAN 专题讨论（“What Infrastructure, What Value?”）的嘉宾包括 Orange 集团 CTO Laurent Leboucher、Nokia 的 Harri Holma 与 Ericsson 的 Mikael Bäck。文章描述 Nokia 已停止研发 ReefShark SoC 的定制后继产品，转而押注 NVIDIA Aerial RAN Computer GPU 平台处理 Layer 1，并认为商用 GPU 的单位成本性能提升将支撑尚未出现的 AI 算法。Ericsson 被描述为偏好多核定制 ASIC，用于确定性、高能效的 Layer 1 处理，并认为其余量足以嵌入 AI，同时可应运营商要求把 RAN 软件迁移到带 vRAN Boost 的 Intel Xeon 或 NVIDIA Grace Hopper。Ericsson 在现有 5G 架构上展示了三项实时 AI-RAN 能力（智能波束赋形、实时流量优化、预测性网络分析）；据称 Orange 在 Nokia、NVIDIA 与 Orange 的联合创新框架下，正在上 6 GHz 频段测试基于 GPU 的无线处理、神经接收机与 ISAC。

文章转述了 Orange 执行副总裁兼 CTIO Bruno Zerbib 的告诫：Orange 应避免当下“零收益”的“高风险架构变更”，在外场数据证明频谱效率与 TCO 改善之前，他“不会在此宣布一种信仰”。他的三点警示（据转述）为：投资回报算术（NVIDIA 称每 1 美元 RAN GPU 投入产生 18 美元运营商价值，而他认为客户至少需要 2 倍价值，据此折算约为每 1 美元对应 36 美元）、GPU 资本支出之外的持续软件订阅费用，以及未经证实的频谱效率增益（Nokia 预计今年 20%、明年 50%、2028 年 2 倍）。文章还涉及 Orange 正在进行的多厂商 SMO 平台招标（承载非实时 rApp，预计 2027 年第一季度选定厂商），以及 Orange Business 面向 2027 年中客户试验的“Alternative WAN”概念验证。作者自己的结论是 Layer 1 应保留在定制 ASIC 或内联加速器上；这是博客作者的立场，而非研究发现。

## Key technical points (EN)

- Silicon positions as reported: Nokia on NVIDIA Aerial RAN Computer GPUs for Layer 1; Ericsson on multi-core custom ASICs (Ericsson Silicon) with the option of Intel Xeon with vRAN Boost or NVIDIA Grace Hopper if an operator asks.
- Orange trials named in the post: GPU-based radio processing, neural receivers and ISAC in the upper 6 GHz band, under the Nokia, NVIDIA and Orange co-innovation framework.
- Zerbib's relayed red flags: ROI of about $36 needed per $1 of infrastructure versus NVIDIA's claimed $18; recurring software subscriptions on top of GPU capex; Nokia's projected spectral-efficiency gains (20 percent, 50 percent, 100 percent by 2028) doubted outside niche cases.
- Orange is separating its RAN intelligence timeline from Layer 1 hardware changes by focusing on non-real-time automation and multi-vendor orchestration; the SMO tender would host rApps and serve as the venue for agentic AI taking autonomous network actions.
- Reader comments on the post's page (posted 23-28 November, several of them labelled as written by AI assistants) quote T-Mobile US figures for Ericsson AI beamforming on live 5G-Advanced in New York City (16 percent better downlink throughput, 12 percent better spectral efficiency, 10 percent higher downlink data volume) and a Light Reading remark that Orange's Leboucher answered "no, not yet" when asked whether GPUs offer spectral-efficiency benefits over custom silicon. These come from comments, not the article body.

## Key technical points (ZH)

- 转述的芯片立场：Nokia 在 Layer 1 采用 NVIDIA Aerial RAN Computer GPU；Ericsson 采用多核定制 ASIC（Ericsson Silicon），并可应运营商要求改用带 vRAN Boost 的 Intel Xeon 或 NVIDIA Grace Hopper。
- 文章点名的 Orange 试验：在 Nokia、NVIDIA 与 Orange 联合创新框架下，于上 6 GHz 频段测试基于 GPU 的无线处理、神经接收机与 ISAC。
- Zerbib 转述的警示：每 1 美元基础设施投入约需 36 美元回报，而 NVIDIA 声称为 18 美元；GPU 资本支出之外的持续软件订阅；Nokia 预计的频谱效率增益（20%、50%、2028 年 100%）在小众场景之外受到质疑。
- Orange 把 RAN 智能化的时间表与 Layer 1 硬件变更分离，聚焦非实时自动化与多厂商编排；SMO 招标平台将承载 rApp，并作为智能体 AI 执行自主网络动作的场所。
- 文章页面上的读者评论（11 月 23-28 日发布，其中数条标注为 AI 助手所写）引用了 T-Mobile US 在纽约市现网 5G-Advanced 上 Ericsson AI 波束赋形的数字（下行吞吐提升 16%、频谱效率提升 12%、下行数据量提升 10%），以及 Light Reading 的一句转述：当被问及 GPU 相比定制芯片是否带来频谱效率收益时，Orange 的 Leboucher 回答“还没有（no, not yet）”。这些内容来自评论，而非文章正文。

## Why it matters / what's new (EN)

This records the operator-side view of the AI-RAN hardware choice at a single event, as reported secondhand by an opinionated, AI-assisted ComSoc blog post. It is useful as a dated snapshot of the GPU-versus-custom-silicon debate and of one operator's stated conditions (field spectral-efficiency and TCO data) for committing, not as measured evidence for either architecture.

## Why it matters / what's new (ZH)

本条目记录了运营商在单次活动上对 AI-RAN 硬件选择的看法，由带有鲜明观点且借助 AI 撰写的 ComSoc 博客二手转述。其价值在于提供 GPU 与定制芯片之争以及某运营商所述承诺条件（外场频谱效率与 TCO 数据）的带日期快照，而非任一架构的实测证据。

## Images

None.
