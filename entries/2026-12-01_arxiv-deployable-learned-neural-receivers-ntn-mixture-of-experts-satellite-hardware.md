---
id: 2026-12-01_arxiv-deployable-learned-neural-receivers-ntn-mixture-of-experts-satellite-hardware
date_published: 2026-11-27
date_found: 2026-12-01
type: academic-paper
technology: satellite
title_en: "Towards Deployable Learned Receivers for Non-Terrestrial Networks"
title_zh: "面向可部署的非地面网络学习型接收机"
url: "https://arxiv.org/abs/2611.37286"
source_quality: full
topics: [NTN, neural receiver, DeepRx, mixture-of-experts, knowledge distillation, pruning, quantization, onboard ML, 3GPP TR 38.811]
topic_primary: sat-ai
topics_secondary: [ntn]
novelty_score: 3
---

## Summary (EN)

A University of Bremen team (Tim Düe, Fayad Haddad, Dirk Wübben, Carsten Bockelmann, Armin Dekorsy), supported in part by BMFTR projects and an ESA contract, studies whether a learned physical-layer receiver can be deployed on a satellite. The paper uses a receiver inspired by the DeepRx architecture, trained and evaluated on the 3GPP TR 38.811 NTN channel models (generated with OpenNTN) for a SIMO OFDM uplink with an 8-antenna satellite receiver at 600 km and 3.5 GHz.

The authors report a cross-scenario mismatch: training and evaluating on the same channel does not necessarily give the best performance. To handle a satellite that serves heterogeneous channels, they investigate mixture-of-experts (MoE) architectures, characterise the performance-complexity trade-off through scaling, pruning and knowledge distillation, and synthesise a single expert for an existing satellite ML hardware platform. The authors state that the final on-hardware deployment is still ongoing, so the hardware figures come from the synthesised model file before deployment.

## Summary (ZH)

不来梅大学团队（Tim Düe、Fayad Haddad、Dirk Wübben、Carsten Bockelmann、Armin Dekorsy）在德国联邦研究部（BMFTR）项目和欧洲航天局（ESA）合同的部分资助下，研究学习型物理层接收机能否部署到卫星上。论文采用受 DeepRx 架构启发的接收机，在 3GPP TR 38.811 NTN 信道模型（由 OpenNTN 生成）上训练和评估，场景为 SIMO OFDM 上行，卫星配备 8 根接收天线，轨道高度 600 km，载频 3.5 GHz。

作者报告了跨场景失配现象：在同一信道上训练和评估并不一定得到最佳性能。为应对卫星需同时服务异构信道的问题，作者研究了专家混合（MoE）架构，通过模型缩放、剪枝和知识蒸馏刻画性能与复杂度的权衡，并将单个专家综合到一个现有的卫星机器学习硬件平台上。作者说明最终的板上部署仍在进行，因此硬件数据取自部署前综合出的模型文件。

## Key technical points (EN)

- Setup: LDPC code rate 526/1024, 4QAM, 128 subcarriers x 12 symbols, 15 kHz subcarrier spacing, elevation angle 70 degrees (other angles reported as consistent). Twelve channels are defined from four scenarios (DUR, SUR, URB, and ALL, which samples one of the three uniformly per transmission) x three LoS conditions (NLoS, LoS, regular); one expert is trained per channel (4 residual blocks, 128 convolutional channels, 17.4 MB in FP32).
- Mismatch finding: the best experts are always those trained on NLoS conditions, and on the ALL-R channel a model trained directly on that channel is outperformed by mismatched experts; the SUR-N expert is noted as an outlier and as a strong single baseline (about 0.5 dB from the oracle upper bound).
- MoE: four models (selective and aggregating, 3 or 12 experts). The selective models perform best, about 0.25 dB from both the SUR-N expert and the oracle, with near-identical results for 3 and 12 experts; the aggregating models underperform despite executing all their experts per inference. Selective-3 stores about 52.3 MB but executes about 17.5 MB per inference.
- Scaling: varying residual blocks {2,4,6,8,11} and convolutional channels {16...256} shows diminishing returns; distillation (4-block/64-channel student) beats an equal-size model trained normally; pruning degrades performance along the trend line.
- Hardware: a single expert is synthesised for the HPDPU-AI platform (AMD DPU, shared 4 GB DDR4). INT8, mixed and FP16 post-training quantisation cut file size by about 75%, 70% and 50%, with startup setup of 387, 382 and 450 ms and 0.01 ms inference latency in all cases; up to 20 calibration frames matched the FP32 baseline.

## Key technical points (ZH)

- 设置：LDPC 码率 526/1024，4QAM，128 个子载波 x 12 个符号，子载波间隔 15 kHz，仰角 70 度（其他仰角的结果据报一致）。由四类场景（DUR、SUR、URB 以及每次传输均匀抽取其一的 ALL）x 三种 LoS 条件（NLoS、LoS、常规）共定义 12 个信道；每个信道训练一个专家（4 个残差块、128 个卷积通道，FP32 下 17.4 MB）。
- 失配发现：最佳专家始终是在 NLoS 条件下训练的；在 ALL-R 信道上，直接在该信道训练的模型被失配专家超越；SUR-N 专家是异常值，同时也是很强的单模型基线（距预言上界约 0.5 dB）。
- MoE：四种模型（选择式与聚合式，3 或 12 个专家）。选择式表现最好，与 SUR-N 专家及预言上界均相差约 0.25 dB，3 与 12 个专家的结果几乎一致；聚合式模型尽管每次推理都运行全部专家，表现仍较差。Selective-3 存储约 52.3 MB，每次推理执行约 17.5 MB。
- 缩放：残差块数取 {2,4,6,8,11}、卷积通道数取 {16...256}，收益递减；蒸馏（4 块/64 通道学生模型）优于同等规模常规训练的模型；剪枝使性能沿趋势线下降。
- 硬件：单个专家被综合到 HPDPU-AI 平台（AMD DPU，共享 4 GB DDR4）。INT8、混合精度和 FP16 训练后量化分别使文件大小减小约 75%、70% 和 50%，启动设置时间分别为 387、382 和 450 ms，推理延迟均为 0.01 ms；最多 20 帧校准即可达到 FP32 基线性能。

## Why it matters / what's new (EN)

The paper's own framing is that learned receivers are often said to generalise across channels, but this had not been systematically evaluated across NTN scenarios, and that satellites face tighter compute, energy and memory budgets than terrestrial platforms. Per the authors, the contribution is an NTN-specific evaluation, MoE-based mitigation and a complexity characterisation ending in a hardware synthesis. All results are link-level simulations with ideal Doppler and timing synchronisation assumed.

## Why it matters / what's new (ZH)

论文自身的表述是：学习型接收机常被认为可跨信道泛化，但尚未在 NTN 场景间被系统评估，而且卫星面临比地面平台更严苛的算力、能耗和内存预算。据作者所述，贡献包括面向 NTN 的评估、基于 MoE 的缓解方法，以及最终落到硬件综合的复杂度刻画。全部结果为链路级仿真，并假设多普勒和定时同步理想。

## Images

None.
