---
id: 2026-12-16_arxiv-prisma-anomaly-detection-llm-root-cause-open-ran
date_published: 2026-12-12
date_found: 2026-12-16
technology: cellular
type: academic-paper
title_en: "PRISMA: Multivariate Anomaly Detection and Root-Cause Diagnosis for Open RAN"
title_zh: "PRISMA：面向 Open RAN 的多变量异常检测与根因诊断"
url: "https://arxiv.org/abs/2612.20180"
source_quality: full
topics: [O-RAN, anomaly detection, root cause analysis, LLM, time-series foundation model, telemetry, srsRAN, Open5GS, explainability]
topic_primary: open-ran
topics_secondary: [cellular-ai]
novelty_score: 4
cover: "https://arxiv.org/html/2612.20180v1/images/motivation_results/motivation_results.png"
cover_kind: figure
---

## Summary (EN)

This paper (arXiv 2612.20180, submitted 12 Dec 2026, accepted at IEEE INFOCOM 2027) presents PRISMA, a framework that links real-time anomaly detection in an O-RAN to an explainable root-cause report. The authors first compare a general-purpose LLM (Gemma-3) with a time-series foundation model (MOMENT) on RAN telemetry. In their Fig. 1 comparison the LLM needs 1.40 s per inference against 0.009 s for the time-series model, 20.9 GB of GPU memory against 1.4 GB, and 85% GPU utilization against 30%; the time-series model returns only an anomaly score with no explanation. They conclude that each model is asked to do a job it was not designed for and split the task into stages.

PRISMA has three components. A lightweight time-series encoder runs continuously at the edge for detection. Telemetry-pruning mechanisms then localize the anomaly across spatial (which KPIs) and temporal (which intervals) dimensions, using a merged attention and occlusion signal over temporal patches. Finally the attributed telemetry is given as structured context to an off-the-shelf cloud-hosted LLM, which writes a root-cause report without domain-specific fine-tuning. Only attributed evidence, not raw telemetry, goes over the backhaul, and the cloud stages run only after an anomaly is flagged.

The authors implement PRISMA on an O-RAN testbed (srsRAN RAN and UE, Open5GS core, O-RAN Software Community RIC, FDD band n7, 10 MHz, 2680 MHz downlink) and evaluate on public datasets and real anomalies. They report 0.98 F1 for detection, at least 0.92 F1 on unseen wireless environments, grounded root-cause reports and low computational cost, and release the annotated testbed dataset.

## Summary (ZH)

本文（arXiv 2612.20180，2026 年 12 月 12 日提交，已被 IEEE INFOCOM 2027 接收）提出 PRISMA，将 O-RAN 中的实时异常检测与可解释的根因报告衔接起来。作者首先在 RAN 遥测数据上比较了通用大语言模型（Gemma-3）与时间序列基础模型（MOMENT）。在其图 1 的对比中，LLM 单次推理耗时 1.40 s，时间序列模型为 0.009 s；GPU 显存 20.9 GB 对 1.4 GB；GPU 利用率 85% 对 30%；时间序列模型只输出异常分数而没有解释。作者据此认为每种模型都被要求承担并非为其设计的任务，因此把任务拆分为多个阶段。

PRISMA 包含三个部分。轻量级时间序列编码器在边缘持续运行以做检测；随后遥测剪枝机制利用时间片上合并的注意力与遮挡信号，在空间（哪些 KPI）和时间（哪些区间）维度上定位异常；最后将带归因的遥测作为结构化上下文交给现成的云端 LLM，在无需领域微调的情况下生成根因报告。回传链路上只传输带归因的证据而非原始遥测，云端阶段仅在异常被标记后运行。

作者在 O-RAN 测试床上实现了 PRISMA（srsRAN 的 RAN 与 UE、Open5GS 核心网、O-RAN 软件社区 RIC，FDD n7 频段、10 MHz、下行 2680 MHz），并在公开数据集和真实异常上评估。作者报告检测 F1 为 0.98，在未见过的无线环境中 F1 不低于 0.92，根因报告有证据依据且计算开销低，并发布了带标注的测试床数据集。

## Key technical points (EN)

- Problem framing: the authors argue that in RAN incidents the hard part is attributing a cause (what, where, when), not detecting that a failure exists.
- Decomposition: edge detection with a lightweight time-series encoder; spatial and temporal telemetry pruning; cloud LLM explanation grounded only in the attributed evidence ("numerically faithful" reports).
- Backbone-agnostic: the LLM is off-the-shelf and not fine-tuned; evidence selection is done upstream of the language model.
- Motivating comparison (their Fig. 1): Gemma-3 versus MOMENT at 1.40 s vs 0.009 s per inference, 20.9 GB vs 1.4 GB GPU memory, 85% vs 30% GPU utilization.
- Testbed: srsRAN, Open5GS, OSC RIC, FDD n7, 10 MHz, 15 kHz SCS, a GPU server with four NVIDIA RTX A6000 GPUs, two 10 GbE links for fronthaul and backhaul.
- Results quoted from the abstract: 0.98 F1 detection; at least 0.92 F1 on unseen environments.
- Stated limits: proof-of-concept single testbed; future work covers large-scale multi-cell deployments, a broader range of production faults and causal analysis beyond symptom-level attribution.

## Key technical points (ZH)

- 问题设定：作者认为 RAN 故障中困难之处在于归因（是什么、在哪里、何时），而非检测故障是否存在。
- 任务拆分：边缘端用轻量时间序列编码器检测；空间与时间维度的遥测剪枝；云端 LLM 仅基于带归因证据生成解释（"数值忠实"的报告）。
- 与骨干模型无关：LLM 为现成模型、未经微调；证据选择在语言模型之前完成。
- 动机对比（其图 1）：Gemma-3 与 MOMENT 单次推理 1.40 s 对 0.009 s，GPU 显存 20.9 GB 对 1.4 GB，GPU 利用率 85% 对 30%。
- 测试床：srsRAN、Open5GS、OSC RIC，FDD n7，10 MHz，15 kHz 子载波间隔，一台配有四块 NVIDIA RTX A6000 GPU 的 GPU 服务器，前传与回传各用一条 10 GbE 链路。
- 摘要中的结果：检测 F1 为 0.98；在未见环境中 F1 不低于 0.92。
- 作者声明的局限：概念验证、单一测试床；后续工作包括大规模多小区部署、更广泛的生产故障，以及超越症状级归因的因果分析。

## Why it matters / what's new (EN)

The paper's contribution is the chaining of detection, evidence localization and LLM explanation so that the language model only sees attributed telemetry, which the authors argue avoids the cost and hallucination problems they measured when an LLM reads raw telemetry. The F1 results come from public datasets plus a small proof-of-concept testbed, and the authors state that production-scale, multi-cell validation is still to come.

## Why it matters / what's new (ZH)

本文的贡献在于把检测、证据定位和 LLM 解释串联起来，使语言模型只看到带归因的遥测数据；作者认为这避免了他们实测到的 LLM 直接读取原始遥测时的成本与幻觉问题。F1 结果来自公开数据集和小规模概念验证测试床，作者说明生产规模的多小区验证仍待完成。

## Images

None.
