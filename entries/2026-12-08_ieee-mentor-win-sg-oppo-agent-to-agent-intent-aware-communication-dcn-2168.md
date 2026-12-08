---
id: 2026-12-08_ieee-mentor-win-sg-oppo-agent-to-agent-intent-aware-communication-dcn-2168
date_published: 2026-12-06
date_found: 2026-12-08
technology: wifi
type: ieee-document
title_en: "IEEE 802.11 WIN SG: Agent-to-Agent intent-aware communication between STAs, OPPO (DCN 11-26-2168r1)"
title_zh: "IEEE 802.11 WIN SG：STA 之间基于意图的智能体到智能体（A2A）通信，OPPO（DCN 11-26-2168r1）"
url: "https://mentor.ieee.org/802.11/documents?is_dcn=2168&is_year=2026"
source_quality: full
topics: [WIN SG, Wi-Fi 9, Agent-to-Agent, A2A, intent, STA-to-STA interaction, TWT, AI agent, DCN 11-26-2168]
topic_primary: agentic-wifi
topics_secondary: [wifi8-uhr, wifi-for-ai]
novelty_score: 4
---

## Summary (EN)
DCN 11-26-2168r1, "Agent-to-Agent communication in WIN", is a 10-slide PowerPoint dated 2026-12-06 by Sam Shi (OPPO) with co-authors Weijie Xu, Chaoming Luo, Liuming Lu, Chuanfeng He, Jiqing Ni and Yinan Qi, uploaded to the 802.11 Mentor WIN SG listing at 01:06 ET on 07-Dec-2026. It is a proposal by its authors to the WLAN Intelligent Networking Study Group (WIN SG, the group whose background slide describes it as formed to develop a new MAC and PHY amendment with the intent of creating a PAR and CSD), not a group decision. The document discusses an AI agent used for communication and Agent-to-Agent (A2A) communication in Wi-Fi 9, covering motivation, benefits, the relationship with existing STA-to-STA interaction, and use cases.

The motivation slide describes existing STA-to-STA interaction as standardized, parameterized signalling: a STA sends parameters (bandwidth, latency, packet loss rate, MCS, etc.) and the peer STA can accept, modify, negotiate or reject them, with the individual TWT setup procedure (TWT setup request with requested parameters, TWT setup response with negotiated parameters, then TWT SP operation) given as the example. The stated limitations are that a requesting STA may have underlying objectives or constraints unknown to the peer, and that the responding STA may lack the context to choose the configuration that best meets the requester's needs. The proposal is that a "communication AI agent" that understands the STA's underlying intention could enable "Intelligent Networking"; the slides state this agent can be part of an application-layer AI agent, an embedded entity in 802.11 MAC/PHY, or both with collaboration.

The A2A functionality is illustrated with an intent example given on the slide: "I want to minimize my power consumption while supporting periodic uplink traffic of 20 KB every 100 ms, with a maximum tolerable latency of 120 ms. My remaining battery level is 10%." The document says that, as an initial step, predefined structured intent representations can be used to reduce processing complexity, while natural-language intent expression may be supported in the future. On the relationship with existing procedures, the slides say A2A and STA2STA operate at different logical levels, that their procedures may be independent, that A2A information can guide STA2STA parameter negotiation and configuration, and that A2A interaction can use 802.11 MAC signalling through new frames or extended existing frames. Two use cases are titled (Intent Communication: a STA plays online gaming; Environment Perception: a STA running an application under low-battery and thermal constraints). In the first, the STA agent derives the gaming intent and context (latency requirements, traffic patterns) and sends them to the AP agent, which may ask for more information, weighs them with channel conditions and network load, and determines QoS treatment, TWT parameters and MLO link selection. In the second, the STA agent detects a low battery (15%), elevated temperature and an active latency-sensitive application and sends its constraints, needs and objectives; the AP agent senses congestion, OBSS interference, available radio resources and link quality and optimizes radio resources, traffic priority, EDCA parameters and MCS. Both flows include feedback between the agents.

The slides list five claimed benefits (intent-aware communication, context-aware optimization, predictable QoS and user experience, better energy efficiency, higher signalling robustness, the last described as exchanging only updated intent or context instead of renegotiating all WLAN parameters). The proposal slide asks WIN SG to investigate A2A intent-aware communication as part of intelligent network capability, to study A2A capability indication, information formats, exchange/update procedures and agent feedback (initially from predefined structured intent representations), and to evaluate new or extended 802.11 MAC signalling and coordination with existing WLAN procedures. The document contains no frame format, field definition, simulation or measurement.

