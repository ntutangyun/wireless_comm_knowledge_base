---
id: 2026-12-07_arxiv-authenticated-operating-channel-info-wpa2-4way-handshake-krack-mitigation
date_published: 2026-12-03
date_found: 2026-12-07
technology: wifi
type: academic-paper
title_en: "Enacting Authenticated-OCI in WPA2, can you KRACK?"
title_zh: "在 WPA2 中引入认证的工作信道信息（A-OCI）：还能 KRACK 吗？"
url: "https://arxiv.org/abs/2612.05034"
source_quality: full
topics: [WPA2, KRACK, CVE-2017-13077, 4-way handshake, RSNIE, operating channel validation, hostapd, wpa_supplicant, Tamarin, Greyhound]
topic_primary: security-privacy
topics_secondary: []
novelty_score: 3
cover: "https://arxiv.org/html/2612.05034v1/figs/formal_krack_attack.png"
cover_kind: figure
---

## Summary (EN)
The paper (Anand Agrawal, Ashlin Chirakkal, Urbi Chatterjee, Sudipta Chattopadhyay, Jianying Zhou, Rajib Ranjan Maiti; affiliations given include the Singapore University of Technology and Design, Visa Inc., IIT Kanpur, the University of Missouri-Kansas City and BITS Pilani Hyderabad; arXiv 2612.05034, submitted 3 December 2026, 12 pages, 7 figures; cs.CR) addresses the Key Reinstallation Attack (KRACK, CVE-2017-13077) on the WPA2 4-way handshake. In the attack as the paper describes it, a channel-based man-in-the-middle forces the client to a rogue channel using forged channel-switching announcements and replays message 3 (M3), so that the supplicant reinstalls a known pairwise transient key (PTK). The authors' reading is that PTK derivation in the 4-way handshake carries no operating-channel information, so the handshake cannot notice channel manipulation, and that a fix has to fit the existing handshake state machine and the RSN information element (RSNIE) without requiring WPA3 certification.

The proposal, Authenticated Operating Channel Information (A-OCI), appends a 23-byte item to the RSNIE in the 4-way handshake: a 20-byte signature, a 2-byte channel frequency and a 1-byte channel number, taking the RSNIE from 22 to 45 bytes (its capacity is given as 256 bytes). The signature is an HMAC-SHA1 over PTK, ANonce, SNonce, channel frequency and channel number. The supplicant sends A-OCI in message 2; the authenticator recomputes the signature, and on a mismatch it does not send M3 and instead transmits a deauthentication frame (optionally authenticated). The authenticator's M3 also carries A-OCI, and a supplicant that finds it invalid does not send M4. The paper's informal argument is that a replayed or crafted M3 either contains old nonces or a forged MIC, which cannot be produced without the Wi-Fi password.

The implementation modifies hostapd and wpa_supplicant v2.9 on Ubuntu 20.04: 9 added lines in wpa.c (supplicant, function wpa_supplicant_send_2_of_4) and 8 added lines in wpa_auth.c (authenticator, function ft_check_msg_2_of_4), with one extra HMAC-SHA1 computation on each side (the code listings and capture cover A-OCI in M2 and its check at the authenticator; no listing shows the M3 side). The authenticator ran on a Raspberry Pi 3 B+ with an Alfa AWUS036NHA adapter and the supplicant used a D-Link DWA-131 adapter. The paper reports binaries of 6.4 MB (supplicant) and 5.3 MB (hostapd), 18.7 KB larger in total than the base code, and says the solution needs a firmware update and could be issued as a patch to deployed WPA2 devices. A packet capture shows the extra 23 bytes (22+23=45) in M2, and M3 follows when the signature validates; without a valid A-OCI deauthentication frames are seen.

For formal checking, the authors extend an existing Tamarin model of WPA2 (cited as 69 rules and 67 lemmas) by updating 9 rules and 8 lemmas, and state that the proposal satisfies integrity of operating channel and nonce and authentication of the handshake, in addition to the PTK and PMK secrecy that their Table I also credits to the earlier model. For testing, they use the Greyhound Wi-Fi fuzzer (which can test 11 CVEs, 3 of them KRACK-related) against a legacy supplicant on Raspberry Pi 3 and Linux wpa_supplicant v2.6, which the fuzzer reports as vulnerable to CVE-2017-13077, macOS v15.7.3 and an Android 15 phone (Vivo T3), reported not vulnerable, and the A-OCI-enabled supplicant, which does not accept the fuzzed M3. The paper notes that Greyhound sends fuzzed M3 repeatedly without changing channel information, so it is used as a check of the supplicant's response to a fuzzed M3 and not as a full channel-based MitM test. The table has no unmodified v2.9 supplicant, and the upstream advisory for CVE-2017-13077 gives v2.7 as the fixed release, so the fuzzer result does not isolate the effect of A-OCI. The paper runs a KRACK script to illustrate the attack but reports no run of it against the A-OCI build. A discussion section argues, analytically, that the scheme is compatible with WPA3's protected management frames and operating channel validation. The results are an implementation with traffic inspection, formal-model proofs and fuzzer reports; the paper reports no throughput or latency measurements. Only the PDF full text was read.

