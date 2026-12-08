---
id: 2026-12-08_ieee-mentor-win-sg-sharp-robots-ai-wearables-home-hub-centric-groups-dcn-2138
date_published: 2026-12-07
date_found: 2026-12-08
technology: wifi
type: ieee-document
title_en: "IEEE 802.11 WIN SG: robots and AI wearables at home, hub-centric groups of short-range links alongside the BSS, Sharp (DCN 11-26-2138r2)"
title_zh: "IEEE 802.11 WIN SG：家庭中的机器人与 AI 可穿戴设备——BSS 旁以枢纽为中心的短距链路组，Sharp（DCN 11-26-2138r2）"
url: "https://mentor.ieee.org/802.11/documents?is_dcn=2138&is_year=2026"
source_quality: full
topics: [WIN SG, Wi-Fi 9, physical AI, robots, AI wearables, P2P, short-range links, coexistence, evaluation scenarios, DCN 11-26-2138]
topic_primary: wifi8-uhr
topics_secondary: [wifi-for-ai]
novelty_score: 3
---

## Summary (EN)
DCN 11-26-2138r2, "Robots and AI Wearables at Home: Use Cases and Considerations for WIN", is a 10-slide PowerPoint by Yuta Mizuno (Sharp), dated 2026-12-07 and uploaded to the 802.11 Mentor WIN SG listing at 09:59 ET on 07-Dec-2026. It is a contribution by one author to the WLAN Intelligent Networking Study Group, not a group decision. The abstract slide says the document describes two home use cases (robots, and people with AI wearables), supports the text in the draft PAR (DCN 11-26/1834r2) and CSD (11-26/1806r2) that reflects them, and shares a consideration for future evaluation: a home scenario with several hub-centric groups. Its key message, as stated: robots and people with AI wearables each bring a hub-centric group of short-range links, and WIN should consider BSS performance in the presence of such groups.

The home model on the slides has one AP and its BSS, plus several "hub-centric groups". A short-range link is defined there as a link between nearby devices that does not go through the AP, over IEEE 802.11 P2P (including Wi-Fi Direct and Wi-Fi Aware) or other radios (e.g. Bluetooth, vendor-specific); one radio may serve several links, and a hub may split one radio's time between the BSS and its group. Use case 1 has a humanoid helper (Robot A) folding laundry and sending hand-camera video to an AI service through the BSS, with short-range links inside the robot to its cameras, hands, joints and battery replacing data cables through moving joints, and a mobile assistant (Robot B) carrying items between rooms, exchanging a control loop with a home controller and cooperating with Robot A via the BSS, with short-range links to its dock and tool modules. Use case 2 has a user with AI glasses asking what to cook while looking into the fridge: the camera view and voice go up to an AI service via the BSS and the answer returns to the earbuds, with short-range links between the phone (the hub) and the glasses, watch and earbuds.

The slides then list what the use cases ask of WIN. On the BSS: uplink-heavy traffic (video and sensor data to AI services) and latency-bound traffic (commands back to robots, answers back to users), which the document says the draft PAR already targets. Around the BSS, "conditions beyond the UHR baseline": the AP learns little about the groups it does not schedule, today's spatial-reuse design covers overlapping BSSs rather than short-range links inside a BSS, and the BSS and the groups use the same channels and hub time at once. A table maps each use case to quoted text in proposed PAR r2 (items 5.2.b, 5.5, 5.6) and proposed CSD r2 (1.2.1, 1.2.3); a footnote says underlined text is based on the author's suggestions, and the summary slide mentions "the robot examples added to the draft PAR r2 and CSD r2".

For evaluation, the document observes that the 11ax simulation scenarios (TGax Simulation Scenarios, 11-14/0980r16) have a residential scenario with one BSS per apartment and infrastructure traffic only (mostly DL), with P2P added as separate STA pairs acting as interferers. It suggests adding to WIN evaluation scenarios a "hyper-connected home" with several hub-centric groups, where each hub (a robot or a phone) is also a STA of the BSS, and reporting the throughput and latency objectives in PAR item 5.2.b for BSS flows in the presence of the groups. Aspects it lists for WIN to study and observe are uplink-heavy and latency-bound traffic, interference from the groups and hub availability while serving them, and the impact of dynamic topology (groups joining and leaving, robots moving). The document provides no simulation or measurement results.

