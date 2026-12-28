---
id: 2026-12-28_zephyr-bluetooth-advisories-dec-18-21
date_published: 2026-12-21
date_found: 2026-12-28
type: industry-news
technology: bluetooth
title_en: "Zephyr publishes ten Bluetooth security advisories on 18 and 21 December, spanning controller, GATT/ATT, L2CAP and RFCOMM"
title_zh: "Zephyr 于 12 月 18 日和 21 日发布 10 条蓝牙安全公告，涉及控制器、GATT/ATT、L2CAP 与 RFCOMM"
url: "https://github.com/zephyrproject-rtos/zephyr/security/advisories/GHSA-94rq-v8rv-24w6"
source_quality: full
topics: [Zephyr, BLE-stack, GATT, L2CAP, ISO, extended-advertising, security-advisory]
topic_primary: bt-security
topics_secondary: [bt-le, bt-le-audio]
novelty_score: 2
cover: "https://opengraph.githubassets.com/1ac84297c55a08b305b82a8aa01dc014e87ee495aebeab95d074ee58f0378bff/zephyrproject-rtos/zephyr/security/advisories/GHSA-94rq-v8rv-24w6"
cover_kind: share
---

## Summary (EN)

The Zephyr Project published ten GitHub security advisories about its Bluetooth code: three on 18 December 2026 and seven on 21 December 2026. Nine are rated medium and one low (CVE-2026-115862).

The 18 December set covers a timer left running after a failed Bluetooth Classic RFCOMM connection (CVE-2026-114480), an isochronous receive buffer leak in the LE controller when a broadcast group sync ends (CVE-2026-114481), and a use-after-free in the Classic L2CAP receive path (CVE-2026-114482).

The 21 December set covers a transmit stall in LE L2CAP when a peer withholds channel credits (CVE-2026-115854), a race on the AES peripheral in the Nordic controller (CVE-2026-115855), an out-of-bounds write when batching GATT notifications (CVE-2026-115858), a double free of that batch buffer (CVE-2026-115859), an out-of-bounds read in the controller's extended advertising parsers (CVE-2026-115860), a permanently stalled ATT request queue (CVE-2026-115862) and unsynchronized access to the pending notification batch (CVE-2026-118032).

## Summary (ZH)

Zephyr 项目发布了 10 条关于其蓝牙代码的 GitHub 安全公告：2026 年 12 月 18 日 3 条，12 月 21 日 7 条。其中 9 条评级为中等，1 条为低（CVE-2026-115862）。

12 月 18 日的 3 项为：经典蓝牙 RFCOMM 连接失败后定时器未取消（CVE-2026-114480）、LE 控制器在广播同步组同步终止时泄漏等时接收缓冲区（CVE-2026-114481），以及经典蓝牙 L2CAP 接收路径中的释放后使用（CVE-2026-114482）。

12 月 21 日的 7 项为：对端扣留信道信用时 LE L2CAP 发送停滞（CVE-2026-115854）、Nordic 控制器中 AES 外设的竞争条件（CVE-2026-115855）、批量发送 GATT 通知时的越界写（CVE-2026-115858）、该批量缓冲区的二次释放（CVE-2026-115859）、控制器扩展广播解析器的越界读（CVE-2026-115860）、ATT 请求队列永久停滞（CVE-2026-115862），以及待发通知批次的无同步并发访问（CVE-2026-118032）。

## Key technical points (EN)

- **Radio-range, no connection needed**: per CVE-2026-115860, any unauthenticated device in range can trigger the extended-advertising over-read on affected builds; the stated impact is stale-memory exposure and misparsed reports, with no out-of-bounds write.
- **Broadcast audio path**: per CVE-2026-114481, a device synchronizing to an attacker-operated broadcast isochronous group leaks receive buffers at termination; once the shared pool runs low, broadcast and connected isochronous reception stops until the device is reset; no memory corruption or disclosure.
- **GATT notification batching**: CVE-2026-115858, -115859 and -118032 concern the multiple-notification path. The advisories for -115859 and -118032 say the required options are not enabled by default.
- **Availability only**: the advisories for -115854 (L2CAP stall) and -115862 (ATT queue) state an availability impact.
- **AES race**: CVE-2026-115855 concerns EasyVDMA SoCs with controller privacy enabled; the advisory says a hit is probabilistic.
- **Patched versions**: 4.3.2 and 4.5.0 for the three 18 December items; 4.3.2 and 4.4.3 for CVE-2026-115854, -115855, -115858, -115859, -115860 and -115862; 4.5.0 for CVE-2026-118032.

## Key technical points (ZH)

- **无线范围内、无需连接**：据 CVE-2026-115860 公告，范围内任何未认证设备都可在受影响版本上触发扩展广播解析越界读；所述影响是残留内存内容暴露和报告解析错误，不存在越界写。
- **广播音频路径**：据 CVE-2026-114481 公告，同步到攻击者运营的广播等时组的设备，同步终止时会泄漏接收缓冲区；共享缓冲池接近耗尽后，广播和连接等时接收均会中断，直至设备复位；不涉及内存破坏或信息泄露。
- **GATT 通知批处理**：CVE-2026-115858、-115859、-118032 均涉及多句柄通知路径；-115859 和 -118032 的公告均称所需选项默认未启用。
- **仅影响可用性**：-115854（L2CAP 停滞）和 -115862（ATT 队列）的公告所述影响限于可用性。
- **AES 竞争**：CVE-2026-115855 涉及启用控制器隐私功能的 EasyVDMA SoC；公告称命中是概率性的。
- **修复版本**：12 月 18 日的 3 项为 4.3.2 与 4.5.0；CVE-2026-115854、-115855、-115858、-115859、-115860、-115862 为 4.3.2 与 4.4.3；CVE-2026-118032 为 4.5.0。

## Why it matters / what's new (EN)

This KB already holds one Zephyr controller advisory, 2026-11-02_zephyr-ble-controller-phy-update-rx-node-leak-cve-2026-19740, on a receive-node leak in the PHY Update procedure. The December set is a separate group of ten that reaches into the host, the controller and Bluetooth Classic code; product teams shipping Zephyr can check them against their enabled options and release branch.

## Why it matters / what's new (ZH)

本知识库已有一条 Zephyr 控制器公告（2026-11-02_zephyr-ble-controller-phy-update-rx-node-leak-cve-2026-19740），涉及 PHY 更新流程中的接收节点泄漏。12 月这批是另外的 10 项，覆盖主机、控制器和经典蓝牙代码；使用 Zephyr 的产品团队可对照启用的选项和发布分支逐项核查。

## Images

None.
