---
id: 2026-12-14_arxiv-cav-communication-readiness-lte-c-v2x-pc5-private-5g-nr-field-study
date_published: 2026-12-07
date_found: 2026-12-14
technology: cellular
type: academic-paper
title_en: "Can Today's Communication Technologies Support Tomorrow's Connected and Automated Vehicles?"
title_zh: "当今的通信技术能否支撑未来的网联自动驾驶车辆？"
url: "https://arxiv.org/abs/2612.11668"
source_quality: full
topics: [C-V2X, PC5, private 5G, NR n48, TDD, uplink, CAV, J2735, field measurement, RTT, goodput]
topic_primary: 5g-nr
topics_secondary: [4g-lte, redcap-iot]
novelty_score: 3
cover: "https://arxiv.org/html/2612.11668v1/figure03_physical_testbed.png"
cover_kind: figure
---

## Summary (EN)

A University of Delaware and Cisco team reports a controlled real-vehicle measurement study of two communication paths for connected and automated vehicles (CAVs): commercial LTE C-V2X direct communication over PC5, and a private 5G NR network over Uu. To compare the two they define the Intersection Programming Interface (IPI), an application contract that carries both independent SAE J2735 messages and correlated CAV operations (request, update, completion), bound to PC5 and to Uu (TCP, MQTT 3.1.1 QoS 0, UDP and fragmented UDP adapters). Because endpoint clocks drifted, round-trip time (RTT) is measured on the sender's clock, and results are reported as completion within selected RTT thresholds over all issued cycles plus receiver-validated directional goodput.

The private 5G testbed uses one CAV UE, a dedicated radio and a clean 40 MHz NR n48 channel with 30 kHz subcarrier spacing, Airspan gNB, Cisco packet core and no ambient users. On PC5 an IPI-to-SPaT bridge delivered all ten standard J2735 SPaT messages, but larger frames lost availability before compact frames at two field points and one point returned no response at any size. On Uu under the established 70/20/10 TDD profile (downlink/uplink/dynamic), vehicle-originated 500 KiB objects had p95 RTT of 258.2 ms (TCP) and 267.3 ms (MQTT), while returned 500 KiB objects stayed at p95 below 100 ms (93.4 ms TCP, 97.8 ms MQTT); about 20 KiB is the largest object size with p95 below 500 ms in both field conditions. MQTT completion within 100 ms ranged from 4.4% to 99.7% across radio conditions, and a continuing uplink stream reduced 1 KiB MQTT completion within 100 ms from 99.7% to 40.15%.

The paper's notable TDD result: on the same device at the same location, switching from 70/20/10 to a 40/40/20 profile, which doubles the nominal fixed uplink share from 20% to 40%, raised 500 KiB vehicle-to-edge p95 RTT from 258.2 ms to 1,149.4 ms for TCP (267.3 to 1,104.3 ms for MQTT), raised the fraction of operations over 500 ms from 0.04% to 9.81%, and gave lower sustained goodput in both directions (50 MiB transfers). The authors note the radio and network settings had been tuned for the default profile and that tests limited to 1 KiB uplink exchanges would have missed the penalty. They conclude that future radios and networks for CAVs must support bursts and streams in both directions within application deadlines, and they state limits: one UE, one cell, round-trip rather than one-way latency, and no full safety-deadline evaluation.

## Summary (ZH)

特拉华大学与思科团队报告了一项针对网联自动驾驶车辆（CAV）的受控实车测量研究，比较两条通信路径：基于 PC5 的商用 LTE C-V2X 直连通信，以及基于 Uu 的专网 5G NR。为便于比较，他们定义了路口编程接口（IPI），这是一种应用层契约，可同时承载独立的 SAE J2735 消息和相关联的 CAV 操作（请求、更新、完成），并分别绑定到 PC5 和 Uu（TCP、MQTT 3.1.1 QoS 0、UDP 以及分片 UDP 适配器）。由于端点时钟漂移，往返时延（RTT）在发送方时钟上测量，结果以在选定 RTT 阈值内完成的比例（统计所有已发起周期）和经接收方验证的方向性吞吐率给出。

专网 5G 测试床使用一个 CAV UE、专用无线电和干净的 40 MHz NR n48 信道（30 kHz 子载波间隔），采用 Airspan gNB、思科核心网，无环境用户。在 PC5 上，IPI-to-SPaT 桥接成功送达全部十条标准 J2735 SPaT 消息，但在两个现场测点，较大帧比紧凑帧更早失去可用性，另一测点在任何帧长下都无响应。在 Uu 上，采用既定的 70/20/10 TDD 配置（下行/上行/动态）时，车辆发出的 500 KiB 对象 p95 RTT 为 258.2 ms（TCP）和 267.3 ms（MQTT），而返回的 500 KiB 对象 p95 低于 100 ms（TCP 93.4 ms、MQTT 97.8 ms）；约 20 KiB 是在两种现场条件下 p95 都低于 500 ms 的最大对象。不同无线条件下 MQTT 在 100 ms 内的完成率为 4.4% 到 99.7%；持续的上行流使 1 KiB MQTT 在 100 ms 内的完成率由 99.7% 降至 40.15%。

