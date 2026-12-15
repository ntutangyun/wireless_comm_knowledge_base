---
id: 2026-12-15_arxiv-pqc-tls-authentication-overhead-bluetooth-br-edr-wifi
date_published: 2026-12-10
date_found: 2026-12-15
type: academic-paper
technology: bluetooth
title_en: "Localizing Post-Quantum TLS Authentication Overhead in TLS 1.3: An Empirical Study for Migration Readiness"
title_zh: "定位 TLS 1.3 中后量子认证开销：面向迁移就绪度的实测研究"
url: "https://arxiv.org/abs/2612.17780"
source_quality: full
topics: [post-quantum-cryptography, TLS-1.3, Bluetooth-BR-EDR, RFCOMM, SLIP, 802.11ac, ML-DSA, SLH-DSA, handshake-latency]
topic_primary: bt-security
topics_secondary: [bt-le]
novelty_score: 3
---

## Summary (EN)
This cs.CR paper (Hasan, Alif and Hasan; Jahangirnagar University, University of Wyoming and UNSW; submitted 10 Dec 2026; the paper's banner says it was accepted at the International Conference on Computer and Information Technology) asks where the extra cost of post-quantum TLS authentication appears on a constrained path: in client computation, in baseline network latency, or in carrying the enlarged authentication material. It measures TLS 1.3 handshakes with seven signature schemes spanning a 557-fold single-signature size range, from 64 B (ECDSA P-256) to 35,664 B (SLH-DSA-192f), over 802.11ac Wi-Fi and over Classic Bluetooth BR/EDR (not BLE), with 30 repetitions per configuration and per-handshake packet capture.

The testbed is a Raspberry Pi 4 Model B client and an Ubuntu laptop server running OpenSSL 3.4.0 with liboqs 0.13.0 and oqs-provider 0.8.0. Post-quantum algorithms are applied only at the TLS layer; Wi-Fi association and Bluetooth pairing are unchanged. The Bluetooth path is a point-to-point RFCOMM/SLIP tunnel (IP MTU 296 B, ACL MTU 1,021 B, 5 m separation) with measured TCP capacity of 0.75 Mb/s against a 2.1 Mb/s nominal rate. In total, 48 signature-KEM pairings were measured per transport (the seven schemes plus a composite ML-DSA-44+RSA-2048 certificate, with six KEMs).

Client and server CPU stay within 10 ms per handshake except for SLH-DSA-192f (48 ms, per the abstract; client 31.8 ms + server 16.6 ms in Table IV) (client CPU inside the handshake is 6.0 to 8.5 ms for the six schemes up to 4.6 kB and 31.8 ms for SLH-DSA-192f). Over Bluetooth the handshake grows from 0.118 s (ECDSA P-256) to 1.251 s (SLH-DSA-192f), and the share not accounted for by client CPU grows from 70.7% to 95.1%. Over Wi-Fi with power-save off the handshake stays within 0.070 to 0.085 s up to ML-DSA-87 and reaches 0.122 s for SLH-DSA-192f. The authors conclude that the time spent waiting inside the Bluetooth handshake is linear in the bytes carried, at the link's measured usable capacity.

## Summary (ZH)
这篇 cs.CR 论文（Hasan、Alif、Hasan；Jahangirnagar University、University of Wyoming 与 UNSW；2026 年 12 月 10 日提交；论文首页标注已被 International Conference on Computer and Information Technology 接收）研究后量化 TLS 认证带来的额外开销在受限路径上出现在哪里：客户端计算、基线网络时延，还是传输变大的认证材料。论文在 802.11ac Wi-Fi 和经典蓝牙 BR/EDR（不是 BLE）上测量 TLS 1.3 握手，使用七种签名方案，单个签名大小跨度为 557 倍（从 ECDSA P-256 的 64 B 到 SLH-DSA-192f 的 35,664 B），每种配置重复 30 次并逐握手抓包。

测试平台为 Raspberry Pi 4 Model B 客户端和 Ubuntu 笔记本服务器，运行 OpenSSL 3.4.0、liboqs 0.13.0 与 oqs-provider 0.8.0。后量化算法只应用于 TLS 层，Wi-Fi 关联与蓝牙配对保持不变。蓝牙路径为点对点 RFCOMM/SLIP 隧道（IP MTU 296 B、ACL MTU 1,021 B、间距 5 m），实测 TCP 容量 0.75 Mb/s，标称速率 2.1 Mb/s。每种传输共测量 48 个签名-KEM 组合（七种方案加一个 ML-DSA-44+RSA-2048 复合证书，配六种 KEM）。

客户端与服务器 CPU 每次握手均在 10 ms 以内，SLH-DSA-192f 除外（摘要给出 48 ms；表 IV 中客户端 31.8 ms + 服务器 16.6 ms）（对不超过 4.6 kB 的六种方案，握手内客户端 CPU 为 6.0 至 8.5 ms；SLH-DSA-192f 为 31.8 ms）。在蓝牙上，握手时间从 0.118 s（ECDSA P-256）增至 1.251 s（SLH-DSA-192f），未计入客户端 CPU 的部分占比从 70.7% 增至 95.1%。在关闭省电的 Wi-Fi 上，直到 ML-DSA-87 握手时间都在 0.070 至 0.085 s 之间，SLH-DSA-192f 为 0.122 s。作者的结论是：蓝牙握手内的等待时间与所传输的字节数成线性关系，斜率对应链路实测的可用容量。

## Key technical points (EN)
- Three hypotheses are tested: H1 the overhead is computational, H2 it is baseline network latency, H3 it appears on the constrained path and traces to a residual that is not client CPU. The paper reports observations inconsistent with H1 and H2 and consistent with H3.
- Waiting time inside the handshake (handshake time minus client CPU and server CPU in the handshake) grows from 41 ms to 1.13 s on Bluetooth; start-up (44 ms) and the part after the handshake (24 to 26 ms) stay constant.
- Across all 48 pairings the waiting time is a linear function of IP bytes exchanged in both directions: 7.65 ms per kB (95% CI 7.59 to 7.70), R2 = 0.9993 on pairing medians and 0.999 on all 1,440 handshakes, with SLH-DSA-192f, the composite certificate and all six KEMs included.
- The idle-link round-trip time is a fixed property of the path (about 21 ms on Bluetooth, varying by under 0.3 ms between schemes), so the authors argue it cannot produce a scheme-dependent penalty; the bandwidth-delay product (about 2 kB on Bluetooth) is below the TCP initial window.
- Packet timestamps show the server's flight leaving at 0.77 Mb/s, matching the 0.75 Mb/s TCP capacity rather than the 2.1 Mb/s nominal rate; each IP packet travels in its own ACL packet (median 112 per handshake from the server), with no HCI fragmentation in 4,320 handshakes and 2 of 1,440 handshakes seeing a TCP retransmission.
- Over Wi-Fi, whose capacity is about two orders of magnitude higher, the same material costs round trips instead as flights outgrow the TCP initial window (ten 1,448-byte segments); the paper reports that ML-DSA-65/87 need one more TCP window (about +11 ms) and SLH-DSA-192f three to four.
- Power saving: Wi-Fi power-save adds a median 28 ms per handshake (shift mostly in TCP connect, +42 ms) and raises the coefficient of variation from 16% to 37%; Bluetooth sniff mode adds 0.18 s, almost all before the handshake, and does not change the time inside the handshake (shift 1.1 ms, p = 0.79).
- Stated limitations: the serialization rate belongs to this RFCOMM/SLIP link and will differ on other Bluetooth profiles; the waiting time is a lower bound; the two paths differ in topology as well as link technology; the findings concern gateway-class hardware, not Class 0 to 2 microcontrollers or Bluetooth Low Energy, Zigbee or LoRaWAN devices.

## Key technical points (ZH)
- 检验三个假设：H1 开销来自计算；H2 来自基线网络时延；H3 出现在受限路径上，且可追溯到非客户端 CPU 的残差。论文报告的观察与 H1、H2 不一致，与 H3 一致。
- 握手内等待时间（握手时间减去握手内客户端 CPU 和服务器 CPU）在蓝牙上从 41 ms 增至 1.13 s；启动阶段（44 ms）和握手之后的部分（24 至 26 ms）保持不变。
- 在全部 48 个组合上，等待时间是双向交换的 IP 字节数的线性函数：每 kB 7.65 ms（95% CI 7.59 至 7.70），按组合中位数 R2 = 0.9993，按全部 1,440 次握手 R2 = 0.999，其中包含 SLH-DSA-192f、复合证书和全部六种 KEM。
- 空闲链路往返时间是路径的固定属性（蓝牙上约 21 ms，各方案间变化小于 0.3 ms），作者据此认为它不可能产生随方案变化的开销；蓝牙的带宽时延积（约 2 kB）低于 TCP 初始窗口。
- 数据包时间戳显示服务器的数据流以 0.77 Mb/s 发出，与 0.75 Mb/s 的 TCP 容量吻合，而不是 2.1 Mb/s 的标称速率；每个 IP 包占用一个 ACL 包（服务器侧每次握手中位数 112 个），4,320 次握手中没有 HCI 分片，1,440 次握手中有 2 次出现 TCP 重传。
- 在容量高约两个数量级的 Wi-Fi 上，同样的材料表现为往返次数增加（数据流超出 TCP 初始窗口，即 10 个 1,448 字节报文段）；论文报告 ML-DSA-65/87 需多一个 TCP 窗口（约 +11 ms），SLH-DSA-192f 需三到四个。
- 省电影响：Wi-Fi 省电使每次握手中位数增加 28 ms（主要在 TCP 连接，+42 ms），并使变异系数从 16% 升至 37%；蓝牙 sniff 模式增加 0.18 s，几乎全部发生在握手之前，不改变握手内时间（偏移 1.1 ms，p = 0.79）。
- 论文自述的局限：串行化速率属于这条 RFCOMM/SLIP 链路，其他蓝牙 profile 会不同；等待时间是下界；两条路径除链路技术外拓扑也不同；结论针对网关级硬件，而非 Class 0 至 2 微控制器或低功耗蓝牙、Zigbee、LoRaWAN 设备。

## Why it matters / what's new (EN)
The KB's earlier Bluetooth post-quantum item (2026-10-12_arxiv-ble-nfc-oob-quantum-resistant-pairing-implants) covers KEM-based BLE pairing over NFC; no earlier entry measures post-quantum TLS signatures carried over a Bluetooth link. The paper's practical point, in its own words, is that a CPU-only readiness benchmark can pass while substantial overhead still appears on the constrained path, so authentication object size should be evaluated against the path's usable rate and MTU. Caveats for reading it: the Bluetooth numbers are for Classic BR/EDR over an RFCOMM/SLIP tunnel, not BLE, and the authors say the rate will differ on other profiles; the testbed is one client, one server and one 5 m link; the paper cites a companion evaluation (manuscript under review) and ranks no algorithms. It is an arXiv preprint (v1, 6 pages) with the venue given only in the paper's banner.

## Why it matters / what's new (ZH)
知识库此前的蓝牙后量子条目（2026-10-12_arxiv-ble-nfc-oob-quantum-resistant-pairing-implants）讨论的是经 NFC 的基于 KEM 的 BLE 配对；此前没有条目测量过经蓝牙链路传输后量子 TLS 签名的开销。论文自述的实用结论是：仅看 CPU 的就绪度基准可以通过，而受限路径上仍会出现可观的开销，因此应当按路径的可用速率和 MTU 评估认证对象的大小。阅读时需注意：蓝牙数据来自经典 BR/EDR 上的 RFCOMM/SLIP 隧道，而不是 BLE，作者也说明其他 profile 上速率会不同；测试平台只有一个客户端、一个服务器和一条 5 m 链路；论文引用了一项同伴评估（审稿中的稿件），也没有对算法排名。这是 arXiv 预印本（v1，6 页），会议信息仅见于论文首页标注。

## Images
None.
