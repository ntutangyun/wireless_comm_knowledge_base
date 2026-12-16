---
id: 2026-12-16_novelbits-nrf54l15-ai-agent-low-power-ble-sensor-measured
date_published: 2026-12-15
date_found: 2026-12-16
type: tutorial
technology: bluetooth
title_en: "Novel Bits: Checking an AI agent's low-power BLE choices on the nRF54L15 with a sniffer, two phones and a PPK2"
title_zh: "Novel Bits：用嗅探器、两部手机和 PPK2 检验 AI 智能体在 nRF54L15 上的低功耗 BLE 选择"
url: "https://novelbits.io/low-power-bluetooth-le-nrf54l15-ai-agent/"
source_quality: full
topics: [BLE, nRF54L15, connection-interval, peripheral-latency, PPK2, power-measurement, sniffer]
topic_primary: bt-le
topics_secondary: []
novelty_score: 2
---

## Summary (EN)

This Novel Bits post (Mohammad Afaneh, Dec 15, 2026; sponsored by Nordic Semiconductor) tests whether an AI agent given Nordic's tooling makes good low-power choices or only working ones. The author gave Claude Code (version 2.1.340, running Claude Opus 5.5) one short prompt to build a coin-cell temperature-sensor BLE peripheral on the nRF54L15 DK with the nRF Connect SDK v3.4.3 and the Nordic MCP server. The agent had working firmware six minutes after the prompt. The author then checked it with an nRF Sniffer, an iPhone 18 Pro Max (iOS 27.3) and a Pixel 10 (Android 17), and a Power Profiler Kit II (PPK2) at 3.0 V. All runs were done on Dec 13, 2026.

In the agent's own account of its build, it chose six settings itself, copied three (connection interval 1,000 ms requested, peripheral latency 0, supervision timeout 4 s) from a Nordic Academy exercise, and left the rest at SDK or board defaults. It called peripheral latency its weakest choice. On air, neither phone refused the 1-second request: the iPhone set 1,005 ms (and had already moved the link to the 2M PHY), the Pixel set 1,000 ms and stayed on 1M. Raw PPK2 averages for the original firmware were 12.5 to 17.4 uA across windows; the author traced much of this to one-sample range-switching spikes that, by the agent's own measurement, carry 54% of the charge in one capture. With the spikes removed, the author reports 5.83 uA for the original firmware, 5.05 uA for a longer connection interval (about 13% lower) and 4.38 uA for RAM power-down (about 25% lower); the raw averages had suggested the opposite ordering.

## Summary (ZH)

这篇 Novel Bits 博文（Mohammad Afaneh，2026 年 12 月 15 日；由 Nordic Semiconductor 赞助）检验：在获得 Nordic 工具链支持的情况下，AI 智能体做出的是真正的低功耗选择，还是仅仅"能用"的选择。作者给 Claude Code（2.1.340 版，运行 Claude Opus 5.5）一条简短提示，要求用 nRF Connect SDK v3.4.3 和 Nordic MCP 服务器，在 nRF54L15 DK 上构建一个纽扣电池供电的温度传感器 BLE 外设。提示发出六分钟后智能体就产出了可运行的固件。随后作者用 nRF Sniffer、iPhone 18 Pro Max（iOS 27.3）、Pixel 10（Android 17）以及 3.0 V 下的 Power Profiler Kit II（PPK2）进行检验，所有测试均在 2026 年 12 月 13 日完成。

按智能体自己对构建的说明，它自行选择了六项设置，从 Nordic Academy 的一个练习中照搬了三项（请求的连接间隔 1,000 ms、外设延迟 0、监督超时 4 s），其余保持 SDK 或板级默认值；它称外设延迟是最薄弱的选择。空口上，两部手机都没有拒绝 1 秒的请求：iPhone 设置为 1,005 ms（并已把链路切到 2M PHY），Pixel 设置为 1,000 ms 并停留在 1M。原始固件的 PPK2 原始平均电流在各窗口为 12.5 至 17.4 uA；作者将其中很大一部分归因于单采样点的量程切换尖峰，按智能体自己的测量，在一次采集中这些尖峰占 54% 的电荷。去除尖峰后，作者给出原始固件为 5.83 uA，更长连接间隔为 5.05 uA（约低 13%），RAM 断电为 4.38 uA（约低 25%）；原始平均值给出的排序恰好相反。