论文中引人注意的 TDD 结果：在同一设备、同一位置，将 70/20/10 切换为 40/40/20（固定上行份额名义上由 20% 翻倍到 40%）后，500 KiB 车到边缘的 p95 RTT 由 258.2 ms 升至 1,149.4 ms（TCP；MQTT 由 267.3 升至 1,104.3 ms），超过 500 ms 的操作比例由 0.04% 升至 9.81%，且两个方向的持续吞吐率（50 MiB 传输）均更低。作者说明无线与网络设置此前是针对默认配置调优的，并指出只测 1 KiB 上行交换会漏掉这一惩罚。结论是未来面向 CAV 的无线电和网络必须在应用时限内支持双向的突发与持续流。作者同时说明限制：单 UE、单小区、测量的是往返而非单向时延、未做完整的安全时限评估。

## Key technical points (EN)

- Testbed: Mocar OBU and HUALI RSU for LTE C-V2X PC5; Cisco Meraki MG52 / GL.iNet GL-X3000 gateways with an Airspan AirSpeed 2900 gNB and Cisco private-5G core for Uu; 40 MHz NR n48, 30 kHz SCS, TDD.
- Metrics: sender-clock RTT thresholds (100 ms and 500 ms references used), completion over all issued cycles, receiver-validated goodput; 500 exchanges per marker.
- Uplink vs downlink at 500 KiB under 70/20/10: p95 about 258-267 ms vehicle-originated vs about 93-98 ms returned.
- 70/20/10 vs 40/40/20 on one GL-X3000: 500 KiB uplink p95 258.2 to 1,149.4 ms (TCP); share of operations over 100 ms 14.54% to 30.85%, over 500 ms 0.04% to 9.81%; ordering preserved in 15 of 16 p95 comparisons when restricted to common RSRP/SINR.
- Limits stated by the authors: one UE, a clean channel with no ambient users, round-trip rather than one-way latency; the paper discloses AI-assisted text editing.

## Key technical points (ZH)

- 测试床：LTE C-V2X PC5 使用 Mocar OBU 与 HUALI RSU；Uu 使用 Cisco Meraki MG52 / GL.iNet GL-X3000 网关、Airspan AirSpeed 2900 gNB 和思科专网 5G 核心网；40 MHz NR n48，30 kHz SCS，TDD。
- 指标：发送方时钟 RTT 阈值（使用 100 ms 与 500 ms 参考值）、统计所有已发起周期的完成率、经接收方验证的吞吐率；每个标记点 500 次交换。
- 70/20/10 下 500 KiB 上下行对比：车辆发出 p95 约 258-267 ms，返回对象约 93-98 ms。
- 同一 GL-X3000 上 70/20/10 与 40/40/20 对比：500 KiB 上行 p95 由 258.2 升至 1,149.4 ms（TCP）；超过 100 ms 的操作占比由 14.54% 升至 30.85%，超过 500 ms 的由 0.04% 升至 9.81%；限定为相同 RSRP/SINR 后，16 项 p95 比较中 15 项保持同样排序。
- 作者自述的限制：单 UE、无环境用户的干净信道、测量往返而非单向时延；论文声明文本使用了 AI 辅助编辑。

## Why it matters / what's new (EN)

This entry is a field measurement on real hardware that pairs direct PC5 with Uu on one vehicle and reports deadline-oriented metrics instead of throughput alone. Its concrete, checkable finding is that a deployed TDD profile with more nominal uplink performed worse for large uploads than the default profile the settings had been tuned for; the authors note that tests limited to 1 KiB uplink exchanges would have missed this, and conclude configurations must be tested with large objects in both directions; the evidence is a single-UE, single-cell testbed.

## Why it matters / what's new (ZH)

本条目是在真实硬件上的现场测量，在同一辆车上同时测试 PC5 直连与 Uu，并以面向时限的指标而非单纯吞吐量报告结果。其具体且可检验的发现是：名义上行份额更高的已部署 TDD 配置，在大对象上传时表现反而不如各项设置所针对调优的默认配置；作者指出，若测试仅限于 1 KiB 的上行交换就会漏掉这一点，并据此认为必须对两个方向的大对象都测试配置。证据来自单 UE、单小区的测试床。

## Images

None.
