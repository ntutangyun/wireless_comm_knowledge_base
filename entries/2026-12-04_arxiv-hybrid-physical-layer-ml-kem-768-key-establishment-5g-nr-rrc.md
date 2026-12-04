---
id: 2026-12-04_arxiv-hybrid-physical-layer-ml-kem-768-key-establishment-5g-nr-rrc
date_published: 2026-11-30
date_found: 2026-12-04
type: academic-paper
technology: cellular
title_en: "Hybrid Physical-Layer and ML-KEM-768 Key Establishment for 5G NR: Composing Entropy-Bounded Channel Keys with a Post-Quantum KEM over RRC"
title_zh: "5G NR 的物理层与 ML-KEM-768 混合密钥建立：在 RRC 上组合熵受限信道密钥与后量子 KEM"
url: "https://arxiv.org/abs/2612.00403"
source_quality: full
topics: [physical-layer key generation, ML-KEM-768, post-quantum, HKDF combiner, RRC, SRS, CSI-RS]
topic_primary: cellular-security
topics_secondary: [5g-nr]
novelty_score: 3
---

## Summary (EN)

The paper (Sachinkumar B. Mallikarjun and Hans D. Schotten; arXiv quant-ph, cross-listed to eess.SP, submitted 30 Nov 2026) asks how a post-quantum key encapsulation mechanism should be combined with a physical-layer secret key (SKG) derived from 5G NR SRS and CSI-RS. SKG gives keys whose secrecy does not rest on a computational assumption, but only when the channel supplies enough entropy and the eavesdropper's channel is decorrelated from the legitimate one; ML-KEM-768 (FIPS 203) gives computational security against quantum adversaries without either condition. In the authors' companion in-stack protocol the physical-layer key is sometimes long, sometimes short and sometimes absent, so a combiner that assumes it is always present would either abort or silently hide a weak key behind the KEM.

The proposed composition makes the physical-layer contribution explicit and variable: the entropy-bounded key (m >= 0 bits, possibly zero) enters an HKDF combiner together with the ML-KEM shared secret, bound to the ciphertext and radio configuration, and the UE returns hashes for both the hybrid key and the KEM-only key so that the gNB picks the strongest key both sides hold, without an extra round trip. The ML-KEM public key rides in the reconciliation request M1 and the ciphertext in the key-verification message M2 of the in-stack RRC protocol, adding 2,336 bytes per session. Under a dual-PRF assumption on HMAC, the session key is secure if either path is, and an m-bit physical-layer key gives about m/2 bits of security against Grover search.

Applied to 173 recorded session outcomes from the companion campaigns (40 over-the-air, 91 single-UE emulator, 42 two-UE emulator keys), the rule yields a session key on every session: the 40 over-the-air sessions and 43 refused emulator sessions fall back to ML-KEM alone, and 90 sessions carry a physical-layer contribution of 46 to 462 bits, of which 73 reach 256 bits. All 30 injected one-bit mismatches fell back to the KEM-only key and all 20 tampered ciphertexts were rejected.

## Summary (ZH)

论文（Sachinkumar B. Mallikarjun、Hans D. Schotten；arXiv quant-ph，交叉列入 eess.SP，2026 年 11 月 30 日提交）探讨如何把后量子密钥封装机制与基于 5G NR SRS 和 CSI-RS 的物理层密钥（SKG）组合起来。SKG 得到的密钥其保密性不依赖计算假设，但前提是信道提供足够的熵且窃听者信道与合法信道去相关；ML-KEM-768（FIPS 203）则在不需要这两个条件的情况下提供抵御量子攻击者的计算安全性。在作者此前的协议内（in-stack）方案中，物理层密钥有时较长、有时较短、有时不存在，因此假设它始终存在的组合器要么中止会话，要么在 KEM 背后悄悄掩盖一个弱密钥。

所提出的组合方式把物理层贡献显式化且长度可变：熵受限密钥（m >= 0 比特，可以为零）与 ML-KEM 共享秘密一起输入 HKDF 组合器，并绑定密文和无线配置；UE 同时返回混合密钥和仅 KEM 密钥两者的哈希，gNB 据此选取双方都持有的最强密钥，无需额外往返。ML-KEM 公钥放在协议内 RRC 方案的协商请求 M1 中，密文放在密钥验证消息 M2 中，每次会话增加 2,336 字节。在对 HMAC 的双 PRF 假设下，只要任一路径安全，会话密钥即安全；m 比特的物理层密钥可提供约 m/2 比特的抗 Grover 搜索安全性。

将该规则应用于配套实验记录的 173 个会话结果（40 次空口、91 次单 UE 仿真仪、42 个双 UE 仿真仪密钥），每个会话都得到了会话密钥：40 次空口会话和 43 次被拒绝的仿真仪会话退回为仅用 ML-KEM，90 次会话带有 46 至 462 比特的物理层贡献，其中 73 次达到 256 比特。注入的 30 次单比特失配全部退回仅 KEM 密钥，20 次被篡改的密文全部被拒绝。

