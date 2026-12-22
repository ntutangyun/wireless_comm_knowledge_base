---
id: 2026-12-22_nordic-nrf2240-rf-fem-plus20dbm-nrf54l
date_published: 2026-12-21
date_found: 2026-12-22
type: industry-news
technology: bluetooth
title_en: "Nordic nRF2240 RF front-end module: up to +21 dBm TX, no LNA, I2C-compatible TWI control with 5 GPIOs, for nRF54L Series"
title_zh: "Nordic nRF2240 射频前端模块：发射功率最高 +21 dBm，无 LNA，I2C 兼容 TWI 控制仅需 5 个 GPIO，适配 nRF54L 系列"
url: "https://devzone.nordicsemi.com/nordic/nordic-blog/b/blog/posts/new-rf-fem-the-simplest-way-to-add-20-dbm-to-your-nrf54l-series-design"
source_quality: full
topics: [BLE, RF-front-end, FEM, nRF54L, output-power, range]
topic_primary: bt-le
topics_secondary: []
novelty_score: 2
---

## Summary (EN)

A Nordic DevZone blog post by Robin M Saltnes (21 December 2026) introduces the nRF2240 RF front-end module (FEM), which sits alongside the nRF21540 launched in 2022. It is aimed at adding transmit power to nRF54L Series designs; the post's own example devicetree sets +20 dBm.

Per the post: TX output is up to +21 dBm, with direct power control (the application sets the output power and the FEM applies the correct gain automatically); a second level (+10 dBm in the example) is selectable via the PWRMD pin, and both levels can be set from +7 dBm to +21 dBm in 1 dB steps. Unlike the nRF21540, the nRF2240 has no low-noise amplifier; RX uses a bypass path with a typical insertion loss of 1.4 dB. At +20 dBm it draws 102 mA typical (VDD = VDDPALDO = 3.0 V), and nRF54L15 plus nRF2240 together are stated as "less than 110 mA" at +20 dBm and 3 V. BYPASS state is 92 uA and STANDBY is 405 nA with register settings retained. The post says it knows of no integrated-PA SoC with the same features that uses less than 130 mA at this power.

Control moves from SPI (nRF21540) to an I2C-compatible Two-Wire Interface; a full-featured implementation uses 5 GPIOs, down from 9 on the nRF21540. All nRF54L Series SoCs work out of the box; nRF52833, nRF52840 and nRF5340 are also supported in nRF Connect SDK with additional devicetree configuration. Support is in nRF Connect SDK v2.9.0 and later, including LTS v3.4.0. An nRF2240 Expansion Board plugs into any nRF54L Series development kit; distributor stock pages exist for the FEM and the board. Range benefit is described qualitatively only (smart home, industrial and commercial building use cases), with no numeric range figures.

## Summary (ZH)

Nordic DevZone 博客文章（作者 Robin M Saltnes，2026 年 12 月 21 日）介绍了 nRF2240 射频前端模块（FEM），与 2022 年推出的 nRF21540 并列。其目标是为 nRF54L 系列设计增加发射功率；文章示例设备树将功率设为 +20 dBm。

据文章：发射输出最高 +21 dBm，采用直接功率控制（应用设定输出功率，FEM 自动施加相应增益）；可通过 PWRMD 引脚选择第二档功率（示例中为 +10 dBm），两档均可在 +7 至 +21 dBm 之间以 1 dB 步进设置。与 nRF21540 不同，nRF2240 不含低噪声放大器；接收路径使用旁路，典型插入损耗 1.4 dB。+20 dBm 时典型电流 102 mA（VDD = VDDPALDO = 3.0 V），nRF54L15 与 nRF2240 合计在 +20 dBm、3 V 下标称“小于 110 mA”。BYPASS 状态 92 uA，STANDBY 状态 405 nA 且保留寄存器设置。文章称，据其所知，具备同等功能的集成 PA 的 SoC 在该功率下电流均不低于 130 mA。

