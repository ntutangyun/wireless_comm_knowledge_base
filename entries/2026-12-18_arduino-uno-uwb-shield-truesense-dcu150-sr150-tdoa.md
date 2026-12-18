---
id: 2026-12-18_arduino-uno-uwb-shield-truesense-dcu150-sr150-tdoa
date_published: 2026-12-17
date_found: 2026-12-18
type: product
technology: uwb
title_en: "Arduino UNO UWB Shield: Truesense DCU150 module (NXP Trimension SR150) adds two-way ranging and four-anchor TDoA to UNO Q"
title_zh: "Arduino UNO UWB Shield：基于 Truesense DCU150 模块（NXP Trimension SR150），为 UNO Q 增加双向测距与四锚点 TDoA 定位"
url: "https://blog.arduino.cc/2026/12/17/the-new-arduino-uno-uwb-shield-turn-location-into-intelligence/"
source_quality: full
topics: [UWB, Arduino, UNO Q, TDoA, two-way ranging, RTLS, NXP Trimension SR150, Truesense, maker hardware]
topic_primary: uwb-ranging
topics_secondary: [uwb-fi-ra]
novelty_score: 2
---

## Summary (EN)
Arduino announced the UNO UWB Shield on its blog on 17 December 2026. The shield plugs into the UNO Q board through the standard UNO headers and adds Ultra-Wideband to it. Arduino states that the hardware is a Truesense DCU150 UWB module based on the NXP Trimension SR150 chip, with three embedded PCB antennas, and that a dedicated plug-and-play library is provided. The post says the shield is available now through the Arduino Store and official distributors; it gives no price.

Two functions are described. Two-Way Ranging (TWR) gives secure point-to-point distance measurement, which Arduino lists for presence detection, authentication, keyless activation and proximity-aware control. Real-Time Location System (RTLS) positioning uses Time Difference of Arrival (TDoA): four UNO Q boards with shields are placed around a space as anchors, tags (Arduino Stella tags, or a compatible UWB-enabled smartphone) send a signal, and the anchors compare arrival times to compute position. Arduino says TDoA is "brand new for UNO Q" and that Truesense's location software tracks each tag in real time.

The post adds that a complete RTLS solution needs the RTLS location engine and software package in addition to boards, shields and tags, and that anchor placement and synchronization must be configured for the test area. Example uses listed by Arduino include a robot that follows a person, hands-free access with application-managed credentials, tracking tools or bikes on a live map, and interactive installations.

## Summary (ZH)
Arduino 于 2026 年 12 月 17 日在其博客发布 UNO UWB Shield。该扩展板通过标准 UNO 排针插到 UNO Q 开发板上，为其增加超宽带能力。Arduino 称硬件为基于 NXP Trimension SR150 芯片的 Truesense DCU150 UWB 模块，带有三个内嵌 PCB 天线，并提供专用的即插即用库。文章称该扩展板现已通过 Arduino Store 和官方分销商销售，未给出价格。

文中介绍两项功能。双向测距（TWR）提供安全的点对点距离测量，Arduino 列出的用途包括存在检测、认证、无钥匙激活和近距离感知控制。实时定位系统（RTLS）定位采用到达时间差（TDoA）：在空间四周放置四块带扩展板的 UNO Q 作为锚点，标签（Arduino Stella 标签，或兼容的支持 UWB 的智能手机）发出信号，锚点比较到达时间以计算位置。Arduino 称 TDoA 对 UNO Q 而言“全新”，并称 Truesense 的定位软件可实时跟踪每个标签。

文章还说明，完整的 RTLS 方案除开发板、扩展板和标签外，还需要 RTLS 定位引擎和软件包，并且需要针对测试区域配置锚点布置与同步。Arduino 列出的示例用途包括跟随人的机器人、结合应用管理的凭证实现免手动开门、在实时地图上跟踪工具或自行车，以及交互式装置。

## Key technical points (EN)
- **Hardware:** Truesense DCU150 UWB module, based on the NXP Trimension SR150, three embedded PCB antennas; mounts on UNO Q through the standard UNO headers (Arduino's statement).
- **Ranging mode:** Two-Way Ranging for point-to-point distance; Arduino describes it as secure.
- **Positioning mode:** TDoA with four shield-equipped UNO Q boards as anchors; tags are Arduino Stella tags or a UWB-enabled smartphone.
- **System dependencies stated by Arduino:** a separate RTLS location engine and software package; anchor placement and synchronization are configured per space.
- **Compute split:** Arduino says UNO Q handles the compute side, from raw distance data to indoor mapping or navigation, on the same board.
- **Availability:** "available now" via the Arduino Store and distributors; no price in the post.

## Key technical points (ZH)
- **硬件：** Truesense DCU150 UWB 模块，基于 NXP Trimension SR150，三个内嵌 PCB 天线；通过标准 UNO 排针安装到 UNO Q（Arduino 的表述）。
- **测距模式：** 双向测距，用于点对点距离；Arduino 称其为安全测距。
- **定位模式：** 以四块带扩展板的 UNO Q 作为锚点的 TDoA；标签为 Arduino Stella 标签或支持 UWB 的智能手机。
- **Arduino 说明的系统依赖：** 需另配 RTLS 定位引擎和软件包；锚点布置与同步需按场地配置。
- **算力分工：** Arduino 称 UNO Q 负责计算部分，可在同一块板上从原始距离数据做到室内建图或导航。
- **供货：** “现已上市”，通过 Arduino Store 和分销商；文中未给价格。

## Why it matters / what's new (EN)
This is a maker-platform UWB add-on built on an NXP Trimension SR150 module, with the infrastructure side (anchors) and the tag side (Stella or a phone) both covered by Arduino-branded or compatible hardware. Earlier maker-tier UWB boards in this KB use Qorvo silicon (Makerfabs, 2026-08-09_makerfabs-matouch-mauwb-positioning-board and 2026-09-03_makerfabs-nrf52840-uwb-dw3000-board; M5Stack, 2026-09-01_m5stack-stamp-uwb-qm33120w-modules); this shield uses NXP Trimension SR150, a chip family the KB has so far recorded in NXP's own RTLS kit (2026-08-15_nxp-omlox-uwb-rtls-starter-kit, SR048). The post is a product announcement: it gives no accuracy, range or latency figures, and the TDoA RTLS depends on a separate location engine that it does not describe.

## Why it matters / what's new (ZH)
这是基于 NXP Trimension SR150 模块的创客平台 UWB 扩展板，基础设施侧（锚点）与标签侧（Stella 或手机）都由 Arduino 品牌或兼容硬件覆盖。本知识库此前的创客级 UWB 板均采用 Qorvo 芯片（Makerfabs：2026-08-09_makerfabs-matouch-mauwb-positioning-board、2026-09-03_makerfabs-nrf52840-uwb-dw3000-board；M5Stack：2026-09-01_m5stack-stamp-uwb-qm33120w-modules）；本扩展板采用 NXP Trimension SR150，该芯片系列此前仅见于 NXP 自家 RTLS 套件（2026-08-15_nxp-omlox-uwb-rtls-starter-kit，SR048）。该文章是产品发布稿：未给出精度、距离或时延数据，TDoA RTLS 依赖一套另行提供的定位引擎，文中也未对其进行描述。

## Images
![Arduino UNO UWB Shield blog post featured image | Arduino UNO UWB Shield 博客特色图](https://blog.arduino.cc/wp-content/uploads/2026/12/Arduino.cc-Blogpost-Featured385x289-8.jpg)
