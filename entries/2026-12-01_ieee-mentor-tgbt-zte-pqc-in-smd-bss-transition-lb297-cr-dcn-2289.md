---
id: 2026-12-01_ieee-mentor-tgbt-zte-pqc-in-smd-bss-transition-lb297-cr-dcn-2289
date_published: 2026-11-30
date_found: 2026-12-01
technology: wifi
type: ieee-document
title_en: "IEEE 802.11 TGbt: ZTE LB297 comment resolution adding post-quantum key exchange to SMD BSS transition and FT frames (DCN 11-26-2289r3)"
title_zh: "IEEE 802.11 TGbt：ZTE 的 LB297 意见处理——在 SMD BSS 转换与 FT 帧中加入后量子密钥交换（DCN 11-26-2289r3）"
url: "https://mentor.ieee.org/802.11/documents?is_dcn=2289&is_year=2026"
source_quality: full
topics: [TGbt, 802.11bt, PQC, ML-KEM, SMD, seamless roaming, FT, LB297]
topic_primary: security-privacy
topics_secondary: [roaming-mobility]
novelty_score: 3
---

## Summary (EN)
DCN 11-26-2289r3, "CR - PQC in SMD BSS Transition" (file name: "LB297 CR for SMD CIDs"), is a comment-resolution document by Chu-Meng Wang, Jay Yang and Bo Cao (ZTE) and Xuwen Zhao (TCL). The document is dated 2026-11-7; revision 3, uploaded on 30 November 2026 (10:48 ET), was "revised during the teleconf 11/30/26" according to its revision history. It resolves ten LB297 comments (CIDs 133, 145, 148, 215, 219, 247, 509, 523, 533 and 539) on the TGbt draft. The comments, as quoted in the document, say that the SMD case is not covered in the PTK derivation equation (add the SMD identifier), that in Per-AP MLD PTK mode in an SMD a new PTK should be derived from DHss and ML-KEMss, that protection for SMD BSS transition is missing ("In the baseline, Per-AP MLD PTK derivation is post quantum vulnerable"), and that 11bt needs to update the FT protocol and the SMD BSS transition protocol (the latter defined in 11bn) to enable PQC, including carrying the PQC Parameter element in FT Request/Response and UHR Link Reconfiguration Request/Response frames. Resolutions are marked "Revised", mostly "agree with the commenter in principle", with text changes referenced as 11-26/2289r2.

The proposed changes add an optional PQC Parameter element row to the FT Request and FT Response frame body tables, and add it to the UHR Link Reconfiguration Request and Response frames next to the Diffie-Hellman Parameter element: the Diffie-Hellman element is present when the AKM is not 00-0F-AC:31 or :32, the Message Type is 0 (ST preparation) and Per-AP MLD PTK mode is used; the PQC Parameter element is present under the same conditions when the AKM is 00-0F-AC:31 or :32, and carries the ephemeral public key and/or ML-KEM encapsulation key. In the ST preparation procedure, the request must carry either the DH element with a nonce or the PQC element; a request missing them is answered with REJECTED_ST_PREP_MISSING_PTK_GEN_PARAMETERS. The existing unsupported-finite-cyclic-group check (UNSUPPORTED_FINITE_CYCLIC_GROUP) is extended to the PQC Parameter element, and new failure handling covers a request that does not contain exactly one PQC Parameter element indicating a valid security profile (REJECTED_INVALID_SECURITY_PROFILE) and an ML-KEM encapsulation key that fails the check of NIST FIPS 203 section 7.2 (INVALID_ML_KEM_PARAMETER), in each case deleting the transferred context from the target AP MLD. In the response, the PQC Parameter element carries the target AP MLD's ephemeral public key (if present) and the ML-KEM ciphertext; the non-AP MLD uses the ciphertext and its decapsulation key to obtain MLKEMss, validates the MIC and derives a new PTK.

The PTK derivation in 12.17.5 becomes PTK[|| SMD_KDK] = HKDF-Expand(HKDF-Extract(T, EPHss || IKM), "Pairwise key expansion" || SPA || AA[|| SMD_Identifier], Length), where SMD_Identifier is included when the non-AP MLD is (re)associating to an SMD-ME, and an SMD_KDK of PMK_bits length is also derived when the PTK is derived at (re)association to an SMD-ME in Per-AP MLD PTK mode (otherwise SMD_KDK_bits is 0). A note states that for AKM 00-0F-AC:31 or :32 the PTK derivation in an SMD BSS transition follows 12.17.5, with EPHss being MLKEMss for PQC profile 0 and DHss || MLKEMss for PQC profiles 1, 2 and 3, and IKM being SMD_KDK.

