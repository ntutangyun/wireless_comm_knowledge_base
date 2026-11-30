---
id: 2026-11-30_ieee-mentor-ai-offload-sg-november-2026-plenary-minutes-par-csd-approval-dcn-2389
date_published: 2026-11-27
date_found: 2026-11-30
technology: wifi
type: ieee-document
title_en: "IEEE 802.11 AI Offload SG: November 2026 plenary minutes - PAR and CSD comment responses approved, AIO submissions discussed (DCN 11-26-2389r0)"
title_zh: "IEEE 802.11 AI Offload SG：2026 年 11 月全会纪要——PAR 与 CSD 意见答复获通过，AIO 各提案的讨论（DCN 11-26-2389r0）"
url: "https://mentor.ieee.org/802.11/documents?is_dcn=2389&is_year=2026"
source_quality: full
topics: [AI Offload, AIO, PAR, CSD, service discovery, authentication, roaming, WLAN]
topic_primary: wifi-for-ai
topics_secondary: [agentic-wifi, roaming-mobility, security-privacy]
novelty_score: 3
---

## Summary (EN)
DCN 11-26-2389r0 holds the minutes of the AI Offload (AIO) Study Group's November 2026 plenary sessions in Bangkok, written by secretary Zhanjing Bao (ZTE); the Mentor listing shows it uploaded on 27 November 2026 (04:32 ET), with the document dated 2026-11-20. The chair is Gaurang Naik (Qualcomm) and the vice chairs are Xiaofei Wang (InterDigital) and Jerome Henry (Cisco). Three sessions are minuted: Tuesday 10 November evening, Wednesday 11 November AM1 and Thursday 12 November PM2. The September 2026 interim minutes (11-26/1944r1) were approved by unanimous consent.

The two PAR/CSD sessions review comments received from 802.1, 802.3, 802.15 and NesCom members on DCN 11-26/2266, 978 and 979. Items discussed include citing the baseline's pre-association discovery rather than 802.11aq, wording of the scope sentence on AI computation and application-layer protocols, and a long exchange on the third PAR bullet: whether to say "MLME interface" or "MAC service interface" (one speaker notes the 802.11bf PAR used the latter; another proposes "SAP"; 802.1's concern is described as whether their specifications would be affected), and whether to add a requirement to mark local AI traffic, which the author of the responses calls a major scope change not yet discussed in the group. The meeting then approved, by motion, the responses to comments in 11-26/2266r3 (54 Y, 1 N, 10 A), the P802.11bu PAR in 11-26-978r10 for posting to the LMSC agenda (48 Y, 1 N, 8 A) and the CSD in 11-26-979r11 (51 Y, 1 N, 7 A). The minutes state that a 30+ organisation participation figure was suggested for the CSD, and that the stated plan is to submit to LMSC, aim for a NesCom recommendation in the first week of December and begin task-group work in January, subject to approvals.

Technical submissions with Q&A recorded in the minutes are: 11-26/2185 "On Domain-Level AI Offload" (Huixuan Zhou, OPPO; a logical computation domain so a roaming STA keeps its session on the original compute endpoint, with the context carrying only the session ID); 11-26/2122 "Key Design Issues for AIO Framework" (Chung-Ta Ku, MediaTek; whether compute-provider registration sits inside or outside MAC); 11-26/2130 "Thoughts on AI Offload Service Discovery" (Duncan Ho, Qualcomm; GAS/NQP-based discovery and service-ID granularity); 11-26/2254 "Security considerations for AI Offload" (Sam Shi, OPPO; reuse of link-level authentication); 11-26/2037 "AI Out of Control: The Wi-Fi Solution" (Tao Chun Lee, MediaTek; includes a kill switch); 11-26/2242 "Agent as a Service in WLAN" (Ziyang Guo, Huawei); 11-26/2269 "Multi-stage AI computing service discovery" (Sam Shi, OPPO; staged discovery with optional phases and two models of compute-provider visibility); 11-26/2057 "Thoughts on Authentication for AI Offload" (Ming Zhao, Huawei; independent credentials for AIO separate from network-access credentials); 11-26/2246 "Open Issues for AIO Service Handling" (Tongxin Shu, Sanechips; session continuity on roaming, with timeout-based clean-up of pre-loaded models); and 11-26/2264 "AIO Service Establishment and WLAN Support" (Xu Chen, Xiaomi; Layer-2 session as optional, with debate over whether session setup belongs at MAC or upper layers). The minutes record questions and answers, not decisions on these submissions; several end with "discuss offline".

