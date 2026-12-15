---
id: 2026-12-15_saenguine-mediatek-mt-wifi-driver-wpa3-auth-bypass-report
date_published: 2026-12-12
date_found: 2026-12-15
type: industry-news
technology: wifi
title_en: "SAEnguine: an independent report of WPA3/WPA2 authentication bypass and other flaws in MediaTek's closed mt_wifi router driver"
title_zh: "SAEnguine：独立研究者披露联发科闭源 mt_wifi 路由器驱动中的 WPA3/WPA2 认证绕过等缺陷"
url: "https://subjective.work/blog/saenguine/en.html"
source_quality: full
topics: [WPA3, SAE, mt_wifi, MediaTek, router-security, PMF, vulnerability-report]
topic_primary: security-privacy
topics_secondary: []
novelty_score: 4
---

## Summary (EN)
An independent researcher published a long blog post, dated 2026-12-12, about MediaTek's proprietary Wi-Fi driver mt_wifi, which the author says GL.iNet, ASUS, Xiaomi, TP-Link, Cudy and others ship in some of their routers. The headline claim is that anyone in range can join a WPA3 network without the password. The author says the post skips the usual responsible-disclosure process, that proof-of-concept scripts are published with it, and that LLMs helped both to find the issues and to write the article. Everything below is the author's account and has not been independently confirmed here.

The author contrasts mt_wifi with the common Linux split in which the open-source hostapd handles logins: mt_wifi is a closed kernel module that parses management frames, runs the WPA2 and WPA3 handshakes and generates its own keys. Hardware tests were run over the air against the author's own GL.iNet Flint 2 (GL-MT6000) on firmware 4.11.4, which ships mt_wifi 7.6.7.1. The post reports, among others: a WPS element in an association request that makes the driver skip RSN validation on networks where WPS is off; a path in which the 4-way handshake runs with an all-zero master key, and the router's nonce is predictable because its generator has no secret input, so the handshake can be completed; reuse of a stale WPA3 login record after a client leaves; unencrypted data frames forwarded before the handshake finishes; a 32-bit linear-feedback-shift-register random generator that the author says lets a captured WPA3 login's master key be recovered; forged unprotected frames that remove connected clients, including a category-byte trick that bypasses the protected-management-frame check; and two ways to crash the router and force a reboot of about 75 seconds without a password.

The second half of the post catalogues further memory-safety and logic issues, each labeled with how far it was taken: on hardware, in emulation, or by reading the code only. Several are matched to earlier CVEs (the author names CVE-2025-20674, CVE-2025-20685, CVE-2025-20686 and CVE-2025-20711 as presented by Wei-Che Kao of DEVCORE at Hexacon in October 2025, and CVE-2024-20137 for client disconnection), and the author notes that some fixes exist in MediaTek's own 7.6.7.3 or 8.3.1.2 source but are missing from the firmware that vendors ship. For the Wi-Fi 7 routers the author checked, which use hostapd for login management, the author expects the highest-severity bugs not to apply, but describes a way to reach the driver's action-frame handling (read in binaries, not run).

## Summary (ZH)
一位独立研究者发表了一篇日期为 2026-12-12 的长文，讨论联发科专有 Wi-Fi 驱动 mt_wifi；作者称 GL.iNet、ASUS、小米、TP-Link、Cudy 等厂商在部分路由器中使用了该驱动。文章的核心主张是：信号范围内的任何人无需密码即可加入 WPA3 网络。作者表示本文跳过了常规的负责任披露流程，随文发布了概念验证脚本，并称发现问题和撰写文章都借助了大语言模型。以下均为作者的叙述，此处未做独立验证。

作者将 mt_wifi 与常见的 Linux 架构作对比：后者由开源的 hostapd 处理登录，而 mt_wifi 是闭源内核模块，自行解析管理帧、运行 WPA2 与 WPA3 握手并生成密钥。硬件测试是对作者自己的 GL.iNet Flint 2（GL-MT6000）空口进行的，固件为 4.11.4，内含 mt_wifi 7.6.7.1。文章报告的内容包括：关联请求中的 WPS 元素使驱动在 WPS 关闭的网络上跳过 RSN 校验；4 次握手在全零主密钥下进行，且路由器的随机数因生成器没有秘密输入而可预测，因此握手可以完成；客户端离开后，过期的 WPA3 登录记录可被重用；握手完成前未加密数据帧即被转发；一个 32 位线性反馈移位寄存器随机数发生器，作者称借此可恢复所捕获 WPA3 登录的主密钥；伪造的未保护帧可移除已连接客户端，其中包括一种绕过受保护管理帧检查的类别字节技巧；以及两种无需密码即可使路由器崩溃并重启约 75 秒的方式。

文章后半部分列出更多内存安全与逻辑问题，并逐项注明验证程度：在硬件上、在仿真中，或仅通过阅读代码。若干问题被对应到此前的 CVE（作者提到 DEVCORE 的 Wei-Che Kao 于 2025 年 10 月在 Hexacon 上介绍的 CVE-2025-20674、CVE-2025-20685、CVE-2025-20686 和 CVE-2025-20711，以及关于客户端断连的 CVE-2024-20137），并指出部分修复存在于联发科自己的 7.6.7.3 或 8.3.1.2 源码中，却未进入各厂商发布的固件。对于作者检查的、由 hostapd 管理登录的 Wi-Fi 7 路由器，作者认为最高严重度的缺陷不适用，但描述了一种触达驱动动作帧处理逻辑的方式（通过阅读二进制得出，未运行验证）。

