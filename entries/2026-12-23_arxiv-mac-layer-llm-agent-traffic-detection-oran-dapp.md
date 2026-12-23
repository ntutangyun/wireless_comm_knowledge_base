---
id: 2026-12-23_arxiv-mac-layer-llm-agent-traffic-detection-oran-dapp
date_published: 2026-12-22
date_found: 2026-12-23
technology: cellular
type: academic-paper
title_en: "Are You an Agent? MAC-Layer Detection of LLM-Agent Traffic with O-RAN dApps"
title_zh: "你是智能体吗？用 O-RAN dApp 在 MAC 层识别 LLM 智能体流量"
url: "https://arxiv.org/abs/2612.36490"
source_quality: full
topics: [O-RAN, dApp, E3, OpenAirInterface, traffic classification, LLM agents, 5G]
topic_primary: open-ran
topics_secondary: [cellular-ai]
novelty_score: 4
cover: "https://arxiv.org/html/2612.36490v1/architecture.png"
cover_kind: figure
---

## Summary (EN)

The authors ask whether a gNB can tell that a UE is running a Large Language Model (LLM) agent when payloads and server names are encrypted. Their premise is that an agent's reasoning loop reacts to each response within milliseconds, a rhythm visible in per-UE MAC Protocol Data Unit (PDU) activity inside the gNB but lost in the aggregated KPIs that xApps receive.

They implement in OpenAirInterface (OAI) a custom E3 service model that streams one compact record per uplink or downlink MAC PDU (timestamp, RNTI, direction, HARQ round, transport block size, SDU bytes, logical-channel mask, buffer status report) to a dApp, which tracks each UE and classifies it as agent or non-agent in real time. The records carry no payload. The dataset has 638 runs, about 9,600 windows of 30 s, of which 20% are agentic: a smolagents CodeAgent solving 296 GAIA test-split questions with Qwen3-VL-30B-A3B-Instruct as backend, 242 human chatbot sessions from MIRAGE-GenAI-2025, and 100 traces of 50 Android applications. All traffic, including the agent runs, is replayed through the same testbed, which uses the OAI RF simulator, with synthetic background traffic added from the same UE.

Four classifiers are compared (XGBoost, a multilayer perceptron, a 1-D CNN and a small Transformer). With 30 s windows, no background traffic and a 5% false positive rate, the CNN detects 98.5% of agent windows; at the highest background intensity it still detects 85.3%. Under 12 dB attenuation XGBoost is the most robust, staying above 87%. All four complete feature extraction and inference in under 5 ms on one CPU core, within the 10 ms dApp budget.

## Summary (ZH)

作者研究的问题是：在载荷和服务器名称都已加密的情况下，gNB 能否判断某个 UE 正在运行大语言模型（LLM）智能体。其出发点是智能体的推理循环会在毫秒级内对每个响应作出反应，这种节律体现在 gNB 内部按 UE 划分的 MAC 协议数据单元（PDU）活动中，但在 xApp 收到的聚合 KPI 中会丢失。

他们在 OpenAirInterface（OAI）中实现了一个自定义 E3 服务模型，把每个上行或下行 MAC PDU 的一条紧凑记录（时间戳、RNTI、方向、HARQ 轮次、传输块大小、SDU 字节数、逻辑信道掩码、缓冲状态报告）流式发给一个 dApp，由其跟踪各 UE 并实时区分智能体与非智能体。记录中不含载荷。数据集包含 638 次运行、约 9,600 个 30 秒窗口，其中 20% 为智能体流量：以 Qwen3-VL-30B-A3B-Instruct 为后端、求解 GAIA 测试集中 296 道题的 smolagents CodeAgent，MIRAGE-GenAI-2025 中 242 个真人聊天机器人会话，以及 50 款 Android 应用的 100 条轨迹。包括智能体运行在内的全部流量都在使用 OAI 射频仿真器的同一测试床上回放，并从同一 UE 叠加合成背景流量。

文中比较了四种分类器（XGBoost、多层感知机、一维 CNN 和小型 Transformer）。在 30 秒窗口、无背景流量、5% 虚警率下，CNN 检出 98.5% 的智能体窗口；在最高背景强度下仍检出 85.3%。在 12 dB 衰减下 XGBoost 最稳健，保持在 87% 以上。四种模型的特征提取加推理在单个 CPU 核上均少于 5 ms，满足 dApp 10 ms 的预算。

## Key technical points (EN)

- Custom E3 service model in the OAI gNB: taps on the uplink path after CRC and on the downlink path at HARQ buffer entry, writing to a ring buffer.
- About 42 B per record; a typical UE adds about 2 kB/s on the E3 interface and the busiest UE in the dataset less than 60 kB/s.
- Window length matters under background traffic: moving from 5 s to 30 s windows raises average detection rate by 26.8 percentage points at the highest background level, against 10.4 without background.
- At 9 dB attenuation most cases lose at most 6 points; the Transformer with 5 s windows loses 10.7.
- Under 12 dB attenuation the CNN exceeds 90% only with 30 s windows.
- Evaluation is in an RF-simulator testbed with replayed traffic, not over the air.
- Dataset and code published at github.com/valeriot30/agentic-traffic-5g.

## Key technical points (ZH)

- 在 OAI gNB 中实现自定义 E3 服务模型：上行在 CRC 之后、下行在传输块进入 HARQ 缓冲时取数，写入环形缓冲区。
- 每条记录约 42 字节；典型 UE 在 E3 接口上约增加 2 kB/s，数据集中最繁忙的 UE 也低于 60 kB/s。
- 有背景流量时窗口长度很关键：在最高背景强度下，从 5 秒窗口增至 30 秒使平均检出率提高 26.8 个百分点，无背景时为 10.4 个百分点。
- 9 dB 衰减下多数情况损失不超过 6 个百分点；5 秒窗口的 Transformer 损失 10.7 个百分点。
- 12 dB 衰减下，CNN 仅在 30 秒窗口超过 90%。
- 评估基于射频仿真器测试床与回放流量，并非空口实测。
- 数据集与代码发布于 github.com/valeriot30/agentic-traffic-5g。

## Why it matters / what's new (EN)

The paper moves traffic classification from RIC xApps working on aggregated KPIs to a dApp on the CU/DU working on per-PDU records, and applies it to deciding whether a device is running an agent at all. The authors note that a detection could be turned into a scheduling action or a dedicated slice.

## Why it matters / what's new (ZH)

论文把流量分类从基于聚合 KPI 的 RIC xApp 下沉到 CU/DU 上基于逐 PDU 记录的 dApp，并用于判断设备是否在运行智能体。作者指出，检出结果可转化为调度动作或分配专用切片。

## Images
![System architecture: agent on the UE, custom E3 service model and dApp at the gNB | 系统架构：UE 上的智能体、gNB 侧自定义 E3 服务模型与 dApp](https://arxiv.org/html/2612.36490v1/architecture.png)
