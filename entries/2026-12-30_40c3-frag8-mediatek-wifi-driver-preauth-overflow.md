---
id: 2026-12-30_40c3-frag8-mediatek-wifi-driver-preauth-overflow
date_published: 2026-12-27
date_found: 2026-12-30
type: industry-news
technology: wifi
title_en: "40C3 talk: the researcher behind CVE-2026-79062 says the MediaTek Wi-Fi driver overflow gave him pre-authentication kernel code execution on two routers"
title_zh: "40C3 演讲：CVE-2026-79062 的发现者称，该联发科 Wi-Fi 驱动溢出漏洞使他在两款路由器上无需认证即可执行内核代码"
url: "https://media.ccc.de/v/40c3-2843-frag8-how-one-wifi-driver-bug-hits-every-router-that-ships-it"
source_quality: full
topics: [CVE-2026-79062, MediaTek, mt_wifi, router-security, fragment reassembly, static analysis, coordinated disclosure]
topic_primary: security-privacy
topics_secondary: []
novelty_score: 3
cover: "https://static.media.ccc.de/media/congress/2026/2843-75e954c0-fda3-5786-8cf5-d0689da5e2f4_preview.jpg"
cover_kind: share
---

## Summary (EN)
In a 40C3 talk on 27 December 2026, "frag8: How One WiFi Driver Bug Hits Every Router That Ships It", Daniil Gordeev described a heap overflow in the 802.11 fragment reassembly code of MediaTek's proprietary `mt_wifi` access-point driver, tracked as CVE-2026-79062. According to the talk page, a size check in the function permits more data than the reassembly buffer can hold, and the code is MediaTek reference code shipped to equipment makers.

The speaker says he developed working exploits that run code in the router's kernel using only radio range, with no password or PIN, first on a TP-Link Archer C20 and then on an ASUS RT-AX53U with an MT7915 chipset. These results are the speaker's own account. He did not give a live demonstration, which he attributes to an agreement with MediaTek, and he withheld technical details, saying a full write-up is to follow by February 2027.

He found the bug with a static-analysis pipeline: a tool of his, ghidra-decomp, turns the driver binary into a browsable source tree with Ghidra's intermediate representation; semgrep picks out memory copies that sit behind a size check; and the Z3 solver tests whether a check allows more than the destination buffer holds. He reports 260 guarded copy sites in 104 functions and 15 proven overflows, some of them still being worked on.

On disclosure, he says he reported to TP-Link and MediaTek at the end of summer, that MediaTek at first declined to fix it, calling the product end of life, and that MediaTek began investigating after he filed with CERT/CC, covering MediaTek, TP-Link and ASUS. CERT/CC's note VU#171529 (15 December) says MediaTek access-point drivers from several generations are affected, that the flaw can be triggered before authentication by an attacker in wireless range and may allow remote code execution with kernel privileges, and names MediaTek's December 2026 security bulletin. In the note MediaTek states that it has addressed the vulnerability and that patches went to affected equipment makers two months before the bulletin.

## Summary (ZH)
2026 年 12 月 27 日，Daniil Gordeev 在 40C3 作题为 “frag8: How One WiFi Driver Bug Hits Every Router That Ships It” 的演讲，介绍联发科专有接入点驱动 `mt_wifi` 中 802.11 分片重组代码的一个堆溢出漏洞，编号 CVE-2026-79062。演讲页面称，该函数中的长度检查允许的数据量超过重组缓冲区的容量，且这段代码是联发科提供给设备厂商的参考代码。

演讲者称，他开发出了可用的利用代码，仅凭处于无线范围内、无需密码或 PIN，就能在路由器内核中执行代码：先在 TP-Link Archer C20 上实现，后在采用 MT7915 芯片的 ASUS RT-AX53U 上复现。这些结果是演讲者本人的陈述。现场没有做实机演示（他解释为与联发科的约定），部分技术细节暂未公开，他表示完整文章将在 2027 年 2 月前发布。

他用一套静态分析流程发现该漏洞：自研工具 ghidra-decomp 借助 Ghidra 的中间表示把驱动二进制转换为可浏览的源码树；semgrep 找出带长度检查的内存复制点；Z3 求解器判断检查条件是否允许超过目标缓冲区容量的数据。他报告在 104 个函数中找到 260 处带检查的复制点，并证明了 15 处溢出，其中部分仍在处理中。

