---
id: 2026-12-02_arxiv-label-free-monitoring-wireless-foundation-model-channel-estimation-o-ran
date_published: 2026-11-29
date_found: 2026-12-02
type: academic-paper
technology: cellular
title_en: "Label-Free Performance Monitoring of Wireless Foundation Models: Error Estimation, Drift Detection, and Estimator Selection in O-RAN"
title_zh: "无线基础模型的无标签性能监测：O-RAN 中的误差估计、漂移检测与估计器选择"
url: "https://arxiv.org/abs/2611.40117"
source_quality: full
topics: [O-RAN, wireless foundation model, channel estimation, CUSUM, drift detection, DMRS]
topic_primary: cellular-ai
topics_secondary: [open-ran]
novelty_score: 3
---

## Summary (EN)

Darabi, Jalali (JuliaSpace), Erol-Kantarci (University of Ottawa) and Tabassum (York University) address a deployment problem for wireless physical-layer foundation models (WPFMs) used as channel estimators in O-RAN: their accuracy under changing conditions cannot be assessed without ground-truth channel state information. They develop a label-free monitoring framework in which selected DMRS pilots are held out, reconstructed by the WPFM, and compared with noisy least-squares observations; after correcting for observation noise this yields a CSI-free estimate of channel-estimation mean-squared error (MSE).

The paper characterises the bias and finite-sample concentration of this estimate, derives conditional pairwise statistics for comparing estimators, and bounds the gap between monitored and deployed error. These results support CUSUM drift detection and fallback to another estimator. The authors state explicitly that the selection guarantees concern held-out error, not deployed estimation error or block error rate (BLER). The setting is the uplink of a single cell with M receive antennas and single-layer UEs, with a masked-modelling pretrained backbone and optional low-rank adapters.

In 3GPP and ray-traced simulations, the detector met its false-alarm target in 113 of 135 cases with 100 calibration windows; tail-aware calibration raised this to 128 of 135 with the same 100 windows (135 of 135 with 200 windows). Fallback improved normalised MSE by 2.4-4.1 dB over a frozen WPFM, but MSE-based selection could yield much higher BLER than LMMSE estimation (0.33-0.39 against 0.16-0.17 on a switching schedule); a receiver-aware directional statistic lowered this to 0.19-0.20, still above LMMSE. Test-time training increased NMSE after 200 steps.

## Summary (ZH)

Darabi、Jalali（JuliaSpace）、Erol-Kantarci（渥太华大学）和 Tabassum（约克大学）研究了在 O-RAN 中用作信道估计器的无线物理层基础模型（WPFM）的一个部署问题：在没有真实信道状态信息（CSI）的情况下，无法评估其在条件变化下的精度。他们提出一种无标签监测框架：留出部分 DMRS 导频，由 WPFM 重构，并与带噪的最小二乘观测比较；校正观测噪声后得到不依赖 CSI 的信道估计均方误差（MSE）估计。

论文刻画了该估计的偏差和有限样本集中性，推导了比较估计器的条件成对统计量，并给出监测误差与部署误差之间差距的界。这些结果支持 CUSUM 漂移检测和回退到其他估计器。作者明确指出，选择保证针对的是留出误差，而不是部署中的估计误差或误块率（BLER）。设定为单小区上行、基站 M 根接收天线、单层 UE，骨干模型采用掩码建模预训练并可选低秩适配器。

在 3GPP 和射线追踪仿真中，检测器在 100 个标定窗口下于 135 个场景中的 113 个达到虚警目标；采用考虑尾部的标定后，在同样 100 个窗口下提高到 128 个（200 个窗口时为 135 个）。回退使归一化 MSE 比冻结的 WPFM 改善 2.4-4.1 dB，但基于 MSE 的选择可能产生比 LMMSE 估计高得多的 BLER（切换调度上为 0.33-0.39，对比 0.16-0.17）；考虑接收机的方向性统计量将其降到 0.19-0.20，仍高于 LMMSE。测试时训练在 200 步后使 NMSE 升高。

## Key technical points (EN)

- Error signal: hold-out pilot reconstruction compared with LS observations, noise-corrected; related to the hold-out principle of Noise2Self and cross-validation, with the contribution framed as its statistical characterisation and use for O-RAN selection, detection and adaptation decisions.
- Guarantees: bias and concentration bounds (Lemmas 1-3, Corollary 1), a monitored-to-deployed gap bound (Proposition 1), and a conditional Gaussian comparison of the alternative estimators.
- Drift is defined as a change in channel or noise statistics (abrupt, gradual or SNR) that increases estimation error, detected from the error rather than from the inputs.
- Caveats stated by the authors: MSE-based selection does not guarantee low BLER; test-time training did not help; the five runs share some channel realisations, and the results do not show that adaptation helps.
- Context: the paper cites 3GPP AI/ML lifecycle functions (monitoring, updating, fallback), dApps in the O-DU and agentic O-RAN fallback work as neighbouring approaches.

## Key technical points (ZH)

- 误差信号：留出导频的重构与 LS 观测比较并校正噪声；与 Noise2Self 和交叉验证的留出原则相关，论文将贡献表述为对其的统计刻画，以及用于 O-RAN 中的选择、检测和自适应决策。
- 保证：偏差与集中性界（引理 1-3、推论 1）、监测误差与部署误差之间差距的界（命题 1），以及备选估计器的条件高斯比较。
- 漂移被定义为信道或噪声统计量的变化（突变、渐变或 SNR 变化）并导致估计误差增大，通过误差而非输入来检测。
- 作者说明的局限：基于 MSE 的选择不保证低 BLER；测试时训练没有帮助；五次运行共享部分信道实现，结果并不表明自适应有益。
- 背景：论文引用了 3GPP 的 AI/ML 生命周期功能（监测、更新、回退）、O-DU 中的 dApp 以及智能体式 O-RAN 回退工作作为相邻方案。

## Why it matters / what's new (EN)

The paper states that earlier work shows learned radio functions can be monitored without ground-truth CSI, but did not characterise the bias and finite-sample uncertainty of pilot-based error monitoring, nor give statistical guarantees for estimator comparison and fallback; this work adds those and quantifies the monitored-to-deployed gap. Results are from 3GPP-style and ray-traced simulations only, and the authors' own BLER findings limit how far MSE-based selection can be trusted.

## Why it matters / what's new (ZH)

论文指出，先前工作表明学习式无线功能可以在没有真实 CSI 的情况下被监测，但没有刻画基于导频的误差监测的偏差和有限样本不确定性，也未给出估计器比较与回退的统计保证；本文补充了这些内容并量化了监测误差与部署误差之间的差距。结果仅来自 3GPP 风格和射线追踪仿真，且作者自己的 BLER 结果限制了基于 MSE 的选择可被信任的程度。

## Images

None.
