---
id: 2026-12-07_ieee-mentor-tgbt-vanhoef-retransmission-fixes-pqc-handshakes-cid-743-dcn-2433
date_published: 2026-12-04
date_found: 2026-12-07
technology: wifi
type: ieee-document
title_en: "IEEE 802.11bt: retransmission handling for PQC handshakes so the PTK transcript stays identical, CID 743, Vanhoef (DCN 11-26-2433r0)"
title_zh: "IEEE 802.11bt：让 PQC 握手重传保持 PTK 转录内容一致（CID 743），Vanhoef（DCN 11-26-2433r0）"
url: "https://mentor.ieee.org/802.11/documents?is_dcn=2433&is_year=2026"
source_quality: full
topics: [TGbt, PQC, ML-KEM, 4-way handshake, EAPOL-Key replay counter, PTK derivation, transcript, FT, CID 743]
topic_primary: security-privacy
topics_secondary: []
novelty_score: 3
---

## Summary (EN)
DCN 11-26-2433r0, "Retransmission handling for PQC handshakes (CID 743)", is a Word document by Mathy Vanhoef (KU Leuven / self), dated 2026-12-04 and uploaded to the 802.11 Mentor TGbt listing at 16:35 ET on 05-Dec-2026. Its abstract states the problem as follows: under packet loss, the new PTK derivation might cause two STAs to derive different keys because the two sides use a different transcript. Retransmissions of message 1 and 2 of the 4-way handshake use an increased EAPOL-Key Replay Counter value, so two peers might build the transcript from different (re)transmissions of message 1 or 2 and derive different PTKs, causing the handshake to fail. The document notes that this concerns retransmissions at the EAPOL-Key level, not MPDU retransmissions at the MAC sublayer.

The submission is the resolution text for CID 743. The comment (quoted in the document) says several handshakes were updated with new ephemeral key generation, to enable the derivation of the DHss and MLKEMss values, and that the text is not explicit on whether a peer must generate a new ephemeral key pair on every retransmission of a handshake message; its proposed change is to make explicit that ephemeral key pairs only have to be generated once per handshake execution. The resolution is "Revised. TGbt editor to make the changes in this submission." The document's discussion section points to 11-26/2222r0 for the summary of the broader problem and describes the cases it covers: the 4-way handshake (12.7.6), the FT protocol (12.16.8.2) and IEEE 802.1X via Authentication frames (12.16.8.3), for which P802.11bt/D1.1 currently uses the new PTK derivation. For the FT protocol and 802.1X over Authentication frames it states that the baseline/draft neither defines nor prohibits extra retransmissions on top of the MAC-sublayer retransmissions, and it cites the Linux kernel mac80211 MLME code as one real-world client that does retransmit selected Authentication frames.

The proposed changes are as follows. In 12.7.6.2, for AKM 00-0F-AC:31 or 00-0F-AC:32, the Authenticator retransmits message 1 with the same EAPOL-Key PDU content, and a Supplicant that receives a retransmission of a message 1 with an already-seen Key Replay Counter value retransmits message 2 with exactly the same EAPOL-Key PDU as its previous response. A new paragraph in 12.16.5 (802.1X using Authentication frames) requires a retransmitted Authentication frame to have the same content as the initial frame from the Authentication Algorithm Number field to the end of the MMPDU, and requires the receiver to retransmit its previous response unchanged. The same rule is added to 13.5.2 (over-the-air FT authentication) for the reissued request and the responder's retransmitted response. The document states that it does not address FT over-the-DS, because the transcript is currently not defined for the Action frames that variant uses.

## Summary (ZH)
DCN 11-26-2433r0《Retransmission handling for PQC handshakes (CID 743)》是 Mathy Vanhoef（KU Leuven / self）撰写的 Word 文档，文档日期为 2026-12-04，于 2026 年 12 月 5 日 16:35（美东时间）上传到 802.11 Mentor 的 TGbt 列表。其摘要把问题表述为：在丢包情况下，新的 PTK 推导可能使两个 STA 因使用不同的转录内容（transcript）而得到不同的密钥。4-way handshake 的消息 1 和消息 2 的重传会使用递增的 EAPOL-Key Replay Counter 值，因此双方可能用不同的（重）传输的消息 1 或消息 2 构造转录内容，导出不同的 PTK，使握手失败。文档指出，这里指的是 EAPOL-Key 层面的重传，而不是 MAC 子层的 MPDU 重传。

该提交是 CID 743 的处理文本。文档引用的评论称，若干握手已更新为新的临时密钥生成方式，以便推导 DHss 和 MLKEMss 值，而文本没有明确说明对话中每次重传握手消息时对端是否必须生成新的临时密钥对；其建议修改是明确临时密钥对在每次握手执行中只需生成一次。处理结论为“Revised. TGbt editor to make the changes in this submission.”。文档的讨论部分引用 11-26/2222r0 来概述更广泛的问题，并说明其覆盖的情形：4-way handshake（12.7.6）、FT 协议（12.16.8.2）和通过 Authentication 帧承载的 IEEE 802.1X（12.16.8.3），P802.11bt/D1.1 目前对这些流程使用新的 PTK 推导。对于 FT 协议和通过 Authentication 帧承载的 802.1X，文档称基线/草案既未定义也未禁止在 MAC 子层重传之外的额外重传，并引用 Linux 内核 mac80211 的 MLME 代码，作为会对部分 Authentication 帧进行重传的一个真实客户端。

