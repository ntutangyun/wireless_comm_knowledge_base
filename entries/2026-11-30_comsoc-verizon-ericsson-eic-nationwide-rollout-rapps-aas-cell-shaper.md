---
id: 2026-11-30_comsoc-verizon-ericsson-eic-nationwide-rollout-rapps-aas-cell-shaper
date_published: 2026-11-03
date_found: 2026-11-30
type: industry-news
technology: cellular
title_en: "Verizon and Ericsson Advance AI-Native RAN Operations with Nationwide EIC Rollout"
title_zh: "Verizon 与 Ericsson 以全国部署 EIC 推进 AI 原生 RAN 运维"
url: "https://techblog.comsoc.org/2026/11/03/verizon-and-ericsson-advance-ai-native-ran-operations-with-nationwide-eic-rollout/"
source_quality: full
topics: [Verizon, Ericsson, EIC, rApp, SMO, Non-RT-RIC, Massive-MIMO, cell-shaping, FWA, network-autonomy, TM-Forum-L4]
topic_primary: open-ran
topics_secondary: [cellular-ai, cellular-massive-mimo]
novelty_score: 3
---

## Summary (EN)

An IEEE ComSoc Technology Blog post by Alan Weissberger (3 November 2026) reports that Verizon and Ericsson are expanding their collaboration on AI-native RAN automation, with a planned nationwide deployment of the Ericsson Intelligent Controller (EIC), a software platform for running rApps that the post says was co-developed by Ericsson and Verizon. Per the post, EIC is a new product within the Ericsson Intelligent Automation Platform (EIAP), described as Ericsson's Open RAN-aligned service management and orchestration (SMO) solution. The stated goals are better network performance, automated optimisation, and Verizon's longer-term aim of Level 4 network autonomy under the TM Forum framework.

The post says the companies demonstrated EIC and its rApps in a live network using AI-based cell shaping and traffic steering on Massive MIMO antennas. In field deployment the AAS Cell Shaper rApp reportedly produced up to 8.9 percent gain in downlink data radio bearer throughput and up to 8 percent gain in uplink UE throughput. The post cautions that geographic scope, test duration, baseline conditions, radio configuration and measurement method were not disclosed, so the figures should not be read as nationwide averages. A second use case applies a Connected Mode Inter-RAT handover methodology to fix failed LTE-to-5G SA transitions for fixed wireless access devices; the companies say it removes manual intervention.

Verizon plans to deploy EIC nationally during 2026, with further internally and Ericsson-developed rApps named as Cell Anomaly Detector, Root Cause Explainer and Anomaly General Optimizer, for which no detailed specifications have been given. The post outlines a six-step closed loop (monitor, detect, diagnose, optimise, actuate, verify), lists EIAP capabilities (4G/5G RAN and Ericsson core support, Non-RT RIC execution environment, O-RAN R1 interface, lifecycle management, analytics and AI/ML workflows, policy management, controlled actuation) and says Ericsson reports more than 100 available rApps from over 100 ecosystem members.

## Summary (ZH)

IEEE ComSoc 技术博客上 Alan Weissberger 的一篇文章（2026 年 11 月 3 日）报道，Verizon 与 Ericsson 正在扩大 AI 原生 RAN 自动化合作，计划在全国范围部署 Ericsson Intelligent Controller（EIC）；文章称该软件平台用于运行 rApp，由 Ericsson 与 Verizon 联合开发。据文章，EIC 是 Ericsson Intelligent Automation Platform（EIAP）中的新产品，被描述为 Ericsson 与 Open RAN 对齐的服务管理与编排（SMO）方案。所述目标是提升网络性能、实现自动化优化，以及 Verizon 在 TM Forum 框架下实现 4 级（L4）网络自治的长期目标。

