---
id: 2026-12-30_arxiv-rio-oran-xapp-runtime-orchestration
date_published: 2026-12-29
date_found: 2026-12-30
type: academic-paper
technology: cellular
title_en: "RIO: Towards Harmonious xApp Coexistence via Runtime Intelligence Orchestration"
title_zh: "RIO：通过运行时智能编排实现 xApp 和谐共存"
url: "https://arxiv.org/abs/2612.46134"
source_quality: full
topics: [O-RAN, xApp, near-RT-RIC, inference-latency, reinforcement-learning]
topic_primary: open-ran
topics_secondary: [cellular-ai]
novelty_score: 3
cover: "https://arxiv.org/html/2612.46134v1/RIODesign4.png"
cover_kind: figure
---

## Summary (EN)
Jianing Zhang, Shiming Yu and Yuanqing Zheng (The Hong Kong Polytechnic University) and Kaiyan Cui (Nanjing University of Posts and Telecommunications) look at what happens when several AI-driven xApps share the computing hardware of a near-real-time RIC. Measurements on their 5G O-RAN testbed show that xApp latency changes over time and grows nonlinearly as co-located xApps increase from one to six, so a deployment decided once from offline profiling can start missing deadlines.

RIO keeps a pool of pre-trained variants of each AI model at several scales, tracks execution latency and system utilization online, and, when it detects sustained contention or spare capacity, switches variants using an agent trained offline with Double DQN. The state fed to the agent includes tail-latency percentiles (95th, 90th and 75th).

With six representative xApps running together on the testbed, the authors report that the aggregate latency violation ratio falls from 85.6% under static orchestration to 3.3%, and the average tail excess latency from 81.9% to 5.1%, while task performance is preserved. They report about 0.23 ms per scaling decision and 3.12 MB of extra GPU memory.

## Summary (ZH)
Jianing Zhang、Shiming Yu、Yuanqing Zheng（香港理工大学）与 Kaiyan Cui（南京邮电大学）研究多个 AI 驱动的 xApp 共享近实时 RIC 计算硬件时的问题。他们在 5G O-RAN 测试台上的测量表明，xApp 时延随时间波动，且当同机 xApp 从 1 个增加到 6 个时呈非线性增长，因此基于离线画像一次性决定的部署可能逐渐错过时限。

RIO 为每个 AI 模型维护多种规模的预训练变体，在线跟踪执行时延与系统利用率；一旦发现持续的资源争用或资源富余，即由离线训练的 Double DQN 智能体切换模型变体。智能体的状态包含时延尾部分位数（95、90、75 分位）。

在测试台上同时运行 6 个代表性 xApp 时，作者报告总时延违例率从静态编排下的 85.6% 降至 3.3%，平均尾部超时幅度从 81.9% 降至 5.1%，同时任务性能得以保持；每次缩放决策约 0.23 ms，额外 GPU 显存 3.12 MB。

## Key technical points (EN)
- Testbed: srsRAN, an Open5GS core, a USRP X310 radio and commercial 5G phones; the host has an Intel Xeon E5-2620 v4 CPU and one GeForce GTX 1080 (8 GB).
- Data: 14 native KPMs from srsRAN plus 47 custom hooks.
- The six xApps include traffic prediction, anomaly detection, QoE prediction, energy saving, jamming detection and anomaly localization.
- Ablation: using only the 95th percentile as latency state leaves a 13.1% violation ratio; adding the 90th and 75th reaches 3.3%; adding the median brings no further reduction.
- Results come from a single testbed host with a consumer-class GPU.

## Key technical points (ZH)
- 测试台：srsRAN、Open5GS 核心网、USRP X310 射频与商用 5G 手机；主机为 Intel Xeon E5-2620 v4 CPU 与单张 GeForce GTX 1080（8 GB）。
- 数据：srsRAN 原生 14 项 KPM，加 47 个自定义采集点。
- 6 个 xApp 包括流量预测、异常检测、QoE 预测、节能、干扰（jamming）检测与异常定位。
- 消融实验：时延状态只用 95 分位时违例率为 13.1%；加入 90 与 75 分位后降至 3.3%；再加中位数无进一步改善。
- 结果来自单台测试主机（消费级 GPU）。

## Why it matters / what's new (EN)
The KB's recent xApp coordination work includes conflict detection between xApps (2026-12-18_arxiv-polycod-polynomial-time-xapp-conflict-detection-open-ran), which concerns what xApps decide. RIO concerns a different coexistence problem, whether each xApp's inference finishes in time on shared hardware, and handles it by changing model size at run time.

## Why it matters / what's new (ZH)
本库近期的 xApp 协调工作包括 xApp 间冲突检测（2026-12-18_arxiv-polycod-polynomial-time-xapp-conflict-detection-open-ran），关注的是 xApp 做出什么决策。RIO 关注另一类共存问题：在共享硬件上各 xApp 的推理能否按时完成，并以运行时调整模型规模来应对。

## Images
![RIO system overview (from the paper) | RIO 系统总览（取自论文）](https://arxiv.org/html/2612.46134v1/RIODesign4.png)
