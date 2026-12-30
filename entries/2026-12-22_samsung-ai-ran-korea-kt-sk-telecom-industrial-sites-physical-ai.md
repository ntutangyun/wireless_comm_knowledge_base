---
id: 2026-12-22_samsung-ai-ran-korea-kt-sk-telecom-industrial-sites-physical-ai
date_published: 2026-12-09
date_found: 2026-12-22
technology: cellular
type: industry-news
title_en: "Samsung Advances AI RAN in Korea on the Road to 6G (KT shipyard welding robots, SK Telecom petrochemical patrol robot)"
title_zh: "三星在韩国推进 AI RAN 迈向 6G（KT 造船厂焊接机器人、SK 电信石化厂巡检机器人）"
url: "https://news.samsung.com/global/samsung-advances-ai-ran-in-korea-on-the-road-to-6g"
source_quality: full
topics: [AI RAN, Network in a Server, NIS, vRAN, Massive MIMO, KT, SK Telecom, physical AI, industrial 5G, 6G Vision Fest]
topic_primary: cellular-ai
topics_secondary: [cellular-ai, 6g-vision]
novelty_score: 3
---

## Summary (EN)

In a press release dated 9 December 2026 on the Samsung Global Newsroom, Samsung Electronics reports progress in its AI RAN collaborations with KT and SK Telecom in Korea, "moving from project kick-off to on-site network deployment and validation on the path to AI-native 6G". The release says Samsung was recently selected as the sole global vendor for both of Korea's "Hyper AI Network" projects, part of the Ministry of Science and ICT's (MSIT) Hyper AI Network initiative; the release says the work supports the government's "AI Highway" agenda.

Over the past few months, Samsung says it deployed its Network in a Server (NIS) and Massive MIMO radios at a shipyard and a petrochemical facility together with KT and SK Telecom, and completed a series of field tests. The release describes NIS as consolidating core and radio access functions with AI RAN capabilities onto a software-based edge AI platform, processing data locally for low latency and high reliability. In November the companies completed end-to-end integration between the network and on-site robots.

Two sites are described. At the HD Hyundai Samho shipyard (with KT), the network supports AI quadruped welding robots that work in confined spaces such as a ship's double bottom; the robots detect their surroundings in real time, navigate to work areas, weld, and can halt immediately if an obstacle is detected. NIS equipped with an AMD EPYC 8004 Server CPU provides 5G connectivity to a GPU at the edge that powers the robot and its control application, and KT plans to expand trials to other robotic services in 2027. At an SK Incheon Petrochem facility (with SK Telecom), the network connects a quadruped patrol robot in high-risk zones, transmitting HD video in real time to detect fires and safety violations; when mobile CCTV units first detect an event such as a fire, the AI RAN system dispatches the robot to inspect camera blind spots, and video plus AI-generated insights go to a control system. SK Telecom will validate an industrial safety monitoring system through this workflow, and a GPU is already integrated into Samsung's CPU-based NIS there.

## Summary (ZH)

三星电子在三星全球新闻中心 2026 年 12 月 9 日发布的新闻稿中，报告了其与韩国 KT、SK 电信的 AI RAN 合作进展，称已"从项目启动进入现场网络部署与验证，迈向 AI 原生 6G"。稿件称三星近期被选为韩国两个"Hyper AI Network"项目的唯一全球供应商，这两个项目属于科学技术信息通信部（MSIT）的 Hyper AI Network 倡议；稿件称相关进展支持政府的"AI Highway"议程。

三星称，过去几个月中，它与 KT 和 SK 电信一起在一处造船厂和一处石化厂部署了其 Network in a Server（NIS）和 Massive MIMO 射频单元，并完成了一系列现场测试。稿件将 NIS 描述为把核心网与无线接入功能连同 AI RAN 能力整合到基于软件的边缘 AI 平台上，在本地处理数据以获得低时延和高可靠性。11 月，各方完成了网络与现场机器人之间的端到端集成。

稿件描述了两个现场。在 HD 现代三湖（HD Hyundai Samho）造船厂（与 KT 合作），网络支持 AI 四足焊接机器人在船舶双层底等狭小空间作业；机器人实时感知周围环境、导航到作业区域并焊接，一旦检测到障碍物可立即停止。配备 AMD EPYC 8004 服务器 CPU 的 NIS 为驱动机器人及其控制应用的边缘 GPU 提供 5G 连接，KT 计划于 2027 年把试验扩展到其他机器人服务。在 SK 仁川石化（SK Incheon Petrochem）厂区（与 SK 电信合作），网络连接高风险区域的四足巡检机器人，实时回传高清视频以发现火情和安全违规；当移动 CCTV 率先发现火灾等事件时，AI RAN 系统会调度机器人检查摄像头盲区，视频与 AI 生成的分析结果被送至控制系统。SK 电信将借此流程验证工业安全监控系统，该处基于 CPU 的三星 NIS 中已集成 GPU。

## Key technical points (EN)