## Key technical points (EN)

- Setup: nRF54L15 DK (hardware 1.0.0), PPK2 in source-meter mode at 3.0 V, nRF52840 Dongle running nRF Sniffer, nRF Connect SDK v3.4.3, Nordic MCP server and Nordic's ppk2 skill v1.3.2.
- The prompt left out connection interval, peripheral latency, supervision timeout, advertising interval, TX power, Kconfig names and pairing; "runs on a coin cell battery" was the only power hint.
- Agent's settings per its own report: advertising interval 1,000 to 1,200 ms, no advertising timeout, serial and logging off (moved to a separate debug.conf), max one connection, notification every 60 s while subscribed; TX power 0 dBm, 1M PHY and 27-byte packets left at defaults. The post quotes Nordic's Academy as measuring about 150 uA for the serial console on the nRF54L15.
- Link behaviour observed with the sniffer: iPhone first connected at 30 ms and granted 1,005 ms after the DK's request; Pixel first connected at 18.75 ms, made its own update to 48.75 ms, then granted 1,000 ms. Latency 0 and timeout 4 s on both. With latency 0 the DK answers every connection event with an empty packet.
- The agent predicted iPhones would probably refuse an exact 1 s interval, citing a third-party summary of Apple's rules and saying it had not checked Apple's own guidelines; the sniffer showed the iPhone accepted, and the agent later corrected itself.
- Two follow-up changes were built and measured: change 1 requests a 1,875 to 1,890 ms interval (iPhone granted 1,890 ms) with latency 0 and a 6 s timeout; change 2 enables CONFIG_RAM_POWER_DOWN_LIBRARY and calls power_down_unused_ram() at startup (the agent's datasheet estimate: about 1.4 uA lower).
- Raw window averages: original 12.5 to 17.4 uA (3 recordings), change 1 9.3 to 9.8 uA, change 2 8.5 to 18.6 uA. The agent called change 1 "clearly better" and saw no clear effect for change 2.
- Despiked results from the author (original: 8 windows in 3 recordings; each change: 3 windows in 1 recording): raw / spikes removed / between events, original 13.9 / 5.83 / 2.8 uA; change 1 9.6 / 5.05 / 2.8 uA; change 2 12.3 / 4.38 / 1.3 uA. Nordic's Online Power Profiler estimate quoted in the post is 5.3 uA for a 1 s interval at 0 dBm on 2M.
- The author notes the spikes were not checked on a second instrument, and that the numbers compare firmware on one DK and are not battery life.

## Key technical points (ZH)

- 测试环境：nRF54L15 DK（硬件 1.0.0）、3.0 V 源表模式的 PPK2、运行 nRF Sniffer 的 nRF52840 Dongle、nRF Connect SDK v3.4.3、Nordic MCP 服务器以及 Nordic 的 ppk2 技能 v1.3.2。
- 提示中未给出连接间隔、外设延迟、监督超时、广播间隔、发射功率、Kconfig 名称和配对；"纽扣电池供电"是唯一的功耗提示。
- 智能体自述的设置：广播间隔 1,000 至 1,200 ms，无广播超时，串口与日志关闭（移入单独的 debug.conf），最多一个连接，订阅期间每 60 s 发送一次通知；发射功率 0 dBm、1M PHY 与 27 字节数据包保持默认。文中引用 Nordic Academy 的测量称，nRF54L15 上串口控制台约消耗 150 uA。
- 嗅探器观察到的链路行为：iPhone 初始为 30 ms，在 DK 请求后被授予 1,005 ms；Pixel 初始为 18.75 ms，自行更新到 48.75 ms，随后被授予 1,000 ms。两者的延迟均为 0、超时均为 4 s。延迟为 0 时，DK 在每个连接事件都回复一个空包。
- 智能体曾预测 iPhone 很可能拒绝恰好 1 s 的间隔，依据是第三方对苹果规则的总结，并称自己未核对苹果官方指南；嗅探器显示 iPhone 接受了该请求，智能体随后更正了预测。
- 随后构建并测量了两项改动：改动 1 请求 1,875 至 1,890 ms 间隔（iPhone 授予 1,890 ms），延迟 0、超时 6 s；改动 2 启用 CONFIG_RAM_POWER_DOWN_LIBRARY 并在启动时调用 power_down_unused_ram()（智能体按数据手册的估计：约降低 1.4 uA）。
- 原始窗口平均值：原始固件 12.5 至 17.4 uA（3 次记录），改动 1 为 9.3 至 9.8 uA，改动 2 为 8.5 至 18.6 uA。智能体称改动 1"明显更好"，对改动 2 未看到明显效果。
- 作者去除尖峰后的结果（原始固件：3 次记录中的 8 个窗口；每项改动：1 次记录中的 3 个窗口）：原始值 / 去尖峰 / 事件间隔期，原始固件 13.9 / 5.83 / 2.8 uA；改动 1 为 9.6 / 5.05 / 2.8 uA；改动 2 为 12.3 / 4.38 / 1.3 uA。文中引用的 Nordic 在线功耗估算器结果为：1 s 间隔、0 dBm、2M 下 5.3 uA。
- 作者指出未在第二台仪器上核对尖峰，且这些数字仅比较同一块 DK 上的固件，并非电池寿命。

## Why it matters / what's new (EN)

The post gives a bench record of how connection parameters requested by a BLE peripheral turn out on two phones: the peripheral only asks, and the central decides, so the same firmware ended up with different links on the iPhone and the Pixel. It also shows, in the author's measurements, how range-switching artifacts in PPK2 raw averages can reverse the apparent ranking of two firmware changes, and that sleep-current savings show up in the between-events current. It complements the KB's earlier Novel Bits measurement posts (2026-08-15_novelbits-ble-advertising-energy-four-decisions, 2026-09-11_novelbits-ble-advertising-interval-vs-period). Caveats: sponsored by Nordic, one board, one agent configuration, single recordings for each change.

## Why it matters / what's new (ZH)

这篇文章记录了 BLE 外设所请求的连接参数在两部手机上的实际结果：外设只能发出请求，由中心设备决定，因此同一固件在 iPhone 和 Pixel 上得到了不同的链路。文中还依据作者的测量表明，PPK2 原始平均值中的量程切换伪影可能颠倒两项固件改动的表观排序，而睡眠电流的节省体现在事件间隔期的电流中。本条补充了知识库中此前的 Novel Bits 测量类文章（2026-08-15_novelbits-ble-advertising-energy-four-decisions、2026-09-11_novelbits-ble-advertising-interval-vs-period）。注意事项：由 Nordic 赞助，仅一块开发板、一种智能体配置，每项改动只有单次记录。

## Images

![iPhone connection update captured by the nRF Sniffer in Wireshark (1,005 ms interval, latency 0, 4 s timeout) | nRF Sniffer 在 Wireshark 中捕获的 iPhone 连接更新（间隔 1,005 ms，延迟 0，超时 4 s）](https://storage.ghost.io/c/86/70/8670d5a8-12b7-448c-b3db-a85bc1fcdea7/content/images/2026/12/sniffer-iphone-1005ms.png)
![Raw versus despiked average current for the original firmware and the two changes | 原始固件与两项改动的原始与去尖峰平均电流对比](https://storage.ghost.io/c/86/70/8670d5a8-12b7-448c-b3db-a85bc1fcdea7/content/images/2026/12/raw-vs-despiked-averages-1.png)
