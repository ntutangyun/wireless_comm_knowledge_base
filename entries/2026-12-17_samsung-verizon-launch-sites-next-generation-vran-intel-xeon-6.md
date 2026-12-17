---
id: 2026-12-17_samsung-verizon-launch-sites-next-generation-vran-intel-xeon-6
date_published: 2026-12-10
date_found: 2026-12-17
technology: cellular
type: industry-news
title_en: "Verizon and Samsung Launch Sites With Next-Generation vRAN (Intel Xeon 6 SoC, 2.5x capacity, 1.75x performance per watt)"
title_zh: "Verizon 与三星推出下一代 vRAN 商用站点（Intel Xeon 6 SoC，容量 2.5 倍、每瓦性能 1.75 倍）"
url: "https://news.samsung.com/global/verizon-and-samsung-launch-sites-with-next-generation-vran"
source_quality: full
topics: [vRAN, Samsung, Verizon, Intel Xeon 6, AI-RAN, CPU-based AI RAN, Massive MIMO, commercial deployment, HPE ProLiant, Wind River]
topic_primary: open-ran
topics_secondary: [cellular-ai, 5g-nr]
novelty_score: 3
---

## Summary (EN)

In a press release dated 10 December 2026 on the Samsung Global Newsroom, Samsung Electronics and Verizon announce the launch of commercial sites using Samsung's virtualized RAN (vRAN) on the Intel Xeon 6 SoC with up to 72 cores. The release says this builds on a lab validation announced in 2024 and a commercial call earlier in 2026 (Samsung's wording includes "industry-first"; that is the companies' own claim), and describes a unified platform that already supports 4G, 5G and AI RAN simultaneously in commercial networks.

The reported live-network gains are against 4th Gen Intel Xeon processors: 2.5 times higher cell capacity, supporting both FDD and Massive MIMO TDD cells together (across nine Massive MIMO radios) on a single server, and 1.75 times higher performance per watt. The platform runs on HPE ProLiant Gen12 servers with a Wind River cloud platform and supports multi-tenancy, so additional functions such as a virtualized cell site router (vCSR) can run alongside the vRAN on shared compute.

On AI, the release says the platform dynamically allocates compute between network processing and AI tasks within a general-purpose, CPU-based architecture. It names three Samsung AI RAN capabilities: AI Uplink and Downlink Channel Classifiers that adapt transmissions to real-time channel conditions, and AI Link Adaptation that predicts transmission outcomes to reduce retransmissions and conserve power. Samsung adds that these capabilities also run on earlier-generation Intel Xeon processors already deployed in Verizon's network, so AI RAN does not require new hardware there. The release carries attributed statements from Matt Butz (Verizon, Vice President of Network Planning), Jisha Hall (Samsung Electronics America) and Kevork Kechichian (Intel Data Center Group).

## Summary (ZH)

三星电子与 Verizon 在三星全球新闻中心 2026 年 12 月 10 日发布的新闻稿中宣布，采用三星虚拟化 RAN（vRAN）、基于最多 72 核的 Intel Xeon 6 SoC 的商用站点已投入运行。稿件称这建立在 2024 年宣布的实验室验证和 2026 年早些时候的一次商用通话之上（三星的表述含“业界首次”，属两家公司的自述），并描述了一个已在商用网络中同时支持 4G、5G 和 AI RAN 的统一平台。

稿件报告的现网收益是相对于第四代 Intel Xeon 处理器而言：单个小区容量提高 2.5 倍，在单台服务器上同时支持 FDD 与 Massive MIMO TDD 小区（涉及九部 Massive MIMO 射频单元），每瓦性能提高 1.75 倍。该平台运行在 HPE ProLiant Gen12 服务器和 Wind River 云平台上，支持多租户，因此虚拟化小区站点路由器（vCSR）等其他功能可与 vRAN 在共享算力上共存。

在 AI 方面，稿件称该平台在通用、基于 CPU 的架构内于网络处理与 AI 任务之间动态分配算力。稿件点名了三星的三项 AI RAN 能力：根据实时信道条件调整传输的 AI 上行与下行信道分类器，以及通过预测传输结果以减少重传、节省功耗的 AI 链路自适应。三星还称这些能力也可运行在 Verizon 网络中已部署的早期 Intel Xeon 处理器上，因此在该处无需新硬件即可采用 AI RAN。稿件包含 Matt Butz（Verizon 网络规划副总裁）、Jisha Hall（三星电子美国）和 Kevork Kechichian（Intel 数据中心事业部）的署名发言。

## Key technical points (EN)

- Hardware / software stack: Samsung vRAN software, Intel Xeon 6 SoC (up to 72 cores), HPE ProLiant Gen12 server, Wind River cloud platform.
- Reported results versus 4th Gen Intel Xeon (companies' figures): 2.5x cell capacity; 1.75x performance per watt; one server carrying FDD and Massive MIMO TDD cells across nine Massive MIMO radios.
- Multi-tenancy: a vCSR can run alongside vRAN on the same compute, which the release says lets operators consolidate RAN processing and routing and reduce separate hardware.
- AI RAN: CPU-based dynamic allocation between network and AI tasks; AI Uplink / Downlink Channel Classifiers and AI Link Adaptation named; described as available on earlier Xeon generations in Verizon's network.
- Not stated in the release: number of live sites, absolute power savings, cost figures, or the measurement conditions behind the capacity and efficiency ratios.

## Key technical points (ZH)

- 软硬件栈：三星 vRAN 软件、Intel Xeon 6 SoC（最多 72 核）、HPE ProLiant Gen12 服务器、Wind River 云平台。
- 相对第四代 Intel Xeon 的报告结果（两家公司的数字）：小区容量 2.5 倍；每瓦性能 1.75 倍；一台服务器承载涉及九部 Massive MIMO 射频单元的 FDD 与 Massive MIMO TDD 小区。
- 多租户：vCSR 可与 vRAN 在同一算力上运行，稿件称这使运营商能整合 RAN 处理与路由并减少独立硬件。
- AI RAN：基于 CPU 在网络与 AI 任务间动态分配；点名了 AI 上行 / 下行信道分类器与 AI 链路自适应；稿件称其可在 Verizon 网络中的早期 Xeon 代际上使用。
- 稿件未说明：商用站点数量、绝对节电量、成本数据，以及容量和能效倍数对应的测量条件。

## Why it matters / what's new (EN)

This is the originating vendor release for a CPU-based vRAN and AI RAN deployment, a counterpart to the GPU-based AI-RAN work in the KB and to the Ericsson AI RAN press release of 2026-12-14 (published 2026-12-11), which reports AI in RAN at more than 60,000 commercial sites on Ericsson's own platform. All figures are self-reported by the companies, expressed as ratios against an earlier Xeon generation, with no site counts or measurement conditions disclosed. Trade-press coverage of the same launch was not read for this entry.

## Why it matters / what's new (ZH)

这是基于 CPU 的 vRAN 与 AI RAN 部署的厂商原始新闻稿，可与知识库中基于 GPU 的 AI-RAN 工作，以及 2026 年 12 月 14 日收录的爱立信 AI RAN 新闻稿（发布于 2026 年 12 月 11 日，称其自有平台上的 AI in RAN 已部署于 6 万余个商用站点）对照阅读。所有数据均为公司自报，以相对早期 Xeon 代际的倍数表示，未披露站点数量和测量条件。本条目未阅读对同一发布的行业媒体报道。

## Images

None.
