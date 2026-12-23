---
id: 2026-12-07_arxiv-nasreplaylab-srsue-downlink-nas-replay-count-moves-backwards-4g-eps
date_published: 2026-12-03
date_found: 2026-12-07
type: academic-paper
technology: cellular
title_en: "NASReplayLab: An Experimental Analysis of Downlink NAS Replay Protection in the srsRAN 4G UE"
title_zh: "NASReplayLab：srsRAN 4G UE 下行 NAS 重放保护的实验分析"
url: "https://arxiv.org/abs/2612.05449"
source_quality: full
topics: [NAS security, replay protection, NAS COUNT, srsRAN, srsUE, EPS, TS 24.301, integrity protection, ZeroMQ]
topic_primary: cellular-security
topics_secondary: [4g-lte]
novelty_score: 3
cover: "https://arxiv.org/html/2612.05449v1/normal_attach_sequence.png"
cover_kind: figure
---

## Summary (EN)

The paper (Saad Kabir Uddin and Raihan Islam Arnob; arXiv, submitted 3 Dec 2026, 5 pages) tests whether srsUE, the UE of the open-source srsRAN 4G stack, enforces the downlink NAS replay requirement. Once NAS security is active, TS 24.301 section 4.4.3.2 requires that a given NAS COUNT value is accepted at most once and only if integrity verifies. The authors run srsUE, srsENB and srsEPC over ZeroMQ loopback on one host (srsRAN 4G base commit cc8f48a7, a 50-PRB cell, EIA1 integrity, EEA0 null ciphering, a soft USIM with synthetic credentials), add logging to the UE's NAS receive path that records delivery, integrity success, parsing and each drop reason without changing which messages are accepted, and modify the EPC to resend recorded NAS payloads.

Four cases are compared: a normal attach (T0), a repeated plaintext Authentication Request before security (T1), a repeated integrity-protected EMM Information in the same security context (T2), and an EMM Information captured in one session and sent into another session with new keys (T3). T1 behaves as expected, since a plaintext Authentication Request may be processed before a security context exists. In T3 the UE logs a delivery, then an integrity failure and a drop before dispatch, consistent with the different key. In T2 the UE accepts both identical 51-byte copies: both pass the integrity check, the EMM Information handler runs twice, and the stored receive COUNT goes from 3 back to 2 before the handler returns it to 3. No change in EMM registration state was observed.

The authors trace the cause to nas_base::integrity_check, which builds the COUNT estimate from the stored overflow bits and the received sequence number, and after any MAC match overwrites the stored receive COUNT with the estimate, even when it is lower, without comparing it against COUNT values already accepted. An open srsRAN issue filed on 17 November 2026 reports the same root cause for srsUE's 5G NAS; because the 4G and 5G NAS classes inherit nas_base and share this function, the authors describe their T2 result as an independent confirmation on the 4G EPS path with S1AP-level evidence that the repeated bytes were identical. By source inspection (not built or run), the srsRAN 4G master branch as of 2 December 2026 (commit 9d2aac7d) has the same logic.

## Summary (ZH)

论文（Saad Kabir Uddin、Raihan Islam Arnob；arXiv，2026 年 12 月 3 日提交，共 5 页）检验开源 srsRAN 4G 协议栈的 UE（srsUE）是否执行下行 NAS 重放保护要求。NAS 安全激活后，TS 24.301 第 4.4.3.2 节要求同一个 NAS COUNT 值最多只能被接受一次，且仅当完整性校验通过时才接受。作者在单台主机上通过 ZeroMQ 回环运行 srsUE、srsENB 和 srsEPC（srsRAN 4G 基准提交 cc8f48a7，50 PRB 小区，EIA1 完整性保护，EEA0 空加密，使用合成凭据的软 USIM），在 UE 的 NAS 接收路径中加入日志以记录递交、完整性校验结果、解析和各种丢弃原因（不改变哪些消息被接受），并修改 EPC 使其重发已记录的 NAS 负载。

实验比较四种情形：正常附着（T0）；安全建立前重复的明文 Authentication Request（T1）；同一安全上下文内重复的受完整性保护的 EMM Information（T2）；以及在一个会话中截获、再发送到使用新密钥的另一会话中的 EMM Information（T3）。T1 符合预期，因为安全上下文建立之前 UE 可以处理明文 Authentication Request。T3 中 UE 记录了递交，随后完整性校验失败并在分发前丢弃，与密钥不同相符。T2 中 UE 接受了两份完全相同的 51 字节消息：两者都通过完整性校验，EMM Information 处理函数运行了两次，已存储的接收 COUNT 从 3 回退到 2，随后由处理函数再次加到 3。未观察到 EMM 注册状态变化。

作者将原因追溯到 nas_base::integrity_check：该函数用已存储的溢出位和收到的序列号构造 COUNT 估计值，MAC 匹配后即用该估计值覆盖已存储的接收 COUNT（即使更小），而不与已接受过的 COUNT 值比较。2026 年 11 月 17 日提交的一个 srsRAN 公开 issue 针对 srsUE 的 5G NAS 报告了相同根因；由于 4G 与 5G NAS 类继承 nas_base 并共用该函数，作者称其 T2 结果是在 4G EPS 路径上的独立确认，并提供了 S1AP 层面的证据，证明重发的字节完全相同。通过源码检查（未编译运行），2026 年 12 月 2 日的 srsRAN 4G master 分支（提交 9d2aac7d）具有相同逻辑。