## Summary (ZH)
本文（Anand Agrawal、Ashlin Chirakkal、Urbi Chatterjee、Sudipta Chattopadhyay、Jianying Zhou、Rajib Ranjan Maiti；署名单位包括新加坡科技设计大学、Visa Inc.、坎普尔印度理工学院、密苏里大学堪萨斯城分校和 BITS Pilani 海得拉巴校区；arXiv 2612.05034，2026 年 12 月 3 日提交，12 页、7 幅图；cs.CR）针对 WPA2 4-way handshake 上的密钥重装攻击（KRACK，CVE-2017-13077）。按论文的描述，基于信道的中间人攻击者用伪造的信道切换通告把客户端迫使到一条恶意信道，并重放消息 3（M3），使 supplicant 重新安装已知的成对瞬时密钥（PTK）。作者的判断是，4-way handshake 中的 PTK 推导不含工作信道信息，因此握手无法察觉信道被操纵；而修复方案必须适配现有握手状态机和 RSN 信息元素（RSNIE），且不要求通过 WPA3 认证。

所提方案“认证的工作信道信息”（A-OCI）在 4-way handshake 的 RSNIE 后追加一个 23 字节项：20 字节签名、2 字节信道频率和 1 字节信道号，使 RSNIE 从 22 字节增至 45 字节（文中给出其容量为 256 字节）。签名是对 PTK、ANonce、SNonce、信道频率和信道号计算的 HMAC-SHA1。Supplicant 在消息 2 中发送 A-OCI；authenticator 重新计算签名，不匹配时不发送 M3，而是发送去认证帧（可选择带认证）。Authenticator 的 M3 同样携带 A-OCI，supplicant 发现其无效时不发送 M4。论文的非形式化论证是：被重放或伪造的 M3 要么含有旧的随机数，要么含有伪造的 MIC，而没有 Wi-Fi 密码就无法生成有效 MIC。

实现方面，作者在 Ubuntu 20.04 上修改了 hostapd 和 wpa_supplicant v2.9：在 wpa.c（supplicant，函数 wpa_supplicant_send_2_of_4）新增 9 行，在 wpa_auth.c（authenticator，函数 ft_check_msg_2_of_4）新增 8 行，每侧多执行一次 HMAC-SHA1（代码清单和抓包只涉及 M2 中的 A-OCI 及 authenticator 的校验，未给出 M3 一侧的代码）。Authenticator 运行在带 Alfa AWUS036NHA 网卡的 Raspberry Pi 3 B+ 上，supplicant 使用 D-Link DWA-131 网卡。论文报告二进制文件大小为 6.4 MB（supplicant）和 5.3 MB（hostapd），总共比基础代码大 18.7 KB，并称该方案需要固件更新，可以以补丁形式发布给已部署的 WPA2 设备。抓包显示 M2 中多出 23 字节（22+23=45），签名验证通过后 M3 随之发出；没有有效 A-OCI 时可看到去认证帧。

形式化验证方面，作者在现有 WPA2 Tamarin 模型（文中引用为 69 条规则、67 条引理）上更新了 9 条规则和 8 条引理，并称所提方案满足工作信道与随机数的完整性以及握手的认证性；PTK 和 PMK 的保密性在其表 I 中也归于此前的模型。测试方面，作者使用 Greyhound Wi-Fi 模糊测试工具（可测试 11 个 CVE，其中 3 个与 KRACK 相关）：旧版 supplicant（Raspberry Pi 3 和 Linux wpa_supplicant v2.6）被工具报告存在 CVE-2017-13077；macOS v15.7.3 和一部 Android 15 手机（Vivo T3）被报告不受影响；启用 A-OCI 的 supplicant 不接受被模糊化的 M3。论文指出，Greyhound 反复发送被模糊化的 M3 而不改变信道信息，因此它用来检验 supplicant 对被模糊化 M3 的响应，而不是完整的基于信道的中间人测试。该表没有未修改的 v2.9 supplicant，而上游针对 CVE-2017-13077 的公告以 v2.7 为修复版本，因此该模糊测试结果不能单独体现 A-OCI 的作用。论文用 KRACK 脚本演示了攻击，但未报告对 A-OCI 版本运行该脚本。讨论部分以分析方式论证该方案与 WPA3 的受保护管理帧和工作信道验证相容。其结果为实现加流量检查、形式化模型证明和模糊测试报告；论文未给出吞吐或时延测量。本条只阅读了 PDF 全文。

