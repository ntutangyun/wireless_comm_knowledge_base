---
id: 2026-12-28_certpl-cgm-ble-sibionics-sinocare
date_published: 2026-12-18
date_found: 2026-12-28
type: industry-news
technology: bluetooth
title_en: "CERT Polska reports BLE authentication and hard-coded key flaws in SiBionics GS3 and Sinocare iCan i3 glucose monitors"
title_zh: "CERT Polska 通报 SiBionics GS3 与 Sinocare iCan i3 连续血糖仪的 BLE 认证与硬编码密钥漏洞"
url: "https://cert.pl/en/posts/2026/12/CVE-2026-154243/"
source_quality: full
topics: [BLE, medical-device, CGM, authentication, hard-coded-key, CVE]
topic_primary: bt-security
topics_secondary: [bt-le]
novelty_score: 3
cover: "assets/2026-12-28_certpl-cgm-ble-sibionics-sinocare/cover.png"
cover_kind: screenshot
---

## Summary (EN)

On 18 December 2026 CERT Polska published two coordinated-disclosure notices on continuous glucose monitor (CGM) software, one for the SiBionics GS3 and one for the Sinocare iCan i3. Both describe weaknesses in how the sensor and its Android app protect the Bluetooth LE link.

For the SiBionics GS3, CERT Polska says the pairing handshake uses static, extractable keys, so an unauthenticated attacker in Bluetooth range who knows the sensor's MAC address and obtains the user ID can force pairing or impersonate the sensor, read or alter glucose data, and cause denial of service (CVE-2026-154209). The app also embeds a static key, the same on all devices, for encrypting BLE glucose data (CVE-2026-154210). A third issue concerns reports and logs stored in external storage on the phone (CVE-2026-154212).

For the Sinocare iCan i3, the notice lists an authentication-flow error reply that exposes an encrypted user ID (CVE-2026-154243), and hard-coded AES keys in the sensor (CVE-2026-154244) and in the app (CVE-2026-154245) that allow replay of the authentication handshake. According to the notice, an attacker could impersonate the app and read real-time and historical data, inject calibration commands and modify device firmware, or impersonate the sensor and send false glucose values to the app. A fourth item says the app keeps uploading data after the user disables cloud sync (CVE-2026-154246).

## Summary (ZH)

2026 年 12 月 18 日，CERT Polska 就连续血糖监测（CGM）软件发布了两份协调披露通告，分别针对 SiBionics GS3 和 Sinocare iCan i3。两者都描述了传感器及其 Android 应用在保护低功耗蓝牙链路方面的缺陷。

对于 SiBionics GS3，CERT Polska 称其配对握手使用静态且可提取的密钥，因此蓝牙范围内的未认证攻击者在知道传感器 MAC 地址并获得用户 ID 后，可强制配对或冒充传感器、读取或篡改血糖数据，并造成拒绝服务（CVE-2026-154209）。应用还内置了一个所有设备相同的静态密钥，用于加密 BLE 血糖数据（CVE-2026-154210）。第三项问题是报告和日志保存在手机外部存储中（CVE-2026-154212）。

对于 Sinocare iCan i3，通告列出认证流程中的错误回复会暴露加密的用户 ID（CVE-2026-154243），传感器（CVE-2026-154244）和应用（CVE-2026-154245）中的硬编码 AES 密钥使认证握手可被重放。通告称，攻击者可冒充应用读取实时和历史数据、注入校准指令并修改设备固件，或冒充传感器向应用发送虚假血糖值。第四项是用户关闭云同步后应用仍继续上传数据（CVE-2026-154246）。

## Key technical points (EN)

- **SiBionics versions and status**: CVE-2026-154209 affects all sensors produced up to 17 December 2026, with no patch yet and the vendor working on one; CVE-2026-154210 is confirmed up to app 01.13.01.00 and may affect other versions, fix in progress; CVE-2026-154212 is fixed in 01.12.00.00.
- **Sinocare versions**: CVE-2026-154243 and -154244 are presumed to affect all sensors up to the publication date; -154245 and -154246 are confirmed up to app 01.13.01.00 and may affect other versions (the notice's table says "all through 01.16.01.02").
- **Vendor response**: CERT Polska says attempts to contact Sinocare were unsuccessful.
- **Reporters**: Mohamed Ouad (Doyensec) for both; Bartek Gorkiewicz (Doyensec) also for Sinocare.

## Key technical points (ZH)

- **SiBionics 版本与状态**：CVE-2026-154209 影响 2026 年 12 月 17 日及之前生产的全部传感器，尚无补丁，厂商正在处理；CVE-2026-154210 确认影响至应用 01.13.01.00，并可能影响其他版本，修复进行中；CVE-2026-154212 已在 01.12.00.00 修复。
- **Sinocare 版本**：CVE-2026-154243 和 -154244 推定影响发布日期之前的全部传感器；-154245 和 -154246 确认影响至应用 01.13.01.00，并可能影响其他版本（通告表格写为"01.16.01.02 及之前全部版本"）。
- **厂商回应**：CERT Polska 称联系 Sinocare 未获成功。
- **报告者**：两份通告均有 Mohamed Ouad（Doyensec）；Sinocare 一份另有 Bartek Gorkiewicz（Doyensec）。

## Why it matters / what's new (EN)

The reported weaknesses sit in application-layer authentication and key handling on top of BLE, in devices whose readings are health data, and several had no fix at publication. The claims are CERT Polska's and the reporters'; no vendor statement was found in the notices beyond SiBionics working on a fix.

## Why it matters / what's new (ZH)

所通报的缺陷位于 BLE 之上的应用层认证与密钥管理，涉及读数属于健康数据的设备，且多项在发布时尚无修复。上述内容为 CERT Polska 与报告者的表述；除 SiBionics 正在修复外，通告中未见厂商声明。

## Images

None.