## Summary (ZH)
DCN 11-26-2138r2《Robots and AI Wearables at Home: Use Cases and Considerations for WIN》是 Yuta Mizuno（Sharp）的 10 页 PowerPoint，文档日期 2026-12-07，于 2026 年 12 月 7 日 09:59（美东）上传至 802.11 Mentor 的 WIN SG 列表。这是单一作者向 WLAN 智能组网研究组提交的贡献，并非该组的决定。摘要页称，文档描述两个家庭用例（机器人，以及佩戴 AI 可穿戴设备的人），支持 PAR 草案（DCN 11-26/1834r2）和 CSD（11-26/1806r2）中体现这些用例的文字，并为将来的评估提出一项考虑：包含多个以枢纽为中心的组的家庭场景。其所述核心信息是：机器人和佩戴 AI 可穿戴设备的人各自带来一个以枢纽为中心的短距链路组，WIN 应考虑存在此类组时的 BSS 性能。

幻灯片中的家庭模型包含一个 AP 及其 BSS，以及若干“以枢纽为中心的组”。其中短距链路被定义为近距离设备之间不经过 AP 的链路，基于 IEEE 802.11 P2P（包括 Wi-Fi Direct 和 Wi-Fi Aware）或其他无线电（如蓝牙、厂商私有）；一个无线电可服务多条链路，枢纽可把一个无线电的时间在 BSS 与其组之间分配。用例 1 中，人形助手（Robot A）叠衣服并经 BSS 把手部摄像头视频发送到 AI 服务，机器人内部用短距链路连接摄像头、手、关节和电池，以取代穿过活动关节的数据线；移动助手（Robot B）在房间之间搬运物品，经 BSS 与家庭控制器进行控制环路并与 Robot A 协作，并以短距链路连接其基座和工具模块。用例 2 中，佩戴 AI 眼镜的用户看着冰箱问该做什么菜：摄像头画面和语音经 BSS 上传到 AI 服务，答案返回耳机，手机（枢纽）与眼镜、手表、耳机之间为短距链路。

幻灯片随后列出这些用例对 WIN 的要求。在 BSS 上：上行为主的业务（视频和传感器数据发往 AI 服务）和受时延约束的业务（返回机器人的指令、返回用户的答案），文档称 PAR 草案已将其作为目标。在 BSS 周围，则是“超出 UHR 基线的条件”：AP 对其不调度的组了解很少，当前的空间复用设计覆盖的是重叠 BSS 而非 BSS 内部的短距链路，且 BSS 与各组同时使用相同信道和枢纽时间。一张表把每个用例对应到 PAR 提案 r2（5.2.b、5.5、5.6 项）和 CSD 提案 r2（1.2.1、1.2.3）中的引文；脚注称带下划线的文字基于作者的建议，总结页提到“已加入 PAR 草案 r2 和 CSD r2 的机器人示例”。

在评估方面，文档指出 11ax 仿真场景（TGax Simulation Scenarios，11-14/0980r16）中的住宅场景为每户一个 BSS 且仅有基础设施业务（多为下行），P2P 以独立 STA 对的形式作为干扰源加入。文档建议在 WIN 评估场景中增加“超连接家庭”，其中有多个以枢纽为中心的组，每个枢纽（机器人或手机）同时是 BSS 的 STA，并在存在这些组的情况下，针对 BSS 流量报告 PAR 5.2.b 项中的吞吐和时延目标。它列出供 WIN 研究和观察的方面有：上行为主和受时延约束的业务、来自各组的干扰以及枢纽在服务其组期间的可用性，以及动态拓扑（组加入与离开、机器人移动）的影响。文档未提供仿真或测量结果。