## Key technical points (EN)
- A-OCI = 20-byte signature + 2-byte channel frequency + 1-byte channel number (23 bytes), added to the RSNIE (22 to 45 bytes) in 4-way handshake messages; signature = HMAC-SHA1 over PTK, ANonce, SNonce, frequency and channel number.
- Flow: supplicant sends A-OCI in M2; the authenticator verifies it before sending M3 (mismatch leads to a deauthentication frame); M3 carries the authenticator's A-OCI, and an invalid one means the supplicant does not send M4.
- Implementation in hostapd and wpa_supplicant v2.9: 9 added lines in wpa.c and 8 in wpa_auth.c, one extra HMAC-SHA1 per side; binaries 18.7 KB larger in total.
- Testbed: authenticator on a Raspberry Pi 3 B+ (Alfa AWUS036NHA), supplicant on Ubuntu 20.04 (D-Link DWA-131). Traffic capture shows the 45-byte RSNIE in M2.
- Formal model: existing WPA2 Tamarin framework (69 rules, 67 lemmas) with 9 rules and 8 lemmas updated. Fuzzing: Greyhound reports Raspberry Pi 3 and Linux wpa_supplicant v2.6 as vulnerable to CVE-2017-13077; the A-OCI supplicant does not accept the fuzzed M3. Greyhound does not alter channel information.
- No performance (throughput or latency) results are reported; the compatibility claim with WPA3 PMF and OCV is analytical.

## Key technical points (ZH)
- A-OCI = 20 字节签名 + 2 字节信道频率 + 1 字节信道号（共 23 字节），加入 4-way handshake 消息的 RSNIE（22 字节增至 45 字节）；签名 = 对 PTK、ANonce、SNonce、频率和信道号的 HMAC-SHA1。
- 流程：supplicant 在 M2 中发送 A-OCI；authenticator 在发送 M3 前验证（不匹配则发送去认证帧）；M3 携带 authenticator 的 A-OCI，无效时 supplicant 不发送 M4。
- 在 hostapd 和 wpa_supplicant v2.9 中的实现：wpa.c 新增 9 行、wpa_auth.c 新增 8 行，每侧多一次 HMAC-SHA1；二进制文件总共大 18.7 KB。
- 测试床：authenticator 为 Raspberry Pi 3 B+（Alfa AWUS036NHA），supplicant 运行 Ubuntu 20.04（D-Link DWA-131）。抓包显示 M2 中的 45 字节 RSNIE。
- 形式化模型：在现有 WPA2 Tamarin 框架（69 条规则、67 条引理）上更新 9 条规则、8 条引理。模糊测试：Greyhound 报告 Raspberry Pi 3 和 Linux wpa_supplicant v2.6 存在 CVE-2017-13077；启用 A-OCI 的 supplicant 不接受被模糊化的 M3。Greyhound 不改变信道信息。
- 未报告性能（吞吐或时延）结果；与 WPA3 PMF、OCV 的相容性为分析性论证。

## Why it matters / what's new (EN)
The paper offers a software change for WPA2 devices that binds the operating channel into the 4-way handshake, with a prototype, a formal model and a fuzzer run; it states that the solution does not require adopting WPA3 in legacy devices. The KB already covers WPA3/SAE and post-quantum handshake work (for example 2611.21528 on hybrid ML-KEM OWE/FILS); this entry records a WPA2-side KRACK mitigation. The evidence is what the paper reports: a prototype on the testbed described above, and a fuzzer run that does not perform channel switching and has no unmodified v2.9 supplicant as a control; the devices tested are the ones listed in the paper.

## Why it matters / what's new (ZH)
本文给出一种面向 WPA2 设备的软件改动，把工作信道绑定进 4-way handshake，并提供原型、形式化模型和模糊测试；论文称该方案不要求旧设备采用 WPA3。知识库已涵盖 WPA3/SAE 与后量子握手方面的工作（例如关于混合 ML-KEM 的 OWE/FILS 的 2611.21528）；本条记录的是 WPA2 一侧的 KRACK 缓解方案。其证据即论文所报告的内容：上述测试床上的原型，以及不执行信道切换、且没有未修改 v2.9 supplicant 作对照的模糊测试；所测设备即论文列出的设备。
