---
id: 2026-12-30_qualcomm-dec-bulletin-wlan-cves-uhr-element
date_published: 2026-12-08
date_found: 2026-12-30
type: industry-news
technology: wifi
title_en: "Qualcomm's December 2026 security bulletin lists four High-rated WLAN flaws, including one in handling the Wi-Fi 8 UHR Operation element"
title_zh: "高通 2026 年 12 月安全公告列出四个高危 WLAN 漏洞，其中一个涉及 Wi-Fi 8 UHR Operation 信息元素的处理"
url: "https://docs.qualcomm.com/product/publicresources/securitybulletin/december-2026-bulletin.html"
source_quality: full
topics: [Qualcomm, CVE, wlan, security advisory, Wi-Fi 8, MBSSID, CVE-2026-66123, CVE-2026-66124, CVE-2026-66129, CVE-2026-66130]
topic_primary: security-privacy
topics_secondary: [wifi8-uhr]
novelty_score: 3
cover: "assets/2026-12-30_qualcomm-dec-bulletin-wlan-cves-uhr-element/cover.png"
cover_kind: screenshot
---

## Summary (EN)
Qualcomm's December 2026 Security Bulletin (page marked "Updated On: 12/09/2026"; the CVE records were published on 8 December) lists four WLAN vulnerabilities, all rated High with a CVSS score of 7.5. The bulletin describes each as a transient denial of service with a remote access vector, triggered by a malformed information element in received Wi-Fi frames.

CVE-2026-66129 is in WLAN firmware: a buffer over-read when processing a malformed sub-element inside a Non-Transmitting BSSID Profile of a Multiple BSSID element in a management frame. The other three are in the WLAN host driver, with links to public fixes. CVE-2026-66123 is a heap out-of-bounds write from insufficient bounds checking of the power-level count in Transmit Power Envelope elements in beacon frames. CVE-2026-66130 is an out-of-bounds read/write on a malformed Transmit Power Envelope element in beacon or probe response messages. CVE-2026-66124 is an out-of-bounds read on a UHR Operation element with an undersized payload, in a management frame from a nearby access point.

The affected-chipset lists are long and differ between entries. This entry reports the vendor's bulletin only; it has not been independently confirmed, and it does not say which shipping devices carry the fixes. Qualcomm says patches are being shared with device makers and asks users to contact the manufacturer about patch status.

## Summary (ZH)
高通 2026 年 12 月安全公告（页面标注 “Updated On: 12/09/2026”；CVE 记录发布于 12 月 8 日）列出四个 WLAN 漏洞，均评为高危，CVSS 分值 7.5。公告将每一项描述为暂时性拒绝服务，访问向量为远程，由接收到的 Wi-Fi 帧中畸形的信息元素触发。

CVE-2026-66129 位于 WLAN 固件：处理管理帧中 Multiple BSSID 元素内 Non-Transmitting BSSID Profile 里的畸形子元素时发生缓冲区越界读。其余三项位于 WLAN 主机驱动，公告附有公开修复链接。CVE-2026-66123 是信标帧中 Transmit Power Envelope 元素的功率级数量缺少充分边界检查导致的堆越界写。CVE-2026-66130 是处理信标或探测响应中畸形 Transmit Power Envelope 元素时的越界读写。CVE-2026-66124 是处理附近接入点管理帧中载荷长度不足的 UHR Operation 元素时的越界读。

各条目的受影响芯片清单很长且彼此不同。本条目仅转述厂商公告，未经独立确认，也未说明哪些在售设备已包含修复。高通称补丁正在向设备厂商发放，用户应向设备制造商查询修补状态。

## Key technical points (EN)
- CVE-2026-66124 (UHR Operation element) lists, among others, FastConnect 7800, FastConnect 8800, Snapdragon 8 Elite Gen 5, Snapdragon 8 Elite Gen 6 and WCN7860.
- CVE-2026-66129 (firmware, Multiple BSSID) lists, among others, FastConnect 6900, 7800 and 8800 and IPQ-series and QCN-series networking parts such as IPQ9574 and QCN9274.
- CVE-2026-66123 was reported on 5 April 2026 and is credited to Hyunwoo Kim; the other three are marked as found internally.
- Customers were notified of all four on 7 September 2026, according to the bulletin.

## Key technical points (ZH)
- CVE-2026-66124（UHR Operation 元素）列出的芯片包括 FastConnect 7800、FastConnect 8800、Snapdragon 8 Elite Gen 5、Snapdragon 8 Elite Gen 6、WCN7860 等。
- CVE-2026-66129（固件，Multiple BSSID）列出的芯片包括 FastConnect 6900、7800、8800，以及 IPQ9574、QCN9274 等 IPQ、QCN 系列网络芯片。
- CVE-2026-66123 于 2026 年 4 月 5 日上报，署名发现者为 Hyunwoo Kim；其余三项标注为内部发现。
- 公告称四项漏洞均于 2026 年 9 月 7 日通知客户。

## Why it matters / what's new (EN)
The bulletin includes a parsing flaw in the UHR Operation element, a Wi-Fi 8 element, listed for chipsets including FastConnect 8800. For the other large chipset vendor's bulletin of the same month see `2026-12-29_mediatek-dec-bulletin-wlan-cves-ap-chipsets`.

## Why it matters / what's new (ZH)
公告中包含一个 Wi-Fi 8 元素（UHR Operation）的解析缺陷，受影响芯片清单中有 FastConnect 8800。另一家大型芯片厂商同月的公告见 `2026-12-29_mediatek-dec-bulletin-wlan-cves-ap-chipsets`。

## Images
None.
