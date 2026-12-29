---
id: 2026-12-29_40c3-esp32-c3-wifi-packet-timestamping-ranging
date_published: 2026-12-27
date_found: 2026-12-29
type: industry-news
technology: wifi
title_en: "40C3 talk: exposing the ESP32-C3's undocumented Wi-Fi packet timestamping for custom time-of-flight ranging"
title_zh: "40C3 演讲：开放 ESP32-C3 中未公开的 Wi-Fi 分组时间戳功能，用于自定义飞行时间测距"
url: "https://media.ccc.de/v/40c3-2680-how-we-liberated-wifi-based-distance-measurement-on-proprietary-hardware-esp32-c3"
source_quality: full
topics: [FTM, 802.11mc, ESP32-C3, time-of-flight, distance-bounding, reverse engineering, open-source]
topic_primary: ftm-ranging
topics_secondary: [security-privacy]
novelty_score: 4
cover: "https://static.media.ccc.de/media/congress/2026/2680-bd766428-0b8b-542d-a581-7989e93b14f9_preview.jpg"
cover_kind: share
---

## Summary (EN)
In a talk at 40C3 on 27 December 2026, Daniel v. Kirschten and maxdos say the ESP32-C3 has an undocumented hardware feature that timestamps outgoing and incoming Wi-Fi packets with an accuracy of about 1.5 nanoseconds. According to the talk abstract, Espressif's official library uses it only internally to implement Wi-Fi Fine Timing Measurement (FTM, IEEE 802.11mc) and does not expose it to application developers. Because they find FTM inflexible and limited, the speakers built a third-party library that exposes the timestamps, plus a proof-of-concept protocol that they say improves on FTM in flexibility, security and precision.

The related paper, "Timestamps Unchained" (Maximilian von Tschirschnitz, Daniel von Kirschten, Viktor Boskovski, Simon Neuenhausen and Jens Grossklags; TU Munich and RWTH Aachen; ACM WiSec 2026), reports from reverse engineering that the chip generates timestamps for ordinary OFDM frames, including frames addressed to other devices, not only for FTM exchanges. The library hooks internal transmit and receive paths and passes each frame and its timestamp to application callbacks.

The authors' proof of concept, the Authenticated Presence Protocol, has two devices that share an AES key broadcast AES-GCM-protected timestamps every 100 ms and apply double-sided two-way ranging. In line-of-sight tests with two XIAO ESP32-C3 boards, a 10 m threshold and test distances from 9 to 11 m, every distance below 9.5 m was accepted and every distance above 10.5 m rejected. The boards were not calibrated, so the authors note the values correlate with but are not absolute distances, and they suggest a 2 m safety margin on the configured threshold.

## Summary (ZH)
2026 年 12 月 27 日，Daniel v. Kirschten 与 maxdos 在 40C3 演讲中称，ESP32-C3 有一项未公开的硬件功能，可对收发的 Wi-Fi 分组打时间戳，精度约 1.5 纳秒。演讲摘要称，乐鑫官方库只在内部用它实现 Wi-Fi 精细时间测量（FTM，IEEE 802.11mc），并未向应用开发者开放。演讲者认为 FTM 不够灵活、限制较多，因此做了一个第三方库开放这些时间戳，并给出一个概念验证协议，称其在灵活性、安全性和精度上优于 FTM。

相关论文 “Timestamps Unchained”（Maximilian von Tschirschnitz、Daniel von Kirschten、Viktor Boskovski、Simon Neuenhausen、Jens Grossklags；慕尼黑工业大学与亚琛工业大学；ACM WiSec 2026）通过逆向工程得出：该芯片会对普通 OFDM 帧生成时间戳（包括发给其他设备的帧），并不限于 FTM 交互。该库挂接内部收发代码路径，把每个帧及其时间戳交给应用回调函数。

作者的概念验证为“认证在场协议”：两台共享 AES 密钥的设备每 100 ms 广播一次经 AES-GCM 保护的时间戳，并采用双边双向测距。在视距条件下用两块 XIAO ESP32-C3 开发板、10 m 门限、9 至 11 m 的测试距离下，9.5 m 以内全部判为接受，10.5 m 以外全部判为拒绝。开发板未做校准，作者指出测得数值与实际距离相关但并非绝对距离，并建议在设定门限上加 2 m 安全余量。

## Key technical points (EN)
- Scope of the library: ESP32-C3 only, and OFDM frames only.
- The authors report that raw transmit timestamps sit in a memory region documented as "Reserved" in the ESP32-C3 Technical Reference Manual.
- Double-sided two-way ranging is used so that long reply delays do not let clock drift dominate the error.
- Stated limits: no resistance against physical-layer distance-reduction attacks, both devices assumed trusted, evaluation only in line of sight.
- The library and protocol are published at github.com/tum-itsec/timestamps-unchained.
- The authors state that they received permission from Espressif to reverse-engineer the library, and note that the work could also be used for passive tracking.

## Key technical points (ZH)
- 库的适用范围：仅 ESP32-C3，且仅限 OFDM 帧。
- 作者称，原始发送时间戳位于 ESP32-C3 技术参考手册中标注为 “Reserved” 的存储区域。
- 采用双边双向测距，使较长的应答时延下时钟漂移不会主导误差。
- 作者列出的限制：不能抵御物理层缩距攻击；假设两端设备均可信；仅在视距条件下评估。
- 库与协议发布在 github.com/tum-itsec/timestamps-unchained。
- 作者声明逆向该库获得了乐鑫许可，并指出该成果也可能被用于被动跟踪。

## Why it matters / what's new (EN)
According to the paper, FTM fixes the content, timing and scheduling of the frames that get precise timestamps, and earlier proposed security improvements to FTM could not be implemented on commodity hardware because of firmware restrictions. The authors describe their library as the first open-source extension exposing such timestamping primitives on commodity IEEE 802.11 hardware. Future work they list includes TDoA positioning, ranging on regular Wi-Fi traffic and multi-party distance bounding.

## Why it matters / what's new (ZH)
论文指出，FTM 固定了可获得精确时间戳的帧的内容、时序与调度，此前针对 FTM 提出的一些安全改进因固件限制无法在商用硬件上实现。作者称其库是首个在商用 IEEE 802.11 硬件上开放此类时间戳原语的开源扩展。他们列出的后续方向包括 TDoA 定位、利用常规 Wi-Fi 流量测距以及多方距离界定。

## Images
![Preview frame of the 40C3 talk | 40C3 演讲预览图](https://static.media.ccc.de/media/congress/2026/2680-bd766428-0b8b-542d-a581-7989e93b14f9_preview.jpg)
