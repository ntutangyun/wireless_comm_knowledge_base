---
id: 2026-12-01_arxiv-rrc-ping-pong-connection-loop-dos-4g-5g-fake-base-station-11-smartphones
date_published: 2026-11-27
date_found: 2026-12-01
type: academic-paper
technology: cellular
title_en: "RRC Ping-Pong: Pre-Authentication Denial-of-Service Loops in 4G and 5G"
title_zh: "RRC 乒乓：4G 与 5G 中的认证前拒绝服务循环"
url: "https://arxiv.org/abs/2611.37545"
source_quality: full
topics: [RRC, fake-base-station, denial-of-service, pre-authentication, srsRAN, 5G-SA, T3402, RRCRelease, RRCReject, RRCReconfiguration]
topic_primary: cellular-security
topics_secondary: [5g-nr, 4g-lte]
novelty_score: 4
cover: "https://arxiv.org/html/2611.37545v1/Pictures/RRC_Flow.png"
cover_kind: figure
---

## Summary (EN)

Elias Nechwatal, Dominik Brunke, Nicolai Kröger, Wolfgang Kellerer, Michael Meier, Michael Rademacher and Hartmut König (ZITiS, Technical University of Munich, University of Bonn and Fraunhofer FKIE) study denial of service through unauthenticated Radio Resource Control (RRC) messages sent by fake base stations (FBS) in 4G and 5G Standalone (SA). The paper is based on a master's thesis by the first author. Their pretests show that modern smartphones no longer follow the specification uniformly: vendor hardening such as retry budgets, Tracking Area (TA)-scoped failure counters and signal-strength-driven reselection neutralises most single-base-station techniques after a handful of attempts. For example, a single FBS repeating RRCConnectionReject in 4G is abandoned after roughly five failures, and five rapid attach attempts against one cell bar the UE for 10 to 12 minutes, consistent with the 12-minute T3402 timer in TS 24.301.

The paper's "Connection-Loop" attack keeps the UE cycling through pre-authentication setup on attacker-controlled cells so that it never gets the RRC Idle period needed to reselect a legitimate cell. Two coordinated FBSs in different TAs redirect the UE back and forth between them (capture, trigger up to RRCSetupComplete, redirect with an unauthenticated message, loop). Because the TA changes, the UE treats the move as ordinary mobility and the attach-attempt counter that would bar it is reset (TS 24.301). The Reject variant can run from a single cell; it persists because the tested 5G modems apply negligible backoff, not because of a TA change. The authors credit Hussain et al. with identifying this loop only by formal model checking; the paper implements it and extends it to 5G SA.

The testbed uses three Ettus USRP B210 radios (two FBSs, one legitimate base station) running a modified srsRAN, orchestrated with open5Gcube and Open5GS, with programmable SIMs. Experiments ran in RF-shielded enclosures at minimal transmit power. Three variants are validated across 11 smartphones with Qualcomm, MediaTek, Apple and Google Tensor SoCs: a 4G Release loop (RRCConnectionRelease with redirectedCarrierInfo), a 5G Reconfiguration loop (RRCReconfiguration with reconfigurationWithSync), and a 5G Reject loop (RRCReject with the maximum waitTime).

## Summary (ZH)

Elias Nechwatal、Dominik Brunke、Nicolai Kröger、Wolfgang Kellerer、Michael Meier、Michael Rademacher 与 Hartmut König（ZITiS、慕尼黑工业大学、波恩大学与 Fraunhofer FKIE）研究 4G 与 5G 独立组网（SA）中伪基站（FBS）利用未经认证的无线资源控制（RRC）消息实施的拒绝服务。该论文基于第一作者的硕士论文。预实验表明，现代智能手机已不再统一遵循规范：重试预算、以跟踪区（TA）为范围的失败计数器、基于信号强度的重选等厂商加固措施，使大多数单基站攻击手段在少数几次尝试后即告失效。例如，单个伪基站在 4G 中反复发送 RRCConnectionReject，UE 约在五次失败后即放弃；对单一小区连续五次快速附着尝试会使 UE 被禁止 10 至 12 分钟，与 TS 24.301 中 12 分钟的 T3402 定时器一致。

论文提出的“连接循环（Connection-Loop）”攻击让 UE 持续在攻击者控制的小区上循环执行认证前建立流程，使其始终得不到重选合法小区所需的 RRC 空闲时段。位于不同 TA 的两个协同伪基站把 UE 来回重定向（捕获、触发至 RRCSetupComplete、以未认证消息重定向、循环）。由于 TA 发生变化，UE 将该移动视为正常移动性，而本会使其被禁止的附着尝试计数器随之清零（TS 24.301）。Reject 变体只需单个小区即可实施，其持续性来自被测 5G 调制解调器几乎不做退避，而非 TA 变化。作者指出 Hussain 等人仅通过形式化模型检验发现了该循环；本文将其实现并扩展到 5G SA。

测试床由三台 Ettus USRP B210 软件无线电（两个伪基站、一个合法基站）组成，运行修改版 srsRAN，由 open5Gcube 与 Open5GS 编排，并使用可编程 SIM 卡。实验在射频屏蔽箱内以最小发射功率进行。三种变体在 11 部搭载高通、联发科、苹果与谷歌 Tensor SoC 的智能手机上得到验证：4G Release 循环（带 redirectedCarrierInfo 的 RRCConnectionRelease）、5G Reconfiguration 循环（带 reconfigurationWithSync 的 RRCReconfiguration）与 5G Reject 循环（取最大 waitTime 的 RRCReject）。