## Summary (ZH)
DCN 11-26-2168r1《Agent-to-Agent communication in WIN》是一份 10 页 PowerPoint，文档日期 2026-12-06，作者 Sam Shi（OPPO），共同作者 Weijie Xu、Chaoming Luo、Liuming Lu、Chuanfeng He、Jiqing Ni、Yinan Qi，于 2026 年 12 月 7 日 01:06（美东）上传至 802.11 Mentor 的 WIN SG 列表。它是作者向 WLAN 智能组网研究组（WIN SG；其背景页称该组为制定新的 MAC 与 PHY 修订、意在形成 PAR 和 CSD 而成立）提出的提案，并非该组的决定。文档讨论用于通信的 AI 智能体以及 Wi-Fi 9 中的智能体到智能体（A2A）通信，涵盖动机、收益、与现有 STA 间交互的关系以及用例。

动机页把现有 STA 间交互描述为标准化、参数化的信令：一个 STA 发送参数（带宽、时延、丢包率、MCS 等），对端 STA 可以接受、修改、协商或拒绝，并以单独 TWT 建立流程（携带请求参数的 TWT 建立请求、携带协商后参数的 TWT 建立响应、随后按 TWT SP 运行）为例。文中列出的局限是：发出请求的 STA 可能有对端不知道的潜在目标或约束，而响应方可能缺乏足够上下文来选出最符合请求方需求的配置。提案认为，理解 STA 潜在意图的“通信 AI 智能体”可以支撑“智能组网（Intelligent Networking）”；幻灯片称该智能体可以是应用层 AI 智能体的一部分、嵌入 802.11 MAC/PHY 的实体，或两者协作。

A2A 功能以幻灯片上给出的意图示例说明：“我希望在支持每 100 ms 上行 20 KB 周期业务、最大可容忍时延 120 ms 的前提下，使功耗最小。我的剩余电量为 10%。”文档称，初始阶段可使用预定义的结构化意图表示以降低处理复杂度，未来可再支持自然语言形式的意图表达。关于与现有流程的关系，幻灯片称 A2A 与 STA2STA 工作在不同的逻辑层次，二者流程可以相互独立，A2A 信息可以指导 STA2STA 的参数协商与配置，A2A 交互可以利用 802.11 MAC 信令，通过新帧或扩展现有帧来承载。文中给出两个用例标题（意图通信：STA 玩在线游戏；环境感知：STA 运行应用时处于低电量和热约束）。在第一个用例中，STA 智能体得出游戏意图和上下文（时延要求、业务模式）并发送给 AP 智能体；后者可索取更多信息，结合信道状况和网络负载，确定 QoS 处理、TWT 参数和 MLO 链路选择。在第二个用例中，STA 智能体检测到低电量（15%）、温度升高和正在运行的时延敏感应用，发送其约束、需求和目标；AP 智能体感知拥塞、OBSS 干扰、可用无线资源和链路质量，并优化无线资源、业务优先级、EDCA 参数和 MCS。两个流程都包含智能体之间的反馈。

幻灯片列出五项所称收益（意图感知通信、上下文感知优化、可预测的 QoS 与用户体验、更好的能效、更高的信令鲁棒性；最后一项被描述为只交换更新后的意图或上下文，而不是重新协商全部 WLAN 参数）。提案页请求 WIN SG 把 A2A 意图感知通信作为智能网络能力的一部分进行研究，研究 A2A 能力指示、信息格式、交换/更新流程以及智能体反馈（初始阶段基于预定义的结构化意图表示），并评估新增或扩展的 802.11 MAC 信令以及与现有 WLAN 流程的协同。文档未包含帧格式、字段定义、仿真或测量。