## Summary (ZH)
DCN 11-26-2289r3《CR - PQC in SMD BSS Transition》（文件名为“LB297 CR for SMD CIDs”）是 ZTE 的 Chu-Meng Wang、Jay Yang、Bo Cao 与 TCL 的 Xuwen Zhao 提交的意见处理文档。文档日期为 2026-11-7；第 3 版于 2026 年 11 月 30 日（美东 10:48）上传，其修订历史称该版“在 11/30/26 电话会议期间修订”。它处理 TGbt 草案的十条 LB297 意见（CID 133、145、148、215、219、247、509、523、533 和 539）。文档引述的意见内容包括：PTK 推导公式未覆盖 SMD 情形（应加入 SMD 标识）；SMD 中 Per-AP MLD PTK 模式下应由 DHss 与 ML-KEMss 推导新 PTK；SMD BSS 转换缺少保护（“基线中 Per-AP MLD PTK 推导易受后量子攻击”）；以及 11bt 需要更新 FT 协议和 SMD BSS 转换协议（后者由 11bn 定义）以支持 PQC，包括在 FT Request/Response 和 UHR Link Reconfiguration Request/Response 帧中携带 PQC Parameter 元素。处理结果均标为“Revised”，多数为“原则上同意提出人”，文本修改以 11-26/2289r2 引用。

拟议修改在 FT Request 与 FT Response 帧体表中各增加一行可选的 PQC Parameter 元素，并在 UHR Link Reconfiguration Request 和 Response 帧中将其与 Diffie-Hellman Parameter 元素并列加入：当 AKM 不是 00-0F-AC:31 或 :32、Message Type 为 0（ST 准备）且使用 Per-AP MLD PTK 模式时，出现 Diffie-Hellman 元素；在同样条件下，当 AKM 为 00-0F-AC:31 或 :32 时出现 PQC Parameter 元素，其携带临时公钥和/或 ML-KEM 封装密钥。在 ST 准备流程中，请求必须携带 DH 元素加 Nonce 或 PQC 元素，缺失时以 REJECTED_ST_PREP_MISSING_PTK_GEN_PARAMETERS 响应。现有的不支持有限循环群检查（UNSUPPORTED_FINITE_CYCLIC_GROUP）扩展到 PQC Parameter 元素，新增的失败处理包括：请求未恰好包含一个指示有效安全档位的 PQC Parameter 元素（REJECTED_INVALID_SECURITY_PROFILE），以及 ML-KEM 封装密钥未通过 NIST FIPS 203 第 7.2 节的检查（INVALID_ML_KEM_PARAMETER），上述情形均须从目标 AP MLD 删除已转移的上下文。响应中的 PQC Parameter 元素携带目标 AP MLD 的临时公钥（若有）与 ML-KEM 密文；非 AP MLD 用密文及其解封装密钥得到 MLKEMss，校验 MIC 并推导新 PTK。

12.17.5 中的 PTK 推导变为 PTK[|| SMD_KDK] = HKDF-Expand(HKDF-Extract(T, EPHss || IKM), "Pairwise key expansion" || SPA || AA[|| SMD_Identifier], Length)：当非 AP MLD（重）关联到 SMD-ME 时包含 SMD_Identifier；当在 Per-AP MLD PTK 模式下于（重）关联到 SMD-ME 时推导 PTK，同时推导长度为 PMK_bits 的 SMD_KDK（否则 SMD_KDK_bits 为 0）。一条注释指出：对 AKM 00-0F-AC:31 或 :32，SMD BSS 转换中的 PTK 推导遵循 12.17.5，其中 PQC 档位 0 的 EPHss 为 MLKEMss，档位 1、2、3 为 DHss || MLKEMss，IKM 为 SMD_KDK。

