---
id: 2026-12-26_openwrt-25-12-7-security-release-hostapd-iwinfo
date_published: 2026-12-21
date_found: 2026-12-26
type: industry-news
technology: wifi
title_en: "OpenWrt 25.12.7 security release fixes a client-disconnect flaw despite PMF, a Wi-Fi scan overflow and a critical web-server bug"
title_zh: "OpenWrt 25.12.7 安全版本：修复启用 PMF 时仍可踢掉终端的缺陷、Wi-Fi 扫描溢出及一个严重的 Web 服务器漏洞"
url: "https://github.com/openwrt/openwrt/releases/tag/v25.12.7"
source_quality: full
topics: [OpenWrt, hostapd, wpa_supplicant, PMF, iwinfo, router-firmware, vulnerability-report]
topic_primary: security-privacy
topics_secondary: []
novelty_score: 3
cover: "https://opengraph.githubassets.com/a7d86432a2a35b5168ad1fa21276dc8af66ed31851cecd82c0b5543e3b2ab1c2/openwrt/openwrt/releases/tag/v25.12.7"
cover_kind: share
---

## Summary (EN)
The OpenWrt project released 25.12.7, the seventh service release of its 25.12 stable series; the GitHub release is dated 21 December 2026. The release notes say it fixes a critical vulnerability in the uhttpd web server that allows anyone who can reach the web interface to run commands as root without authentication (CVSS 9.8, advisory GHSA-788h-w5m4-j5xv), and also vulnerabilities in dnsmasq, odhcpd, busybox, hostapd, procd and other components enabled by default. The project strongly recommends updating. The default firewall blocks access to uhttpd from the WAN, so according to the notes an attacker needs access to the LAN or to another network allowed to reach the web interface.

In the hostapd / wpa_supplicant section, the notes describe a flaw with no CVE assigned: in access point mode, anyone could disconnect a connected client, also when management frame protection (PMF / 802.11w) is used, by way of a network on another radio of the same device. The notes say OpenWrt had reverted an upstream hostapd change that prevents this, to work around a problem with mt7915 Wi-Fi chips that is now fixed in mt76. The release also includes the fixes from hostapd security advisories 2026-2 to 2026-5, plus a fix for a one-byte buffer overflow when a ucode authentication handler returned a 64-character passphrase for the per-station PSK list.

The iwinfo library, used by rpcd and LuCI, had a stack buffer overflow when a Wi-Fi scan returned 324 or more networks (rated Moderate, CVSS 5.7). The project's advisory says an attacker in radio range needs no credentials, but an administrator has to start a scan while the attack is going on; with mac80211-based drivers it is only reachable when the scanned radio does not run an access point. The advisory says the expected result on a device is a crash of rpcd and that code execution has not been demonstrated.

## Summary (ZH)
OpenWrt 项目发布了 25.12.7，即 25.12 稳定系列的第七个维护版本；GitHub 上的发布日期为 2026 年 12 月 21 日。发布说明称，该版本修复了 uhttpd Web 服务器中的一个严重漏洞：任何能访问 Web 界面的人无需认证即可以 root 身份执行命令（CVSS 9.8，公告 GHSA-788h-w5m4-j5xv）；同时修复了 dnsmasq、odhcpd、busybox、hostapd、procd 等默认启用组件中的漏洞。项目方强烈建议升级。发布说明指出，默认防火墙会阻止从 WAN 访问 uhttpd，因此攻击者需要能接入 LAN，或接入另一个被允许访问 Web 界面的网络。

在 hostapd / wpa_supplicant 部分，发布说明描述了一个未分配 CVE 的缺陷：在接入点模式下，任何人都可以经由同一设备另一射频上的网络使已连接的终端断开，即使启用了管理帧保护（PMF / 802.11w）也是如此。说明称，OpenWrt 此前为规避 mt7915 Wi-Fi 芯片的一个问题，回退了上游 hostapd 中一项能防止该行为的改动，而该芯片问题现已在 mt76 中修复。本版本还包含 hostapd 安全公告 2026-2 至 2026-5 的修复，以及一处单字节缓冲区溢出的修复（当 ucode 认证处理程序为按终端 PSK 列表返回 64 字符口令时触发）。