## Key technical points (EN)
- **DCN 11-26-2168r1 · WIN SG** — Agent-to-Agent communication in WIN. Sam Shi et al. (OPPO), dated 2026-12-06, uploaded 07-Dec-2026 01:06 ET. [document](https://mentor.ieee.org/802.11/documents?is_dcn=2168&is_year=2026)
- Premise stated on the slides: existing STA-to-STA interaction exchanges standardized parameters (bandwidth, latency, packet loss rate, MCS, etc.) that the peer can accept, modify, negotiate or reject, for example in individual TWT setup.
- Limitations of parameterized signalling as stated: the requester's underlying objectives or constraints are unknown to the peer, and the responder may not know enough context to pick the best configuration.
- Proposed concept: a "communication AI agent" (part of an application-layer agent, an embedded 802.11 MAC/PHY entity, or both) that exchanges high-level intent, context, objectives and constraints with the peer, in addition to WLAN parameters.
- Example intent on the slide: minimize power consumption with periodic uplink of 20 KB every 100 ms, maximum tolerable latency 120 ms, remaining battery 10%.
- Initial step: predefined structured intent representations; natural-language intent expression "may be supported in the future".
- A2A and STA2STA operate at different logical levels; A2A information can guide STA2STA negotiation; A2A may use new or extended 802.11 MAC frames.
- Asks of WIN SG: investigate A2A intent-aware communication; study capability indication, information formats, exchange/update procedures and agent feedback; evaluate new or extended MAC signalling and coordination with existing procedures.

## Key technical points (ZH)
- **DCN 11-26-2168r1 · WIN SG** — Agent-to-Agent communication in WIN。Sam Shi 等（OPPO），文档日期 2026-12-06，于 2026 年 12 月 7 日 01:06（美东）上传。[文档链接](https://mentor.ieee.org/802.11/documents?is_dcn=2168&is_year=2026)
- 幻灯片所述前提：现有 STA 间交互交换标准化参数（带宽、时延、丢包率、MCS 等），对端可接受、修改、协商或拒绝，例如单独 TWT 建立。
- 所述参数化信令的局限：请求方的潜在目标或约束对端不知道，响应方可能没有足够上下文来选出最佳配置。
- 提出的概念：“通信 AI 智能体”（应用层智能体的一部分、嵌入 802.11 MAC/PHY 的实体，或两者协作），在 WLAN 参数之外与对端交换高层意图、上下文、目标和约束。
- 幻灯片上的意图示例：在每 100 ms 上行 20 KB 周期业务、最大可容忍时延 120 ms、剩余电量 10% 的条件下使功耗最小。
- 初始阶段：预定义的结构化意图表示；自然语言意图表达“未来可再支持”。
- A2A 与 STA2STA 工作在不同的逻辑层次；A2A 信息可指导 STA2STA 协商；A2A 可使用新增或扩展的 802.11 MAC 帧。
- 对 WIN SG 的请求：研究 A2A 意图感知通信；研究能力指示、信息格式、交换/更新流程和智能体反馈；评估新增或扩展的 MAC 信令及其与现有流程的协同。

## Why it matters / what's new (EN)
The document is a study-group-stage discussion contribution from one author group, not adopted text, and it specifies no frame formats or fields. What it adds to this KB is a concrete statement, from a WIN SG contributor, of what "AI agent" could mean inside the MAC-level signalling of the next amendment: an intent layer sitting beside, and steering, parameter negotiation such as TWT setup. The KB already holds WIN SG material on AI service traffic (2026-11-10_ieee-mentor-win-sg-ai-services-traffic-states-multi-flow-dcn-2054) and on the AI Offload SG, whose initial CSD text (2026-12-08_ieee-mentor-ai-offload-sg-initial-csd-text-ai-offload-use-cases-dcn-979) separately lists an agent-to-agent use case with AP-hosted agents; the two documents come from different study groups and this entry does not claim they are related beyond both naming A2A.

## Why it matters / what's new (ZH)
该文档是单一作者团队在研究组阶段提交的讨论性贡献，不是已采纳文本，未规定帧格式或字段。它为本知识库补充的是 WIN SG 贡献者对“AI 智能体”在下一代修订的 MAC 层信令中可能含义的具体陈述：在 TWT 建立等参数协商之外、并对其进行引导的意图层。本库已有 WIN SG 关于 AI 业务流量的材料（2026-11-10_ieee-mentor-win-sg-ai-services-traffic-states-multi-flow-dcn-2054），以及 AI Offload SG 的初始 CSD 文本（2026-12-08_ieee-mentor-ai-offload-sg-initial-csd-text-ai-offload-use-cases-dcn-979），后者另外列出了由 AP 托管智能体的智能体到智能体用例；两份文档来自不同研究组，本条目除二者都提到 A2A 外，不声称二者有其他关联。