关于披露过程，他称在夏末向 TP-Link 和联发科报告，联发科起初以产品已停止支持为由不予处理；在他向 CERT/CC 提交、涉及联发科、TP-Link 和 ASUS 三家之后，联发科开始调查。CERT/CC 公告 VU#171529（12 月 15 日）称，多代联发科接入点驱动受影响，无线范围内的攻击者可在认证前触发该缺陷，并可能以内核权限远程执行代码；公告指向联发科 2026 年 12 月安全公告。联发科在其中声明已处理该漏洞，并在安全公告发布前两个月向受影响的设备厂商提供了补丁。

## Key technical points (EN)
- The CVE record lists ten chipsets: MT7613, MT7615, MT7629, MT7915, MT7916, MT7981, MT7986, MT7990, MT7992 and MT7996. The speaker says MediaTek acknowledged a span from Wi-Fi 4 to Wi-Fi 7; CERT/CC's note gives 802.11n through 802.11ax.
- CERT/CC lists the MT7628 (v4.1.0.0), MT7613 (v6.0.2.0) and MT7915 (v7.4.0.0) driver families among those affected, and says several consumer routers have been confirmed vulnerable.
- CERT/CC's mitigations include updating drivers and disabling WPS; it says disabling WPS does not fix the flaw but removes one known way of delivering a payload. It notes that Keenetic released a patched driver in KeeneticOS 5.2 on 5 November 2026.
- Asked whether routers running OpenWrt are affected, the speaker said he does not know, and that he thinks OpenWrt uses a different MediaTek driver.
- The exploitation steps shown in outline in the talk are deliberately omitted here.

## Key technical points (ZH)
- CVE 记录列出十款芯片：MT7613、MT7615、MT7629、MT7915、MT7916、MT7981、MT7986、MT7990、MT7992、MT7996。演讲者称联发科承认覆盖范围从 Wi-Fi 4 到 Wi-Fi 7；CERT/CC 公告给出的范围是 802.11n 至 802.11ax。
- CERT/CC 列出的受影响驱动系列包括 MT7628（v4.1.0.0）、MT7613（v6.0.2.0）和 MT7915（v7.4.0.0），并称已确认多款消费级路由器存在漏洞。
- CERT/CC 建议的缓解措施包括更新驱动和关闭 WPS；公告说明关闭 WPS 并不能修复漏洞，只是去掉一条已知的载荷投递途径。公告还提到 Keenetic 于 2026 年 11 月 5 日在 KeeneticOS 5.2 中发布了修复驱动。
- 被问及运行 OpenWrt 的路由器是否受影响时，演讲者表示不清楚，并认为 OpenWrt 使用的是另一套联发科驱动。
- 演讲中概述的利用步骤，此处有意省略。

## Why it matters / what's new (EN)
The KB already holds TP-Link's advisory for this CVE (`2026-12-22_tplink-advisory-mediatek-wifi-ap-driver-fragment-reassembly-cve-2026-79062`, which records TP-Link's CVSS 6.4 with a physical attack vector) and MediaTek's bulletin (`2026-12-29_mediatek-dec-bulletin-wlan-cves-ap-chipsets`). This entry adds the finder's account: code execution claimed on two router models, the analysis method, the disclosure history and CERT/CC's note. The separate `mt_wifi` authentication-bypass report (`2026-12-15_saenguine-mediatek-mt-wifi-driver-wpa3-auth-bypass-report`) is a different researcher's work.

## Why it matters / what's new (ZH)
知识库此前已收录 TP-Link 针对该 CVE 的公告（`2026-12-22_tplink-advisory-mediatek-wifi-ap-driver-fragment-reassembly-cve-2026-79062`，其中记录 TP-Link 给出 CVSS 6.4、物理接触类攻击向量）以及联发科安全公告（`2026-12-29_mediatek-dec-bulletin-wlan-cves-ap-chipsets`）。本条补充发现者本人的陈述：声称在两款路由器上实现代码执行、分析方法、披露经过以及 CERT/CC 公告。另一份 `mt_wifi` 认证绕过报告（`2026-12-15_saenguine-mediatek-mt-wifi-driver-wpa3-auth-bypass-report`）是另一位研究者的工作。

## Images
![A slide from the 40C3 recording on static analysis of the decompiled driver | 40C3 录像中关于对反编译驱动做静态分析的幻灯片](https://static.media.ccc.de/media/congress/2026/2843-75e954c0-fda3-5786-8cf5-d0689da5e2f4_preview.jpg)
