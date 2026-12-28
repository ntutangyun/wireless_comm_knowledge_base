---
id: 2026-12-28_nomodem-esp32-s3-wifi-radio-lte-software-modem
date_published: 2026-12-21
date_found: 2026-12-28
type: industry-news
technology: cellular
title_en: "NoModem: open-source software runs an LTE device stack on the ESP32-S3's Wi-Fi radio, tested by its author in a shielded lab"
title_zh: "NoModem：开源软件在 ESP32-S3 的 Wi-Fi 射频上运行 LTE 终端协议栈，作者在屏蔽实验室中测试"
url: "https://www.rtl-sdr.com/nomodem-running-a-full-lte-stack-on-an-esp32-s3s-wi-fi-radio-with-no-modem-chip-or-sim-card/"
source_quality: full
topics: [LTE, 5G-NR, SDR, ESP32, SoftSIM, open-source, IoT]
topic_primary: 4g-lte
topics_secondary: [5g-nr, redcap-iot]
novelty_score: 4
cover: "https://raw.githubusercontent.com/jonathanmuller/NoModem/main/docs/img/s3-board.jpg"
cover_kind: figure
---

## Summary (EN)

RTL-SDR.com reported on 21 December 2026 on NoModem, an open-source project by Jonathan Muller that turns the ESP32-S3, a microcontroller with a Wi-Fi radio, into an LTE cellular device with a SoftSIM and no modem chip. According to the article, the project builds on ESPARGOS's esp-sdr, which captures raw I/Q samples, and adds the transmit half: LTE uplink I/Q samples are computed on the chip and played out of the Wi-Fi transmitter through its 40 MS/s DAC. A complete LTE stack from PHY to NAS, with Milenage SIM authentication, runs on top, so the chip can sign in to an LTE network, get an IP address and send UDP and TCP data.

The article states the limits at the time of writing: connections work on 10 MHz cells, 20 MHz support is experimental, links end after about one minute or 20 uplink packets before the library reconnects, and the uplink takes 0.4 to 2 seconds per small packet. Muller built and tested it in a shielded academic lab, with the board cabled to a test cell connected to an operator's core network, and never on a public LTE tower. Transmitting on licensed LTE frequencies without the operator's permission is illegal almost everywhere; transmission is off by default, and the default firmware is a receive-only cell scanner.

The project README, read on 28 December, goes further than the article: it lists a lab 20 MHz LTE base station on which the example passed all steps in 10 of 10 runs, with links still ending now and then over longer periods (90% of 299 name lookups answered), and a 4G and 5G "cell" side. The 5G device side is marked partial: on two tries a lab network refused the card before the SIM check. The author describes the software as made for small data (a few kilobytes per second), not radio-certified, and no substitute for a certified modem in a product sold today. These are the author's own results; no independent verification was found.

## Summary (ZH)

RTL-SDR.com 于 2026 年 12 月 21 日报道了 Jonathan Muller 的开源项目 NoModem：它把带 Wi-Fi 射频的微控制器 ESP32-S3 变成一个使用 SoftSIM、无需调制解调器芯片的 LTE 蜂窝终端。据该文介绍，项目基于 ESPARGOS 的 esp-sdr（用于采集原始 I/Q 样点），并补上了发射部分：LTE 上行 I/Q 样点在芯片上计算，经 Wi-Fi 发射机的 40 MS/s DAC 播放出去。其上运行从 PHY 到 NAS 的完整 LTE 协议栈（含 Milenage SIM 鉴权），因此芯片可以登录 LTE 网络、获取 IP 地址并收发 UDP 和 TCP 数据。

该文列出了撰写时的局限：可在 10 MHz 小区上连接，20 MHz 支持仍属实验性；链路约一分钟或 20 个上行包后中断，随后库会自动重连；每个小包的上行耗时 0.4 至 2 秒。Muller 在屏蔽的学术实验室中开发和测试，开发板通过线缆连接到接入某运营商核心网的测试小区，从未接入公网 LTE 基站。未经运营商许可在授权 LTE 频段上发射几乎在所有地方都是违法的；发射功能默认关闭，默认固件是只接收的小区扫描器。

12 月 28 日读到的项目 README 比该文走得更远：它列出在实验室 20 MHz LTE 基站上示例程序 10 次运行全部通过各步骤，但更长时间运行时链路仍时有中断（299 次域名查询中 90% 得到应答），并且还提供 4G 与 5G 的“小区”侧。5G 终端侧标记为部分可用：两次尝试中实验室网络都在 SIM 校验之前拒绝了其卡。作者称该软件面向小数据量（每秒几 KB）、没有无线电认证，不能替代今天在售产品中的认证模组。以上均为作者自报结果，未找到独立验证。

## Key technical points (EN)

- Hardware: any ESP32-S3 should do, per the README; no modem chip and no physical SIM (the SIM profile is a file).
- Radio: the Wi-Fi radio is used as a software-defined radio (esp-sdr for receive; transmit added by the project, 40 MS/s DAC).
- Stack: PHY up to NAS with Milenage authentication; parts come from srsRAN 4G (per the README).
- Timing: the README notes that an answer to a cell must leave exactly 4 ms later.
- Frequency range stated in the README: about 1840 to 2780 MHz.
- Licence: AGPL-3.0.
- Scope of testing: shielded lab and cabled test equipment only; transmission off by default.

## Key technical points (ZH)

- 硬件：据 README，任意 ESP32-S3 应均可使用；无调制解调器芯片、无实体 SIM（SIM 配置是一个文件）。
- 射频：把 Wi-Fi 射频当作软件无线电使用（接收用 esp-sdr；发射由本项目补充，40 MS/s DAC）。
- 协议栈：PHY 至 NAS，含 Milenage 鉴权；部分代码来自 srsRAN 4G（据 README）。
- 时序：README 指出对小区的应答必须恰好在 4 ms 后发出。
- README 给出的频率范围：约 1840 至 2780 MHz。
- 许可证：AGPL-3.0。
- 测试范围：仅屏蔽实验室与线缆连接的测试设备；发射默认关闭。

## Why it matters / what's new (EN)

The result shows, at the author's lab scale, that a low-cost Wi-Fi microcontroller can carry cellular device-side signal processing and protocols entirely in software. It is a demonstration with stated stability, rate and certification limits, not a deployable cellular module, and use on air requires a licence or a shielded setup. The claims come from the author and one trade write-up.

## Why it matters / what's new (ZH)

该结果在作者的实验室规模上表明，一颗低成本 Wi-Fi 微控制器可以完全用软件承担蜂窝终端侧的信号处理与协议。它是一个在稳定性、速率和认证方面都有明确局限的演示，而非可部署的蜂窝模组；空口使用需要许可或屏蔽环境。相关说法来自作者本人和一篇行业媒体报道。

## Images
![ESP32-S3 development board built by the NoModem author | NoModem 作者自制的 ESP32-S3 开发板](https://raw.githubusercontent.com/jonathanmuller/NoModem/main/docs/img/s3-board.jpg)
![ESP32-S3-DevKitC-1 development board | ESP32-S3-DevKitC-1 开发板](https://raw.githubusercontent.com/jonathanmuller/NoModem/main/docs/img/devkitc-1.jpg)
