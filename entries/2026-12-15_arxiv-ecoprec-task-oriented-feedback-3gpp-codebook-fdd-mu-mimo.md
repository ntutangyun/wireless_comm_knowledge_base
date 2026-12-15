---
id: 2026-12-15_arxiv-ecoprec-task-oriented-feedback-3gpp-codebook-fdd-mu-mimo
date_published: 2026-12-08
date_found: 2026-12-15
technology: cellular
type: academic-paper
title_en: "Task-Oriented Feedback and 3GPP Codebook-Based Precoding for FDD Multi-User MIMO"
title_zh: "面向 FDD 多用户 MIMO 的任务导向反馈与 3GPP 码本预编码"
url: "https://arxiv.org/abs/2612.12550"
source_quality: full
topics: [FDD MIMO, CSI feedback, 3GPP Type I codebook, 3GPP Type II codebook, CSI-RS, finite scalar quantization, Transformer, precoding]
topic_primary: cellular-massive-mimo
topics_secondary: [5g-nr, cellular-ai]
novelty_score: 3
---

## Summary (EN)

This paper (arXiv 2612.12550, submitted 8 Dec 2026 to an IEEE journal; authors at NYU Abu Dhabi) targets FDD multi-user MIMO downlink, where the base station learns the channel only from downlink CSI-RS and finite-rate UE feedback. Instead of reconstructing each UE's channel at the base station, it optimises the feedback directly for the precoding decision that follows.

The framework, called eCoPrec (end-to-end codebook-based precoding), jointly learns three things under a downlink sum-rate objective: the CSI-RS matrix (a trainable layer), a feedback policy that each UE runs independently on its own noisy CSI-RS observation, and a BS precoding policy. Each UE maps its observation to a finite-bit report with a shared neural encoder followed by finite scalar quantization (FSQ), with the payload sized to the feedback-bit budget of a 3GPP Type I or Type II PMI configuration. The reports are not required to encode a standard PMI. A Transformer at the BS maps all UEs' reports to codebook indices and transmit powers, so the final data precoding directions are constrained to the Type I or Type II codebook. Differentiable surrogates handle the scalar quantization at the UE and the indicator selection at the BS.

The authors compare against learning-based baselines that use codebook-based CSI feedback or limited feedback for BS-side channel reconstruction, followed by continuous-domain ZF/RZF precoding, under the same CSI-RS length and feedback-bit budget. They report that eCoPrec outperforms these baselines, that the sum-rate gain grows with the number of served UEs and as the CSI-RS length decreases, and that it approaches codebook-based CSI feedback with perfect downlink CSI at the UEs. Evaluation is by numerical simulation, with sweeps over the number of UEs, BS antennas, SNR, CSI-RS length and number of channel paths.

## Summary (ZH)

本文（arXiv 2612.12550，2026 年 12 月 8 日提交至 IEEE 期刊；作者来自纽约大学阿布扎比分校）针对 FDD 多用户 MIMO 下行：基站只能通过下行 CSI-RS 和有限速率的 UE 反馈获知信道。论文不在基站侧重建每个 UE 的信道，而是直接针对随后的预编码决策优化反馈。

该框架称为 eCoPrec（端到端码本预编码），在下行和速率目标下联合学习三部分：CSI-RS 矩阵（可训练层）、每个 UE 对自身带噪 CSI-RS 观测独立执行的反馈策略，以及基站预编码策略。每个 UE 通过共享神经网络编码器加有限标量量化（FSQ）将观测映射为有限比特报告，其负载与 3GPP Type I 或 Type II PMI 配置的反馈比特预算一致，报告不要求编码标准 PMI。基站侧的 Transformer 将所有 UE 的报告映射为码本索引和发射功率，因此最终数据预编码方向被限制在 Type I 或 Type II 码本内。UE 侧标量量化与基站侧指示符选择使用可微代理处理。

作者在相同 CSI-RS 长度和反馈比特预算下，与采用码本式 CSI 反馈或有限反馈并在基站重建信道、再做连续域 ZF/RZF 预编码的学习型基线比较。结果称 eCoPrec 优于这些基线，和速率增益随服务 UE 数增加及 CSI-RS 长度缩短而增大，并可逼近 UE 具备完美下行 CSI 的码本式 CSI 反馈。评估为数值仿真，扫描了 UE 数、基站天线数、SNR、CSI-RS 长度和信道路径数。

## Key technical points (EN)

- Problem: FDD multi-user downlink with CSI-RS acquisition and finite-rate feedback, final precoding directions constrained to 3GPP Type I or Type II codebooks.
- Joint design: trainable CSI-RS matrix, shared UE neural encoder plus FSQ, Transformer BS policy outputting codebook indices and transmit powers.
- Feedback payload matches the Type I/II PMI bit budget but does not have to encode a standard PMI or the individual UE channels.
- Training: end to end on sum rate, with differentiable surrogates for scalar quantization and indicator selection.
- Reported results: outperforms learning-based baselines at equal CSI-RS overhead and feedback payload; gain grows with more UEs and shorter CSI-RS; approaches codebook feedback with perfect downlink CSI.

## Key technical points (ZH)

- 问题：FDD 多用户下行，采用 CSI-RS 获取与有限速率反馈，最终预编码方向受限于 3GPP Type I 或 Type II 码本。
- 联合设计：可训练 CSI-RS 矩阵、共享的 UE 神经编码器加 FSQ、输出码本索引与发射功率的 Transformer 基站策略。
- 反馈负载与 Type I/II PMI 比特预算一致，但不必编码标准 PMI 或各 UE 的信道。
- 训练：以和速率为目标端到端训练，标量量化与指示符选择采用可微代理。
- 报告结果：在相同 CSI-RS 开销与反馈负载下优于学习型基线；UE 越多、CSI-RS 越短增益越大；逼近具备完美下行 CSI 的码本反馈。

## Why it matters / what's new (EN)

The KB already holds CSI-feedback compression work (for example 2026-08-23, "Learnware for CSI Feedback: Scene-specific Small Models Can Do Big"); this paper instead keeps the standardised Type I/II codebook structure for the final precoder and learns what the UEs report, so the result is stated relative to the 3GPP codebook feedback budgets. The evidence is simulation only, and the baselines are the authors' own learning-based implementations, not deployed 3GPP procedures.

## Why it matters / what's new (ZH)

知识库已有 CSI 反馈压缩类工作（例如 2026-08-23 的 “Learnware for CSI Feedback: Scene-specific Small Models Can Do Big”）；本文则保留标准化的 Type I/II 码本结构作为最终预编码约束，并学习 UE 应上报的内容，因此结果以 3GPP 码本反馈比特预算为参照。证据仅来自仿真，基线是作者自己实现的学习型方案，而非实际部署的 3GPP 流程。

## Images

None.