rpcd 与 LuCI 使用的 iwinfo 库在 Wi-Fi 扫描返回 324 个或更多网络时会发生栈缓冲区溢出（评级为中危，CVSS 5.7）。项目公告称，处于无线覆盖范围内的攻击者无需任何凭据，但需要管理员在攻击进行期间发起扫描；对基于 mac80211 的驱动，只有当被扫描的射频未运行接入点时才可触及。公告称在设备上的预期结果是 rpcd 崩溃，且未演示出代码执行。

## Key technical points (EN)
- hostapd advisories carried in: 2026-5 (RADIUS Message-Authenticator length not checked, a crafted RADIUS message could crash hostapd; only with WPA-Enterprise / 802.1X or other RADIUS use); 2026-4 (a mesh peer could cause a heap overflow of up to 239 bytes in wpa_supplicant; only encrypted 802.11s mesh); 2026-3 (a malicious peer could crash wpa_supplicant with a crafted SAE commit message, WPA3 with H2E); 2026-2 (wpa_supplicant could use a cached PMKSA of a different network configuration or AKM).
- The release notes' Wi-Fi section names these four upstream advisories rather than CVE identifiers.
- uhttpd has three published advisories in this release, all reachable without authentication: the root command execution (Critical), a denial of service of LuCI and other script handlers (CVSS 7.5), and a heap over-read (CVSS 3.7).
- Two procd sandbox escapes are fixed. In one (CVSS 6.7), procd passed forged kernel events, which processes with CAP_NET_ADMIN can send, to hotplug handlers running as root; the notes name the jailed dnsmasq and hostapd / wpa_supplicant processes as examples, and the attacker first needs code running in such a process.
- Component updates include Mbed TLS 3.6.8, OpenSSL 3.5.10 and Linux kernel 6.12.122.
- Exploit procedures are not reproduced here.

## Key technical points (ZH)
- 纳入的 hostapd 公告：2026-5（未检查 RADIUS Message-Authenticator 属性长度，构造的 RADIUS 消息可使 hostapd 崩溃；仅与 WPA-Enterprise / 802.1X 或其他 RADIUS 用法相关）；2026-4（mesh 对端可在 wpa_supplicant 中造成最多 239 字节的堆溢出；仅限加密的 802.11s mesh）；2026-3（恶意对端可用构造的 SAE commit 消息使 wpa_supplicant 崩溃，涉及带 H2E 的 WPA3）；2026-2（wpa_supplicant 可能使用另一网络配置或 AKM 的缓存 PMKSA）。
- 发布说明的 Wi-Fi 部分引用的是这四个上游公告编号，而非 CVE 编号。
- 本版本中 uhttpd 有三条已发布公告，均无需认证即可触及：root 命令执行（严重）、LuCI 及其他脚本处理程序的拒绝服务（CVSS 7.5）、堆越界读（CVSS 3.7）。
- 修复了两处 procd 沙箱逃逸。其中一处（CVSS 6.7）是 procd 会把伪造的内核事件（拥有 CAP_NET_ADMIN 的进程即可发送）传给以 root 运行的热插拔处理程序；发布说明以受限（jail）运行的 dnsmasq 和 hostapd / wpa_supplicant 进程为例，且攻击者需先在此类进程中取得代码执行。
- 组件更新包括 Mbed TLS 3.6.8、OpenSSL 3.5.10 和 Linux 内核 6.12.122。
- 此处不复述利用步骤。

## Why it matters / what's new (EN)
This is a vendor-neutral router firmware project shipping fixes for its own integration of hostapd and for its Wi-Fi scan library, not only upstream patches. The KB's 2026-12-24_hostapd-2-12-cve-batch-mlo-ft-owe-proofnet entry covers eight hostapd CVE records published on 14 and 21 December; the 25.12.7 notes do not list those identifiers, so the two should not be read as the same set of fixes. Users of OpenWrt 25.12 are advised by the project to upgrade and install available package updates.

## Why it matters / what's new (ZH)
这是一个厂商中立的路由器固件项目，修复的不仅是上游补丁，还包括它自身集成 hostapd 的方式以及它的 Wi-Fi 扫描库。知识库中的 2026-12-24_hostapd-2-12-cve-batch-mlo-ft-owe-proofnet 条目记录的是 12 月 14 日和 21 日公布的八条 hostapd CVE；25.12.7 的发布说明并未列出这些编号，因此不应将两者视为同一批修复。项目方建议 OpenWrt 25.12 用户升级并安装可用的软件包更新。

## Images
None.
