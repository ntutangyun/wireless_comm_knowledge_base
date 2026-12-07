---
id: 2026-12-07_hn-open-source-firmware-mediatek-mt7601u-usb-wifi
date_published: 2026-12-06
date_found: 2026-12-07
type: community-signal
technology: wifi
title_en: "Open-source RAM firmware for the MediaTek MT7601U USB 802.11n adapter appears on GitHub and Hacker News"
title_zh: "联发科 MT7601U USB 802.11n 网卡的开源 RAM 固件出现在 GitHub 与 Hacker News"
url: "https://news.ycombinator.com/item?id=50788025"
source_quality: full
topics: [open-source firmware, MT7601U, MediaTek, USB Wi-Fi adapter, mt7601u Linux driver, NDS32, Wake on WLAN, 802.11n]
topic_primary: security-privacy
topics_secondary: []
novelty_score: 2
---

## Summary (EN)

On 2026-12-06 a GitHub user published "open-mt7601u-fw", an open-source RAM firmware for MediaTek MT7601U USB 802.11n adapters, and posted it to Hacker News ("Open source firmware for MediaTek MT7601U USB WiFi cards", 112 points, 31 comments when read). The README says the firmware handles device startup, USB and DMA, eFuse reads and radio calibration, and is meant for station operation with Linux's in-tree mt7601u driver, which keeps association, key installation, channel selection and rate control. It targets the NDS32 N9 instruction set and is built with a nds32be-elf cross toolchain (GCC 16.2.1 and binutils 2.47 are named). The repository had 6 commits on main and is licensed GPL-2.0 with an exceptions file for embedding the firmware interfaces in non-GPL drivers.

The README lists as working: station operation with the in-tree driver; in-firmware WPA/RSN group rekey during Wake on WLAN (EAPOL group messages 1 and 2, using HMAC-MD5/SHA1, AES key unwrap and RC4); Wake on WLAN for a magic packet while associated, using a companion Linux driver; a single 2.4 GHz AP interface via a companion Linux AP patch; and LED control. WEP40, WEP104 and TKIP/MIC are described as having Linux hardware-key paths that still await end-to-end validation. The build produces two images (32,808 bytes with LTO, 35,360 bytes without, against 52,968 bytes for the previous layout). The author posted a sibling project for Realtek RTL8811CU/RTL8821CU adapters the same day (2 points, no comments when read); that repository was not read.

In the HN thread, commenters asked whether the firmware came from MediaTek or was reverse-engineered; the author replied that it was reverse engineered from several known MT7601U firmware sources (linux-firmware, an IMILAB camera and DVB-T2 set-top-box images) and, in another comment, that it "was made with AI mostly". Other comments debated whether AI-assisted reverse engineering will push vendors toward signed firmware, and discussed a Wake-on-WLAN "knock" idea and raw-packet uses.

## Summary (ZH)

2026-12-06，一位 GitHub 用户发布了“open-mt7601u-fw”，这是面向联发科 MT7601U USB 802.11n 网卡的开源 RAM 固件，并发布到 Hacker News（标题“Open source firmware for MediaTek MT7601U USB WiFi cards”，阅读时 112 分、31 条评论）。README 称该固件负责设备启动、USB 与 DMA、eFuse 读取和射频校准，面向与 Linux 内核自带 mt7601u 驱动配合的站点（STA）模式，关联、密钥安装、信道选择和速率控制仍由驱动完成。固件面向 NDS32 N9 指令集，使用 nds32be-elf 交叉工具链构建（文中提到 GCC 16.2.1 与 binutils 2.47）。仓库主分支有 6 次提交，采用 GPL-2.0 许可，并附带允许在非 GPL 驱动中嵌入固件接口的例外条款。

README 列出的已可用功能包括：与内核自带驱动配合的 STA 模式；Wake on WLAN 期间固件内的 WPA/RSN 组密钥更新（EAPOL 组消息 1 和 2，使用 HMAC-MD5/SHA1、AES 密钥解封装和 RC4）；已关联状态下通过配套 Linux 驱动实现的魔术包 Wake on WLAN；通过配套 Linux AP 补丁实现的单个 2.4 GHz AP 接口；以及 LED 控制。WEP40、WEP104 和 TKIP/MIC 被描述为已有 Linux 硬件密钥路径，但尚待端到端验证。构建产物为两个镜像（启用 LTO 为 32,808 字节，不启用为 35,360 字节，此前布局为 52,968 字节）。作者同日还发布了面向 Realtek RTL8811CU/RTL8821CU 网卡的同类项目（阅读时 2 分、无评论）；该仓库未阅读。

在 HN 讨论中，评论者询问固件来自联发科还是逆向所得；作者回复称固件是依据多个已知的 MT7601U 固件来源（linux-firmware、IMILAB 摄像头和 DVB-T2 机顶盒镜像）逆向所得，并在另一条评论中说明该项目“主要用 AI 完成”。其他评论讨论了 AI 辅助逆向是否会促使厂商转向签名固件，以及 Wake-on-WLAN“敲门”思路和原始数据包用途。

## Key technical points (EN)

- Target: MediaTek MT7601U USB 802.11n; firmware runs on an NDS32 N9 core; companion patches and drivers are needed for AP mode, Wake on WLAN and LED brightness.
- Division of labour (README): firmware does startup, USB/DMA, eFuse and calibration; Linux mt7601u does association, keys, channel and rate control.
- In-firmware group rekey during Wake on WLAN (EAPOL group messages 1/2).
- WEP40/WEP104/TKIP-MIC not yet validated end to end (per README); exact-image test status is in a separate document not read here.
- Provenance is community-described: reverse engineered from known firmware images and made mostly with AI, both per the author's HN comments; the README read here does not mention AI.

## Key technical points (ZH)

- 目标：联发科 MT7601U USB 802.11n；固件运行于 NDS32 N9 内核；AP 模式、Wake on WLAN 和 LED 亮度需要配套补丁或驱动。
- 分工（README）：固件负责启动、USB/DMA、eFuse 与校准；Linux mt7601u 驱动负责关联、密钥、信道和速率控制。
- Wake on WLAN 期间固件内完成组密钥更新（EAPOL 组消息 1/2）。
- WEP40/WEP104/TKIP-MIC 尚未端到端验证（据 README）；具体镜像的测试状态在另一份文档中，此处未阅读。
- 来源说明属社区描述：作者在 HN 评论中称固件由已知固件镜像逆向所得，且主要用 AI 完成；所读 README 未提及 AI。

## Why it matters / what's new (EN)

The project replaces the firmware image that Linux's mt7601u driver uploads to the adapter's RAM with one built from source. This is a community project on a 802.11n adapter, with no independent validation of the author's claims and no performance data in what was read, so it should be read as an early signal. It was found through Hacker News.

## Why it matters / what's new (ZH)

该项目用由源码构建的镜像替换 Linux mt7601u 驱动上传到网卡 RAM 的固件镜像。这是一个面向 802.11n 网卡的社区项目，作者的说法未经独立验证，所读内容中也没有性能数据，应视为早期信号。本条来自 Hacker News。