## Key technical points (EN)

- 4G Release loop: RRCConnectionRelease with redirectedCarrierInfo triggered an immediate frequency switch, and two FBSs redirecting the UE toward each other formed a stable loop; TS 36.331 does not forbid E-UTRA-to-E-UTRA redirection before security activation. It needs the two FBSs to be in different TAs, otherwise the UE bars itself after about five failures. It worked on all tested phones except the Pixel 10 Pro XL, which stopped after five connections.
- 5G Reject loop: with the maximum waitTime (15 s), the authors kept a DoS state for more than one hour using FBSs; the tested 5G UEs retried without significant backoff. It was the most consistent 5G vector, affecting all tested devices except the Realme GT, which mirrored the 4G-style five-attempt limit.
- 5G Reconfiguration loop: the UE accepted reconfigurationWithSync without AS security. The paper notes that TS 38.331 prohibits the network from sending unprotected handover commands but has no matching requirement for the UE to reject them; it was effective mainly on Google Tensor SoCs, while the other devices ignored the unprotected reconfiguration. The UE did reject radioBearerConfig changes in the same message.
- 5G RRCRelease steering fields were ignored (TS 38.331 requires UEs to ignore all fields except waitTime when AS security is inactive), and four attempts to steer a UE from a 4G FBS to a 5G FBS (including inter-RAT handover and EN-DC signaling) all failed.
- Countermeasures discussed: forcing a full transition to Idle with full-spectrum reselection after multiple unauthenticated terminating messages, a minimum backoff and cross-cell reject counting for the Reject loop, and cryptographic authentication of early signaling, citing a Hierarchical Identity-Based Signature scheme as an option at the cost of an RRC state-machine update and extra signaling.
- Stated limitations: 11 devices only, RF-shielded laboratory setup (real-world fading and interference may affect loop stability), RRC layer only (NAS injection out of scope), and the attack assumes the UE has already been attracted to the FBS.

## Key technical points (ZH)

- 4G Release 循环：带 redirectedCarrierInfo 的 RRCConnectionRelease 触发 UE 立即切换频点，两个伪基站互相把 UE 重定向到对方即形成稳定循环；TS 36.331 并未禁止安全激活前的 E-UTRA 到 E-UTRA 重定向。该循环要求两个伪基站位于不同 TA，否则 UE 在约五次失败后自行禁止接入。除 Pixel 10 Pro XL 在五次连接后停止外，所有被测手机均受影响。
- 5G Reject 循环：取最大 waitTime（15 秒），作者利用伪基站维持了超过一小时的拒绝服务状态；被测 5G UE 几乎不做明显退避地重试。这是最一致的 5G 攻击向量，除沿用 4G 式五次上限的 Realme GT 外，所有被测设备均受影响。
- 5G Reconfiguration 循环：UE 在没有 AS 安全的情况下接受了 reconfigurationWithSync。论文指出 TS 38.331 禁止网络发送未受保护的切换命令，但没有相应要求 UE 拒绝此类命令；该循环主要对谷歌 Tensor SoC 有效，其他设备都忽略了未受保护的重配置。同一消息中的 radioBearerConfig 修改则被 UE 拒绝。
- 5G RRCRelease 的引导字段被忽略（TS 38.331 要求 AS 安全未激活时 UE 忽略除 waitTime 之外的所有字段）；将 UE 从 4G 伪基站引导至 5G 伪基站的四种尝试（含系统间切换与 EN-DC 信令）均告失败。
- 论文讨论的对策：在多条未认证终止消息后强制完整进入空闲态并做全频段重选；对 Reject 循环设置最小退避并跨小区统计拒绝次数；对早期信令做密码学认证，并列举分层基于身份签名方案作为选项，代价是 RRC 状态机更新与额外信令开销。
- 作者自述的局限：仅测试 11 台设备；使用射频屏蔽的实验室环境（真实衰落与干扰可能影响循环稳定性）；只关注 RRC 层（NAS 注入不在范围内）；攻击假设 UE 已被吸引至伪基站。

## Why it matters / what's new (EN)

The KB already holds an RRC-layer attack entry (2026-08-19_arxiv-rrc-storm-attack-5g-oai-mitigation); this paper concerns a different mechanism, keeping a UE in a redirect loop between coordinated fake base stations rather than flooding RRC signaling. Per its related-work table, earlier persistent-DoS work on this loop class was formal-only (Hussain et al.) or tested on 2015-2022 handsets, and the authors state that no prior work validated it across vendors in both 4G and 5G SA; this is the authors' own claim. The practical finding is the chipset dependence: the 5G Reject loop affected nearly every tested phone, while the Reconfiguration loop depended on SoC vendor. Results come from a shielded laboratory with one set of 11 phones.

## Why it matters / what's new (ZH)

KB 中已有一篇 RRC 层攻击条目（2026-08-19_arxiv-rrc-storm-attack-5g-oai-mitigation）；本文涉及的是另一种机制，即让 UE 在协同伪基站之间的重定向循环中持续被困，而非用 RRC 信令洪泛。按其相关工作表，此前关于该循环的研究要么仅停留在形式化分析（Hussain 等），要么在 2015 至 2022 年的手机上测试；作者声称此前没有工作在 4G 与 5G SA 上跨厂商验证过该循环，这是作者自己的说法。其实际发现在于对芯片组的依赖：5G Reject 循环影响几乎所有被测手机，而 Reconfiguration 循环取决于 SoC 厂商。结果来自射频屏蔽实验室与同一批 11 部手机。

## Images

None.