## Key technical points (EN)
- **DCN 11-26-2289r3 · TGbt** [document](https://mentor.ieee.org/802.11/documents?is_dcn=2289&is_year=2026) — CR - PQC in SMD BSS Transition (LB297 CR for SMD CIDs). Chu-Meng Wang, Jay Yang, Bo Cao (ZTE), Xuwen Zhao (TCL); r3 uploaded 30 Nov 2026.
- Resolves CIDs 133, 145, 148, 215, 219, 247, 509, 523, 533, 539; all marked "Revised", text in the document as edits to clauses 9.6.8.2/9.6.8.3 (FT frames), 9.6.43.2/9.6.43.3 (UHR Link Reconfiguration frames), 37.16.4.2 to 37.16.6.5 (SMD BSS transition / ST preparation) and 12.17.5 (PTK derivation).
- PQC Parameter element: optional in FT Request/Response; present in UHR Link Reconfiguration frames for AKM 00-0F-AC:31 or :32 in ST preparation with Per-AP MLD PTK mode.
- Status codes in ST preparation: the existing REJECTED_ST_PREP_MISSING_PTK_GEN_PARAMETERS and UNSUPPORTED_FINITE_CYCLIC_GROUP conditions are extended to the PQC Parameter element; new failure cases use REJECTED_INVALID_SECURITY_PROFILE and INVALID_ML_KEM_PARAMETER (encapsulation-key check per FIPS 203 section 7.2).
- PTK derivation: HKDF-Extract/Expand over transcript T, EPHss || IKM, with SMD_Identifier appended for SMD-ME association and an SMD_KDK derived alongside the PTK; EPHss is MLKEMss (profile 0) or DHss || MLKEMss (profiles 1 to 3).

## Key technical points (ZH)
- **DCN 11-26-2289r3 · TGbt** [文档链接](https://mentor.ieee.org/802.11/documents?is_dcn=2289&is_year=2026) — CR - PQC in SMD BSS Transition（LB297 CR for SMD CIDs）。Chu-Meng Wang、Jay Yang、Bo Cao（ZTE）、Xuwen Zhao（TCL）；r3 于 2026 年 11 月 30 日上传。
- 处理 CID 133、145、148、215、219、247、509、523、533、539；均标为“Revised”，文本以对条款 9.6.8.2/9.6.8.3（FT 帧）、9.6.43.2/9.6.43.3（UHR Link Reconfiguration 帧）、37.16.4.2 至 37.16.6.5（SMD BSS 转换 / ST 准备）及 12.17.5（PTK 推导）的修改给出。
- PQC Parameter 元素：在 FT Request/Response 中可选；在 AKM 为 00-0F-AC:31 或 :32、使用 Per-AP MLD PTK 模式的 ST 准备中出现于 UHR Link Reconfiguration 帧。
- ST 准备中的状态码：现有 REJECTED_ST_PREP_MISSING_PTK_GEN_PARAMETERS 与 UNSUPPORTED_FINITE_CYCLIC_GROUP 的触发条件扩展到 PQC Parameter 元素；新增失败情形使用 REJECTED_INVALID_SECURITY_PROFILE 与 INVALID_ML_KEM_PARAMETER（封装密钥检查依据 FIPS 203 第 7.2 节）。
- PTK 推导：基于转录摘要 T、EPHss || IKM 的 HKDF-Extract/Expand，SMD-ME 关联时附加 SMD_Identifier，并与 PTK 同时推导 SMD_KDK；EPHss 为 MLKEMss（档位 0）或 DHss || MLKEMss（档位 1 至 3）。

## Why it matters / what's new (EN)
This is a TGbt comment-resolution contribution (not a presentation) that extends the PQC key-establishment text to the seamless-mobility-domain transition procedure defined in 802.11bn, which one comment (CID 247) said the baseline left post-quantum vulnerable. Related TGbt material already in this KB includes 2026-09-11_ieee-mentor-tgbt-pqc-pake-digest and 2026-10-21_ieee-mentor-tgbt-ana-comments-d1-0-extended-length-element-digest; the SMD ST preparation procedure itself appears in 2026-11-30_ieee-mentor-tgbn-ruijie-st-preparation-concurrent-requests-lb296-cr-dcn-2404. Adoption status is not stated in the document; it is a proposed resolution revised during the 30 November teleconference.

## Why it matters / what's new (ZH)
这是一份 TGbt 意见处理文稿（而非演示文稿），将 PQC 密钥建立文本扩展到 802.11bn 定义的无缝移动域（SMD）转换流程，其中一条意见（CID 247）称基线在该处易受后量子攻击。本知识库中相关的 TGbt 材料有 2026-09-11_ieee-mentor-tgbt-pqc-pake-digest 与 2026-10-21_ieee-mentor-tgbt-ana-comments-d1-0-extended-length-element-digest；SMD 的 ST 准备流程本身见 2026-11-30_ieee-mentor-tgbn-ruijie-st-preparation-concurrent-requests-lb296-cr-dcn-2404。文档未说明采纳状态；它是 11 月 30 日电话会议期间修订的拟议处理方案。