## Key technical points (EN)

- Threat model: an attacker who can re-send downlink NAS bytes previously sent to the UE but does not know the subscriber key or the NAS keys and cannot compute a valid MAC for new content. The re-sent message is injected at the MME so it reaches the UE through the normal S1AP and RRC path; the paper does not model how an attacker would inject it over the air.
- Evidence criteria: for each case four questions are answered from specific sources: same bytes on S1AP (payload comparison), received and verified (UE delivery and integrity records), processed (handler log or outbound response), and state changed (EMM registration state, distinguished from COUNT updates and responses).
- Source-level explanation: the code comment cites TS 24.301 section 4.4.3.3 (replace the stored COUNT with the estimate after a successful check), which the code implements, but not the two surrounding rules in section 4.4.3.1 (increment the overflow counter on sequence-number wrap) and section 4.4.3.2 (accept each COUNT at most once). TS 24.301 exempts only EIA0 from the replay requirement, so it applies with the testbed's EIA1.
- Candidate fix proposed in the paper and explicitly untested: after a successful MAC check, reject the message if the estimated COUNT is not greater than the highest COUNT already accepted, and never move the stored COUNT backwards; its interaction with wrap-around and message loss was not checked.
- Released: testbed configuration, runner, UE instrumentation patch, analysis tools and normal-attach results (github.com/saadkabiruddin/NASReplayLab). Not yet released: the modified srsEPC that produces the duplicates; raw captures and logs stay private because they contain subscriber material.

## Key technical points (ZH)

- 威胁模型：攻击者可重发此前发给 UE 的下行 NAS 字节，但不知道用户密钥或 NAS 密钥，无法为新内容计算有效 MAC。重发的消息在 MME 处注入，经正常的 S1AP 和 RRC 路径到达 UE；论文未建模攻击者如何经空口注入。
- 证据标准：每种情形用特定来源回答四个问题：S1AP 上字节是否相同（负载比较）、是否被接收并校验（UE 递交与完整性记录）、是否被处理（处理函数日志或外发响应）、状态是否改变（EMM 注册状态，与 COUNT 更新及响应相区分）。
- 源码层面的解释：代码注释引用 TS 24.301 第 4.4.3.3 节（校验成功后用估计值替换已存储的 COUNT），代码实现了这一步，但没有实现其前后的两条规则：第 4.4.3.1 节（序列号回绕时递增溢出计数）和第 4.4.3.2 节（每个 COUNT 最多接受一次）。TS 24.301 只对 EIA0 豁免重放要求，因此在测试床使用的 EIA1 下该要求适用。
- 论文提出、但明确未经测试的修复思路：MAC 校验成功后，若估计 COUNT 不大于已接受的最大 COUNT 则拒绝该消息，且不让已存储的 COUNT 回退；其与回绕及消息丢失的相互作用尚未检查。
- 已发布：测试床配置、运行脚本、UE 插桩补丁、分析工具和正常附着结果（github.com/saadkabiruddin/NASReplayLab）。尚未发布：生成重复消息的修改版 srsEPC；原始抓包和日志因含用户材料而不公开。

## Why it matters / what's new (EN)

The paper positions itself as narrower than earlier LTE-signalling security studies (LTEInspector, DoLTEst and others): one implementation and one property, with the added value of separating delivery, verification, dispatch and state change for a repeated message on the 4G EPS path. The authors state the limits themselves: one representative run per condition, one build, null ciphering, a simulated radio, integrity outcomes taken from the UE's own log, and only EMM Information tested, which changes no registration state, so whether a repeated state-changing message such as a GUTI Reallocation Command or a network-initiated Detach Request is also processed twice was not tested. Nothing was transmitted over the air and no commercial network or device was involved. The paper's own planned next steps are testing a fix, adding the 4G evidence to the upstream report, repeating with ciphering enabled and testing state-changing messages. The authors note that a generative AI assistant was used to help draft the text and read the srsRAN source, and that they checked every claim against the code, logs and captures.

## Why it matters / what's new (ZH)

论文自我定位为比此前的 LTE 信令安全研究（LTEInspector、DoLTEst 等）范围更窄：只针对一个实现、一项性质，其增量在于在 4G EPS 路径上把重复消息的递交、校验、分发和状态变化区分开来。作者自述了局限：每种情形只有一次代表性运行、仅一个构建版本、空加密、模拟无线电、完整性结果取自 UE 自身日志，且只测试了不改变注册状态的 EMM Information，因此重复的会改变状态的消息（如 GUTI Reallocation Command 或网络发起的 Detach Request）是否也被处理两次尚未测试。实验没有任何空口发射，也不涉及商用网络或设备。论文自己计划的后续工作是测试修复、将 4G 证据补充到上游报告、开启加密重复实验以及测试会改变状态的消息。作者说明使用了生成式 AI 助手协助撰写文本和阅读 srsRAN 源码，并称已对照代码、日志和抓包核对每项结论。

## Images

None.