- Platform: Samsung Network in a Server (NIS) with Massive MIMO radios; per the release, NIS consolidates core and radio access functions plus AI RAN capabilities on a software-based edge AI platform.
- Compute: NIS at the shipyard is equipped with an AMD EPYC 8004 Server CPU and provides 5G connectivity to an edge GPU running the robot's control application; at the petrochemical site a GPU is already integrated into the CPU-based NIS.
- Samsung's stated vRAN position: a software-driven, programmable virtualized RAN lets operators combine compute platforms, using general-purpose CPUs across a range of workloads and selectively adding GPUs for acceleration; the release cites collaboration with Intel across commercial vRAN deployments and a track record with AMD.
- KT / HD Hyundai Samho: AI quadruped welding robots; real-time sensing, navigation and welding in confined spaces; immediate halt on obstacle detection; KT plans further accuracy/efficiency work and trials of other robotic services in 2027.
- SK Telecom / SK Incheon Petrochem: quadruped patrol robot with real-time HD video; the AI RAN system dispatches the robot when mobile CCTV units first detect an event such as a fire; footage and AI-generated insights are sent to a control system; SK Telecom will validate an industrial safety monitoring system.
- Timeline given: field tests over the past few months; end-to-end network-to-robot integration completed in November 2026; Samsung is showcasing AI RAN and 6G technology at 6G Vision Fest 2026 in Incheon, 8 to 11 December 2026.
- Attributed statements: Angelo Jeongho Park (Samsung, Executive Vice President and Head of Global Strategic Sales, Networks Business) and Rémy Pascal (Omdia, Practice Leader, Mobile Infrastructure).
- Not stated in the release: latency, throughput, reliability or energy measurements, number of robots or sites beyond the two described, or commercial terms.

## Key technical points (ZH)

- 平台：三星 Network in a Server（NIS）及 Massive MIMO 射频单元；稿件称 NIS 把核心网与无线接入功能连同 AI RAN 能力整合到基于软件的边缘 AI 平台上。
- 算力：造船厂的 NIS 配备 AMD EPYC 8004 服务器 CPU，为运行机器人控制应用的边缘 GPU 提供 5G 连接；石化厂处基于 CPU 的 NIS 中已集成 GPU。
- 三星阐述的 vRAN 立场：软件驱动、可编程的虚拟化 RAN 使运营商可组合不同算力平台，在多种工作负载上使用通用 CPU，并在需要加速时选择性引入 GPU；稿件提到与 Intel 在商用 vRAN 部署上的长期合作以及与 AMD 的合作记录。
- KT / HD 现代三湖：AI 四足焊接机器人；在狭小空间中实时感知、导航与焊接；检测到障碍物即刻停止；KT 计划继续提升精度与效率，并在 2027 年试验其他机器人服务。
- SK 电信 / SK 仁川石化：配备实时高清视频的四足巡检机器人；移动 CCTV 率先发现火灾等事件时，AI RAN 系统调度该机器人；视频与 AI 生成的分析结果送至控制系统；SK 电信将验证工业安全监控系统。
- 给出的时间线：过去几个月进行现场测试；2026 年 11 月完成网络与机器人的端到端集成；三星在 2026 年 12 月 8 日至 11 日于仁川举行的 6G Vision Fest 2026 上展示 AI RAN 与 6G 技术。
- 署名发言：Angelo Jeongho Park（三星，网络业务全球战略销售负责人、执行副总裁）与 Rémy Pascal（Omdia，移动基础设施业务负责人）。
- 稿件未给出：时延、吞吐、可靠性或能耗测量数据，除所述两处外的机器人或站点数量，以及商业条款。

## Why it matters / what's new (EN)

This is a vendor press release, so the results are Samsung's own description of deployments rather than measured performance. What it adds is a concrete account of AI RAN in operator-led industrial pilots in Korea: a CPU-based NIS with an edge GPU supporting robot workloads at a shipyard and a petrochemical site, with network-to-robot integration completed in November 2026. It is separate from the Verizon/Samsung vRAN launch release of 10 December 2026 already in this KB (2026-12-17_samsung-verizon-launch-sites-next-generation-vran-intel-xeon-6), which covers commercial vRAN sites in the United States; this item covers pilots in Korea with KT and SK Telecom. The page lists an earlier Samsung release on the Korean AI RAN projects dated 23 September 2026, which this entry does not summarise.

## Why it matters / what's new (ZH)

这是一篇厂商新闻稿，其中的结果是三星对部署情况的自述，而非实测性能。它补充的是韩国运营商牵头的工业试点中 AI RAN 的具体情形：基于 CPU 的 NIS 配合边缘 GPU，在造船厂与石化厂支撑机器人业务，网络与机器人的集成于 2026 年 11 月完成。本条与知识库中已有的 2026 年 12 月 10 日 Verizon/三星 vRAN 商用站点新闻稿（2026-12-17_samsung-verizon-launch-sites-next-generation-vran-intel-xeon-6，涉及美国商用 vRAN 站点）是不同事件；本条涉及与 KT、SK 电信在韩国的试点。页面还列出了一篇 2026 年 9 月 23 日关于韩国 AI RAN 项目的三星早期稿件，本条未对其作摘要。

## Images

None.