## Summary (ZH)
DCN 11-26-2389r0 是 AI Offload（AIO）研究组 2026 年 11 月曼谷全会各场会议的纪要，由秘书 Zhanjing Bao（ZTE）撰写；Mentor 列表显示其于 2026 年 11 月 27 日（美东 04:32）上传，文档日期为 2026-11-20。主席为 Gaurang Naik（Qualcomm），副主席为 Xiaofei Wang（InterDigital）和 Jerome Henry（Cisco）。纪要记录三场会议：11 月 10 日（周二）晚、11 月 11 日（周三）AM1 和 11 月 12 日（周四）PM2。2026 年 9 月 Interim 纪要（11-26/1944r1）经一致同意通过。

两场 PAR/CSD 会议审议了 802.1、802.3、802.15 和 NesCom 成员对 DCN 11-26/2266、978、979 的意见。讨论内容包括：引用基线标准中的预关联发现而非 802.11aq；关于 AI 计算和应用层协议的范围句措辞；以及围绕 PAR 第三条要点的长时间讨论——应写“MLME interface”还是“MAC service interface”（一位发言者指出 802.11bf 的 PAR 使用后者，另一位建议用“SAP”，802.1 的关切被描述为其规范是否会受影响），以及是否增加标记本地 AI 流量的要求，答复起草者称这属于小组尚未讨论的重大范围变更。会议随后以动议方式通过：11-26/2266r3 中的意见答复（54 赞成、1 反对、10 弃权），将 11-26-978r10 中的 P802.11bu PAR 提交 LMSC 议程（48 赞成、1 反对、8 弃权），以及 11-26-979r11 中的 CSD（51 赞成、1 反对、7 弃权）。纪要记载：有人建议在 CSD 中标注 30 个以上参与组织的数字；所述计划是提交 LMSC、争取 12 月第一周获得 NesCom 建议，并在经批准的前提下于 1 月启动任务组工作。

纪要中记录了问答的技术提案包括：11-26/2185《On Domain-Level AI Offload》（Huixuan Zhou，OPPO；用逻辑计算域使漫游 STA 的会话保持在原计算端点，上下文仅携带会话 ID）；11-26/2122《Key Design Issues for AIO Framework》（Chung-Ta Ku，MediaTek；计算提供方注册位于 MAC 之内还是之外）；11-26/2130《Thoughts on AI Offload Service Discovery》（Duncan Ho，Qualcomm；基于 GAS/NQP 的发现与服务 ID 粒度）；11-26/2254《Security considerations for AI Offload》（Sam Shi，OPPO；复用链路级认证）；11-26/2037《AI Out of Control: The Wi-Fi Solution》（Tao Chun Lee，MediaTek；含 kill switch）；11-26/2242《Agent as a Service in WLAN》（Ziyang Guo，Huawei）；11-26/2269《Multi-stage AI computing service discovery》（Sam Shi，OPPO；各阶段可选的多阶段发现，以及两种计算提供方可见性模型）；11-26/2057《Thoughts on Authentication for AI Offload》（Ming Zhao，Huawei；AIO 使用与网络接入凭据分离的独立凭据）；11-26/2246《Open Issues for AIO Service Handling》（Tongxin Shu，Sanechips；漫游时的会话连续性，以及对预加载模型的超时清理）；11-26/2264《AIO Service Establishment and WLAN Support》（Xu Chen，Xiaomi；二层会话为可选项，并就会话建立应在 MAC 层还是上层展开争论）。纪要记录的是问答而非对这些提案的决定，多条以“离线讨论”结束。