文章称双方在现网中演示了 EIC 及其 rApp，在大规模 MIMO 天线上采用基于 AI 的小区整形与流量引导。据称外场部署的 AAS Cell Shaper rApp 使下行数据无线承载吞吐最高提升 8.9%、上行终端吞吐最高提升 8%。文章提醒，地理范围、测试时长、基线条件、无线配置与测量方法均未披露，因此这些数字不应被理解为全国平均值。第二个用例采用连接态跨制式（Inter-RAT）切换方法，修复固定无线接入终端从 LTE 到 5G SA 的失败切换；双方称这消除了人工干预。

Verizon 计划在 2026 年内全国部署 EIC，另有内部及 Ericsson 开发的 rApp 被点名，即 Cell Anomaly Detector、Root Cause Explainer 与 Anomaly General Optimizer，尚无详细规格。文章概述了六步闭环（监控、检测、诊断、优化、执行、验证），列出 EIAP 能力（4G/5G RAN 与 Ericsson 核心网支持、Non-RT RIC 执行环境、O-RAN R1 接口、生命周期管理、分析与 AI/ML 工作流、策略管理、受控执行），并称 Ericsson 报告有来自 100 多个生态成员的 100 多个可用 rApp。

## Key technical points (EN)

- Headline field numbers (AAS Cell Shaper rApp): up to 8.9 percent downlink DRB throughput and up to 8 percent uplink UE throughput; methodology, scope and baseline undisclosed per the post.
- Stated objectives: RAN autonomy through open, programmable interfaces; AI-based optimisation via rApps for radio performance, traffic distribution and efficiency; operator-controlled innovation, with Verizon able to build its own rApps alongside Ericsson's.
- FWA mobility: an automated Connected Mode Inter-RAT handover methodology addresses failed LTE-to-5G SA transitions; the post contrasts 5G NSA (LTE/EPC anchor) with 5G SA.
- The post warns that open interfaces do not by themselves mean a fully interoperable multivendor RAN or that Verizon is replacing its RAN hardware, and that Open RAN automation can run alongside conventional purpose-built infrastructure.
- Autonomy framing: the post notes that the TM Forum Level 4 definition (highly autonomous, predictive, active closed-loop) is assessed per scenario and domain, and that success in one function does not mean the whole network has reached L4. Its listed requirements include reliable monitoring, accurate models, measurable closed-loop verification, cross-application coordination, policy and security safeguards and human oversight.

## Key technical points (ZH)

- 外场头条数字（AAS Cell Shaper rApp）：下行 DRB 吞吐最高 8.9%、上行终端吞吐最高 8%；据文章，方法、范围与基线均未披露。
- 所述目标：通过开放、可编程接口实现 RAN 自治；通过 rApp 实现基于 AI 的无线性能、流量分布与效率优化；由运营商主导的创新，Verizon 可在 Ericsson 的 rApp 之外自行开发 rApp。
- FWA 移动性：自动化的连接态跨制式切换方法用于处理 LTE 到 5G SA 的失败切换；文章对比了 5G NSA（LTE/EPC 锚点）与 5G SA。
- 文章提醒，开放接口本身并不意味着多厂商 RAN 完全可互操作，也不意味着 Verizon 正在替换其 RAN 硬件；Open RAN 自动化可与传统专用基础设施并存。
- 自治框架：文章指出，TM Forum 的 L4 定义（高度自治、预测性、主动闭环）按场景与域评估，单一功能的成功不代表全网达到 L4。其列出的要求包括可靠监控、准确模型、可度量的闭环验证、跨应用协调、策略与安全保障以及人工监督。

## Why it matters / what's new (EN)

This is operator-vendor deployment news about an SMO/rApp platform on live 4G/5G networks, reported secondhand by a ComSoc blog that does not give the underlying test conditions. The throughput gains are therefore best read as "up to" figures reported by Ericsson and Verizon, not as general performance. The post states that ChatGPT was used for research and writing it.

## Why it matters / what's new (ZH)

本条目是运营商与厂商在现网 4G/5G 上部署 SMO/rApp 平台的新闻，由 ComSoc 博客二手转述，且未给出底层测试条件。因此吞吐增益宜视为 Ericsson 与 Verizon 报告的“最高”数值，而非一般性能。文章称其研究与撰写使用了 ChatGPT。

## Images

None.
