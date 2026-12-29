---
id: 2026-12-29_zephyr-h4-l2cap-advisories-dec-28
date_published: 2026-12-28
date_found: 2026-12-29
type: industry-news
technology: bluetooth
title_en: "Zephyr discloses three more Bluetooth flaws on 28 December: two in the H:4 UART HCI driver, one in Classic L2CAP"
title_zh: "Zephyr 于 12 月 28 日再披露 3 个蓝牙缺陷：H:4 UART HCI 驱动 2 个、经典蓝牙 L2CAP 1 个"
url: "https://github.com/zephyrproject-rtos/zephyr/security/advisories/GHSA-8hrv-gvw7-rjqc"
source_quality: full
topics: [Zephyr, HCI, H4-UART, L2CAP, Bluetooth-Classic, security-advisory]
topic_primary: bt-security
topics_secondary: [bt-le]
novelty_score: 2
cover: "https://opengraph.githubassets.com/25053afb4f8d961953ca940d26c0b6bf431ab418aefb4422b47584201828f4a7/zephyrproject-rtos/zephyr/security/advisories/GHSA-8hrv-gvw7-rjqc"
cover_kind: share
---

## Summary (EN)

The Zephyr Project published three further Bluetooth security advisories on 28 December 2026, all rated medium: CVE-2026-120023 and CVE-2026-120027 in the H:4 UART HCI transport driver, and CVE-2026-120025 in the Bluetooth Classic L2CAP signalling code.

CVE-2026-120023 is a race between the driver's receive thread and the UART interrupt handler, both of which could allocate a receive buffer for the same packet. Each occurrence permanently leaks one HCI receive buffer, and sustained traffic drains the pool until Bluetooth is unusable until the device is reset. The advisory says a connected remote peer can generate that traffic without pairing, and that no host-side memory corruption has been shown.

CVE-2026-120027 is an out-of-bounds write of up to the HCI header length (2-4 bytes) past a receive buffer on the deferred allocation path. The bytes come from the UART stream, so the trigger is a malicious, compromised or malfunctioning controller, or an attacker with access to the UART link.

CVE-2026-120025 leaves an Echo Request timer armed across a disconnection; a reconnect that reuses the connection slot then corrupts the kernel timeout queue, hanging or crashing the system. A remote BR/EDR peer can trigger it after the local application has sent it an Echo Request.

## Summary (ZH)

Zephyr 项目于 2026 年 12 月 28 日又发布了 3 条蓝牙安全公告，评级均为中等：H:4 UART HCI 传输驱动中的 CVE-2026-120023 和 CVE-2026-120027，以及经典蓝牙 L2CAP 信令代码中的 CVE-2026-120025。

CVE-2026-120023 是驱动接收线程与 UART 中断处理程序之间的竞争条件：两者可能为同一数据包分别分配接收缓冲区。每发生一次就永久泄漏一个 HCI 接收缓冲区，持续的流量会耗尽缓冲池，蓝牙随之不可用，直至设备复位。公告称已连接的远端对端无需配对即可产生此类流量，且尚未证明会造成主机侧内存破坏。

CVE-2026-120027 是延迟分配路径上的越界写，最多超出接收缓冲区一个 HCI 头部长度（2-4 字节）。写入的字节来自 UART 数据流，因此触发方是恶意、被攻陷或故障的控制器，或能够接触 UART 链路的攻击者。

CVE-2026-120025 使 Echo Request 定时器在断开连接后仍处于启动状态；随后复用同一连接槽位的重连会破坏内核超时队列，导致系统挂起或崩溃。当本地应用向远端 BR/EDR 对端发送过 Echo Request 后，该对端即可触发。

## Key technical points (EN)

- **Affected versions, H:4 driver** (CVE-2026-120023 and -120027): 1.7.0 up to before 4.4.3, and 4.5.0 up to before 4.5.1; patched versions 4.4.3 and 4.5.1.
- **Affected versions, L2CAP** (CVE-2026-120025): 4.2.0 up to before 4.5.1; patched version 4.5.1. At publication the advisory listed the v4.4 branch backport as still open.
- **Scope of the H:4 issues**: they concern systems that use the H:4 UART transport to an external controller.
- **Hardware reproduction** (CVE-2026-120023): an upstream issue cited by the advisory reports 8 of 11 ACL receive buffers leaked under traffic from a remote central, with an STM32H563 host and nRF54L15 controller.

## Key technical points (ZH)

- **受影响版本（H:4 驱动，CVE-2026-120023 与 -120027）**：1.7.0 起至 4.4.3 之前，以及 4.5.0 起至 4.5.1 之前；修复版本为 4.4.3 和 4.5.1。
- **受影响版本（L2CAP，CVE-2026-120025）**：4.2.0 起至 4.5.1 之前；修复版本 4.5.1。公告发布时，v4.4 分支的回移植仍标为未合并（open）。
- **H:4 问题的范围**：涉及通过 H:4 UART 传输连接外部控制器的系统。
- **硬件复现（CVE-2026-120023）**：公告引用的上游问题单称，在 STM32H563 主机加 nRF54L15 控制器上，远端中心设备的流量使 11 个 ACL 接收缓冲区中的 8 个泄漏。

## Why it matters / what's new (EN)

These three follow the ten advisories of 18 and 21 December in 2026-12-28_zephyr-bluetooth-advisories-dec-18-21 and are not among them. The two H:4 items concern the link between host and external controller.

## Why it matters / what's new (ZH)

这 3 项是继 2026-12-28_zephyr-bluetooth-advisories-dec-18-21 所收录的 12 月 18 日和 21 日 10 条公告之后的新增项，不在其中。两个 H:4 问题位于主机与外部控制器之间的链路上。

## Images

None.
