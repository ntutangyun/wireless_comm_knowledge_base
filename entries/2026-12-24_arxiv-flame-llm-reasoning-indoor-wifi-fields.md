---
id: 2026-12-24_arxiv-flame-llm-reasoning-indoor-wifi-fields
date_published: 2026-12-18
date_found: 2026-12-24
type: academic-paper
technology: wifi
title_en: "FLaME: Grounding Large Language Models for Embodied Reasoning of Spatial Processes"
title_zh: "FLaME：让大语言模型基于空间过程做具身推理（以室内 Wi-Fi 信号场为例）"
url: "https://arxiv.org/abs/2612.31692"
source_quality: full
topics: [Wi-Fi, RSSI, radio-map, LLM, robotics, counterfactual-reasoning]
topic_primary: ai-for-wifi
topics_secondary: [agentic-wifi, sensing-csi]
novelty_score: 3
cover: "https://arxiv.org/html/2612.31692v1/Introduction.png"
cover_kind: figure
---

## Summary (EN)
Sai Krishna Ghanta and Ramviyas Parasuraman (University of Georgia; the arXiv comment says accepted at AAAI 2027) study how a language model can reason about a continuous physical field that a robot only samples at points, using static indoor Wi-Fi signal strength as the test domain. Typical questions include what would happen if a router were moved to another room.

FLaME combines a semantic scene graph with a Gaussian-process estimate of the field and its uncertainty, encodes both into hierarchical spatial tokens for the LLM, and uses a separate intervention-conditioned counterfactual model to predict the field after an edit. The LLM can also choose which room the robot should visit next before answering. The authors release a simulator, FLaME-Sim, with ground-truth question-answer pairs.

In simulation, the Llama 70B variant scores 75.7 (0-100, graded by a GPT-4 judge) against 55.8 for the strongest baseline, a 19.9-point gap; on counterfactual questions it scores 74.2, 45.9 points above the strongest fine-tuned baseline. In physical trials with a TurtleBot2e in a 22 m x 11 m laboratory with nine rooms and three Wi-Fi sources (180 episodes per system), the overall score is 71.1 against 45.1 for a fine-tuned Llama 70B with patch tokens.

## Summary (ZH)
佐治亚大学的 Sai Krishna Ghanta 与 Ramviyas Parasuraman（arXiv 备注称论文已被 AAAI 2027 接收）研究大语言模型如何对机器人只能逐点采样的连续物理场进行推理，并以静态室内 Wi-Fi 信号强度作为测试域。典型问题例如：如果把路由器移到另一个房间会怎样。

FLaME 把语义场景图与信号场及其不确定性的高斯过程估计结合，编码为供 LLM 使用的层次化空间 token，并用单独的干预条件反事实模型预测改动后的场。回答之前，LLM 还可选择机器人下一步去哪个房间采样。作者同时发布带标准问答对的仿真器 FLaME-Sim。

仿真中，Llama 70B 版本得分 75.7（0–100 分，由 GPT-4 评审打分），最强基线为 55.8，相差 19.9 分；反事实问题得分 74.2，比最强的微调基线高 45.9 分。实物实验使用 TurtleBot2e，场地为含九个房间、三个 Wi-Fi 源的 22 m x 11 m 实验室（每个系统 180 个回合），总分 71.1，而使用块状 token 的微调 Llama 70B 为 45.1。

## Key technical points (EN)
- RMSE in reconstructing the Gaussian-process posterior mean is 1.41 dB versus 1.89 dB for the unordered baseline; counterfactual fields average 2.22 dB versus 3.26 dB with uniform patches; real-world reconstruction is 1.51 +/- 0.2 dB against the measured ground truth.
- At a matched budget of 118 tokens, hierarchical supports score 75.7 against 66.4 for a flat variant.
- Per-action latency rises by 11.0 % for factual and 18.2 % for counterfactual questions, and the context averages 7,990 tokens against 1,986 for the patch-token baseline.
- The judge's scores are reported to have a Spearman correlation of 0.81 with human ratings on 1,100 responses.
- Scope: static 2D signal-strength fields; CSI is not used.

## Key technical points (ZH)
- 重建高斯过程后验均值的 RMSE 为 1.41 dB（无序基线 1.89 dB）；反事实场平均 2.22 dB（均匀分块 3.26 dB）；实物场景相对实测真值的重建误差为 1.51 +/- 0.2 dB。
- 在相同的 118 个 token 预算下，层次化支撑得分 75.7，扁平版本为 66.4。
- 事实类与反事实类问题的单步时延分别增加 11.0% 和 18.2%；上下文平均 7,990 token，块状 token 基线为 1,986。
- 据报告，评审模型打分与人工评分在 1,100 条回答上的 Spearman 相关系数为 0.81。
- 范围：静态二维信号强度场，未使用 CSI。

## Why it matters / what's new (EN)
It shows an LLM agent answering coverage and what-if questions from sparse Wi-Fi RSSI measurements plus scene context, with active measurement. The evidence covers static fields, a single laboratory for the physical tests, and LLM-judged scoring.

## Why it matters / what's new (ZH)
它展示了 LLM 智能体如何依据稀疏的 Wi-Fi RSSI 测量与场景信息回答覆盖与“如果……会怎样”类问题，并主动补测。证据限于静态场、单一实验室的实物测试以及由 LLM 评审的打分。

## Images
![FLaME overview | FLaME 框架概览](https://arxiv.org/html/2612.31692v1/Introduction.png)
![Simulated indoor Wi-Fi environments from FLaME-Sim | FLaME-Sim 生成的室内 Wi-Fi 仿真环境](https://arxiv.org/html/2612.31692v1/FLaME-Sim.png)
