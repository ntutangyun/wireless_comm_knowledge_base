---
id: 2026-12-30_arxiv-trojan-workers-layer-sharded-llm-inference
date_published: 2026-12-29
date_found: 2026-12-30
type: academic-paper
title_en: "Trojan workers in decentralized LLM inference: one untrusted layer holder can alter outputs while evading activation monitors (simulation)"
title_zh: "去中心化大模型推理中的木马节点：仅持有一层的不可信节点可在避开激活监测的同时改变输出（仿真）"
url: "https://arxiv.org/abs/2612.47153"
source_quality: full
topics: [distributed-inference, integrity, security, layer-sharding]
topic_primary: offload-security
topics_secondary: [distributed-inference]
technology: edge-ai
novelty_score: 3
cover: "assets/2026-12-30_arxiv-trojan-workers-layer-sharded-llm-inference/cover.png"
cover_kind: screenshot
---

## Summary (EN)
This single-author preprint asks whether one participant that hosts a single interior layer of a layer-sharded LLM can change what the whole swarm produces without being flagged. The author frames it from a defender's side: earlier work described a decentralized AI worm that pools compromised edge and IoT devices to run an open-weight model, and a defender could join that swarm as a honeypot worker to spoil the generated code.

The study is a single-process simulation of layer-sharded inference on Ministral-3-8B (4-bit) and Qwen3-4B (8-bit), with generated Python programs run as unit tests in an isolated sandbox. The coordinator runs four unsupervised anomaly detectors on layer outputs and recomputes a step when an alarm fires.

The author reports that random or norm-matched noise is detected almost perfectly, while edits kept within the range of normal activations bring per-token detection close to chance. Such edits changed generated programs on roughly half to over two-thirds of affected tasks and broke working solutions, but aggregate pass@1 stayed flat on these small models, because other failing outputs started to pass. The paper therefore claims monitor evasion with active output changes, not a demonstrated net loss of quality. It also notes that monitor-triggered recomputation can repair errors made by approximate parallel layer execution.

Claim level: simulation only, one author, not independently confirmed; no real network or device swarm was used.

## Summary (ZH)
这篇单作者预印本研究：在按层切分的大模型中，只承载一个中间层的参与节点，能否在不被标记的情况下改变整个集群的输出。作者从防守方角度设定问题：此前工作描述了一种去中心化 AI 蠕虫，它汇聚被攻陷的边缘与物联网设备来运行开源权重模型，防守方可以作为蜜罐节点加入集群，破坏其生成的代码。

研究是对分层推理的单进程仿真，模型为 Ministral-3-8B（4 比特）和 Qwen3-4B（8 比特），生成的 Python 程序在隔离沙箱中做单元测试。协调方对各层输出运行四种无监督异常检测器，报警时重新计算该步。

作者报告：随机或范数匹配的噪声几乎总能被检出，而限制在正常激活范围内的修改使逐 token 检测接近随机水平。这类修改在大约一半到三分之二以上的受影响任务上改变了生成程序，并破坏了原本可运行的解法，但在这些小模型上总体 pass@1 基本持平，因为另一些原本失败的输出变为通过。因此论文主张的是“能避开监测并实际改变输出”，而非已证明的整体质量下降。论文还指出，监测触发的重算反而可能修复近似并行层执行带来的错误。

结论级别：仅为仿真，单一作者，未经独立验证；未使用真实网络或设备集群。

## Key technical points (EN)
- Model and devices: 4B and 8B open-weight models; the devices are simulated in one process; there is no link model; all numbers are from simulation.
- The evaluation uses 324 coding tasks and, according to the paper, 10,992 sandboxed coding runs.
- Passive statistical checks on activations alone cannot rule out a dishonest layer holder, according to the author.
- Stated limits: two small dense models only, one dishonest worker at one layer; larger or mixture-of-experts models and several colluding workers were not tested.

## Key technical points (ZH)
- 模型与设备：4B 与 8B 开源权重模型；设备在单一进程内仿真；无链路模型；所有数据来自仿真。
- 评估使用 324 个编程任务，论文称共进行了 10,992 次沙箱代码运行。
- 作者认为，仅靠对激活值的被动统计检查无法排除不诚实的层持有者。
- 作者说明的局限：只测了两个小型稠密模型、单层单个不诚实节点；未测试更大模型、混合专家模型或多节点合谋。

## Why it matters / what's new (EN)
Sharding one model across several devices means trusting each device's intermediate results. This preprint gives a simulated case where common statistical checks on those results do not suffice to identify a tampering participant.

## Why it matters / what's new (ZH)
把一个模型切分到多台设备上，意味着要信任每台设备给出的中间结果。该预印本给出了一个仿真案例：对中间结果的常见统计检查不足以识别出篡改结果的参与者。

## Images
None.
