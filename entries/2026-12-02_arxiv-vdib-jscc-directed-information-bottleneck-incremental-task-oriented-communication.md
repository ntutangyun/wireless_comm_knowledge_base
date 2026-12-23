---
id: 2026-12-02_arxiv-vdib-jscc-directed-information-bottleneck-incremental-task-oriented-communication
date_published: 2026-10-12
date_found: 2026-12-02
technology: edge-ai
type: academic-paper
title_en: "More Interactions Make Communications More Efficient: A Directed Information Bottleneck Approach to Task-Oriented Communication"
title_zh: "交互越多通信越高效：面向任务导向通信的有向信息瓶颈方法"
url: "https://arxiv.org/abs/2610.16328"
source_quality: full
topics: [task-oriented-communication, joint-source-channel-coding, information-bottleneck, incremental-transmission, Mamba, AWGN-simulated]
topic_primary: task-oriented-communication
topics_secondary: [compute-offloading]
novelty_score: 3
cover: "https://arxiv.org/html/2610.16328v1/system_model.png"
cover_kind: figure
---

## Summary (EN)

The paper (Zhirun Zheng, Yiqin Deng, Phone Lin and Yuguang Fang; arXiv cs.IT, v1 12 October 2026, "submitted to IEEE Transactions on Networking") addresses redundancy in task-oriented communication: when a transmitter sends a stream of frames for a remote classification task, later frames repeat information the receiver already has. The authors propose a variational directed information bottleneck joint source-channel coding framework (VDIB-JSCC) that transmits only previously unacquired, task-relevant information.

Link: simulated AWGN channel. The latent code is passed through additive white Gaussian noise with the channel PSNR set to 15 dB for the main results and swept over 1 to 30 dB in the robustness study; the authors describe AWGN as a model of practical wireless communication. No radio hardware or fading model is used.

The authors use directed information to characterise the causal flow of incremental task-relevant information, derive a variational upper bound as the training loss, and build the encoder from a Vision Transformer for per-frame semantic extraction with a Mamba state-space model for temporal dependencies; the decoder is a Mamba state-space model that performs the classification. On CIFAR-10 and CIFAR-100 video streams, the authors report average time-step accuracy of 99.09% and 94.24% at 15 dB, at least 7.16% and 17.79% above the compared methods (DeepJSCC, VL-VFE, DT-JSCC), with less transmitted information.

## Summary (ZH)

论文（Zhirun Zheng、Yiqin Deng、Phone Lin、Yuguang Fang；arXiv cs.IT，v1 2026 年 10 月 12 日，"已投稿 IEEE Transactions on Networking"）针对任务导向通信中的冗余：发送端为远端分类任务传输一串帧时，后续帧会重复接收端已有的信息。作者提出变分有向信息瓶颈联合信源信道编码框架（VDIB-JSCC），只传输此前未获得的、与任务相关的信息。

所经链路：仿真的 AWGN 信道。潜变量编码经加性高斯白噪声传输，主要结果的信道 PSNR 设为 15 dB，鲁棒性研究在 1 至 30 dB 范围内扫描；作者把 AWGN 视为实际无线通信的模型。未使用射频硬件或衰落模型。

作者用有向信息刻画增量的任务相关信息的因果流动，推导出变分上界作为训练损失，编码器由用于逐帧语义提取的 Vision Transformer 与捕获时间依赖的 Mamba 状态空间模型构成；解码器是执行分类的 Mamba 状态空间模型。在 CIFAR-10 和 CIFAR-100 视频流上，作者报告 15 dB 下平均时间步准确率分别为 99.09% 和 94.24%，比所对比方法（DeepJSCC、VL-VFE、DT-JSCC）至少高 7.16% 和 17.79%，且传输信息更少。

## Key technical points (EN)

- Streaming sequences are built by drawing T images of the same class from CIFAR-10/100 and ordering them in time, which creates deliberate task-relevant redundancy.
- The compared methods treat each image as an independent classification instance, so they cannot exploit earlier frames; the authors state that no existing task-oriented system transmits only incremental semantic information.
- Latent dimension 512 in the main setting; the paper also sweeps the penalty parameter beta from 1 to 1e-4 and the latent dimension from 8 to 512 (beta = 1e-3 and d_z = 512 for the PSNR sweep).
- Experiments ran on four NVIDIA RTX 5000 Ada GPUs; the study is simulation-only.
- The authors suggest the approach can be adapted to agentic AI networks that exchange only task-relevant incremental information.

## Key technical points (ZH)

- 流式序列由从 CIFAR-10/100 中抽取 T 张同类图像并按时间排序构成，有意制造与任务相关的冗余。
- 对比方法把每张图像视为独立的分类实例，因此无法利用先前帧；作者称现有任务导向系统都不只传输增量语义信息。
- 主设置中潜变量维度为 512；论文还扫描了惩罚参数 beta（1 至 1e-4）和潜变量维度（8 至 512）（PSNR 扫描时 beta = 1e-3、d_z = 512）。
- 实验在四块 NVIDIA RTX 5000 Ada GPU 上运行；研究仅为仿真。
- 作者认为该方法可用于只交换任务相关增量信息的智能体 AI 网络。

## Why it matters / what's new (EN)

The objective is a downstream computation (classification at the receiver) and the transmitted bits depend on what the receiver has already accumulated, so computation and the noisy link are designed together. The comparison is over a simulated AWGN channel on small image benchmarks, and the baselines are per-image rather than stream-aware, so the gains are those the authors report under that setup.

## Why it matters / what's new (ZH)

目标是下游计算（接收端分类），传输的比特取决于接收端已累积的信息，因此计算与带噪链路是一起设计的。比较在小型图像基准上经仿真 AWGN 信道进行，且基线按单张图像处理而非面向流，因此所述提升是作者在该设置下报告的结果。
