---
id: 2026-12-24_mt-wifi-followup-glinet-4-11-5-fix-residual-flaws
date_published: 2026-12-18
date_found: 2026-12-24
type: industry-news
technology: wifi
title_en: "GL.iNet ships firmware 4.11.5 against the mt_wifi driver report; the researcher says authentication and DoS flaws remain, some introduced by the fix"
title_zh: "GL.iNet 针对 mt_wifi 驱动报告发布固件 4.11.5；研究者称仍有认证与拒绝服务缺陷，部分由修复本身引入"
url: "https://subjective.work/blog/piskuit/en.html"
source_quality: full
topics: [WPA2, WPA3, mt_wifi, MediaTek, router-security, PMF, hostapd, OpenWrt]
topic_primary: security-privacy
topics_secondary: []
novelty_score: 3
cover: "assets/2026-12-24_mt-wifi-followup-glinet-4-11-5-fix-residual-flaws/cover.png"
cover_kind: screenshot
---

## Summary (EN)
On 18 December 2026 GL.iNet published firmware 4.11.5 with fixes for some of the issues in the SAEnguine report on MediaTek's proprietary mt_wifi access-point driver. The same day the researcher (posting to oss-security as Mohammed al-Ramadany) published a re-test on the same router, a GL.iNet Flint 2 (GL-MT6000), partly over the air and partly in emulation. Everything here is the author's account and has not been independently confirmed. The author says the usual responsible-disclosure process was again skipped, and that LLMs assisted both the research and the writing.

The author says most of the previously published attacks no longer work, but that some flaws remain and the fix itself introduced others (one of the password-free WPA2 joins, one of the reboots and the current form of the WPA3-only join are described as present only in 4.11.5). The author reports that: a network offering WPA2 (WPA2-only or mixed WPA2/WPA3) can still be joined without the password; a WPA3-only network can still be joined with another client's login, under much narrower conditions than before; some frames still reboot or freeze the router; and a client can still be disconnected despite protected management frames. The author says the firmware still carries mt_wifi 7.6.7.1.

The author states that most of the changes in 4.11.5 match a patch published on 13 December in hanwckf's immortalwrt-mt798x, a community OpenWrt fork, and that two fixes appear to be GL.iNet's own. By reading MediaTek's own source (not building or running it), the author reports that some of the remaining issues are also present there. The author's advice remains to move to OpenWrt with the open mt76 driver, while noting a separate client-disconnection behaviour in hostapd that affects multi-network setups.

## Summary (ZH)
2026 年 12 月 18 日，GL.iNet 发布固件 4.11.5，修复了 SAEnguine 报告中关于联发科专有接入点驱动 mt_wifi 的部分问题。同日，该研究者（在 oss-security 邮件列表署名 Mohammed al-Ramadany）公布了在同一台路由器 GL.iNet Flint 2（GL-MT6000）上的复测结果，部分为空口测试，部分在仿真中完成。以下均为作者的叙述，未经独立证实。作者表示本次同样跳过了常规的负责任披露流程，研究与写作均借助了大语言模型。

作者称此前公布的多数攻击已不再有效，但部分缺陷仍在，且修复本身引入了新的缺陷（其中一种 WPA2 免密码加入方式、一种重启缺陷以及目前形式的纯 WPA3 加入方式，据称仅存在于 4.11.5）。作者报告：提供 WPA2 的网络（纯 WPA2 或 WPA2/WPA3 混合）仍可在不知道密码的情况下加入；纯 WPA3 网络仍可借用其他客户端的登录状态加入，只是条件比以前苛刻得多；某些帧仍能使路由器重启或卡死；即使启用受保护管理帧，客户端仍可能被断开。作者称该固件内的 mt_wifi 版本仍为 7.6.7.1。

作者称 4.11.5 的多数改动与社区 OpenWrt 分支 hanwckf immortalwrt-mt798x 于 12 月 13 日公布的补丁一致，另有两处修复看来是 GL.iNet 自行完成的。作者通过阅读联发科自身源码（未编译运行）称，部分遗留问题在其中同样存在。其建议仍是改用带开源 mt76 驱动的 OpenWrt，同时指出 hostapd 在多网络配置下另有一种客户端断连行为。

## Key technical points (EN)
- Test scope: one router model on firmware 4.11.5; items are individually labelled by the author as run over the air, emulated, or read from code.
- The remaining password-free join on WPA2-offering networks stems, per the author, from how the driver validates the key-management suites a client proposes; the author says the fix does not touch that logic.
- The author reports that four memory-safety crashes still reproduce against the 4.11.5 driver in emulation and that MediaTek's 7.6.7.3 fixes four of five related items.
- hostapd note: a station can be dropped when its address appears on another network of the same access point; the author reports this from code and a test harness, not a router, and says it is a disconnection only.
- Attack procedures and proof-of-concept code, which the source publishes, are deliberately omitted.

## Key technical points (ZH)
- 测试范围：单一路由器型号、固件 4.11.5；作者对每一项分别标注为空口运行、仿真或代码阅读。
- 作者称，在提供 WPA2 的网络上仍可免密码加入，根源在于驱动对客户端所提密钥管理套件的校验方式，修复未触及该逻辑。
- 作者报告有四个内存安全崩溃在仿真中仍能在 4.11.5 驱动上复现，联发科 7.6.7.3 修复了五个相关项中的四个。
- hostapd 说明：当某终端地址出现在同一接入点的另一个网络上时，该终端可能被踢下线；作者依据代码与测试框架得出（非实机），并称仅造成断连。
- 原文公开了攻击步骤与概念验证代码，此处有意省略。

## Why it matters / what's new (EN)
Follow-up to 2026-12-15_saenguine-mediatek-mt-wifi-driver-wpa3-auth-bypass-report: a vendor firmware release now exists, and the same researcher reports it as incomplete. The evidence is still a single, self-published account from one router model; no MediaTek statement is cited. Users of mt_wifi-based routers should not assume 4.11.5-style updates close every reported path.

## Why it matters / what's new (ZH)
本条是 2026-12-15_saenguine-mediatek-mt-wifi-driver-wpa3-auth-bypass-report 的后续：厂商固件已经发布，而同一研究者称修复并不完整。证据仍是单一研究者对一个路由器型号的自行发布，文中未引用联发科的任何声明。使用基于 mt_wifi 路由器的用户不应认为此类更新已堵住所有报告过的路径。

## Images
None.
