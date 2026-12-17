---
id: 2026-12-17_arxiv-token-reduction-collaborative-vit-inference-wireless-edge-split-power
date_published: 2026-12-12
date_found: 2026-12-17
type: academic-paper
technology: edge-ai
title_en: "Joint Token Reduction and Resource Allocation for Collaborative Vision Transformer Inference over Wireless Edge Networks"
title_zh: "无线边缘网络上协同视觉 Transformer 推理的联合 token 削减与资源分配"
url: "https://arxiv.org/abs/2612.23070"
source_quality: full
topics: [collaborative inference, vision transformer, token reduction, split point, transmit power, device-edge]
topic_primary: compute-offloading
novelty_score: 3
---

## Summary (EN)

The paper (arXiv cs.DC, submitted 12 Dec 2026) studies device-edge collaborative Vision Transformer (ViT) inference. The device runs the first layers, keeps the tokens with the highest attention scores at the split point, merges the remaining tokens into one representative token, and transmits them to the server, which completes inference. The link is a simulated uplink: block Rayleigh fading, average channel power gain 1e-5, 5 MHz bandwidth, 0.5 W maximum transmit power, rate from the Shannon formula; 300 channel realisations. No real radio is used.

The authors derive an upper bound on output-logit distortion in terms of token reconstruction distortion at the split layer (under a local stability condition and a calibrated error-scaling assumption), then formulate a distortion-bound minimisation that jointly optimises token retention ratio, split point, transmit power and device/server computation frequencies under latency, energy and resource limits, and give an algorithm for the resulting mixed-integer nonconvex problem. On CIFAR-100 and ImageNet-1K the analytical model tracks observed distortion trends and the joint design reaches higher accuracy than the evaluated benchmark schemes under the stated latency and energy constraints.

## Summary (ZH)

论文（arXiv cs.DC，2026 年 12 月 12 日提交）研究设备-边缘协同的视觉 Transformer（ViT）推理。设备运行前若干层，在切分点保留注意力得分最高的 token，将其余 token 合并为一个代表性 token，并发送给服务器，由服务器完成推理。链路为仿真上行：块瑞利衰落，平均信道功率增益 1e-5，带宽 5 MHz，最大发射功率 0.5 W，速率按香农公式计算，300 个信道实现。未使用真实无线电。

作者在局部稳定性条件和校准的误差缩放假设下，推导了输出 logits 失真关于切分层 token 重建失真的上界，随后构造失真上界最小化问题，在时延、能耗与资源约束下联合优化 token 保留率、切分点、发射功率以及设备/服务器计算频率，并给出针对该混合整数非凸问题的算法。在 CIFAR-100 和 ImageNet-1K 上，解析模型与观测到的失真趋势一致，在给定的时延与能耗约束下，联合设计的分类精度高于所评估的基准方案。

## Key technical points (EN)

- Link: simulated uplink (block Rayleigh, 5 MHz, 0.5 W max power); not measured over a real radio.
- Decision variables: token retention ratio, split point, transmit power, device and server CPU/GPU frequencies.
- Constraints: latency, energy (including PUE coefficients), resource limits.
- Datasets: CIFAR-100, ImageNet-1K; compared against benchmark schemes chosen by the authors.

## Key technical points (ZH)

- 链路：仿真上行（块瑞利、5 MHz、最大 0.5 W）；未在真实无线电上测量。
- 决策变量：token 保留率、切分点、发射功率、设备与服务器计算频率。
- 约束：时延、能耗（含 PUE 系数）、资源上限。
- 数据集：CIFAR-100、ImageNet-1K；与作者选定的基准方案比较。

## Why it matters / what's new (EN)

The authors note that Janus, the closest prior collaborative-ViT scheme, selects compression and split point from bandwidth estimates but does not include transmit power or device/server computation frequencies; this paper adds them to the same optimisation. The results are simulation-based and the accuracy gains are relative to the authors' chosen baselines.

## Why it matters / what's new (ZH)

作者指出，最接近的先前协同 ViT 方案 Janus 根据带宽估计选择压缩程度和切分点，但未包含发射功率以及设备/服务器计算频率；本文把它们纳入同一优化问题。结果基于仿真，精度提升是相对于作者选定的基线。

## Images

![System overview of device-edge collaborative ViT inference | 设备-边缘协同 ViT 推理系统总览](https://arxiv.org/html/2612.23070v1/system_overview.png)
![Accuracy versus retained tokens | 精度与保留 token 数的关系](https://arxiv.org/html/2612.23070v1/imagenet_retained_tokens_k24.png)
