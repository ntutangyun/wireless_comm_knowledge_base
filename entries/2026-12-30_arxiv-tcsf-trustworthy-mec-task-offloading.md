---
id: 2026-12-30_arxiv-tcsf-trustworthy-mec-task-offloading
date_published: 2026-12-28
date_found: 2026-12-30
type: academic-paper
technology: edge-ai
title_en: "Trustworthy Task Offloading Under Partial Observability via Task-Conditioned Service-Suitability Feedback"
title_zh: "部分可观测下基于任务条件化服务适配度反馈的可信任务卸载（仿真抽象上行链路）"
url: "https://arxiv.org/abs/2612.44100"
source_quality: full
topics: [MEC, task-offloading, MAPPO, trust]
topic_primary: compute-offloading
topics_secondary: [edge-orchestration]
novelty_score: 2
cover: "https://arxiv.org/html/2612.44100v1/figure1_TCSF_Information_Order.png"
cover_kind: figure
---

## Summary (EN)
Peng Zhang, Minghui Min, Shiyin Li (China University of Mining and Technology) and Xianbin Wang (Western University) study how terminals in mobile edge computing (MEC) choose an edge server and an offloading ratio when they cannot see the servers' current service conditions or the other terminals' decisions (arXiv, 28 Dec 2026). The link is a simulated wireless uplink: a Shannon-rate abstraction with orthogonal uplinks, so there is no radio interference between terminals and no specific radio standard.

A trusted cloud evaluator turns the current task profile and earlier verified service records into a per-server suitability score and a support confidence, called task-conditioned service-suitability feedback (TCSF). Suitability weighs service continuity, execution fidelity and behavioral honesty according to the task; confidence reflects how well the task maps to reference profiles and how sufficient and fresh the evidence is.

The terminals run CTP-MAPPO, a recurrent multi-agent PPO policy that decides whether to offload, to which server and how much. TCSF adjusts server selection within a bound, and a training-only action critic provides counterfactual credit. All results are from simulation with 4 terminals and 5 servers in the main setup.

## Summary (ZH)
Peng Zhang、Minghui Min、Shiyin Li（中国矿业大学）与 Xianbin Wang（西安大略大学）研究移动边缘计算（MEC）中的终端在看不到服务器当前服务状况、也看不到其他终端决策时，如何选择边缘服务器与卸载比例（arXiv，2026 年 12 月 28 日）。链路为仿真的无线上行：采用香农速率抽象与正交上行，终端之间没有无线干扰，也不对应具体的无线制式。

可信的云端评估器根据当前任务画像和此前经过验证的服务记录，给出每台服务器的适配度分数与支撑置信度，称为任务条件化服务适配度反馈（TCSF）。适配度按任务对服务连续性、执行保真度和行为诚实度加权；置信度反映任务与参考画像的匹配质量，以及证据的充分性与新鲜度。

终端运行 CTP-MAPPO，一种带循环结构的多智能体 PPO 策略，决定是否卸载、卸载到哪台服务器以及卸载多少。TCSF 在限定幅度内调整服务器选择，仅训练时使用的动作评论家提供反事实信用分配。所有结果来自仿真，主要设置为 4 个终端、5 台服务器。

## Key technical points (EN)
- Link and compute model: uplink rate from the Shannon formula with 1 MHz bandwidth and 0.2 W transmit power; finite server capacity is shared proportionally among offloaded tasks; offloading ratios from 0.1 to 1.0.
- Task conditioning raises the mean cross-server Spearman rank correlation from 0.2393 (equal-weight global scoring) to 0.4978, and top-server agreement from 35.34% to 56.01%.
- After 200 training episodes, counterfactual credit gives a held-out aggregate cost of 0.2966 against 0.8181 without it (63.7% lower).
- Against a TOVEC-adapted baseline, the baseline reaches higher realized suitability at all tested semantic-contrast levels; CTP-MAPPO has lower cost point estimates at low and medium contrast but not at high contrast.
- From 4 terminals / 5 servers to 16 / 10, actor time grows from 1.18 to 1.47 ms and TCSF generation from 3.18 to 28.19 ms (CPU medians, not end-to-end latency).

## Key technical points (ZH)
- 链路与计算模型：上行速率按香农公式计算，带宽 1 MHz、发射功率 0.2 W；有限的服务器算力在卸载任务之间按比例共享；卸载比例取 0.1 至 1.0。
- 任务条件化把跨服务器 Spearman 秩相关均值从 0.2393（等权全局打分）提高到 0.4978，首选服务器一致率从 35.34% 提高到 56.01%。
- 训练 200 个回合后，带反事实信用的留出集总成本为 0.2966，不带时为 0.8181（低 63.7%）。
- 与改造版 TOVEC 基线相比，基线在所有测试的语义对比度下实际适配度更高；CTP-MAPPO 在低、中对比度下成本点估计更低，高对比度下则不然。
- 规模从 4 终端 / 5 服务器增至 16 / 10 时，策略推理时间由 1.18 ms 增至 1.47 ms，TCSF 生成时间由 3.18 ms 增至 28.19 ms（CPU 中位数，非端到端时延）。

## Why it matters / what's new (EN)
The paper keeps the suitability score and the amount of evidence behind it as two separate signals to the terminal. The authors state that the results show different service-cost operating points and not universal superiority. The wireless side is a rate model only.

## Why it matters / what's new (ZH)
论文把适配度分数与其背后的证据支撑作为两个独立信号提供给终端。作者表示，结果呈现的是不同的服务—成本工作点，而不是全面占优。无线侧仅为速率模型。

## Images
![System model and information timing for TCSF-guided partial offloading | TCSF 引导的部分卸载系统模型与信息时序](https://arxiv.org/html/2612.44100v1/figure1_TCSF_Information_Order.png)
![Guidance-configuration and counterfactual-credit comparisons | 引导配置与反事实信用对比](https://arxiv.org/html/2612.44100v1/figure4_control_mechanism_analysis_NEW.png)
