---
id: 2026-12-31_btstack-mesh-sdp-out-of-bounds-writes
date_published: 2026-12-30
date_found: 2026-12-31
type: industry-news
technology: bluetooth
title_en: "BlueKitchen BTstack before 1.8.3: VulnCheck advisories on out-of-bounds writes in Mesh reassembly and the SDP server (CVE-2026-162575, CVE-2026-162576)"
title_zh: "BlueKitchen BTstack 1.8.3 之前版本：VulnCheck 通报 Mesh 分段重组与 SDP 服务器的越界写漏洞（CVE-2026-162575、CVE-2026-162576）"
url: "https://www.vulncheck.com/advisories/bluekitchen-btstack-before-1.8.3-out-of-bounds-write-via-sdp-integer-underflow"
source_quality: full
topics: [BTstack, Bluetooth-Mesh, SDP, Bluetooth-Classic, security-advisory]
topic_primary: bt-security
topics_secondary: [bt-mesh]
novelty_score: 2
cover: "assets/2026-12-31_btstack-mesh-sdp-out-of-bounds-writes/cover.png"
cover_kind: screenshot
---

## Summary (EN)

Two VulnCheck advisories dated 30 December 2026 report out-of-bounds writes in BlueKitchen BTstack before 1.8.3. Both credit Eun0us / Espilon as finder and Matthias Ringwald as remediation developer.

CVE-2026-162575 concerns Bluetooth Mesh segmented PDU reassembly, where segment lengths were handled inconsistently. According to the advisory, an attacker who holds the subnet NetKey and is within Bluetooth range can send out-of-order short segments or inconsistent control flags and write controlled bytes past the buffer, crashing the node or executing code. It is rated High, CVSS 4.0 score 8.6, with adjacent access and low privileges.

CVE-2026-162576 is an integer underflow in the SDP server (src/classic/sdp_server.c). According to the advisory, an unauthenticated attacker within Bluetooth Classic range can send a single request without pairing, with a small MaximumAttributeByteCount value, to corrupt adjacent memory and disclose bytes beyond the buffer. It is rated High, CVSS 4.0 score 7.2.

The fixing commits named by the advisories are dated 15 September 2026 and are contained in the repository's v1.8.3 tag. The entry relays the advisories' claims; no independent reproduction was found.

## Summary (ZH)

VulnCheck 于 2026 年 12 月 30 日发布两份公告，称 BlueKitchen BTstack 1.8.3 之前版本存在越界写。两份公告两份公告均将 Eun0us / Espilon 列为发现者、Matthias Ringwald 列为修复开发者。

CVE-2026-162575 涉及蓝牙 Mesh 分段 PDU 重组，分段长度处理不一致。公告称，持有子网 NetKey 且处于蓝牙通信范围内的攻击者，可发送乱序的短分段或不一致的控制标志，越过缓冲区写入受控字节，导致节点崩溃或执行代码。评级为高危，CVSS 4.0 得分 8.6，条件为邻近访问和低权限。

CVE-2026-162576 是 SDP 服务器（src/classic/sdp_server.c）中的整数下溢。公告称，处于经典蓝牙范围内的未认证攻击者无需配对，发送单个带有较小 MaximumAttributeByteCount 值的请求，即可破坏相邻内存并泄露缓冲区之外的字节。评级为高危，CVSS 4.0 得分 7.2。

公告所指的修复提交日期为 2026 年 9 月 15 日，已包含在代码仓库的 v1.8.3 标签中。本条目转述公告内容，未发现独立复现。

## Key technical points (EN)

- **Mesh (CVE-2026-162575)**: the fix stores each received segment's own length and uses it when the segments are flattened; the earlier code copied a full segment capacity for each one.
- **Mesh precondition**: possession of the subnet NetKey.
- **SDP (CVE-2026-162576)**: the fix returns an error when MaximumAttributeByteCount is below 7, in both the ServiceAttribute and ServiceSearchAttribute request handlers.
- **SDP precondition**: Bluetooth Classic range; no pairing.
- **Action**: the advisories list versions before 1.8.3 as affected.

## Key technical points (ZH)

- **Mesh（CVE-2026-162575）**：修复后为每个接收到的分段单独记录长度，并在拼接时使用；此前代码对每个分段都按满分段容量复制。
- **Mesh 前提条件**：持有子网 NetKey。
- **SDP（CVE-2026-162576）**：修复后当 MaximumAttributeByteCount 小于 7 时返回错误，ServiceAttribute 与 ServiceSearchAttribute 两个请求处理函数均如此。
- **SDP 前提条件**：处于经典蓝牙通信范围内，无需配对。
- **应对措施**：公告将 1.8.3 之前的版本列为受影响版本。

## Why it matters / what's new (EN)

These are two further BTstack CVE records besides the AVRCP controller parser overflow in entry 2026-12-30_btstack-avrcp-heap-overflow-cve-2026-146757. Unlike that one, which needs a paired peer and for which no tagged fix had been seen, the two here have their fixes in the v1.8.3 tag.

## Why it matters / what's new (ZH)

除条目 2026-12-30_btstack-avrcp-heap-overflow-cve-2026-146757 中的 AVRCP 控制器解析器溢出外，这是另外两条 BTstack CVE 记录。前者需要已配对的对端，且当时未见带标签的修复版本；本条的两个问题，其修复已包含在 v1.8.3 标签中。

## Images

None.
