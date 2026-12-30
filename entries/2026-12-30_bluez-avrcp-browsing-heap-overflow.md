---
id: 2026-12-30_bluez-avrcp-browsing-heap-overflow
date_published: 2026-12-21
date_found: 2026-12-30
type: industry-news
technology: bluetooth
title_en: "Red Hat rates a BlueZ AVRCP browsing heap overflow Important (CVE-2026-156494)"
title_zh: "Red Hat 将 BlueZ AVRCP 浏览功能堆溢出评为重要级别（CVE-2026-156494）"
url: "https://access.redhat.com/security/cve/CVE-2026-156494"
source_quality: full
topics: [BlueZ, AVRCP, Bluetooth-Classic, security-advisory]
topic_primary: bt-security
novelty_score: 2
cover: "assets/2026-12-30_bluez-avrcp-browsing-heap-overflow/cover.png"
cover_kind: screenshot
---

## Summary (EN)

Red Hat's record for CVE-2026-156494, public on 21 December 2026, describes a heap-based buffer overflow in BlueZ, in Audio/Video Remote Control Profile (AVRCP) browsing: the response handling lacks a buffer size check. Red Hat says an unauthenticated attacker within Bluetooth range can crash the Bluetooth service and potentially execute code. It rates the flaw Important, with a draft CVSS 3.1 score of 8.1, and lists the bluez package in Red Hat Enterprise Linux as affected.

The report attached to Red Hat's bug tracker places the fault in the code that builds the browsing response in profiles/audio/avrcp.c, which appends media player entries without checking the remaining space. The reporter states that denial of service was confirmed with a memory checker and that code execution was not demonstrated. The bug points to an upstream BlueZ advisory that was not publicly readable on 30 December. No independent confirmation or upstream fix was identified.

## Summary (ZH)

Red Hat 的 CVE-2026-156494 记录于 2026 年 12 月 21 日公开，描述了 BlueZ 在音视频远程控制配置文件（AVRCP）浏览功能中的堆缓冲区溢出：响应处理缺少缓冲区大小检查。Red Hat 称，处于蓝牙通信范围内的未认证攻击者可使蓝牙服务崩溃，并可能执行代码。其评级为重要（Important），CVSS 3.1 草案得分 8.1，并将 Red Hat Enterprise Linux 中的 bluez 软件包列为受影响。

Red Hat 缺陷跟踪系统所附报告将问题定位在 profiles/audio/avrcp.c 中构造浏览响应的代码：追加媒体播放器条目时未检查剩余空间。报告者称已用内存检查工具确认拒绝服务，但未演示代码执行。该缺陷单指向一则上游 BlueZ 公告，12 月 30 日时无法公开读取。未见独立确认或上游修复。

## Key technical points (EN)

- **Component**: BlueZ AVRCP browsing channel, media player list response.
- **Claim level**: crash confirmed by the reporter; code execution possible but not demonstrated.
- **Rating**: Important; CVSS 3.1 8.1 (draft), adjacent attack vector, no privileges or user interaction.
- **Status on 30 December**: Red Hat Enterprise Linux packages listed as affected; upstream advisory not yet readable.

## Key technical points (ZH)

- **组件**：BlueZ AVRCP 浏览信道，媒体播放器列表响应。
- **结论强度**：报告者确认可导致崩溃；代码执行可能性存在但未经演示。
- **评级**：重要；CVSS 3.1 8.1 分（草案），邻近攻击向量，无需权限和用户交互。
- **12 月 30 日状态**：Red Hat Enterprise Linux 软件包列为受影响；上游公告尚不可读。

## Why it matters / what's new (EN)

BlueZ is the Bluetooth stack on Linux, so systems that expose AVRCP browsing should watch for a distribution update.

## Why it matters / what's new (ZH)

BlueZ 是 Linux 上的蓝牙协议栈，开放 AVRCP 浏览功能的系统应关注发行版更新。

## Images

None.
