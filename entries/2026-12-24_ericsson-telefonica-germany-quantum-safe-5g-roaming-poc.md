---
id: 2026-12-24_ericsson-telefonica-germany-quantum-safe-5g-roaming-poc
date_published: 2026-12-21
date_found: 2026-12-24
type: industry-news
technology: cellular
title_en: "Ericsson and Telefónica Germany achieve interoperable quantum-safe 5G roaming"
title_zh: "爱立信与德国 Telefónica 完成可互通的抗量子 5G 漫游概念验证"
url: "https://www.ericsson.com/en/press-releases/3/2026/ericsson-and-telefonica-germany-achieve-interoperable-quantum-safe-5g-roaming"
source_quality: full
topics: [PQC, SEPP, N32, 5G-core, roaming, TLS]
topic_primary: cellular-security
topics_secondary: []
novelty_score: 3
cover: "assets/2026-12-24_ericsson-telefonica-germany-quantum-safe-5g-roaming-poc/cover.png"
cover_kind: screenshot
---

## Summary (EN)
Ericsson announced on 21 December 2026 that it and Telefónica Germany completed a proof of concept of post-quantum cryptography (PQC) for 5G roaming. It was run on 17 November in Telefónica Germany's lab, using Ericsson's Security Edge Protection Proxy (SEPP), which protects the N32 interface between 5G networks during roaming.

The trial added hybrid post-quantum TLS key exchange to the SEPP and reports successful TLS handshakes, both between two PQC-enabled Ericsson SEPP instances and between a PQC-enabled SEPP and one using conventional cryptography. The companies present the threat addressed as "Harvest Now, Decrypt Later", where encrypted traffic is stored today in the hope of decrypting it with future quantum computers.

Ericsson says the approach is software-based and allows PQC to be introduced progressively, and that commercial introduction will happen in phases, depending on the readiness of related products and on operators' own network preparations. The release states an industry expectation that 5G standards will be updated to support PQC and that 6G will offer full PQC support from its first release. It gives no performance figures.

## Summary (ZH)
爱立信于 2026 年 12 月 21 日宣布，与德国 Telefónica 完成了面向 5G 漫游的后量子密码（PQC）概念验证。验证于 11 月 17 日在德国 Telefónica 实验室进行，使用爱立信的安全边界保护代理（SEPP），该网元保护漫游时 5G 网络之间的 N32 接口。

试验在 SEPP 中引入混合后量子 TLS 密钥交换，并报告两个支持 PQC 的爱立信 SEPP 实例之间、以及支持 PQC 的 SEPP 与使用传统密码的 SEPP 之间均成功完成 TLS 握手。两家公司将应对的威胁表述为“现在收集、以后解密”，即今天存储加密流量，期望日后用量子计算机破解。

爱立信称该方案基于软件，可渐进引入 PQC；商用部署将分阶段进行，取决于相关产品的成熟度和运营商自身的网络准备。新闻稿提到业界预期 5G 标准将更新以支持 PQC，6G 从首个版本起提供完整 PQC 支持。新闻稿未给出性能数据。

## Key technical points (EN)
- Scope: the external roaming interface (N32) between 5G networks, through SEPP.
- Mechanism: hybrid post-quantum TLS key exchange.
- Interoperability: PQC-to-PQC and PQC-to-conventional SEPP handshakes both succeeded.
- Status: lab proof of concept, not a commercial deployment.

## Key technical points (ZH)
- 范围：经 SEPP 的 5G 网间对外漫游接口（N32）。
- 机制：混合后量子 TLS 密钥交换。
- 互通性：PQC 对 PQC、PQC 对传统密码的 SEPP 握手均成功。
- 状态：实验室概念验证，并非商用部署。

## Why it matters / what's new (EN)
A vendor-operator lab result on PQC at the roaming boundary. It complements the research entry 2026-11-24 on post-quantum migration in brownfield 5G core networks.

## Why it matters / what's new (ZH)
这是设备商与运营商在漫游边界上进行 PQC 的实验室结果，与 2026-11-24 关于存量 5G 核心网后量子迁移的研究条目相互补充。

## Images
None.
