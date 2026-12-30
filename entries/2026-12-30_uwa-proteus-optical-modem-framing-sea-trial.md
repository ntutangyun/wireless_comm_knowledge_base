---
id: 2026-12-30_uwa-proteus-optical-modem-framing-sea-trial
date_published: 2026-08-18
date_found: 2026-12-30
type: academic-paper
technology: underwater
title_en: "PROTEUS: a lightweight framing protocol for underwater optical modems, tried in the Oslofjord at 2 Mbps"
title_zh: "PROTEUS：面向水下光通信调制解调器的轻量成帧协议，在奥斯陆峡湾以 2 Mbps 试验"
url: "https://arxiv.org/abs/2612.15502"
source_quality: full
topics: [underwater-optical, optical-modem, link-layer, protocol, sea-trial, ROV]
topic_primary: underwater-nonacoustic
novelty_score: 2
cover: "https://arxiv.org/html/2612.15502v1/proteus_pdr.png"
cover_kind: figure
---

## Summary (EN)
Ivar Bjørgo Saksvik and Vahid Hassani (Oslo Metropolitan University) propose PROTEUS, a physical- and data-link-layer frame format for point-to-point underwater optical links. They note that optical modems have no open communication standard and often just forward Ethernet and IP traffic, which carries overhead a two-node link does not need.

A frame holds a preamble, start delimiter, version, type, one-byte source and destination addresses, length, up to 1000 bytes of payload and a CRC-32, for 15 bytes of fixed overhead (the authors compare this with about 46 bytes for Ethernet/IPv4/UDP). Modulation is non-return-to-zero on-off keying, and medium access is a carrier-sense rule on received light energy. No forward error correction is specified. The authors state that they claim no novel protocol mechanisms.

The sea trial used 450 nm blue LED modems with a silicon photomultiplier receiver, one on a remotely operated vehicle and one on a fixed platform in a turbid harbour in the Oslofjord, in daylight. 1000 packets of 1000 bytes (1 MB) were sent at 2 Mbps, with a 300 ms gap between transmissions. Every packet sent in the first 130 s arrived; two dropouts from beam misalignment followed, and the packet delivery ratio recovered to about 88% by the end. The link distance and depth are not stated in the paper text.

## Summary (ZH)
奥斯陆城市大学 Ivar Bjørgo Saksvik 与 Vahid Hassani 提出 PROTEUS：一种面向点对点水下光链路的物理层与数据链路层帧格式。作者指出，光调制解调器目前没有开放的通信标准，往往只是转发以太网与 IP 流量，带来双节点链路并不需要的开销。

帧由前导码、帧起始定界符、版本、类型、各一字节的源和目的地址、长度、最多 1000 字节负载及 CRC-32 组成，固定开销 15 字节（作者给出的对比：以太网/IPv4/UDP 约 46 字节）。调制采用不归零开关键控，介质访问按接收光能量做载波侦听；未规定前向纠错。作者称并未主张任何新的协议机制。

海试使用 450 nm 蓝光 LED 调制解调器和硅光电倍增管接收机，一端装在遥控潜水器上，另一端固定于奥斯陆峡湾一处浑浊港区的平台，在白天进行。以 2 Mbps 发送 1000 个 1000 字节的数据包（共 1 MB），发送间隔 300 毫秒。前 130 秒内发送的数据包全部收到；随后因波束失准出现两次中断，到结束时包投递率回升至约 88%。论文正文未给出链路距离与深度。

## Key technical points (EN)
- Medium: optical (450 nm blue LED, about 8 W), non-return-to-zero on-off keying.
- Test environment: sea (harbour in the Oslofjord); one moving and one static modem; 2 Mbps; range and depth not stated.
- Frame: 15 bytes fixed overhead, payload up to 1000 bytes, CRC-32, no forward error correction.
- Result: packet delivery ratio 1.0 for the first 130 s, about 88% at the end after two misalignment dropouts.

## Key technical points (ZH)
- 介质：光（450 nm 蓝光 LED，约 8 W），不归零开关键控。
- 测试环境：海试（奥斯陆峡湾港区）；一端移动、一端固定；2 Mbps；未给出距离与深度。
- 帧格式：固定开销 15 字节，负载最多 1000 字节，CRC-32，无前向纠错。
- 结果：前 130 秒包投递率 1.0，经两次失准中断后结束时约 88%。

## Why it matters / what's new (EN)
The authors contrast optical modems with acoustic ones, which have the JANUS and Phorcys standards, and offer a shared frame for cooperating optical modems. It does not provide interoperability between modems whose optical physical layers differ. The trial shows that losses came mainly from whole packets missed while the beams were misaligned, which the authors take as pointing toward retransmission more than conventional error-correcting codes for such dropouts.

## Why it matters / what's new (ZH)
作者将光调制解调器与已有 JANUS、Phorcys 标准的声学调制解调器作对比，为相互配合的光调制解调器提供一种共同帧格式；它并不能让光物理层不同的设备互通。试验中的丢失主要是波束失准期间整包丢失，作者据此认为应对此类中断更应依靠重传，而非常规纠错编码。

## Images
![Packet delivery ratio over the sea trial, with the two misalignment dropouts | 海试中的包投递率及两次失准中断](https://arxiv.org/html/2612.15502v1/proteus_pdr.png)
