---
id: 2026-12-10_arxiv-clic-closed-loop-iterative-communications-split-inference-progressive-feature-requests
date_published: 2026-12-08
date_found: 2026-12-10
technology: edge-ai
type: academic-paper
title_en: "CLIC: Closed-Loop Iterative Communications for Split Inference"
title_zh: "CLIC：面向拆分推理的闭环迭代通信"
url: "https://arxiv.org/abs/2612.13387"
source_quality: full
topics: [split-computing, progressive-transmission, feature-transmission, semantic-segmentation, bandwidth-limited-link, feature-compression]
topic_primary: task-oriented-communication
topics_secondary: [compute-offloading]
novelty_score: 3
---

## Summary (EN)

A team from Inria Saclay and Cnam proposes CLIC, a closed-loop iterative communication framework for split computing, where a neural network is divided between an edge device and a server and the intermediate activations are sent over a bandwidth-limited link. Instead of the device deciding up front what to send, the server progressively requests parts of the feature representation. After each round it completes the partially received representation, feeds it to the task model, and decides whether to request more information or stop, using only what it has received. The paper presents selection, completion and stopping as separate modules trained by supervised learning, with training-free alternatives, rather than relying on end-to-end reinforcement learning.

Link: a generic bandwidth-limited device-to-server link, abstracted as payload bytes. The communication cost of each request is the size in bytes of the returned feature units, and request messages carrying only unit indices are treated as free. No radio, channel model or measured throughput is used, so the results do not describe any Wi-Fi, cellular or other wireless system. The paper is an Inria research report dated November 2026.

On Cityscapes semantic segmentation with a DINOv2 ViT-g/14 encoder (a 37 by 74 grid of 1,536-dimensional vectors per image), the paper reports reduced communication while keeping most of the task performance of complete transmission (mean mIoU 0.534 for complete transmission). At the largest tested budget its gain-estimator selection reaches 0.452 mIoU against 0.421 for uniform selection. Feature compression cuts the payload by a further factor of 20 to 40 at equal mIoU between 0.30 and 0.44. The paper also demonstrates CLIC with vision features fed to a large language model.

## Summary (ZH)

来自 Inria Saclay 与 Cnam 的团队提出 CLIC，一个用于拆分计算的闭环迭代通信框架：神经网络被拆分在边缘设备与服务器之间，中间激活通过带宽受限的链路传输。不同于由设备预先决定发送什么，服务器逐步请求特征表示的各部分。每一轮之后，服务器补全已收到的部分表示，输入任务模型，并仅依据已收到的信息决定是继续请求还是停止。论文把选择、补全和停止作为独立模块，用监督学习训练并提供免训练的替代方案，而不依赖端到端强化学习。

所经链路：通用的带宽受限设备到服务器链路，被抽象为载荷字节数。每次请求的通信代价是返回特征单元的字节数，仅含单元索引的请求消息视为零代价。论文没有使用无线电、信道模型或实测吞吐，因此结果不代表任何 Wi-Fi、蜂窝或其他无线系统。该论文是 2026 年 11 月的 Inria 研究报告。

在使用 DINOv2 ViT-g/14 编码器（每张图为 37×74 个 1,536 维向量）的 Cityscapes 语义分割上，论文报告在保留完整传输大部分任务性能的同时减少了通信（完整传输的平均 mIoU 为 0.534）。在测试的最大预算下，其增益估计器选择达到 0.452 mIoU，均匀选择为 0.421。在相同 mIoU（0.30 至 0.44 之间）下，特征压缩可再把载荷降低 20 至 40 倍。论文还演示了把视觉特征输入大语言模型的场景。

## Key technical points (EN)

- Closed loop: the server's selection, completion and stopping steps are controlled using only received data, and the device only answers requests.
- At the largest budget (201 vectors) the gain estimator gives a mean per-frame mIoU of 0.452 against 0.421 for uniform and 0.424 for variogram-ordered requests; a greedy one-step oracle reaches 0.479.
- Adaptive stopping tracks the fixed-budget trade-off to within 0.002 mIoU at equal mean payload; an oracle that stops each input with hindsight would improve mIoU by 0.011 to 0.020, so dedicated stopping criteria remain open.
- Feature compression is treated as a complementary approach to progressive transmission.
- The same protocol is applied to vision-language inference with a different task model.

## Key technical points (ZH)

- 闭环：服务器的选择、补全与停止步骤只依据已收到的数据控制，设备只负责响应请求。
- 在最大预算（201 个向量）下，增益估计器的单帧平均 mIoU 为 0.452，均匀请求为 0.421，按变差函数排序的请求为 0.424；贪心一步预言机为 0.479。
- 自适应停止在相同平均载荷下与固定预算的权衡曲线相差不超过 0.002 mIoU；带后见之明逐输入停止的预言机可使 mIoU 提高 0.011 至 0.020，说明专门的停止准则仍有空间。
- 特征压缩被视为渐进传输的互补手段。
- 同一协议被应用于使用不同任务模型的视觉-语言推理。

## Why it matters / what's new (EN)

The payload sent from device to server is decided by the server's partial view of the result, round by round, so communication is spent where the task model says it is needed. Because the link is abstracted to bytes, the numbers show payload savings rather than latency, energy or throughput on any real network, and the segmentation accuracy comparison is on a single dataset (Cityscapes).

## Why it matters / what's new (ZH)

设备发给服务器的载荷由服务器对结果的局部视图逐轮决定，因此通信被花在任务模型认为需要的地方。由于链路被抽象为字节数，数字反映的是载荷节省，而不是任何真实网络上的时延、能耗或吞吐，且分割精度对比只基于单一数据集（Cityscapes）。

## Images

None.
