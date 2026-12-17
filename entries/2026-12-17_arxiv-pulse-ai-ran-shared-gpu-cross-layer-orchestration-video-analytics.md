---
id: 2026-12-17_arxiv-pulse-ai-ran-shared-gpu-cross-layer-orchestration-video-analytics
date_published: 2026-12-15
date_found: 2026-12-17
type: academic-paper
technology: edge-ai
title_en: "PULSE: Memory Contention-Aware Resource Orchestration for Video Analytics on a Shared AI-RAN GPU"
title_zh: "PULSE：面向共享 AI-RAN GPU 上视频分析的内存争用感知资源编排"
url: "https://arxiv.org/abs/2612.23636"
source_quality: full
topics: [AI-RAN, video analytics, uplink offloading, GPU sharing, MAC scheduling, transport block size, commercial smartphones]
topic_primary: edge-orchestration
novelty_score: 4
---

## Summary (EN)

The preprint (arXiv cs.DC, cross-listed cs.NI, submitted 15 Dec 2026) addresses AI-RAN, where physical-layer (L1) processing and AI inference are co-located on one GPU. The link computed over is a 5G NR cellular uplink, measured on a real AI-RAN testbed: a DGX Spark, an O-RU, and seven commercial smartphones (Google Pixel 10 / 10a / 9 Pro XL), a 100 MHz cell with 273 PRBs and 30 kHz subcarrier spacing, O-RAN 7.2x fronthaul.

The authors observe that AI inference slows L1 processing through shared memory bandwidth even when GPU compute is isolated, and that each user's AI configuration (model, input size, bitrate) sets both the uplink workload and the GPU interference. PULSE jointly adapts radio resources, GPU partitioning and per-UE AI configurations, using the aggregate uplink transport block (TB) size per slot as the common control interface between AI orchestration and MAC scheduling: a planner sets a memory-contention-aware slot TB bound every second and the MAC scheduler enforces it per slot. They report an L1 deadline miss ratio of 0.17% under static and dynamic conditions, 96-99% fewer deadline misses than adapted AI-RAN GPU-sharing baselines, and up to 32 percentage points higher accuracy-requirement satisfaction than video-analytics methods designed for MEC on the same GPU.

## Summary (ZH)

该预印本（arXiv cs.DC，交叉列入 cs.NI，2026 年 12 月 15 日提交）研究 AI-RAN，即物理层（L1）处理与 AI 推理共置于同一 GPU。所计算经过的链路是 5G NR 蜂窝上行，在真实 AI-RAN 测试台上实测：DGX Spark、O-RU 以及七部商用手机（Google Pixel 10 / 10a / 9 Pro XL），100 MHz 小区、273 个 PRB、30 kHz 子载波间隔，O-RAN 7.2x 前传。

作者观察到：即使 GPU 计算资源相互隔离，AI 推理仍会通过共享内存带宽拖慢 L1 处理；而每个用户的 AI 配置（模型、输入尺寸、码率）同时决定上行负载和 GPU 干扰。PULSE 联合调整无线资源、GPU 划分和每个终端的 AI 配置，以“每时隙上行聚合传输块（TB）大小”作为 AI 编排与 MAC 调度之间的共同控制接口：规划器每秒给出考虑内存争用的时隙 TB 上限，MAC 调度器按时隙执行。作者报告 L1 截止时间错失率为 0.17%（静态与动态条件下），相比改造后的 AI-RAN GPU 共享基线减少 96-99% 的错失，在同一 GPU 上相比为 MEC 设计的视频分析方法，精度需求满足率最多提高 32 个百分点。

## Key technical points (EN)

- Link: 5G NR uplink, measured on a real testbed with commercial phones (not simulated).
- Observed coupling: AI configuration determines uplink bitrate and GPU memory-bandwidth interference on L1; the slot TB size L1 can finish by its deadline shrinks as co-running AI uses more bandwidth.
- Control interface: aggregate uplink TB per slot, bounded each second by a joint planner and enforced per slot by the MAC scheduler.
- Reported results: 0.17% L1 deadline miss ratio; 96-99% fewer misses than adapted AI-RAN GPU-sharing baselines; up to +32 percentage points accuracy-requirement satisfaction versus MEC-style video analytics methods.
- Workload example in the paper: YOLO-family detection at 1-4 Mbps uplink bitrates and several input sizes.

## Key technical points (ZH)

- 链路：5G NR 上行，在真实测试台上用商用手机实测（非仿真）。
- 观察到的耦合：AI 配置决定上行码率和对 L1 的 GPU 内存带宽干扰；共同运行的 AI 占用带宽越多，L1 在截止时间内能处理完的时隙 TB 越小。
- 控制接口：每时隙上行聚合 TB，由联合规划器每秒设定上限，MAC 调度器逐时隙执行。
- 报告结果：L1 截止时间错失率 0.17%；相对改造后的 AI-RAN GPU 共享基线减少 96-99% 错失；相对 MEC 式视频分析方法，精度需求满足率最多提高 32 个百分点。
- 论文中的负载示例：YOLO 系列检测，上行码率 1-4 Mbps，多种输入尺寸。

## Why it matters / what's new (EN)

The contribution is that radio scheduling and AI configuration are decided together, because they contend for the same GPU. Results are the authors' own, on one testbed and one workload family. The RAN-platform side (AI-RAN GPU sharing) overlaps with the cellular scope; it is kept here for the compute-over-uplink orchestration.

## Why it matters / what's new (ZH)

其贡献在于无线调度与 AI 配置被联合决策，因为二者争用同一块 GPU。结果为作者自述，基于单一测试台和一类负载。RAN 平台一侧（AI-RAN GPU 共享）与蜂窝范围有重叠；这里收录的是其上行计算编排部分。

## Images

![PULSE system overview | PULSE 系统总览](https://arxiv.org/html/2612.23636v1/system_overview.png)
![Static-condition evaluation | 静态条件评估](https://arxiv.org/html/2612.23636v1/eval_static.png)
