---
id: 2026-12-23_arxiv-tokensniffer-llm-activity-inference-encrypted-80211-frames
date_published: 2026-12-19
date_found: 2026-12-23
type: academic-paper
technology: wifi
title_en: "Sniffing Large Language Models Over the Air"
title_zh: "空口嗅探大语言模型：从加密 802.11 帧推断 LLM 使用行为"
url: "https://arxiv.org/abs/2612.32380"
source_quality: full
topics: [traffic analysis, side channel, WPA2, WPA3, LLM traffic, privacy]
topic_primary: security-privacy
topics_secondary: [wifi-for-ai]
novelty_score: 4
cover: "https://arxiv.org/html/2612.32380v1/figures/attack-2.png"
cover_kind: figure
---

## Summary (EN)
Huang, Sun, Hao, Peng and Lin (Zhengzhou University, HKUST (Guangzhou), Nanjing University of Aeronautics and Astronautics) study what a nearby observer can learn about a user's use of cloud LLM services from encrypted Wi-Fi frames alone. Their system, TokenSniffer, is passive: it needs neither access to the user's device nor the Wi-Fi credentials, and uses only the direction, length and timing of 802.11 frames. It detects LLM use, identifies the model and provider (the "deployment") and recognizes the task category.

The authors report that each service's response-chunking policy shows in frame lengths and its sending pace in inter-arrival times, and that both survive link-layer encryption. The pipeline has three stages: a LightGBM detector separates LLM traffic from ordinary apps, a multi-scale gated temporal encoder identifies the deployment, and a task recognizer trained per deployment classifies the task.

The dataset has 70,884 LLM sessions across nine deployments (56,707 for training, 7,088 for validation and 7,089 for testing); the test set was collected at a different location and with a different client wireless adapter. The authors report macro-F1 of 95.15% for LLM detection, 89.05% for deployment identification and 62.68% for eight-way task recognition. They note that all measurements come from a single AP on one 2.4 GHz channel in one corridor, with streamed outputs and thinking mode disabled, and discuss frame-size obfuscation, token batching and traffic shaping as countermeasures. The results are the authors' own and have not been independently reproduced.

## Summary (ZH)
Huang、Sun、Hao、Peng 与 Lin（郑州大学、香港科技大学（广州）、南京航空航天大学）研究附近观察者仅凭加密的 Wi-Fi 帧能了解用户使用云端 LLM 服务的哪些信息。其系统 TokenSniffer 是被动的：既不需要访问用户设备，也不需要 Wi-Fi 凭据，仅使用 802.11 帧的方向、长度与时间。它检测 LLM 使用、识别模型与服务商（文中称"部署"），并识别任务类别。

作者报告各服务的响应分块策略体现在帧长上、发送节奏体现在帧间到达时间上，两者在链路层加密后依然可见。流程分三级：LightGBM 检测器区分 LLM 流量与普通应用，多尺度门控时序编码器识别部署，按部署单独训练的任务识别器给出任务类别。

数据集含 9 个部署、共 70,884 个 LLM 会话（训练 56,707、验证 7,088、测试 7,089）；测试集在另一位置、用另一款客户端无线网卡采集。作者报告 macro-F1：LLM 检测 95.15%，部署识别 89.05%，八类任务识别 62.68%。作者指出全部测量来自同一走廊内单个 AP 的一个 2.4 GHz 信道，输出为流式且关闭思考模式；并讨论了帧长混淆、token 批量发送与流量整形等缓解措施。结果为作者自述，尚无独立复现。

## Key technical points (EN)
- Inputs are limited to what stays visible under WPA2/WPA3: frame direction, frame length and capture time.
- Per-deployment task recognizers improve task macro-F1 by 14.60 percentage points over one recognizer pooled across all deployments (65.97% vs 51.37% with predicted routing).
- In a test on one deployment (DeepSeek-V4-Flash) with a background app running (Apple Music, Twitter or YouTube), LLM detection recall falls by 1.75 to 5.64 points and task accuracy by 15.75 to 23.90 points.
- From 5 m to 50 m from the router, detection recall falls from 94.90% to 92.94%, deployment recall from 88.24% to 78.43% and task recall from 58.04% to 45.49%.
- Task recognition is the stage most sensitive to captured-frame loss (same single-deployment test set).

## Key technical points (ZH)
- 输入仅限 WPA2/WPA3 下仍可见的信息：帧方向、帧长与捕获时间。
- 按部署分别训练任务识别器，比把所有部署混在一起训练的单一识别器任务 macro-F1 高 14.60 个百分点（按预测部署路由时 65.97% 对 51.37%）。
- 在单一部署（DeepSeek-V4-Flash）的测试中，同时运行一个后台应用（Apple Music、Twitter 或 YouTube）时，LLM 检测召回下降 1.75–5.64 个百分点，任务准确率下降 15.75–23.90 个百分点。
- 距路由器由 5 m 增至 50 m：检测召回从 94.90% 降至 92.94%，部署召回从 88.24% 降至 78.43%，任务召回从 58.04% 降至 45.49%。
- 任务识别是对抓帧丢失最敏感的一级（同为该单一部署的测试集）。

## Why it matters / what's new (EN)
The paper contrasts itself with LLM traffic-inference work that relies on TLS records, IP packets or token timestamps: here only 802.11 link-layer metadata is used. In this KB it adds a confidentiality angle on AI traffic over Wi-Fi; 2026-10-15_arxiv-metaspy-through-wall-vr-wifi-power-side-channel is another passive Wi-Fi side channel, based on signal power and aimed at AR/VR headset activity.

## Why it matters / what's new (ZH)
论文将自身与依赖 TLS 记录、IP 分组或 token 时间戳的 LLM 流量推断工作相区分：本文只使用 802.11 链路层元数据。对本知识库而言，它补充了 Wi-Fi 承载 AI 流量的保密性视角；2026-10-15_arxiv-metaspy-through-wall-vr-wifi-power-side-channel 是另一种被动 Wi-Fi 侧信道，基于信号功率、针对 AR/VR 头显活动。

## Images
![A nearby observer passively captures encrypted frames between a device and its AP | 附近观察者被动捕获设备与 AP 之间的加密帧](https://arxiv.org/html/2612.32380v1/figures/attack-2.png)
![Confusion matrices for deployment and task recognition | 部署识别与任务识别的混淆矩阵](https://arxiv.org/html/2612.32380v1/figures/figure_6.png)