## Key technical points (EN)
- Scope of hardware testing: one router, GL.iNet Flint 2 (GL-MT6000), firmware 4.11.4 with mt_wifi 7.6.7.1; the author reports a WPA3-only network with protected management frames required and WPS off, plus a WPA2 guest network.
- Zero-master-key handshake: the author reports a completed handshake, encrypted pings and a DHCP lease from a laptop with no access to the router.
- Random number generation: the post says the driver uses its own generators rather than the kernel's; the 32-bit LFSR behind WPA3 SAE let the author find the matching state for a captured login in about 2.4 seconds in one run, with a full search of the 2^32 states estimated at about 10 seconds on a laptop. The author stopped at the master key and did not decrypt traffic.
- Client removal: unprotected authentication frames and 4-address data frames naming a connected client removed that client's record on hardware; GL.iNet's own check on 4-address frames was satisfied by the zero-key attack.
- Reboot: an OWE association request without a Diffie-Hellman key, and a forged message-3-shaped frame, each caused a kernel NULL-pointer fault and a reboot of about 75 seconds on the author's router.
- Protected-management-frame bypass: the author reports that the driver interprets the action-frame category byte inconsistently between the robustness check and the handler, so a forged unprotected request drew a response on hardware.
- Provenance of the code: the author says copies of the driver source reached third-party OpenWrt forks on GitHub and that the source links in the article point to version 7.6.6.1.
- Advice stated by the author: install vendor updates when available but do not wait for them, and switch to an open-source driver, for example by installing OpenWrt.
- Not covered here: exploit procedures and proof-of-concept code, which the source publishes and this entry deliberately omits.

## Key technical points (ZH)
- 硬件测试范围：一台路由器，GL.iNet Flint 2（GL-MT6000），固件 4.11.4，内含 mt_wifi 7.6.7.1；作者报告的测试对象为要求受保护管理帧且 WPS 关闭的纯 WPA3 网络，以及一个 WPA2 访客网络。
- 全零主密钥握手：作者报告在对路由器没有任何访问权限的笔记本上完成了握手、加密 ping 并获得 DHCP 租约。
- 随机数生成：文章称驱动使用自带的生成器而非内核的；支撑 WPA3 SAE 的 32 位 LFSR 使作者在一次运行中约 2.4 秒就找到了所捕获登录对应的状态，对 2^32 个状态的完整搜索在笔记本上估计约需 10 秒。作者止步于主密钥，没有解密流量。
- 客户端移除：命名某已连接客户端的未保护认证帧和 4 地址数据帧，在硬件上移除了该客户端的记录；GL.iNet 自己加的 4 地址帧检查被全零密钥攻击满足。
- 重启：缺少 Diffie-Hellman 密钥的 OWE 关联请求，以及伪造的消息 3 形态帧，各自在作者的路由器上引发内核空指针故障并重启约 75 秒。
- 受保护管理帧绕过：作者报告驱动在健壮性检查与处理函数之间对 action 帧类别字节的解释不一致，因此伪造的未保护请求在硬件上得到了响应。
- 代码来源：作者称驱动源码副本流入 GitHub 上的第三方 OpenWrt 分支，文中源码链接指向 7.6.6.1 版本。
- 作者给出的建议：有更新时安装，但不要等待；并转用开源驱动，例如安装 OpenWrt。
- 此处不涉及：利用步骤与概念验证代码，原文已发布，本条目有意省略。

## Why it matters / what's new (EN)
The report matters because it concerns the driver layer shipped in several consumer router brands rather than a protocol flaw, and because it combines issues the author tested on hardware with others found only by emulation or code reading, each labeled as such. Readers should weigh it as a single researcher's unreviewed, self-published account: the post names no vendor or MediaTek response, and the hardware results come from one router model. The KB also holds protocol-level WPA2/WPA3 work, for example 2026-12-07_arxiv-authenticated-operating-channel-info-wpa2-4way-handshake-krack-mitigation (a paper on authenticated operating-channel information in the WPA2 4-way handshake); this entry concerns a vendor driver implementation instead.

## Why it matters / what's new (ZH)
该报告的意义在于，它涉及多个消费级路由器品牌所搭载的驱动层，而非协议缺陷；同时它把作者在硬件上测试过的问题与仅靠仿真或读代码发现的问题合在一起，并逐项注明。读者应将其视为单个研究者未经评审的自行发布的说法：文章没有提到任何厂商或联发科的回应，硬件结果仅来自一个路由器型号。知识库中也有协议层的 WPA2/WPA3 工作，例如 2026-12-07_arxiv-authenticated-operating-channel-info-wpa2-4way-handshake-krack-mitigation（关于 WPA2 四次握手中认证运行信道信息的论文）；本条目关注的则是厂商驱动实现。

## Images
None.
