---
id: 2026-12-10_arxiv-benchmarking-llm-maturity-o-ran-knowledge-interpretation-control
date_published: 2026-12-08
date_found: 2026-12-10
technology: cellular
type: academic-paper
title_en: "Benchmarking the Maturity of Large Language Models for O-RAN: Knowledge, Network-State Interpretation, and Intent-Driven Control with Simulator-Verified Scoring"
title_zh: "面向 O-RAN 的大语言模型成熟度基准测试：知识、网络状态解读与仿真验证的意图驱动控制"
url: "https://arxiv.org/abs/2612.12787"
source_quality: full
topics: [LLM, O-RAN, Near-RT-RIC, benchmark, ns-3, 5G-LENA, intent-based-networking]
topic_primary: cellular-ai
topics_secondary: [open-ran]
novelty_score: 3
---

## Summary (EN)

Adhyadesh Dahal and co-authors present a three-level benchmark testing whether large language models can go beyond answering O-RAN domain questions to interpret simulated network-state measurements and propose configuration changes whose effect is actually verified by re-simulation, rather than scored only against a reference answer. Level 0 (L0) is a 450-question multiple-choice knowledge test drawn from ORAN-Bench-13K. Level 1 (L1) gives per-UE measurement reports (RSRP, RSRQ, SINR, MCS, BLER, throughput, packet loss, jitter) generated with ns-3.48's 5G-LENA module across 2-3 gNBs serving a URLLC slice (28 GHz) and an eMBB slice (28.2 GHz), and asks the model to classify each report as normal, congestion, coverage, interference or slice_imbalance (600 balanced items, 120 per class). Level 2 (L2) gives a measurement report, the current configuration, an operator intent (URLLC delay reduction, eMBB delivery improvement, or SINR-coverage) and a protection constraint on the protected slice(s) (no more than a 5-percentage-point drop in a protected slice's delivered share versus no action; for the SINR-coverage intent both slices are protected); the model proposes changes to power offsets, carrier bandwidth, numerology or scheduler, and each valid proposal is re-simulated to score success. The 240-task L2 set was built by rejecting environments that already satisfy the intent and testing an oracle of 49-55 candidate configurations per task, so the oracle reflects a finite search rather than proven global optimality.

Local open-weight models (run via llama.cpp, temperature 0, Q4_K_M quantization) performed best on pure knowledge (L0: Qwen2.5-7B-ORANSight at 76.44% accuracy, 13 of 19 local configurations above 60%) but domain fine-tuning did not reliably help — after Holm correction, no adapted model significantly beat its paired base model, and several fine-tunes performed significantly worse. Performance fell sharply moving to interpretation and control: the best local L1 model (Phi-4 14B) reached only 48.3% balanced accuracy on the 600-item set, with none of the 18 local configurations correctly identifying a single interference case, while a simple KPI-only depth-4 decision-tree reference reached 98.83% balanced accuracy — evidence the authors read as pointing to LLM extraction/reasoning, not weak KPI signal, as the bottleneck. On L2, the best local model (Qwen2.5-7B) achieved 40.0% intent success (96/240) against an 11.9% expected success rate for a uniformly random feasible-search candidate; Phi-4 14B, despite leading L1, had a 50.8% invalid-proposal rate on L2. Separately run frontier models (not directly comparable, different harness) reached 76.8-97.2% on L1 and up to 81.3% on L2. Robustness checks found that switching inference backend (Metal→CPU) changed 11.2-14.2% of L1 answers, and prompt paraphrasing alone changed up to 45% of L1 answers and up to 73% of L2 proposals for some models — the authors say closely ranked models should therefore be read cautiously, and the paper also states limitations (simplified propagation with no shadowing, short 0.5s measurement window, simulator-proxy rather than live E2SM-KPM fields).

## Summary (ZH)

Adhyadesh Dahal 及合作者提出了一套三级基准测试，用以检验大语言模型是否能超越回答 O-RAN 领域知识问题，进一步解读仿真网络状态测量数据并提出配置变更建议，且该建议的实际效果通过重新仿真来验证，而不仅仅依据参考答案评分。第 0 级（L0）是取自 ORAN-Bench-13K 的 450 道多选知识测试题。第 1 级（L1）提供由 ns-3.48 的 5G-LENA 模块生成的逐 UE 测量报告（RSRP、RSRQ、SINR、MCS、BLER、吞吐量、丢包率、抖动），场景为 2-3 个 gNB 服务于一个 URLLC 切片（28 GHz）和一个 eMBB 切片（28.2 GHz），要求模型将每份报告分类为正常、拥塞、覆盖、干扰或切片失衡（600 个均衡样本，每类 120 个）。第 2 级（L2）提供测量报告、当前配置、运营商意图（降低 URLLC 时延、提升 eMBB 投递率或 SINR 覆盖）以及对受保护切片的保护约束（受保护切片的投递份额相对不采取行动下降不超过 5 个百分点；SINR 覆盖意图下两个切片均受保护）；模型需提出功率偏移、载波带宽、子载波间隔或调度器方面的变更建议，每条有效建议都会被重新仿真以评分成功与否。240 个任务构成的 L2 测试集通过剔除已满足意图的环境、并对每个任务测试 49-55 个候选配置构成的裁判集来构建，因此该裁判集反映的是有限搜索而非经证明的全局最优。

