---
id: 2026-12-02_hn-satmux-geo-inflight-wifi-tcp-multiplexer-bbr-1-rtt-relay
date_published: 2026-11-29
date_found: 2026-12-02
type: community-signal
technology: satellite
title_en: "Satmux: an open-source TCP multiplexer and 1-RTT relay for geostationary inflight Wi-Fi, with a developer-reported 3.6x faster six-origin burst over Inmarsat GX"
title_zh: "Satmux：面向地球静止轨道（GEO）机上 Wi-Fi 的开源 TCP 多路复用与 1-RTT 中继，开发者自报在 Inmarsat GX 上六源并发加载快 3.6 倍"
url: https://news.ycombinator.com/item?id=50686422
source_quality: partial
topics: [inflight connectivity, GEO satellite, TCP multiplexing, BBR, performance enhancing proxy, Inmarsat GX]
topic_primary: leo-constellations
topics_secondary: []
novelty_score: 2
---

## Summary (EN)

A Hacker News thread (164 points, 35 comments, posted 2026-11-29) points to satmux, an open-source Python 3 tool that tries to make inflight Wi-Fi over geostationary (GEO) satellite links usable for developer traffic. Its README (https://github.com/Th0rgal/satmux) describes a TCP multiplexer plus a 1-RTT HTTP/TLS relay aimed at Inmarsat GX, Viasat, Panasonic and SITA cabin networks, written with the standard library only.

The README states that the author measured it inflight over Inmarsat GX Ka-band at about 620 ms round-trip time, via a SITA ground station in Amsterdam. In a six-origin parallel burst, raw cabin Wi-Fi on port 443 took 19.13 s with 3 of 6 requests failing, against 5.35 s with 0 of 6 failing through satmux, which the README summarises as 3.6x faster and a 76% lower time to first byte. These are the developer's own self-reported figures from one measurement setup, not an independent benchmark.

## Summary (ZH)

一则 Hacker News 讨论（164 分、35 条评论，2026-11-29 发布）介绍了 satmux，这是一个开源的 Python 3 工具，试图让地球静止轨道（GEO）卫星链路上的机上 Wi-Fi 能够承载开发者流量。其 README（https://github.com/Th0rgal/satmux）描述了一个 TCP 多路复用器加 1-RTT HTTP/TLS 中继，面向 Inmarsat GX、Viasat、Panasonic 和 SITA 客舱网络，仅使用标准库。

README 称作者在 Inmarsat GX Ka 频段上、往返时延约 620 ms、经 SITA 阿姆斯特丹地面站进行了机上实测。在六个源站并发加载的测试中，客舱 Wi-Fi 的 443 端口直连耗时 19.13 s，6 个请求中 3 个失败；经 satmux 为 5.35 s，0 个失败，README 将其概括为快 3.6 倍、首字节时间降低 76%。这些是开发者自己报告的数据，来自单一测量环境，并非独立基准测试。

## Key technical points (EN)

- Thread: https://news.ycombinator.com/item?id=50686422. Primary source: the project README at https://github.com/Th0rgal/satmux, read directly for this entry.
- Failure causes listed by the README for non-Starlink inflight Wi-Fi: (1) onboard middleboxes, where cabin gateways intercept port 53 DNS and run a transparent split-TCP proxy on port 443 whose state table drops connections under load, while non-443 TCP ports pass through; (2) handshake round trips of about 620 ms per GEO hop; (3) Cubic congestion collapse under cabin Wi-Fi packet loss, leaving much of the per-seat bandwidth cap unused.
- Design as described: a pool of 12 persistent TCP connections on port 8444 to a Linux VM near the satellite ground station, using BBR and zlib compression, which bypasses the cabin port-443 proxy and DNS; a local SOCKS5 / HTTP CONNECT entry that returns immediately and sends the TLS ClientHello in the same burst (0-RTT stream open, with end-to-end TLS kept from the laptop); a 1-RTT ground fetch in which the ground VM performs DNS, TLS 1.3 and redirects over fiber and compresses responses before they cross the satellite hop; BBR with MSS 1280 on ground-to-cabin sockets.
- Measured results as reported (single inflight session, Inmarsat GX, SITA AS206433 Amsterdam ground station, six origins in parallel): GitHub repo and API and Hacker News timed out or were reset on raw cabin Wi-Fi and completed through satmux (4.66 s, 2.66 s, 2.28 s); MDN Docs 12.01 s to 2.30 s (5.2x); Cloudflare 2.97 s to 1.40 s (2.1x); PyPI JSON API 7.09 s to 2.64 s (2.7x).
- Limits stated by the README: the roughly 580-650 ms latency floor is set by the GEO round trip and is not removed; cabin routers police throughput per seat (about 4-5 Mbps typical); already-compressed content stays bounded by the seat cap; it uses the user's own paid cabin Wi-Fi session and does not bypass captive portals.
- Not verified here: the measurements were not reproduced, and the thread comments were not read for independent confirmation.

## Key technical points (ZH)

- 讨论：https://news.ycombinator.com/item?id=50686422。一手来源：项目 README（https://github.com/Th0rgal/satmux），本条目已直接阅读。
- README 列出的非 Starlink 机上 Wi-Fi 故障原因：(1) 机上中间设备——客舱网关拦截 53 端口 DNS，并在 443 端口运行透明的分段 TCP 代理，其状态表在负载下会丢弃连接，而非 443 的 TCP 端口可正常通过；(2) 每次 GEO 跳约 620 ms 的握手往返；(3) 客舱 Wi-Fi 丢包下 Cubic 拥塞控制崩溃，使每座位带宽上限大量闲置。
- 所述设计：到卫星地面站附近一台 Linux 虚拟机的 12 条 8444 端口持久 TCP 连接池，使用 BBR 与 zlib 压缩，绕过客舱 443 代理和 DNS；本地 SOCKS5 / HTTP CONNECT 入口立即返回并在同一突发中发送 TLS ClientHello（0-RTT 打开流，保留笔记本到源站的端到端 TLS）；1-RTT 地面抓取——地面虚拟机经光纤完成 DNS、TLS 1.3 与重定向，并在跨越卫星跳之前压缩响应；地面到客舱的套接字使用 BBR 与 MSS 1280。
- 所报告的实测结果（单次机上会话、Inmarsat GX、SITA AS206433 阿姆斯特丹地面站、六个源站并发）：GitHub 仓库、GitHub API 和 Hacker News 在客舱 Wi-Fi 直连时超时或被重置，经 satmux 完成（4.66 s、2.66 s、2.28 s）；MDN Docs 12.01 s 降至 2.30 s（5.2 倍）；Cloudflare 2.97 s 降至 1.40 s（2.1 倍）；PyPI JSON API 7.09 s 降至 2.64 s（2.7 倍）。
- README 自述的限制：约 580–650 ms 的时延下限由 GEO 往返决定，无法消除；客舱路由器按座位限速（通常约 4–5 Mbps）；已压缩内容仍受座位上限约束；使用用户自己付费的客舱 Wi-Fi 会话，不绕过强制门户。
- 此处未核实：未复现这些测量，也未阅读讨论串评论以获取独立佐证。

## Why it matters / what's new (EN)

The knowledge base has no entry on GEO inflight connectivity or on cabin-network middlebox behaviour. This item documents, from a developer's own measurement, how a split-TCP proxy, DNS interception and loss-driven congestion control can dominate perceived performance on a GEO hop, and one workaround design. Because the figures come from one self-reported flight on one provider, they illustrate the failure modes rather than establish typical performance.

## Why it matters / what's new (ZH)

知识库尚无关于 GEO 机上连接或客舱网络中间设备行为的条目。本条目基于开发者自己的测量，记录了分段 TCP 代理、DNS 拦截和由丢包驱动的拥塞控制如何在 GEO 跳上主导实际体验，以及一种规避设计。由于数据来自单个服务商上的一次自报航班，它们说明的是故障模式，而不能代表典型性能。

## Images

None.
