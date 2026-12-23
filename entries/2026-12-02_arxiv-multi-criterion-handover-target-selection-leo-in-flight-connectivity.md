---
id: 2026-12-02_arxiv-multi-criterion-handover-target-selection-leo-in-flight-connectivity
date_published: 2026-11-29
date_found: 2026-12-02
type: academic-paper
technology: satellite
title_en: "Multi-Criterion Target Selection for Handover in LEO In-Flight Connectivity Networks"
title_zh: "面向低轨机载宽带连接网络切换的多准则目标选择"
url: "https://arxiv.org/abs/2611.40155"
source_quality: full
topics: [handover, in-flight connectivity, LEO, NTN, target selection, hysteresis, Monte Carlo]
topic_primary: leo-constellations
topics_secondary: [sat-direct-device]
novelty_score: 3
cover: "https://arxiv.org/html/2611.40155v1/Figures/system_model.png"
cover_kind: figure
---

## Summary (EN)

Victor Monzon Baeza (UNIR) and Rafael Arellano Garcia (UOC) propose a terminal-local handover rule for aeronautical in-flight connectivity (IFC) over LEO constellations. The terminal scores every visible satellite with a cost that combines five normalised terms: SNR, elevation, latency, spectral efficiency and an anticipatory term that decays exponentially with the candidate's residual visibility time. A handover is executed only when the best candidate's cost improves on the serving satellite's by more than a hysteresis margin, which suppresses ping-pong. The residual visibility time is estimated on board, either by propagating broadcast two-line elements or, without ephemeris, by short-horizon extrapolation of the observed elevation track, so no network-side coordination is needed.

The comparison is a Monte Carlo simulation over a synthetic constellation (trapezoidal elevation passes, free-space LoS link, a fixed per-handover penalty), against a reactive threshold baseline modelled on 3GPP NTN measurement-based handover and against an event-A3 trigger with time-to-trigger (A3+TTT). The paper stresses that coverage outage is purely geometric and identical for all schemes.

## Summary (ZH)

Victor Monzon Baeza（UNIR）和 Rafael Arellano Garcia（UOC）为低轨星座上的机载宽带连接（IFC）提出一种终端本地的切换规则。终端用一个由五个归一化项组成的代价函数为每颗可见卫星打分：信噪比、仰角、时延、频谱效率，以及随候选卫星剩余可见时间呈指数衰减的前瞻项。仅当最佳候选的代价相对服务卫星的改善超过一个滞回门限时才执行切换，以抑制乒乓切换。剩余可见时间由机上估计：或者利用广播的两行轨道根数（TLE）外推，或者在无星历时对观测到的仰角轨迹做短时外推，因此无需网络侧协调。

对比采用蒙特卡洛仿真，基于合成星座（梯形仰角过境、自由空间视距链路、固定的单次切换惩罚），基线为参照 3GPP NTN 基于测量的切换所建模的反应式门限方案，以及带触发时间（TTT）的 A3 事件触发。论文强调覆盖中断完全由几何决定，对所有方案相同。

## Key technical points (EN)

- Reported result: at identical coverage outage and the same number of handovers, mean spectral efficiency improves by up to 4.2% and latency falls by up to 3.1% versus the reactive baseline, significant at 95% confidence across the scenarios (nominal, higher handover penalty of 3 s, stochastic SNR).
- Ablation: removing the anticipatory term, the multi-criterion cost (SNR-only) or the hysteresis leaves the spectral-efficiency gain essentially unchanged; the authors attribute the gain to continuously selecting the best candidate rather than any single component. The components govern stability: under stochastic SNR, removing hysteresis or the multi-criterion cost inflates the handover count, and without hysteresis a single realisation saw up to 23 handovers.
- Against the stronger A3+TTT trigger the proposed scheme matches spectral efficiency, but A3+TTT reacts to noise and raises the handover count; the proposed rule keeps it at the baseline level. A visibility-aware reactive heuristic barely improves on the baseline.
- Stated limitations: the link model omits fading, ITU-R P.618 gaseous and rain attenuation and elevation-dependent noise temperature, so the spectral-efficiency and latency margins are read as an upper envelope; integration with a calibrated NGSO channel and 3GPP NTN conditional-handover signalling is described as ongoing. A fourth, high-elevation regime delimits where the anticipatory term helps.

## Key technical points (ZH)

- 报告结果：在覆盖中断相同、切换次数相同的条件下，相比反应式基线，平均频谱效率最多提升 4.2%，时延最多降低 3.1%，在各场景（标称、3 s 较高切换惩罚、随机信噪比）下 95% 置信度显著。
- 消融：去掉前瞻项、多准则代价（仅用信噪比）或滞回，频谱效率增益基本不变；作者将增益归因于持续选择最佳候选，而非任一单独组件。这些组件主要决定稳定性：在随机信噪比下，去掉滞回或多准则代价会推高切换次数，无滞回时单次实现中切换多达 23 次。
- 相对更强的 A3+TTT 触发，本方案频谱效率相当，但 A3+TTT 对噪声敏感、切换次数增加；本规则将切换次数保持在基线水平。具备可见时间感知的反应式启发式几乎不优于基线。
- 论文自述的局限：链路模型未包含衰落、ITU-R P.618 的气体与雨衰以及随仰角变化的噪声温度，故频谱效率与时延裕度应视为上界；与校准后的 NGSO 信道及 3GPP NTN 条件切换信令的结合被描述为进行中的工作。第四种高仰角场景界定了前瞻项有效的适用边界。

## Why it matters / what's new (EN)

Within the KB this adds an aeronautical-terminal view to the LEO handover entries, such as the PPO handover policy in [2026-11-16_arxiv-topology-aware-handover-ppo-leo-service-continuity](2026-11-16_arxiv-topology-aware-handover-ppo-leo-service-continuity.md) and the proactive LoS-skyline handover in [2026-08-04_arxiv-leo-los-skyline-proactive-handover](2026-08-04_arxiv-leo-los-skyline-proactive-handover.md): the rule is closed-form and terminal-local rather than learned or network-side. The authors state that, to their knowledge, no such scheme for a moving aircraft exists in the open literature (their claim). Results are from a synthetic-geometry simulation, not a flight trial.

## Why it matters / what's new (ZH)

在 KB 内，本文为低轨切换相关条目补充了航空终端的视角（例如 2026-11-16 的 PPO 切换策略和 2026-08-04 的 LoS 天际线主动切换）：规则为闭式、终端本地，而非学习型或网络侧方案。作者称据其所知，开放文献中尚无针对移动飞机的此类方案（作者自述）。结果来自合成几何仿真，而非飞行试验。

## Images

None.