本地开源权重模型（通过 llama.cpp 运行，温度为 0，Q4_K_M 量化）在纯知识测试上表现最佳（L0：Qwen2.5-7B-ORANSight 准确率 76.44%，19 个本地配置中有 13 个超过 60%），但领域微调并未带来可靠的提升——经 Holm 校正后，没有任何微调模型显著优于其对应的基础模型，部分微调模型表现反而显著更差。进入解读和控制阶段后，性能大幅下降：最佳本地 L1 模型（Phi-4 14B）在 600 项数据集上仅达到 48.3% 的平衡准确率，18 个本地配置中没有一个能正确识别出任何一个干扰案例，而一个仅使用 KPI 的简单深度为 4 的决策树参考方法却达到 98.83% 的平衡准确率——作者认为这表明瓶颈在于 LLM 的信息提取与推理能力，而非 KPI 信号本身较弱。在 L2 上，最佳本地模型（Qwen2.5-7B）实现 40.0% 的意图成功率（96/240），而均匀随机选取可行候选方案的预期成功率仅为 11.9%；尽管 Phi-4 14B 在 L1 上领先，但其在 L2 上的无效建议率高达 50.8%。单独运行的前沿模型（因使用不同工具链，不可直接与本地模型比较）在 L1 上达到 76.8%-97.2%，在 L2 上最高达 81.3%。鲁棒性检查发现，切换推理后端（Metal 转 CPU）会改变 11.2%-14.2% 的 L1 答案，而仅改变提示词的措辞（同义改写）就会使部分模型多达 45% 的 L1 答案和 73% 的 L2 建议发生变化——作者据此指出排名接近的模型应谨慎解读，论文还说明了简化的传播模型（无阴影衰落）、仅 0.5 秒的测量窗口、以及使用仿真代理字段而非真实 E2SM-KPM 消息等局限。

## Key technical points (EN)

- Three-level benchmark with simulator-verified L2 scoring: proposals are re-simulated and judged on measured outcome plus a no-harm guard for the protected slice, not just reference-answer matching.
- L0 (knowledge, 450 ORAN-Bench-13K questions): best local model 76.44%; domain fine-tuning did not significantly help after multiple-comparison correction.
- L1 (network-state interpretation, 600 items, 5 classes): best local model only 48.3% balanced accuracy, none correctly flagged interference; a depth-4 KPI-only decision tree reaches 98.83%.
- L2 (intent-driven control, 240 tasks, oracle of 49-55 candidates/task): best local model 40.0% intent success vs 11.9% for random feasible choice; top L1 model had a 50.8% invalid-proposal rate on L2.
- Robustness: backend switch (Metal→CPU) flips 11.2-14.2% of L1 answers; prompt paraphrasing alone flips up to 45% of L1 answers / 73% of L2 proposals for some models.
- Simulator built on ns-3.48 + 5G-LENA, 3GPP UMi street-canyon propagation with shadowing disabled and ideal beamforming — explicitly flagged by the authors as a realism limitation.

## Key technical points (ZH)

- 三级基准测试，L2 采用仿真验证评分：建议经重新仿真后依据实测效果及对受保护切片的"无损"约束判定成功，而非仅匹配参考答案。
- L0（知识测试，450 道 ORAN-Bench-13K 题目）：最佳本地模型准确率 76.44%；经多重比较校正后领域微调未带来显著提升。
- L1（网络状态解读，600 个样本，5 个类别）：最佳本地模型平衡准确率仅 48.3%，无一正确识别干扰案例；仅用 KPI 的深度为 4 决策树达到 98.83%。
- L2（意图驱动控制，240 个任务，每任务 49-55 个裁判候选方案）：最佳本地模型意图成功率 40.0%，随机可行选择的预期成功率为 11.9%；L1 表现最好的模型在 L2 上无效建议率达 50.8%。
- 鲁棒性：切换推理后端（Metal 转 CPU）会改变 11.2%-14.2% 的 L1 答案；仅改写提示词就会使部分模型多达 45% 的 L1 答案、73% 的 L2 建议发生变化。
- 仿真基于 ns-3.48 + 5G-LENA，采用关闭阴影衰落、理想波束成形的 3GPP 城市微蜂窝街道峡谷传播模型——作者明确指出这是真实性方面的局限。

## Why it matters / what's new (EN)

Existing telecom LLM benchmarks mostly score answers against references; this paper's distinguishing move is making the control-level score depend on a re-simulated, measured outcome plus an explicit no-harm guard for the protected slice, which lets the benchmark show how performance falls as the task moves from knowledge to interpretation to control (best local model: L0 76.44%, L1 48.3%, L2 40.0%). It adds a concrete, outcome-scored cellular-ai benchmark to this KB.

## Why it matters / what's new (ZH)

现有电信 LLM 基准大多依据参考答案评分；本文的关键区别在于让控制层面的评分依赖于重新仿真后的实测效果，并配合对受保护切片的明确"无损"约束，由此该基准可展示性能如何随任务从知识、解读到控制而下降（最佳本地模型：L0 76.44%，L1 48.3%，L2 40.0%）。它为本知识库补充了一个具体的、以实测效果评分的 cellular-ai 基准测试。