## Key technical points (EN)
- **DCN 11-26-2138r2 · WIN SG** — Robots and AI Wearables at Home: Use Cases and Considerations for WIN. Yuta Mizuno (Sharp), dated 2026-12-07. [document](https://mentor.ieee.org/802.11/documents?is_dcn=2138&is_year=2026)
- Home model: one AP/BSS with several hub-centric groups of short-range links (802.11 P2P including Wi-Fi Direct and Wi-Fi Aware, or other radios such as Bluetooth or vendor-specific); each hub is also a client of the BSS.
- Use case 1: robots (humanoid helper sending hand-camera video to an AI service; mobile assistant in a control loop with a home controller; short-range links inside the humanoid to cameras, hands, joints and battery, and from the mobile assistant to its dock and tool modules).
- Use case 2: a person with AI wearables (glasses camera view and voice to an AI service via the BSS; phone as hub of links to glasses, watch and earbuds).
- Stated requirements: uplink-heavy and latency-bound BSS traffic; AP awareness, interference and coexistence of groups that share channels and hub time with the BSS.
- Mapping slide quotes draft PAR r2 items 5.2.b, 5.5, 5.6 and CSD r2 items 1.2.1, 1.2.3 as text reflecting these use cases; the document says it supports keeping that text in principle.
- Evaluation suggestion: add a hyper-connected home with several hub-centric groups to the WIN scenarios (existing 11ax residential scenario has infrastructure BSS traffic only, with P2P as separate STA-pair interferers) and report the PAR 5.2.b throughput and latency objectives for BSS flows with the groups present.
- No simulation or measurement results are included.

## Key technical points (ZH)
- **DCN 11-26-2138r2 · WIN SG** — Robots and AI Wearables at Home: Use Cases and Considerations for WIN。Yuta Mizuno（Sharp），文档日期 2026-12-07。[文档链接](https://mentor.ieee.org/802.11/documents?is_dcn=2138&is_year=2026)
- 家庭模型：一个 AP/BSS，外加若干以枢纽为中心的短距链路组（802.11 P2P，包括 Wi-Fi Direct 和 Wi-Fi Aware，或蓝牙、厂商私有等其他无线电）；每个枢纽同时也是 BSS 的客户端。
- 用例 1：机器人（人形助手把手部摄像头视频发往 AI 服务；移动助手与家庭控制器构成控制环路；人形助手内部用短距链路连接摄像头、手、关节和电池，移动助手用短距链路连接其基座和工具模块）。
- 用例 2：佩戴 AI 可穿戴设备的人（眼镜画面和语音经 BSS 发往 AI 服务；手机作为连接眼镜、手表、耳机的枢纽）。
- 所述要求：上行为主且受时延约束的 BSS 业务；与 BSS 共用信道和枢纽时间的各组带来的 AP 感知、干扰与共存问题。
- 对应表引用了 PAR 提案 r2 的 5.2.b、5.5、5.6 项和 CSD 提案 r2 的 1.2.1、1.2.3 项，作为体现这些用例的文字；文档称原则上支持保留这些文字。
- 评估建议：在 WIN 场景中增加包含多个以枢纽为中心的组的超连接家庭（现有 11ax 住宅场景仅有基础设施 BSS 业务，P2P 为独立 STA 对干扰源），并在各组存在时针对 BSS 流量报告 PAR 5.2.b 的吞吐和时延目标。
- 文档不含仿真或测量结果。

## Why it matters / what's new (EN)
This is a use-case and evaluation-scenario suggestion from a single contributor, so its weight is as an input to WIN SG's scenario discussion rather than a technical mechanism. The document lists as conditions beyond the UHR baseline that the AP learns little about groups it does not schedule and that the groups share channels and hub time with the BSS. Separately, it contrasts its proposed scenario, in which each hub is also a STA of the BSS, with the 11ax residential scenario (infrastructure BSS traffic only, P2P as separate interfering STA pairs). The KB already holds other WIN SG contributions on determinism, latency and spectrum (for example 2026-11-27_ieee-mentor-win-sg-quectel-predictable-latency-directions-dcn-2074 and 2026-12-01_ieee-mentor-win-sg-tcl-frequency-domain-a-ppdu-operation-dcn-2400); robotics, wearables and P2P beside infrastructure links already appear in the entries on the draft PAR and CSD this deck cites (2026-11-16_ieee-mentor-win-sg-draft-par-r2-scope-latency-ai-assisted-decision-dcn-1834 and 2026-12-04_ieee-mentor-win-sg-csd-proposal-mediatek-dcn-1806r2). This entry adds the suggested home evaluation scenario with several hub-centric groups.

## Why it matters / what's new (ZH)
这是单一贡献者提出的用例与评估场景建议，其分量在于作为 WIN SG 场景讨论的输入，而不是技术机制。文档把以下两点列为超出 UHR 基线的条件：AP 对其不调度的组了解很少，且各组与 BSS 共用信道和枢纽时间。另外，文档把所提场景（每个枢纽同时是 BSS 的 STA）与 11ax 住宅场景（仅有基础设施 BSS 业务，P2P 为独立的干扰 STA 对）作对比。本库已有 WIN SG 关于确定性、时延和频谱的其他贡献（如 2026-11-27_ieee-mentor-win-sg-quectel-predictable-latency-directions-dcn-2074 与 2026-12-01_ieee-mentor-win-sg-tcl-frequency-domain-a-ppdu-operation-dcn-2400）；机器人、可穿戴设备以及与基础设施链路并存的 P2P 已见于本文档所引 PAR 草案和 CSD 的条目（2026-11-16_ieee-mentor-win-sg-draft-par-r2-scope-latency-ai-assisted-decision-dcn-1834 与 2026-12-04_ieee-mentor-win-sg-csd-proposal-mediatek-dcn-1806r2）。本条目补充的是所建议的、包含多个以枢纽为中心的组的家庭评估场景。
