---
id: 2026-12-28_coros-watch-ble-advisories
date_published: 2026-12-24
date_found: 2026-12-28
type: industry-news
technology: bluetooth
title_en: "COROS fixes three Bluetooth flaws in sport watches and bike computers: hard-coded credentials, authentication bypass and buffer overflow"
title_zh: "COROS 修复运动手表与码表的三项蓝牙漏洞：硬编码凭据、认证绕过与缓冲区溢出"
url: "https://coros.com/eu/security-advisories/COROS-SA-2026-001"
source_quality: full
topics: [BLE, wearables, firmware, authentication, buffer-overflow, security-advisory]
topic_primary: bt-security
topics_secondary: [bt-le]
novelty_score: 2
cover: "assets/2026-12-28_coros-watch-ble-advisories/cover.png"
cover_kind: screenshot
---

## Summary (EN)

COROS published three security advisories on 24 December 2026, each rated High and marked Fixed. They cover some COROS sport watches and bike computers on firmware 3.1808.0 or earlier, including the VERTIX 2 series, APEX 2 and APEX 4 series, PACE 3, PACE Pro, PACE 4, DURA and NOMAD. COROS credits researcher Sacha Kozma.

COROS-SA-2026-001 describes hard-coded authorization credentials in the Bluetooth communication protocol, through which an attacker in range may bypass some access controls. VulnCheck's record for it (CVE-2026-160130, rated medium, CVSS v4.0 5.3) describes an identical AES-128 authorization key and says unauthenticated attackers in range of an unconnected watch can issue level 1 commands without pairing. COROS-SA-2026-002 says insufficient validation of parameters in Bluetooth resource transfer requests may, under specific conditions, let an attacker bypass further authentication and access or modify protected areas. COROS-SA-2026-003 says insufficient boundary checks may let an attacker in range reboot the device and, under specific conditions, execute arbitrary code or obtain sensitive information.

## Summary (ZH)

COROS 于 2026 年 12 月 24 日发布三条安全公告，均评级为"高"并标记为已修复。受影响的是运行 3.1808.0 或更早固件的部分 COROS 运动手表和码表，包括 VERTIX 2 系列、APEX 2 与 APEX 4 系列、PACE 3、PACE Pro、PACE 4、DURA 和 NOMAD。COROS 鸣谢研究者 Sacha Kozma。

COROS-SA-2026-001 描述蓝牙通信协议中的硬编码授权凭据，范围内的攻击者可能借此绕过部分访问控制。VulnCheck 的对应记录（CVE-2026-160130，评级中等，CVSS v4.0 评分 5.3）称各设备使用相同的 AES-128 授权密钥，范围内未认证攻击者可对未处于连接状态的手表在不配对的情况下发出 1 级指令。COROS-SA-2026-002 称蓝牙资源传输请求的参数校验不足，在特定条件下攻击者可能绕过进一步认证并访问或修改受保护区域。COROS-SA-2026-003 称边界检查不足，范围内攻击者可能使设备异常重启，特定条件下还可能执行任意代码或获取敏感信息。

## Key technical points (EN)

- **Fix for SA-001**: firmware 3.2108.0 or later, installed with COROS App 4.11.8 or later.
- **Fix for SA-002 and SA-003**: firmware 3.2008.0 or later, with COROS App 4.10.8 or later.
- **CVE mapping**: the COROS pages show no CVE ID; the NVD records linking to them are CVE-2026-159660 (SA-002) and CVE-2026-159661 (SA-003), which name the APEX 2 Pro, and CVE-2026-160130 (SA-001).
- **Interim advice**: until updated, pair in a private place and avoid first-time connection in public.

## Key technical points (ZH)

- **SA-001 修复**：固件 3.2108.0 或更高版本，通过 COROS App 4.11.8 或更高版本安装。
- **SA-002 与 SA-003 修复**：固件 3.2008.0 或更高版本，App 4.10.8 或更高版本。
- **CVE 对应**：COROS 页面未列 CVE 编号；链接到这些公告的 NVD 记录为 CVE-2026-159660（SA-002）和 CVE-2026-159661（SA-003），两者点名 APEX 2 Pro，以及 CVE-2026-160130（SA-001）。
- **过渡建议**：更新前在非公开环境配对，避免首次在公共场所连接。

## Why it matters / what's new (EN)

The three advisories give a vendor-confirmed case of Bluetooth protocol-layer weaknesses across a consumer wearable line, with fixes already released. Owners need both the firmware and app versions above; the fix version for SA-001 is higher than for the other two.

## Why it matters / what's new (ZH)

这三条公告是一个经厂商确认的案例：消费级可穿戴产品线的蓝牙协议层缺陷，且修复已经发布。用户需同时更新到上述固件与应用版本；SA-001 的修复版本高于另外两项。

## Images

None.
