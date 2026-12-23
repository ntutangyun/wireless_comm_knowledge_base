---
id: 2026-09-09_nearlink-power-grid-switchgear-xuji
date_published: 2026-01-08
date_found: 2026-09-09
type: industry-news
technology: nearlink
title_en: "Xu Ji Electric fields a SparkLink (NearLink) intelligent switchgear terminal, billed as the world's first: SLB+SLE, 12 Mbps peak / sub-1 ms latency, targeting the substation-to-distribution 'last 200 metres' wiring gap"
title_zh: "许继电气推出星闪智能开关柜终端，官方称为全球首款：SLB+SLE，12Mbps 峰值速率、时延小于 1 毫秒，瞄准变电站至配电网'最后200米'布线难题"
url: "https://finance.sina.com.cn/stock/t/2026-01-08/doc-inhfqtyt1327087.shtml"
source_quality: secondary
topics: [NearLink, SparkLink, SLB, SLE, power-grid, substation, industrial-control, switchgear]
topic_primary: nearlink-slb
topics_secondary: [nearlink-sle]
novelty_score: 1
cover: "https://n.sinaimg.cn/spider20260108/319/w640h479/20260108/cc67-62ab17d3c3640f1d064818567370a293.jpg"
cover_kind: share
---

## Summary (EN)

A January 8, 2026 article, reporting from the "SparkLink Smart Union Innovation Forum" (星闪智联创新论坛), covers a SparkLink (NearLink)-based intelligent switchgear terminal fielded by Xu Ji Electric Research Institute (许继电气科学研究院), a China Electrical Equipment Group (中国电气装备) subsidiary — described in the vendor's own announcement as the world's first switchgear terminal based on this technology, and as SparkLink's first large-scale application in the power industry. The terminal uses **SLB+SLE mode** (SparkLink Basic for higher-throughput control/data traffic, SparkLink Low Energy for low-power sensing) and relies on **SLP (SparkLink Positioning)** for high-precision locating, reporting a **12 Mbps transmission peak** and **sub-1-millisecond latency**. The article is a vendor-contributed release (通讯员 许继电气) republished by a news portal, not independent reporting.

The stated target problem is the "last 200 metres" (最后200米) wireless-access gap in power communications: connecting substations and distribution networks where fixed RS-485 serial-bus wiring is impractical to install or maintain. The article frames the deployment's significance around **supply-chain independence** — both the SparkLink standard and the chipsets involved are described as fully domestically developed — positioning this as the first large-scale application of the technology inside the power/energy sector specifically (as opposed to the smart-home, wearable, or automotive verticals this KB has covered so far for SparkLink).

## Summary (ZH)

一篇 2026 年 1 月 8 日的报道，报道背景为"星闪智联创新论坛"，介绍了许继电气科学研究院（中国电气装备集团旗下）推出的基于星闪（NearLink）技术的智能开关柜终端——厂商自述为全球首款基于该技术的开关柜智能终端产品，并称此为星闪技术在电力行业的首次规模化应用。该终端采用 **SLB+SLE 模式**（SparkLink Basic 用于高吞吐控制/数据通信，SparkLink Low Energy 用于低功耗感知），并依托 **SLP（星闪定位）**实现高精度定位，报道称其**传输峰值达 12Mbps**，**时延低于 1 毫秒**。该文为许继电气通讯员供稿、经新闻门户转载，并非独立报道。

文章所述的目标问题是电力通信中的"最后 200 米"无线接入难题：解决变电站与配电网中固定 RS485 串行总线布线难以铺设或维护的场景。文章将该部署的意义归结为**通信基础设施的自主可控**——星闪标准与相关芯片均被描述为完全国产自研——并将其定位为星闪技术在电力/能源行业内的首个规模化应用案例（区别于本知识库此前已覆盖的智能家居、可穿戴设备、汽车等应用场景）。

## Key technical points (EN)

- **Deployer**: Xu Ji Electric Research Institute (许继电气科学研究院), a China Electrical Equipment Group (中国电气装备) subsidiary; reported at the "SparkLink Smart Union Innovation Forum" (星闪智联创新论坛), January 8, 2026.
- **Architecture**: SLB (SparkLink Basic) + SLE (SparkLink Low Energy) mode; the terminal also relies on SLP (SparkLink Positioning) for high-precision locating.
- **Performance figures (article's own)**: 12 Mbps transmission peak; sub-1 millisecond latency.
- **Target use case**: the "last 200 metres" wireless-access gap between substations/distribution networks and end devices, replacing dependence on fixed RS-485 serial-bus wiring.
- **Claimed robustness**: strong resistance to electromagnetic interference in power-industry environments; support for large-scale sensor and camera device integration with high-concurrency control.
- **Framing**: presented by the vendor as the world's first switchgear terminal based on this technology and as SparkLink's first large-scale application in the power industry, with a fully domestically-developed standard and chipset.

## Key technical points (ZH)

- **部署方**：许继电气科学研究院（中国电气装备集团旗下）；报道场合为"星闪智联创新论坛"，2026 年 1 月 8 日。
- **架构**：SLB（星闪基础）+ SLE（星闪低功耗）模式；该终端并依托 SLP（星闪定位）实现高精度定位。
- **性能数据（文章原文）**：传输峰值 12Mbps；时延低于 1 毫秒。
- **目标场景**：变电站/配电网与终端设备之间的"最后 200 米"无线接入难题，替代对固定 RS485 串行总线布线的依赖。
- **稳健性声称**：在电力行业强电磁干扰环境下保持较强抗干扰能力；支持大规模传感器与摄像设备接入，具备高并发控制能力。
- **定位表述**：厂商将其定位为全球首款基于该技术的开关柜智能终端产品，并称此为星闪技术在电力行业的首次规模化应用，且标准与芯片均完全国产自研。

## Why it matters / what's new (EN)

This KB's NearLink application-domain coverage has so far concentrated on smart home/appliances, wearables, automotive digital keys, and industrial/robotics use cases (e.g. `2026-08-31_chuangyao-ethercat-nearlink-humanoid-robot-comms`); this is the first entry covering a power/energy-sector deployment, with a named deployer, a named product class and concrete performance figures. The "last 200 metres" framing is a new technical angle for this KB — distinct from the car-key ranging or industrial-Ethernet-bridging use cases already covered — describing SparkLink as a fixed-wiring replacement inside safety-critical substation/distribution infrastructure. Note the January 2026 publication date: the announcement is roughly eight months old, and no independent or later coverage of this terminal has been located.

## Why it matters / what's new (ZH)

本知识库此前对星闪应用领域的覆盖集中在智能家居/家电、可穿戴设备、汽车数字钥匙及工业/机器人场景（如 `2026-08-31_chuangyao-ethercat-nearlink-humanoid-robot-comms`）；本条目是首个覆盖电力/能源行业部署的条目，具备具名的部署方、具名的产品类别以及具体的性能数据。"最后200米"这一表述对本知识库而言也是一个新的技术角度——不同于此前已覆盖的车钥匙测距或工业以太网桥接场景——将星闪定位为变电站/配电网等安全关键基础设施内部固定布线的替代方案。需要注意本文的发布时间为 2026 年 1 月：该消息距今约八个月，且未能找到关于该终端的独立报道或更晚的后续报道。

## Images

None.