## Key technical points (EN)
- **DCN 11-26-2389-00 · AI Offload SG** — [document](https://mentor.ieee.org/802.11/documents?is_dcn=2389&is_year=2026) AIO SG November 2026 Plenary Meeting Minutes. Zhanjing Bao (ZTE).
- Motions recorded: responses to 802.1/802.3/802.15/NesCom comments (11-26/2266r3) 54-1-10; P802.11bu PAR (11-26-978r10) 48-1-8; CSD (11-26-979r11) 51-1-7.
- Debated PAR wording: "MLME interface" versus "MAC service interface" versus "SAP"; "MAC sublayer" versus "layers above MAC"; whether to add marking of local AI traffic (called a major scope change not yet discussed in the SG); whether "authenticated" belongs in the CSD text.
- Compute-domain proposal (11-26/2185): logical domain; STA knows only a compute-endpoint ID; session ID and the compute resource's MAC address reused after roaming; domain and SMD said to be separable concepts; authorization and security deferred.
- Discovery/security threads: GAS/NQP extensibility and service-ID maintenance body (2130); service-level authentication reusing link-level authentication versus independent AIO credentials (2254, 2057, 2037); optional multi-stage discovery with an AP-hosted model where the STA does not see the compute provider (2269), with a raised concern about who processes the STA's data.
- Roaming/continuity (2246): session may stay on AP1 or be re-established; STA may query APs for candidate compute nodes; pre-loaded models released after a timeout if the node is not selected.
- Session-setup placement (2264): Layer-2 session optional; objections that leaving session setup to upper layers risks interoperability and weakens L2 QoS control.
- Plan stated in the minutes for January: kick off task-group work and discuss pending technical contributions, subject to 802 LMSC and NesCom approvals.

## Key technical points (ZH)
- **DCN 11-26-2389-00 · AI Offload SG** — [文档链接](https://mentor.ieee.org/802.11/documents?is_dcn=2389&is_year=2026) AIO SG November 2026 Plenary Meeting Minutes。Zhanjing Bao（ZTE）。
- 记录的动议：对 802.1/802.3/802.15/NesCom 意见的答复（11-26/2266r3）54-1-10；P802.11bu PAR（11-26-978r10）48-1-8；CSD（11-26-979r11）51-1-7。
- 争论的 PAR 措辞：“MLME interface”“MAC service interface”与“SAP”；“MAC sublayer”与“layers above MAC”；是否增加对本地 AI 流量的标记（被称为小组尚未讨论的重大范围变更）；CSD 文本中是否应保留“authenticated”。
- 计算域提案（11-26/2185）：逻辑域；STA 仅知晓计算端点 ID；漫游后复用会话 ID 和计算资源的 MAC 地址；计算域与 SMD 可以是可分离的概念；授权与安全留待后续。
- 发现/安全方面：GAS/NQP 的可扩展性及服务 ID 的维护机构（2130）；复用链路级认证的服务级认证与独立 AIO 凭据之争（2254、2057、2037）；可选的多阶段发现，以及由 AP 代管、STA 看不到计算提供方的模型（2269），并有人提出谁来处理 STA 数据的担忧。
- 漫游/连续性（2246）：会话可留在 AP1 或重新建立；STA 可向 AP 查询候选计算节点；节点未被选中时，预加载模型在超时后释放。
- 会话建立的位置（2264）：二层会话为可选；有人反对把会话建立留给上层，认为存在互操作风险并削弱二层 QoS 控制。
- 纪要中所述 1 月计划：启动任务组工作并讨论待定的技术提案，须经 802 LMSC 与 NesCom 批准。

## Why it matters / what's new (EN)
The minutes record the study group's own closing steps on its PAR and CSD (project number P802.11bu as written in the motions) and the open design questions raised against ten AIO technical submissions in the same week. They complement the earlier AIO record in this KB, notably 2026-11-11_ieee-mentor-ai-offload-sg-key-design-issues-aio-framework-dcn-2122. They are meeting minutes: questions, answers and comments are paraphrased by the secretary, and no technical design is adopted in them. This entry says nothing about the group's wider history.

## Why it matters / what's new (ZH)
纪要记录了研究组在 PAR 与 CSD 上的收尾步骤（动议中写作 P802.11bu），以及同一周内针对十份 AIO 技术提案提出的待决设计问题。它补充了本知识库中此前的 AIO 记录，尤其是 2026-11-11_ieee-mentor-ai-offload-sg-key-design-issues-aio-framework-dcn-2122。这是会议纪要：问答与评论由秘书转述，其中未采纳任何技术设计。本条目不对该小组更长的历史作任何判断。
