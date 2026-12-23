---
id: 2026-12-21_openwrt-brcmax-reverse-engineered-softmac-driver-bcm47622-rfc
date_published: 2026-12-14
date_found: 2026-12-21
type: community-signal
technology: wifi
title_en: "BRCMAX: a reverse-engineered Linux SoftMAC driver for the 802.11ax D11 cores of Broadcom's BCM47622 family, posted as an RFC"
title_zh: "BRCMAX：面向博通 BCM47622 系列 802.11ax D11 核心的逆向工程 Linux SoftMAC 驱动，以 RFC 形式发布"
url: "https://fosswire.org/news/brcmax-reverse-engineered-softmac-driver-targets-broadcom-bc"
source_quality: snippet_only
topics: [802.11ax, Linux, mac80211, SoftMAC, OpenWrt, Broadcom, BCM47622, open-source driver]
topic_primary: wifi7-deployment
topics_secondary: []
novelty_score: 3
cover: "https://fosswire.org/og/brcmax-reverse-engineered-softmac-driver-targets-broadcom-bc.png"
cover_kind: share
---

## Summary (EN)

An OpenWrt forum thread opened on 2026-12-20, "Netgear RAX10 Support (New BRCMAX driver for BCM47622 family!)", pointed to a new open-source Linux driver called BRCMAX. Phoronix reported the driver (Michael Larabel, "BRCMAX Linux Driver Posted For Reverse-Engineered Broadcom BCM47622 802.11ax MAC"). Its excerpt, as syndicated by LXer on 2026-12-15, says the driver was posted to the kernel mailing list "this weekend" and describes BRCMAX as "a SoftMAC driver for supporting the 802.11ax D11 cores of the Broadcom BCM47622 chipsets". The Phoronix article itself and the mailing-list posting could not be read for this entry. The details below come from a FOSSWire brief (written by FOSSWire's AI editor from the Phoronix report, dated 2026-12-14) and are attributed to that report.

According to that brief, the driver was posted as a request for comments (RFC); developer Wadim Mueller built and tested it on an ASUS RT-AX56U (a BCM6755 variant) running OpenWrt. It was written by reverse engineering Broadcom's closed-source `wl.ko` vendor module, using disassembly and register dumps taken from the running vendor driver on the same board; the report says no vendor source code was used. The report says these parts have no firmware CPU, so the host runs the MAC, as the existing `brcmsmac` driver does.

The report describes the hardware as two D11 slices (core revision 130) on an embedded bcma bus: slice 0 is a 2x2 2.4 GHz core and slice 1 a 2x2 5 GHz core, both with ACPHY revision 51 and a 20704 radio, each fixed to one band. Listed as working: AP mode with hardware beacons, station mode (one interface per slice), HT/VHT/HE-SU rates with minstrel_ht, 80 MHz on 5 GHz, A-MPDU TX, RX block ack, one TX FIFO per access category, hardware CCMP keys, multicast after the DTIM beacon, in-band channel changes, hardware TX power control through the mac80211 power limit, and monitor mode with per-frame signal. Listed as not done: HE and power save as a station, MU-MIMO, OFDMA, beamforming, radar detection, and scanning of the other band. The driver is an RFC and has not been merged.

## Summary (ZH)

OpenWrt 论坛 2026-12-20 新开的一个帖子 "Netgear RAX10 Support (New BRCMAX driver for BCM47622 family!)" 指向一个名为 BRCMAX 的新开源 Linux 驱动。Phoronix 报道了该驱动（Michael Larabel，"BRCMAX Linux Driver Posted For Reverse-Engineered Broadcom BCM47622 802.11ax MAC"）。LXer 于 2026-12-15 转载的摘要称，该驱动于"本周末"发布到内核邮件列表，并将 BRCMAX 描述为"用于支持博通 BCM47622 芯片组 802.11ax D11 核心的 SoftMAC 驱动"。本条未能读到 Phoronix 原文及邮件列表中的帖子本身；以下细节来自 FOSSWire 的简讯（由其 AI 编辑据 Phoronix 报道撰写，日期 2026-12-14），均归属于该报道。

据该简讯，驱动以 RFC（征求意见稿）形式发布；开发者 Wadim Mueller 在运行 OpenWrt 的 ASUS RT-AX56U（BCM6755 型号）上构建并测试了该驱动。驱动通过逆向博通闭源的 `wl.ko` 厂商模块编写，所用方法是反汇编以及在同一块板子上从正在运行的厂商驱动中抓取寄存器转储；报道称未使用任何厂商源代码。报道称这些芯片没有固件 CPU，因此 MAC 由主机运行，与现有的 `brcmsmac` 驱动方式相同。

报道描述的硬件为嵌入式 bcma 总线上的两个 D11 切片（核心版本 130）：切片 0 为 2x2 2.4 GHz 核心，切片 1 为 2x2 5 GHz 核心，二者均为 ACPHY 版本 51、20704 射频，且每个切片固定在一个频段。列为已可用的功能：带硬件信标的 AP 模式、STA 模式（每个切片一个接口）、配合 minstrel_ht 的 HT/VHT/HE-SU 速率、5 GHz 上的 80 MHz、A-MPDU 发送、接收块确认、每个接入类别一个发送 FIFO、硬件 CCMP 密钥、DTIM 信标后的组播、带内信道切换、通过 mac80211 功率上限实现的硬件发射功率控制，以及带逐帧信号强度的监听模式。列为尚未实现的功能：作为 STA 时的 HE 和省电、MU-MIMO、OFDMA、波束成形、雷达检测，以及扫描另一个频段。该驱动目前是 RFC，尚未合入。

## Key technical points (EN)

- What: BRCMAX, an open-source Linux SoftMAC driver for the 802.11ax D11 cores of Broadcom's BCM47622 family, posted to the kernel mailing list as an RFC (per Phoronix's report); not merged.
- Method (per the report): reverse engineering of the vendor `wl.ko` module through disassembly and register dumps of the running vendor driver; no vendor source used.
- Architecture (per the report): no firmware CPU, so the host runs the MAC, as `brcmsmac` does.
- Hardware (per the report): two D11 rev-130 slices on bcma, 2x2 2.4 GHz and 2x2 5 GHz, ACPHY rev 51 with a 20704 radio, one band per slice. Test board: ASUS RT-AX56U (BCM6755 variant) on OpenWrt.
- Working: AP mode with hardware beacons, station mode, HT/VHT/HE-SU rates with minstrel_ht, 80 MHz on 5 GHz, A-MPDU TX, RX block ack, per-AC TX FIFOs, hardware CCMP, multicast after DTIM, in-band channel change, hardware TX power control, monitor mode with per-frame signal.
- Not done: HE and power save as a station, MU-MIMO, OFDMA, beamforming, radar detection, scanning of the other band.

