---
id: 2026-11-30_arxiv-comrsi-recursive-code-evolution-task-oriented-semantic-communication
date_published: 2026-10-21
date_found: 2026-11-30
technology: edge-ai
type: academic-paper
title_en: "Recursive Code Evolution for Task-Oriented Semantic Communications"
title_zh: "面向任务的语义通信的递归代码演化"
url: "https://arxiv.org/abs/2610.29641"
source_quality: full
topics: [task-oriented-semantic-communication, DeepJSCC, LLM-code-evolution, AWGN, Rayleigh-fading, Rician-fading, compute-placement, image-classification]
topic_primary: task-oriented-communication
topics_secondary: [compute-offloading]
novelty_score: 2
cover: "https://arxiv.org/html/2610.29641v2/fig2_comrsi_framework.png"
cover_kind: figure
---

## Summary (EN)

The paper (Yan Gong, Zheng Chu, Wei Koong Chai, Hari Mohan Pandey, Jingrui Hou, Miao Zhang, Yuanjian Li and Pei Xiao; Gong, Chai and Pandey at Bournemouth University, co-authors at University of Nottingham Ningbo China, Wuhan University, Chongqing Jiaotong University, Xi'an Jiaotong-Liverpool University and University of Surrey; arXiv cs.IT, v1 21 October 2026, v2 29 October 2026) starts from the observation that for image classification the design question in task-oriented semantic communication is where semantic processing should occur and which representation should cross the channel. Encoder depth, the transmitter-receiver split, representation dimension, channel adaptation and the training objective jointly set an accuracy-rate-compute trade-off, yet the communication program is normally fixed before training.

Link: simulated wireless channel (AWGN, Rayleigh fading, Rician fading). The proposed ComRSI lets a fixed large-language-model agent recursively edit the program (semantic encoder, transmitter and receiver channel adapters, task decoder, loss, training-SNR policy), while the physical channel model, power normalisation, metrics and resource constraints are protected from the agent. Candidates are trained from scratch, a child is accepted only if its public score improves by a prescribed margin and passes a paired image-bootstrap check, and hidden test images and channel conditions are evaluated only after the search. The public score combines accuracy, channel uses per image and forward FLOPs.

In the ten-generation CIFAR-100 lineage, eight accepted revisions give an attention-pooled code with 74.3% hidden-test accuracy over AWGN at 32 complex symbols per image, against 67.2% at 256 symbols for the initial design. The paper also reports improved fading-channel accuracy, transfer to Tiny-ImageNet after retraining, and a repeat study of ten searches per method in which the advantage over a memoryless agent is supported by a rank test while the difference from a history-equipped agent is statistically inconclusive.

## Summary (ZH)

论文（作者 Yan Gong、Zheng Chu、Wei Koong Chai、Hari Mohan Pandey、Jingrui Hou、Miao Zhang、Yuanjian Li、Pei Xiao；Gong、Chai、Pandey 来自英国 Bournemouth University，其余作者来自宁波诺丁汉大学、武汉大学、重庆交通大学、西交利物浦大学与萨里大学；arXiv cs.IT，v1 2026 年 10 月 21 日，v2 10 月 29 日）的出发点是：对图像分类而言，面向任务的语义通信的设计问题在于语义处理应在何处进行、哪种表示应穿过信道。编码器深度、收发划分、表示维度、信道适配和训练目标共同决定精度-速率-计算的折中，而通信程序通常在训练前就已固定。

所经链路：仿真的无线信道（AWGN、瑞利衰落、莱斯衰落）。所提 ComRSI 让固定的大语言模型智能体递归地修改程序（语义编码器、发送端与接收端信道适配器、任务解码器、损失函数、训练信噪比策略），而物理信道模型、功率归一化、评测指标和资源约束不允许智能体修改。候选程序从头训练，仅当其公开得分提升超过规定幅度并通过成对图像自助法检验时才被接受，隐藏测试图像和信道条件在搜索结束后才评估。公开得分综合了精度、每幅图像的信道使用数和前向 FLOPs。

在十代 CIFAR-100 谱系中，八次被接受的修改得到一个注意力池化编码，在 AWGN 下每幅图像 32 个复符号时隐藏测试精度为 74.3%，而初始设计在 256 个符号时为 67.2%。论文还报告衰落信道精度提升、重训后可迁移到 Tiny-ImageNet，以及每种方法十次搜索的重复实验：相对无记忆智能体的优势有秩检验支持，而相对带历史智能体的差异在统计上不确定。

## Key technical points (EN)

- Compute placement is an outcome of the search: the initial design uses 1.227 M transmitter and 2.406 M receiver parameters (0.390 and 0.304 GFLOPs per image); the final design uses 5.203 M and 0.086 M parameters, with 1.145 GFLOPs at the transmitter and 0.17 MFLOPs at the receiver, i.e. semantic processing concentrates at the transmitter next to a 32-symbol code.
- Tiny-ImageNet transfer: the CIFAR-100 program reaches fresh-seed public score 0.615 and 58.1% hidden-test AWGN accuracy at 32 symbols, and 47.1% under Rayleigh fading in the paper's evaluation condition.
- Repeat study, mean final search scores 0.7587 (recursive, with code inheritance), 0.7376 and 0.7089 for the two non-recursive agent variants; mean accepted revisions per search 6.0, 5.0 and 2.1.
- The authors note a 64-symbol ancestor is more robust at low SNR, i.e. the compact code trades robustness for rate.
- All evidence is simulated channels on image classification; nothing is measured over a real radio.

## Key technical points (ZH)

- 计算位置是搜索的结果：初始设计发送端 1.227 M、接收端 2.406 M 参数（每幅图像 0.390 与 0.304 GFLOPs）；最终设计为 5.203 M 与 0.086 M 参数，发送端 1.145 GFLOPs、接收端 0.17 MFLOPs，即语义处理集中到发送端，配合 32 符号的编码。
- Tiny-ImageNet 迁移：CIFAR-100 上得到的程序在 32 个符号下新种子公开得分 0.615，隐藏测试 AWGN 精度 58.1%，在论文的评测条件下瑞利衰落精度为 47.1%。
- 重复实验中，最终搜索得分均值为 0.7587（递归、带代码继承）、0.7376 与 0.7089（两种非递归智能体变体）；每次搜索被接受的修改均值为 6.0、5.0 和 2.1。
- 作者指出 64 符号的祖先设计在低信噪比下更稳健，即紧凑编码以稳健性换取速率。
- 全部证据来自图像分类上的仿真信道；没有任何真实射频测量。

## Why it matters / what's new (EN)

The link is a simulated channel, but it is part of the objective: channel uses per image and total forward FLOPs per image are scored, and parameter count and FLOPs are capped; where the computation ends up (transmitter versus receiver) is not a scored term but an outcome of the search, which the paper reports as a remaining compute-placement trade-off. The contribution is the search procedure; the authors state that the study "does not establish attention pooling as a new primitive", and the advantage over a history-equipped agent is not established at ten searches per method.

## Why it matters / what's new (ZH)

链路为仿真信道，但它属于目标函数的一部分：每幅图像的信道使用数与总前向 FLOPs 被计分，参数量与 FLOPs 设有上限；计算最终落在发送端还是接收端并非计分项，而是搜索的结果，论文将其列为尚存的计算放置权衡。其贡献在于搜索流程；作者明确表示该研究“并未确立注意力池化为一种新的基本构件”，且在每种方法十次搜索的规模下，相对带历史智能体的优势尚未确立。
