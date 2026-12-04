---
id: 2026-12-04_arxiv-language-guided-vision-token-selection-split-inference-vla-uplink
date_published: 2026-12-02
date_found: 2026-12-04
technology: edge-ai
type: academic-paper
title_en: "Language-Guided Vision-Token Selection for Communication-Efficient Split Inference of Vision-Language-Action Models"
title_zh: "面向视觉-语言-动作模型通信高效拆分推理的语言引导视觉 token 选择"
url: "https://arxiv.org/abs/2612.03186"
source_quality: full
topics: [VLA, split-inference, token-selection, payload-reduction, PCA, uplink, OpenVLA-OFT]
topic_primary: compute-offloading
topics_secondary: [task-oriented-communication]
novelty_score: 3
---

## Summary (EN)

Majima and Nishio (arXiv comments: 6 pages, submitted to IEEE ICC 2027) address split inference of vision-language-action (VLA) models for a mobile robot. The robot keeps the vision encoder and projector and offloads the large language model (LLM) and action head to an edge server, so the vision tokens must be transmitted at every inference. Two camera images give 512 tokens of dimension 4096, about 4 MiB in bfloat16 per inference.

Link: analytic uplink only. The paper bounds each inference by uplink transmission, server inference and downlink time, with a control period of 0.4 s (8 actions at 20 Hz), and derives the required uplink rate; the uncompressed payload needs about 84 Mbit/s even with zero server and downlink time, and a 128-fold reduction brings this to about 0.66 Mbit/s. The authors state the link is assumed error-free and sender and receiver are emulated in a single process; no wireless channel model or over-the-air measurement is used.

The proposed method selects, on the robot and before transmission, only the vision tokens relevant to the language instruction, without retraining the policy. The relevance score is the maximum cosine similarity between each vision token and the instruction tokens in the query/key projection space of one first-layer LLM attention head (head 23), which reduces the robot-side projection cost to about 0.54 GFLOP per inference. On the four LIBERO suites with OpenVLA-7B-OFT the method retains an average success rate of 79.9% at 90% token removal, where random selection succeeds in at most 0.4% of episodes. Combined with per-token PCA it reduces the feature payload on LIBERO-Object by more than two orders of magnitude while keeping success close to that without reduction.

## Summary (ZH)

Majima 与 Nishio（arXiv 备注：6 页，已投稿 IEEE ICC 2027）研究移动机器人上视觉-语言-动作（VLA）模型的拆分推理。机器人保留视觉编码器与投影器，把大语言模型（LLM）与动作头卸载到边缘服务器，因此每次推理都必须传输视觉 token。两幅相机图像对应 512 个维度为 4096 的 token，bfloat16 下每次推理约 4 MiB。

所经链路：仅为解析式上行链路。论文将每次推理限定在上行传输、服务器推理与下行时间之内，控制周期为 0.4 s（20 Hz 下 8 个动作），并推导所需上行速率；未压缩载荷即使服务器与下行时间为零也需约 84 Mbit/s，压缩 128 倍后约为 0.66 Mbit/s。作者声明链路假设无差错，收发两端在同一进程内模拟；未使用无线信道模型，也没有空口实测。

所提方法在机器人端、传输之前，仅选择与语言指令相关的视觉 token，无需重新训练策略。相关性得分为每个视觉 token 与指令 token 在第一层 LLM 某个注意力头（第 23 头）的 query/key 投影空间中的最大余弦相似度，使机器人侧投影开销降至约每次推理 0.54 GFLOP。在四个 LIBERO 套件、OpenVLA-7B-OFT 上，移除 90% token 时平均成功率仍为 79.9%，而随机选择最多只有 0.4%。结合逐 token PCA，LIBERO-Object 上的特征载荷降低两个数量级以上，成功率与未压缩时接近。

## Key technical points (EN)

- Training-free scoring: head 23 was chosen once per model by Spearman correlation (about 0.8) with the true first-layer language-to-vision attention on 24 held-out observations; the server zero-fills the unreceived token positions so the unmodified policy runs.
- At 90% removal the proposed score gives 87.2% (Object), 94.0% (Spatial), 77.8% (Goal) and 60.6% (LIBERO-10); an embedding-space cosine score gives 52.6%, 72.8%, 25.6% and 5.8%.
- PCA on LIBERO-Object: with d = 128 the proposed score retains 98.4% at 50% removal (64-fold), 96.0% at 75% (128-fold) and 80.4% at 90% (320-fold); with d = 256 at 90% removal (160-fold) it reaches 87.6%.
- Each point is a 500-episode estimate (10 tasks, 50 trials); binomial standard error is up to 2.2 percentage points.
- The authors cite ComVLA as parallel work that sets the token count from channel capacity, and use an embedding-space cosine score, of the same family as ComVLA's ranking, as a baseline.
- Stated limitations: error-free link assumption; choosing the removal ratio under channel errors and evaluating over physical wireless links are left to future work.

## Key technical points (ZH)

- 无需训练的打分：第 23 头由 Spearman 相关系数（约 0.8，使用 24 个留出观测）与真实第一层语言到视觉注意力对比后一次性选定；服务器对未收到的 token 位置补零，使未修改的策略可直接运行。
- 移除 90% 时，所提得分在 Object、Spatial、Goal、LIBERO-10 上分别为 87.2%、94.0%、77.8%、60.6%；嵌入空间余弦得分为 52.6%、72.8%、25.6%、5.8%。
- LIBERO-Object 上的 PCA：d = 128 时，所提得分在移除 50%（64 倍）保持 98.4%，移除 75%（128 倍）保持 96.0%，移除 90%（320 倍）保持 80.4%；d = 256、移除 90%（160 倍）时为 87.6%。
- 每个点为 500 个回合（10 个任务、每个 50 次试验）的估计，二项标准误最高 2.2 个百分点。
- 作者引用 ComVLA 为并行工作（按信道容量设定 token 数量），并以与 ComVLA 排序同类的嵌入空间余弦得分作为基线。
- 作者声明的局限：假设链路无差错；在信道误差下选择移除比例以及在实际无线链路上的评估留待未来工作。

## Why it matters / what's new (EN)

The communication cost of a split VLA is treated as the quantity being reduced: the payload in bytes and the uplink rate it implies are the design target, and the selection happens on the robot before transmission. Because the link is analytic and error-free, the result is a payload-reduction study rather than a measurement over a wireless link. It complements the KB entry 2026-09-09_arxiv-comvla-channel-adaptive-split-inference-robotics, which adapts the token count to channel capacity.

## Why it matters / what's new (ZH)

拆分 VLA 的通信代价被当作要降低的对象：以字节计的载荷及其对应的上行速率是设计目标，选择在机器人端传输之前完成。由于链路为解析式且无差错，该结果是载荷压缩研究，而非无线链路上的实测。它与 KB 条目 2026-09-09_arxiv-comvla-channel-adaptive-split-inference-robotics（按信道容量调整 token 数量）互为补充。

## Images

![Figure 1: split inference system diagram | 图 1：拆分推理系统示意图](https://arxiv.org/html/2612.03186v1/model_figure_20261010.png)
![Figure 3: token-importance visualization on LIBERO-Object | 图 3：LIBERO-Object 上的 token 重要性可视化](https://arxiv.org/html/2612.03186v1/similarity_visualization.png)