## Key technical points (ZH)

- 内容：BRCMAX，一个面向博通 BCM47622 系列 802.11ax D11 核心的开源 Linux SoftMAC 驱动，据 Phoronix 报道以 RFC 形式发布到内核邮件列表；尚未合入。
- 方法（据报道）：通过反汇编和对运行中厂商驱动抓取寄存器转储，逆向厂商 `wl.ko` 模块；未使用厂商源代码。
- 架构（据报道）：芯片没有固件 CPU，MAC 由主机运行，与 `brcmsmac` 相同。
- 硬件（据报道）：bcma 总线上两个 D11 rev-130 切片，2x2 2.4 GHz 与 2x2 5 GHz，ACPHY rev 51、20704 射频，每切片固定一个频段。测试板：运行 OpenWrt 的 ASUS RT-AX56U（BCM6755 型号）。
- 已可用：带硬件信标的 AP 模式、STA 模式、配合 minstrel_ht 的 HT/VHT/HE-SU 速率、5 GHz 80 MHz、A-MPDU 发送、接收块确认、每接入类别发送 FIFO、硬件 CCMP、DTIM 后组播、带内信道切换、硬件发射功率控制、带逐帧信号的监听模式。
- 尚未实现：作为 STA 时的 HE 与省电、MU-MIMO、OFDMA、波束成形、雷达检测、扫描另一个频段。

## Why it matters / what's new (EN)

The OpenWrt thread that surfaced this driver is titled as a support request for the Netgear RAX10, and names the BCM47622 family as the driver's target. In this KB, earlier items on open Linux Wi-Fi drivers and firmware include the ath12k Wi-Fi 8 bring-up series (2026-11-19_lkml-ath12k-qcn9575-wifi8-bringup-series) and open-source RAM firmware for the MediaTek MT7601U USB adapter (2026-12-07_hn-open-source-firmware-mediatek-mt7601u-usb-wifi); BRCMAX is the first entry in this KB's coverage about an open driver for Broadcom 802.11ax router silicon. The feature list above is the report's own; it is an initial RFC, so the list describes the posting, not a released driver. Watch for the mailing-list review and any later revision of the series.

## Why it matters / what's new (ZH)

发现这一驱动的 OpenWrt 帖子标题是为 Netgear RAX10 请求支持，并指出驱动面向 BCM47622 系列。本知识库此前关于开源 Linux Wi-Fi 驱动与固件的条目包括 ath12k 的 Wi-Fi 8 启动补丁系列（2026-11-19_lkml-ath12k-qcn9575-wifi8-bringup-series）和联发科 MT7601U USB 网卡的开源 RAM 固件（2026-12-07_hn-open-source-firmware-mediatek-mt7601u-usb-wifi）；BRCMAX 是本知识库覆盖范围内首个关于博通 802.11ax 路由器芯片开源驱动的条目。上述功能列表来自报道本身；这是首版 RFC，因此列表描述的是这次提交，而非已发布的驱动。值得关注邮件列表上的评审以及该系列的后续版本。

## Images

None.