## Key technical points (EN)

- Threat model and failure modes: SKG fails if the channel has too little entropy or the eavesdropper's channel is correlated; ML-KEM fails if its hardness assumption fails or an implementation leaks. The composition keeps the session key secure as long as either path holds.
- Selection without an extra round trip: the UE reports hashes of both the hybrid and the KEM-only key; if the physical-layer keys on the two sides differ (injected one-bit mismatch), both fall back to the KEM-only key. The gNB records whether a session key carries a physical-layer contribution.
- Post-quantum strength of the channel path: at the stack's margin (epsilon = 32, statistical distance 2^-17), 31 of 48 keyed single-UE sessions and all 42 two-UE keys have m >= 256, which alone would give 128-bit security against Grover search if ML-KEM were broken (median single-UE key 304.5 bits). With the margin raised to a statistical distance of 2^-128, no session reaches 256 bits and 13 single-UE and 23 two-UE sessions keep m >= 128, i.e. 64-bit post-quantum security from the channel alone. A single 72 s cycle therefore gives 128-bit channel-only security only at a weak statistical margin, which the paper uses to motivate the hybrid; about two independent cycles (2.4 minutes) would reach m >= 256 at 2^-128 for the recorded median.
- Implementation measurements: a compiled and a pure-Python ML-KEM-768 implementation interoperate on all 400 cross-tests (two independent FIPS 203 implementations); about 0.26 ms of computation with the compiled implementation; implicit rejection under ciphertext tampering is exercised.
- Scope as stated by the authors: ML-KEM has not yet been executed inside the OAI RRC path, and the composition analysis replaces each physical-layer key with a random string of the recorded length because the keys were not logged, so it validates the selection logic, message sizes and security accounting rather than an end-to-end hybrid run.

## Key technical points (ZH)

- 威胁模型与失效方式：SKG 在信道熵过低或窃听者信道相关时失效；ML-KEM 在其困难性假设被破解或实现泄露时失效。只要任一路径成立，该组合就能保证会话密钥安全。
- 无需额外往返的选择：UE 报告混合密钥和仅 KEM 密钥的哈希；若两端物理层密钥不同（注入的单比特失配），双方都退回仅 KEM 密钥。gNB 会记录会话密钥是否带有物理层贡献。
- 信道路径的后量子强度：在协议栈所用的余量下（epsilon = 32，统计距离 2^-17），48 个成功产生密钥的单 UE 会话中有 31 个、全部 42 个双 UE 密钥满足 m >= 256，若 ML-KEM 被破解，仅此即可提供 128 比特的抗 Grover 搜索安全性（单 UE 密钥中位数 304.5 比特）。把余量提高到统计距离 2^-128 后，没有会话达到 256 比特，13 个单 UE 会话和 23 个双 UE 会话保持 m >= 128，即仅信道即可提供 64 比特后量子安全性。因此一个 72 秒周期只能在较弱的统计余量下给出 128 比特的纯信道安全性，论文以此论证混合方案；按记录的中位数，约两个独立周期（2.4 分钟）可在 2^-128 下达到 m >= 256。
- 实现测量：编译实现与纯 Python 的 ML-KEM-768 实现（两个独立的 FIPS 203 实现）在全部 400 次交叉测试中互通；编译实现的计算时间约 0.26 ms；并验证了密文被篡改时的隐式拒绝。
- 作者声明的范围：ML-KEM 尚未在 OAI 的 RRC 路径内执行，且因密钥未被记录，组合分析把每个物理层密钥替换为记录长度的随机串，因此验证的是选择逻辑、消息大小和安全性核算，而非端到端的混合运行。

## Why it matters / what's new (EN)

According to the paper, the contribution is a composition rule that treats the entropy-bounded physical-layer key as an explicit, possibly empty input to a post-quantum KEM exchange carried in existing RRC messages, together with a per-session accounting of how much security the channel adds. Because the evidence is a replay over recorded session outcomes from the companion emulator and laboratory over-the-air campaigns (all physical-layer contributions came from the emulator; the over-the-air sessions all fell back to ML-KEM alone), it supports the selection logic and signalling cost, not a deployed hybrid.

## Why it matters / what's new (ZH)

按论文所述，其贡献是一条组合规则：把熵受限的物理层密钥作为显式的、可能为空的输入，并入通过现有 RRC 消息承载的后量子 KEM 交换，同时逐会话核算信道额外带来多少安全性。由于证据来自对配套的仿真仪与实验室空口实验所记录会话结果的重放（物理层贡献全部来自仿真仪，空口会话均退回仅 ML-KEM），它支持的是选择逻辑和信令开销，而不是已部署的混合方案。

## Images

None.
