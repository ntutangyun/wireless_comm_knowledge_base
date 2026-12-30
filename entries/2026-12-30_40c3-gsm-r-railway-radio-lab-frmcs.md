---
id: 2026-12-30_40c3-gsm-r-railway-radio-lab-frmcs
date_published: 2026-12-27
date_found: 2026-12-30
type: industry-news
technology: cellular
title_en: "40C3 talk: a low-budget GSM-R security lab, a test of published train-attack assumptions, and open questions for FRMCS"
title_zh: "40C3 演讲：低成本搭建 GSM-R 安全实验室，检验既有列车攻击论断，并对 FRMCS 提出疑问"
url: "https://media.ccc.de/v/40c3-3252-securing-future-railway-radio-what-we-can-learn-from-gsm-r"
source_quality: full
topics: [GSM-R, FRMCS, ETCS, EuroRadio, A5/1, MCX, security]
topic_primary: cellular-security
novelty_score: 3
cover: "https://static.media.ccc.de/media/congress/2026/3252-3146e5a6-9f32-5d73-b440-26ad3a2c6147_preview.jpg"
cover_kind: share
---

## Summary (EN)
At the 40th Chaos Communication Congress on 27 December 2026, Katja Assaf and Jörn Sobotta presented "Securing Future Railway Radio – What we can learn from GSM-R". GSM-R is the 2G-based railway radio system; in ETCS Level 2 it carries the traffic between trains and the Radio Block Center, including movement authorities, which are protected by a message authentication code. This write-up is based on the talk page and the automatically generated English transcript.

The speakers set out to test the published attack of forging a movement authority. They built an Osmocom-based lab, later ran it over the air under an experimental licence from the German regulator (Bundesnetzagentur), added data-call decoding to gr-gsm, and built a charger for a second-hand railway handset. They report that GSM-R data calls add no security over GSM and that A5/1 can still be broken: the talk page says cracking went from about 30 minutes by hand to under 30 seconds automated, while the transcript of the talk gives 10 to 20 minutes and one to two minutes. It also states that the offsets needed for the Kraken attack are identical in GSM and GSM-R, that the EuroRadio protocol does not encrypt, and that more than one key secures the connections between trains and interlockings.

On forging a movement authority through a MAC collision, their conclusion is that it is not realistic: a 1% chance would need about 610 million messages, against a usual session of 12 minutes. They then raise questions about the successor, FRMCS, whose first technical specifications were published in 2026: legacy interworking with GSM-R and TETRA, system complexity, and how much analysis the design received before deployment. They say the public information is limited and leave several of these as unknown; one vendor told them it is aware of the legacy problem and that it is being managed.

## Summary (ZH)
在 2026 年 12 月 27 日的第 40 届混沌通信大会上，Katja Assaf 与 Jörn Sobotta 作了题为《保障未来铁路无线通信：我们能从 GSM-R 学到什么》的演讲。GSM-R 是基于 2G 的铁路无线系统；在 ETCS 2 级中，它承载列车与无线闭塞中心之间的通信，其中包括受消息认证码保护的行车许可。本条目依据演讲页面和自动生成的英文字幕撰写。

两位演讲者起初要验证已发表的“伪造行车许可”攻击。他们搭建了基于 Osmocom 的实验网，后来在德国联邦网络局（Bundesnetzagentur）的实验许可下做空口运行，为 gr-gsm 补上了数据呼叫解码，并为一部二手铁路手持机自制了充电器。他们报告称，GSM-R 数据呼叫并未在 GSM 之上增加任何安全性，A5/1 仍可被破解：演讲页面称破解时间从手工约 30 分钟降到自动化后 30 秒以内，而演讲字幕中的说法是从 10 至 20 分钟降到一两分钟。页面还指出，Kraken 攻击所需的偏移量在 GSM 与 GSM-R 中相同，EuroRadio 协议不做加密，保护列车与联锁之间连接的密钥不止一个。

对于通过 MAC 碰撞伪造行车许可，他们的结论是不现实：要达到 1% 的成功概率约需 6.1 亿条消息，而一次会话通常只有 12 分钟。他们随后对后继系统 FRMCS（首批技术规范于 2026 年发布）提出疑问：与 GSM-R、TETRA 的旧系统互通、系统复杂度，以及设计在部署前经过多少分析。他们表示公开信息有限，其中若干问题仍属未知；有一家厂商告诉他们已知晓旧系统互通问题，并正在处理。

## Key technical points (EN)
- Published papers, as the speakers summarise them, assumed GSM-R was already broken and started from the layers above; the speakers set out to demonstrate the whole stack.
- FRMCS separates transport, service and application strata; the transport and service strata are based on 3GPP standards, the application stratum is railway-specific.
- In FRMCS the on-board application binds over TLS; the speakers note that TLS 1.3 has an integrity-only option, so this may not add encryption.
- The service stratum uses a mission-critical (MCX) client and server to register applications and authorise prioritisation.
- The speakers list downgrade to 2G, backward compatibility with GSM-R and TETRA, and added attack surface from complexity as potential pitfalls.

## Key technical points (ZH)
- 按演讲者的概括，既有论文默认 GSM-R 已被攻破，从其上层开始研究；他们则要演示完整协议栈。
- FRMCS 分为传输层面、业务层面和应用层面（stratum）；传输与业务层面基于 3GPP 标准，应用层面为铁路专用。
- FRMCS 中车载应用通过 TLS 绑定；演讲者指出 TLS 1.3 有仅完整性保护的选项，因此未必增加加密。
- 业务层面使用关键任务（MCX）客户端与服务器完成应用注册和优先级授权。
- 演讲者列出的潜在隐患包括降级到 2G、向后兼容 GSM-R 与 TETRA，以及复杂度带来的更大攻击面。

## Why it matters / what's new (EN)
The talk separates what the speakers could reproduce (weaknesses GSM-R shares with GSM) from a claim they judge impractical (forging movement authorities by MAC collision). The KB's earlier mention of FRMCS is as a Rel-20 mission-critical work item (2026-07-09_3gpp-sa6-mcx-6g-study).

## Why it matters / what's new (ZH)
该演讲区分了两类内容：演讲者能够复现的部分（GSM-R 与 GSM 共有的弱点），以及他们认为不可行的说法（靠 MAC 碰撞伪造行车许可）。本库此前提及 FRMCS，是作为 Rel-20 关键任务业务的一个工作项（2026-07-09_3gpp-sa6-mcx-6g-study）。

## Images
None.