所提修改如下。在 12.7.6.2 中，对 AKM 00-0F-AC:31 或 00-0F-AC:32，Authenticator 重传消息 1 时使用相同的 EAPOL-Key PDU 内容；Supplicant 收到 Key Replay Counter 值已见过的消息 1 的重传时，以与此前响应完全相同的 EAPOL-Key PDU 重传消息 2。12.16.5（使用 Authentication 帧的 802.1X）新增一段，要求重传的 Authentication 帧从 Authentication Algorithm Number 字段到 MMPDU 末尾的内容与初始帧相同，并要求接收方原样重传其此前的响应。13.5.2（空口 FT 认证）对重新发出的请求和响应方重传的响应加入同样的规则。文档说明不处理 FT over-the-DS，因为该变体使用的 Action 帧目前尚未定义转录内容。

## Key technical points (EN)
- **DCN 11-26-2433r0 · TGbt** — Retransmission handling for PQC handshakes (CID 743). Mathy Vanhoef (KU Leuven / self); dated 2026-12-04, uploaded 05-Dec-2026 16:35 ET. [document](https://mentor.ieee.org/802.11/documents?is_dcn=2433&is_year=2026)
- Stated problem: EAPOL-Key-level retransmissions of 4-way handshake messages 1 and 2 use an increased Replay Counter, so two peers can use different (re)transmissions in the PTK transcript and derive different PTKs under packet loss.
- 4-way handshake (12.7.6.2, AKM 00-0F-AC:31 / :32): message 1 retransmitted with the same EAPOL-Key PDU (Replay Counter unchanged); on a repeated message 1 the Supplicant resends the same message 2 PDU.
- 12.16.5 (802.1X via Authentication frames) and 13.5.2 (over-the-air FT): retransmitted frames must be identical from the Authentication Algorithm Number field to the end of the MMPDU, and the receiver resends its earlier response unchanged. FT over-the-DS is not covered (transcript undefined for Action frames).
- Resolution of CID 743 is marked "Revised"; the document says retransmissions should be bit-wise identical "at the cryptographic layer", so ephemeral keys are not regenerated.

## Key technical points (ZH)
- **DCN 11-26-2433r0 · TGbt** — Retransmission handling for PQC handshakes (CID 743)。Mathy Vanhoef（KU Leuven / self）；文档日期 2026-12-04，2026 年 12 月 5 日 16:35 美东时间上传。[文档链接](https://mentor.ieee.org/802.11/documents?is_dcn=2433&is_year=2026)
- 文中陈述的问题：4-way handshake 消息 1 和 2 在 EAPOL-Key 层面的重传使用递增的 Replay Counter，因此在丢包时双方可能用不同的（重）传输参与 PTK 转录，导出不同的 PTK。
- 4-way handshake（12.7.6.2，AKM 00-0F-AC:31 / :32）：消息 1 以相同的 EAPOL-Key PDU 重传（Replay Counter 不变）；收到重复的消息 1 时，Supplicant 重发相同的消息 2 PDU。
- 12.16.5（Authentication 帧承载的 802.1X）和 13.5.2（空口 FT）：重传帧从 Authentication Algorithm Number 字段到 MMPDU 末尾必须相同，接收方原样重发其此前的响应。不涵盖 FT over-the-DS（Action 帧的转录内容尚未定义）。
- CID 743 的处理结论标为“Revised”；文档称重传应在“密码层”按比特一致，因此不会重新生成临时密钥。

## Why it matters / what's new (EN)
This is a comment-resolution document for TGbt (it refers to P802.11bt/D1.1) on how the new PTK transcript interacts with retransmissions; the document describes the failure as occurring under packet loss. The KB already tracks other TGbt contributions on the post-quantum drafts (for example 2026-12-02_ieee-mentor-tgbt-hpe-encode-dont-indicate-compact-representation-ml-kem-dcn-2416 and 2026-12-01_ieee-mentor-tgbt-zte-pqc-in-smd-bss-transition-lb297-cr-dcn-2289); this entry records the retransmission rules. The document says it was written as a resolution of CID 743 and that the text still needs the TGbt editor to apply it; whether the TGbt group adopted it is not stated in the document, and 11-26/2222r0, which it cites for the broader problem, was not read for this entry.

## Why it matters / what's new (ZH)
这是 TGbt 的评论处理文档（文中提及 P802.11bt/D1.1），涉及新的 PTK 转录内容与重传之间的交互；文档把该失败描述为发生在丢包情形下。知识库已跟踪 TGbt 关于后量子草案的其他贡献（例如 2026-12-02_ieee-mentor-tgbt-hpe-encode-dont-indicate-compact-representation-ml-kem-dcn-2416 和 2026-12-01_ieee-mentor-tgbt-zte-pqc-in-smd-bss-transition-lb297-cr-dcn-2289）；本条记录的是重传规则。文档称其是对 CID 743 的处理文本，仍需 TGbt 编辑应用；文档未说明 TGbt 是否已采纳，其引用来说明更广泛问题的 11-26/2222r0 本条未阅读。