控制接口由 nRF21540 的 SPI 改为 I2C 兼容的两线接口（TWI）；完整实现使用 5 个 GPIO，nRF21540 为 9 个。所有 nRF54L 系列 SoC 开箱即用；nRF52833、nRF52840 与 nRF5340 在 nRF Connect SDK 中经额外设备树配置也受支持。支持自 nRF Connect SDK v2.9.0 起，含 LTS v3.4.0。nRF2240 扩展板可插入任意 nRF54L 系列开发套件；FEM 与扩展板均已有经销商库存页面。文章仅定性描述射频覆盖增益（智能家居、工业与商业楼宇场景），未给出数值化距离。

## Key technical points (EN)

- **TX power**: up to +21 dBm; example +20 dBm; second level via PWRMD; both settable +7 to +21 dBm in 1 dB steps.
- **Gain control**: direct power control; the FEM applies the correct gain automatically (gain figure not stated).
- **RX**: no LNA (unlike nRF21540); bypass path, typical insertion loss 1.4 dB; no noise figure given.
- **Current**: 102 mA typical at +20 dBm (3.0 V); nRF54L15 + nRF2240 "less than 110 mA" at +20 dBm, 3 V; BYPASS 92 uA; STANDBY 405 nA.
- **Interface**: I2C-compatible TWI instead of SPI; devicetree pins cs-gpios, md-gpios, pwrmd-gpios, twi-if; 5 GPIOs vs 9 on nRF21540.
- **Software/SoCs**: nRF Connect SDK v2.9.0+ (incl. LTS v3.4.0); all nRF54L out of the box; nRF52833/nRF52840/nRF5340 with extra devicetree configuration.
- **Protocols**: Nordic states it supports Bluetooth LE, Matter, Thread and Zigbee.

## Key technical points (ZH)

- **发射功率**：最高 +21 dBm；示例 +20 dBm；第二档由 PWRMD 选择；两档均可在 +7 至 +21 dBm 以 1 dB 步进设置。
- **增益控制**：直接功率控制，FEM 自动施加相应增益（未给出增益数值）。
- **接收**：无 LNA（不同于 nRF21540）；旁路路径，典型插入损耗 1.4 dB；未给出噪声系数。
- **电流**：+20 dBm（3.0 V）典型 102 mA；nRF54L15 + nRF2240 在 +20 dBm、3 V 下“小于 110 mA”；BYPASS 92 uA；STANDBY 405 nA。
- **接口**：I2C 兼容 TWI 取代 SPI；设备树引脚 cs-gpios、md-gpios、pwrmd-gpios、twi-if；5 个 GPIO，nRF21540 为 9 个。
- **软件/SoC**：nRF Connect SDK v2.9.0 及以上（含 LTS v3.4.0）；所有 nRF54L 开箱即用；nRF52833/nRF52840/nRF5340 需额外设备树配置。
- **协议**：Nordic 称其支持 Bluetooth LE、Matter、Thread 与 Zigbee。

## Why it matters / what's new (EN)

This is a vendor product post, so figures are Nordic's own claims and are not independently measured. Unlike the nRF21540, the nRF2240 has no receive LNA, which Nordic says does not help where RF noise is the limiting factor, and is controlled over a 5-GPIO TWI instead of SPI; Nordic states a combined nRF54L15 + nRF2240 draw under 110 mA at +20 dBm. No numeric range gain is given, so link-budget benefit must be assessed per design.

## Why it matters / what's new (ZH)

这是一篇厂商产品文章，数据均为 Nordic 自述，并非独立实测。对 BLE 设计而言，与 nRF21540 不同，nRF2240 不含接收 LNA（Nordic 称在 RF 噪声为限制因素的环境中 LNA 并无帮助），并以 5 GPIO 的 TWI 取代 SPI 控制；Nordic 标称 nRF54L15 + nRF2240 在 +20 dBm 下合计电流低于 110 mA。文章未给出数值化距离增益，链路预算收益需按具体设计评估。

## Images

None.
