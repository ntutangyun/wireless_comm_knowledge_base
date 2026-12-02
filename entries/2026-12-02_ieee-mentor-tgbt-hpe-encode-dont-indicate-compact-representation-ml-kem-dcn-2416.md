---
id: 2026-12-02_ieee-mentor-tgbt-hpe-encode-dont-indicate-compact-representation-ml-kem-dcn-2416
date_published: 2026-12-01
date_found: 2026-12-02
technology: wifi
type: ieee-document
title_en: "IEEE 802.11 TGbt: HPE's \"We Encode, We Do Not Indicate\" fixes the encoding of ECDH public keys and ML-KEM keys and ciphertexts in the PQC profiles (DCN 11-26-2416r0)"
title_zh: "IEEE 802.11 TGbt：HPE 的《We Encode, We Do Not Indicate》明确 PQC 档位中 ECDH 公钥与 ML-KEM 密钥/密文的编码方式（DCN 11-26-2416r0）"
url: "https://mentor.ieee.org/802.11/documents?is_dcn=2416&is_year=2026"
source_quality: full
topics: [TGbt, 802.11bt, PQC, ML-KEM, ECDH, FT, IEEE 802.1X, RFC 6090]
topic_primary: security-privacy
topics_secondary: [roaming-mobility]
novelty_score: 3
---

## Summary (EN)
DCN 11-26-2416r0, "We Encode, We Do Not Indicate", is a text submission by Dan Harkins (HPE) uploaded on 1 December 2026 (19:29 ET) and dated 2026-12-01. Its abstract says it "clarifies the encoding of ECDH public keys and ML-KEM encapsulation keys and ciphertexts". The discussion section states that there is no CID to resolve, but that the matter was discussed when the original 802.1X text was adopted, and that the FT and 802.1X text in TGbt draft 1.1 uses the word "indicate" to specify copying structured data (ECDH public keys, ML-KEM encapsulation keys) into elements, which the document calls ambiguous.

The document walks through the encodings that "indicate" could mean. RFC 6090 defines a "compact representation" in which a public key is only the x-coordinate; it is conventional to pair it with "compact output", where the ECDH result is also only the x-coordinate. A second encoding prefixes one octet that says whether the key is in uncompressed form or is an x-coordinate with a positive or negative y-coordinate; and, the document adds, SAE encodes public keys as "uncompressed" but without that extra octet. The author concludes it is "imperative" to describe how data are encoded for interoperability, notes that "compact output" is already used, and proposes "compact representation" because it keeps messages shortest.

The proposed editing instructions change three places. In 12.12.10 (Constraints for PQC) the protocols using the PQC Profiles "shall use compact representation and compact output per RFC 6090", every received ECDH public key is validated by checking that the curve equation is satisfied by the received x-coordinate, and ML-KEM encapsulation keys and ciphertexts are encoded as a direct copy of the data (length set by the ML-KEM parameter set in FIPS 203) and checked with the FIPS 203 encapsulation-key check and decapsulation-input check before use. A note says the square root needed for the check is a single modular exponentiation, sqrt(w) = w^((p+1)/4) mod p, because all curves in the PQC Profiles use a prime p with p = 3 mod 4. The 12.12.10 excerpt also shows, as unchanged existing text, that an AP advertising AKM 00-0F-AC:31 or 00-0F-AC:32 sets the "IEEE 802.1X Authentication Utilizing Authentication Frame Support" field in the RSNXE to 1 and sets dot11SecurityProfileActivated to true, with the matching rule for non-AP STAs and non-AP MLDs. In 12.16.8.2 (FT Protocol) and 12.16.8.3 (IEEE 802.1X), the many places where a public key, ML-KEM encapsulation key or ciphertext is "indicated" in the Diffie-Hellman Parameter or PQC Parameter element are reworded to "encode ... per 12.12.10", and receivers are told to "reconstruct" the public key per 12.12.10 before verifying it.

## Summary (ZH)
DCN 11-26-2416r0《We Encode, We Do Not Indicate》是 HPE 的 Dan Harkins 提交的文本文稿，于 2026 年 12 月 1 日（美东 19:29）上传，文档日期 2026-12-01。摘要称其“澄清 ECDH 公钥以及 ML-KEM 封装密钥和密文的编码方式”。讨论部分指出本文没有需要处理的 CID，但该问题在最初采纳 802.1X 文本时已有讨论；TGbt 草案 1.1 中的 FT 与 802.1X 文本用“indicate”一词来表示把结构化数据（ECDH 公钥、ML-KEM 封装密钥）复制进元素，文档认为这一用词含义模糊。

文档逐一说明了“indicate”可能指的几种编码。RFC 6090 定义了“compact representation”（紧凑表示），公钥只用 x 坐标；通常与“compact output”（紧凑输出）搭配，即 ECDH 的结果同样只取 x 坐标。另一种编码在前面加一个八位组，用来指明密钥是未压缩形式，还是 x 坐标加上 y 坐标的正负；文档还指出，SAE 以“未压缩”方式编码公钥，但不带这一额外八位组。作者的结论是：为保证互操作，必须描述数据如何编码；“compact output”已在使用，选用“compact representation”可使消息最短，因此提议采用 RFC 6090 的紧凑表示。

