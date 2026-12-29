---
id: 2026-12-29_arxiv-leanran-path-based-gpu-ran
date_published: 2026-12-26
date_found: 2026-12-29
type: academic-paper
technology: cellular
title_en: "LeanRAN: Toward Energy-Efficient Convergence of Wireless and AI Services on Shared 6G Infrastructure"
title_zh: "LeanRAN：面向 6G 共享基础设施上无线与 AI 业务的节能融合"
url: "https://arxiv.org/abs/2612.42657"
source_quality: full
topics: [AI-RAN, massive-MIMO, CSI, GPU, energy-efficiency, 6G]
topic_primary: cellular-massive-mimo
topics_secondary: [cellular-ai]
novelty_score: 4
cover: "https://arxiv.org/html/2612.42657v1/fig1_channel_representation.png"
cover_kind: figure
---

## Summary (EN)
LeanRAN, from the University of Illinois Urbana-Champaign, is a GPU-based system for AI-RAN base stations that performs radio processing directly on propagation-path parameters (direction, delay and complex gain) instead of on dense channel state information across every antenna and frequency. The authors argue that dense CSI grows with users, antennas and subcarriers and takes GPU time and memory away from co-located AI services.

User selection computes the overlap between two users' channels in closed form over pairs of paths, so the work per comparison goes from O(MG), for M antennas and G frequency groups, to O(PuPs) for the numbers of paths of the two users. Beamforming uses regularized zero-forcing built from the same path representation; for the same modeled channels and selected users it yields the same weights as regularized zero-forcing on dense CSI, so any error in the reported paths affects both equally.

The evaluation uses A100 (40 and 80 GB) and L4 GPUs with channels ray-traced in Sionna RT (up to eight paths per user). At 256 antennas, processing time is roughly halved, GPU energy per slot falls by 41% to 53%, and at least twice as many cells fit within the deadline; a co-located Qwen2.5 language model generates up to 45% more tokens per second at the same radio update rate. Channel estimation, data transfer and applying the weights to data are not included in the timing.

## Summary (ZH)
美国伊利诺伊大学厄巴纳-香槟分校提出的 LeanRAN 是一个面向 AI-RAN 基站的 GPU 系统：它直接在传播路径参数（方向、时延、复增益）上做无线处理，而不是在覆盖全部天线和频率的稠密信道状态信息上处理。作者认为稠密 CSI 随用户数、天线数和子载波数增长，会挤占同机 AI 业务的 GPU 时间与内存。

用户选择环节以路径对上的闭式表达式计算两个用户信道的重叠度，单次比较的计算量从 O(MG)（M 为天线数、G 为频率组数）变为 O(PuPs)（两用户的路径数之积）。波束赋形用同一路径表示构造正则化迫零；对相同的建模信道和相同的入选用户，其权值与在稠密 CSI 上做正则化迫零一致，因此路径上报中的误差对两者影响相同。

评测使用 A100（40 GB 与 80 GB）和 L4 GPU，信道由 Sionna RT 射线追踪生成（每用户最多八条路径）。在 256 天线下，处理时间约减半，每时隙 GPU 能耗降低 41% 至 53%，时限内可承载的小区数至少翻倍；同一 GPU 上的 Qwen2.5 语言模型在相同无线更新速率下每秒生成的 token 最多提升 45%。计时不包含信道估计、数据传输以及把权值作用到数据上。

## Key technical points (EN)
- At 256 antennas and 400 MHz, channel storage for 64 users is 3.18 MiB per cell versus 69.50 MiB for grouped dense CSI (22 times less).
- With 64 antennas the two approaches take similar time and LeanRAN uses slightly more energy; the advantage grows with the size of the channel table.
- At 512 antennas and 400 MHz no dense baseline meets the 0.5 ms deadline for even one cell; LeanRAN serves two cells on each A100 and one on the L4.
- The time saved in user selection is nearly three times the extra time spent generating weights (256-antenna example).
- The authors plan to add channel estimation and path tracking in a GPU radio stack and to test over the air.

## Key technical points (ZH)
- 在 256 天线、400 MHz 下，64 个用户的信道存储为每小区 3.18 MiB，分组稠密 CSI 为 69.50 MiB（缩小 22 倍）。
- 64 天线时两种方法耗时相近，LeanRAN 能耗还略高；信道表越大优势越明显。
- 在 512 天线、400 MHz 下，所有稠密基线连一个小区都无法满足 0.5 ms 时限；LeanRAN 在每块 A100 上支持两个小区，在 L4 上支持一个。
- 用户选择环节节省的时间接近生成权值多花时间的三倍（256 天线示例）。
- 作者计划在 GPU 无线栈中加入信道估计与路径跟踪，并做空口测试。

## Why it matters / what's new (EN)
The authors note that earlier path-based CSI feedback mainly served to cut feedback overhead, with dense CSI typically rebuilt for downstream processing; LeanRAN instead keeps the compact path form through the radio processing steps it evaluates. The results rest on modeled channels, not over-the-air measurements.

## Why it matters / what's new (ZH)
作者指出，以往基于路径的 CSI 反馈主要用于降低反馈开销，下游处理通常仍要重建稠密 CSI；LeanRAN 则在其评测的无线处理步骤中全程保持紧凑的路径形式。结果基于建模信道，并非空口实测。

## Images
![A signal reaches the user along a few paths; dense CSI is the sum of the path patterns, while LeanRAN stores per-path parameters | 信号经少数几条路径到达用户；稠密 CSI 是各路径图样之和，LeanRAN 只存每条路径的参数](https://arxiv.org/html/2612.42657v1/fig1_channel_representation.png)