所提编辑指令涉及三处。12.12.10（PQC 约束）规定使用 PQC 档位的协议“应按 RFC 6090 使用紧凑表示和紧凑输出”，所有收到的 ECDH 公钥须通过检验收到的 x 坐标是否满足曲线方程来验证；ML-KEM 封装密钥和密文按数据直接拷贝编码（长度由 FIPS 203 中的 ML-KEM 参数集决定），使用前须进行 FIPS 203 的封装密钥检查和解封装输入检查。一条注释说明，验证所需的平方根只需一次模幂运算 sqrt(w) = w^((p+1)/4) mod p，因为 PQC 档位中所有曲线所用的素数 p 满足 p = 3 mod 4。12.12.10 摘录中未作修改的现有文本还规定：通告 AKM 00-0F-AC:31 或 00-0F-AC:32 的 AP 将 RSNXE 中的“IEEE 802.1X Authentication Utilizing Authentication Frame Support”字段置 1 并将 dot11SecurityProfileActivated 置为 true，对非 AP STA 与非 AP MLD 也有对应规则。在 12.16.8.2（FT 协议）和 12.16.8.3（IEEE 802.1X）中，凡在 Diffie-Hellman Parameter 或 PQC Parameter 元素中“indicate”公钥、ML-KEM 封装密钥或密文之处，均改写为“按 12.12.10 编码”，并要求接收方在验证之前先按 12.12.10“重构”公钥。

## Key technical points (EN)
- **DCN 11-26-2416r0 · TGbt** [document](https://mentor.ieee.org/802.11/documents?is_dcn=2416&is_year=2026) — We Encode, We Do Not Indicate. Dan Harkins (HPE); uploaded 1 Dec 2026.
- Problem stated in the text: TGbt draft 1.1 says public keys and ML-KEM keys are "indicated" in elements, which does not say how the data are encoded; the document lists RFC 6090 compact representation (x-coordinate only), a one-octet-prefixed form, and SAE's uncompressed-without-prefix form as the possible readings.
- Proposal: compact representation and compact output per RFC 6090 for ECDH in the PQC Profiles; ML-KEM encapsulation keys and ciphertexts as a direct copy of the FIPS 203 data.
- Validation: received ECDH public keys checked against the curve equation using the x-coordinate; ML-KEM keys and ciphertexts checked with the FIPS 203 encapsulation-key check and decapsulation-input check before use.
- Edits to 12.12.10, 12.16.8.2 (FT Protocol) and 12.16.8.3 (IEEE 802.1X): "indicate" replaced by "encode ... per 12.12.10", receivers "reconstruct" the key per 12.12.10 before verifying it per NIST SP 800-56A.

## Key technical points (ZH)
- **DCN 11-26-2416r0 · TGbt** [文档链接](https://mentor.ieee.org/802.11/documents?is_dcn=2416&is_year=2026) — We Encode, We Do Not Indicate。Dan Harkins（HPE）；2026 年 12 月 1 日上传。
- 文中指出的问题：TGbt 草案 1.1 称公钥和 ML-KEM 密钥在元素中被“indicate”，但未说明数据如何编码；文档列出了 RFC 6090 紧凑表示（仅 x 坐标）、带一个八位组前缀的形式，以及 SAE 无前缀的未压缩形式等可能的理解。
- 提议：PQC 档位中的 ECDH 按 RFC 6090 使用紧凑表示和紧凑输出；ML-KEM 封装密钥和密文按 FIPS 203 数据直接拷贝。
- 验证：收到的 ECDH 公钥用 x 坐标对照曲线方程检查；ML-KEM 密钥和密文在使用前经 FIPS 203 封装密钥检查和解封装输入检查。
- 修改 12.12.10、12.16.8.2（FT 协议）与 12.16.8.3（IEEE 802.1X）：“indicate”改为“按 12.12.10 编码”，接收方先按 12.12.10“重构”密钥，再按 NIST SP 800-56A 验证。

## Why it matters / what's new (EN)
This is a small TGbt text submission that rewords existing FT and IEEE 802.1X text and adds encoding and validation rules, rather than adding a new mechanism. The document itself says there is no CID to resolve. Related TGbt material already in this KB includes 2026-12-01_ieee-mentor-tgbt-zte-pqc-in-smd-bss-transition-lb297-cr-dcn-2289 (PQC Parameter element in SMD transitions) and 2026-11-24_ieee-mentor-tgbt-cisco-lb297-pow-cr-r7-lifetime-extension-admission-token-dcn-1941-1980. Adoption status is not stated in the document.

## Why it matters / what's new (ZH)
这是一份篇幅不大的 TGbt 文本文稿，改写现有 FT 与 IEEE 802.1X 文本的措辞并增加编码与验证规则，而非引入新机制。文档本身指出没有需要处理的 CID。本知识库中相关的 TGbt 材料有 2026-12-01_ieee-mentor-tgbt-zte-pqc-in-smd-bss-transition-lb297-cr-dcn-2289（SMD 转换中的 PQC Parameter 元素）与 2026-11-24_ieee-mentor-tgbt-cisco-lb297-pow-cr-r7-lifetime-extension-admission-token-dcn-1941-1980。文档未说明采纳状态。
