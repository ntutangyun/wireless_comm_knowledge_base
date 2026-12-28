---
id: 2026-12-28_nearlink-hisilicon-sparklink-mesh-opened-to-developers
date_published: 2026-12-26
date_found: 2026-12-28
type: industry-news
technology: nearlink
title_en: "HiSilicon opens SparkLink Mesh to developers, with primary-node hierarchical networking, scheduled transmission and a common time base"
title_zh: "海思向开发者开放星闪Mesh：主节点分层组网、分时隙统一调度与统一时间"
url: "https://www.ithome.com/1/047/953.htm"
source_quality: full
topics: [NearLink, SparkLink, SLE, mesh, smart-home, HiSilicon, developer-program]
topic_primary: nearlink-sle
topics_secondary: []
novelty_score: 4
cover: "https://img1.mydrivers.com/img/20261226/ac504d6a-1934-4bda-958f-590cf9adf932.jpg"
cover_kind: figure
---

## Summary (EN)

At its first developer conference on 26 December 2026, Shanghai HiSilicon formally opened SparkLink (NearLink) Mesh to developers, IT Home (IT之家) reports. The technology is positioned as a new-generation "wireless spatial bus" built around three features: unified networking, unified scheduling and unified time. Its stated aim is to reduce the stuttering, dropped connections and out-of-sync group actions that appear as the number of smart-home devices grows.

In networking, SparkLink Mesh uses a hierarchical structure under a primary node, devices attach to a nearby node, and most control commands are delivered within two hops. In scheduling, the primary node uses C frames to divide transmission slots, so that devices communicate at assigned times and collide less when contending for the channel. For timing, devices synchronise in advance to a common time source and act at an agreed moment after receiving a command; a stage demonstration showed several lamps switching on together.

HiSilicon's conference data give SparkLink Mesh 37 candidate channels, against 3 primary advertising channels for a conventional mesh, and state that under the same simulated interference the conventional mesh's cumulative outage time is about 8.2 times that of SparkLink Mesh. These are the vendor's own figures; the reports do not name the conventional mesh or describe the test setup.

Development examples are available in the HiSpark community, and WS63 SDK version 1.10.108 adds BLE Mesh and SLE Mesh interfaces and examples and integrates a Matter 1.4.2 component. HiSilicon also announced a chip-sample plan for more than 1,000 organisational developers and more than 10,000 individual developers, and a "Xinhuo" (芯火) programme of 5 million yuan that goes live on 1 January 2027.

## Summary (ZH)

据IT之家报道，上海海思2026年12月26日举办首届开发者大会，正式面向开发者开放星闪Mesh。该技术定位为新一代无线空间总线，主打统一组网、统一调度和统一时间三大特性，目标是改善智能家居设备数量增多后出现的卡顿、断连和联动不同步问题。

组网上，星闪Mesh采用主节点分层架构，终端就近接入，多数控制指令可在两跳内送达。调度上，主节点通过C帧划分发送时隙，设备按安排好的时间通信，减少多设备争抢资源造成的消息冲突。时间上，设备通过共同时间源提前完成同步，收到指令后按约定时刻执行；现场演示中多盏灯具实现同步亮起。

海思大会公布的数据显示，星闪Mesh提供37个候选信道，传统Mesh的主广播信道为3个；在相同模拟干扰条件下，传统Mesh累计中断时长约为星闪Mesh的8.2倍。以上为厂商自有数据，报道未指明所比较的传统Mesh，也未说明测试设置。

HiSpark社区已上线开发示例，WS63 SDK 1.10.108版本加入BLE Mesh、SLE Mesh接口和示例，并集成Matter 1.4.2组件。海思同时公布了面向1000余家组织型开发者、10000余名个人开发者的样片计划，以及规模500万元、2027年1月1日上线的“芯火计划”。

## Key technical points (EN)

- **Networking**: hierarchical, under a primary node; devices attach nearby; most control commands arrive within two hops (the stage slide contrasts this with a conventional mesh of many cross-covering relays).
- **Scheduling**: the primary node divides transmission slots using C frames.
- **Timing**: pre-synchronisation to a common time source, then execution at an agreed moment.
- **Interference figure**: 37 candidate channels (conventional mesh: 3 primary advertising channels); conventional-mesh cumulative outage about 8.2 times that of SparkLink Mesh under the same simulated interference (HiSilicon data).
- **Developer resources**: HiSpark examples; WS63 SDK 1.10.108 with BLE Mesh and SLE Mesh interfaces and examples, plus Matter 1.4.2.
- **Samples**: the conference slide shows up to 50 pieces (sets) per application for organisational developers (companies, universities, research institutes) and 5 per application for individuals.
- **Xinhuo programme**: 5 million yuan, covering hardware support, traffic support, cash rewards and business opportunities.
- **Not given in the reports**: maximum node count, per-hop latency, synchronisation accuracy, or whether the mesh profile is part of a published SparkLink standard.

## Key technical points (ZH)

- **组网**：主节点分层架构，终端就近接入，多数控制指令两跳内送达（大会展示页将其与多中继交叉覆盖的传统Mesh作对比）。
- **调度**：主节点通过C帧划分发送时隙。
- **时间**：按共同时间源提前同步，再按约定时刻执行。
- **抗干扰数据**：37个候选信道（传统Mesh主广播信道为3个）；相同模拟干扰下，传统Mesh累计中断时长约为星闪Mesh的8.2倍（海思数据）。
- **开发资源**：HiSpark示例；WS63 SDK 1.10.108提供BLE Mesh与SLE Mesh接口和示例，集成Matter 1.4.2。
- **样片**：大会展示页写明，组织型开发者（企业、高校、研究机构）单次至高申请50片（组），个人开发者单次5片（组）。
- **芯火计划**：500万元，包含硬件支持、流量扶持、现金奖励与商业机会。
- **报道未给出**：最大节点数、单跳时延、同步精度，以及该Mesh是否已纳入已发布的星闪标准。

## Why it matters / what's new (EN)

The KB already records a mesh deployment on NearLink: 2026-08-29_nearlink-mesh-thousand-node-smart-lighting-waveconn (published 2026-08-26) reports a vendor's thousand-node smart-lighting installation. This item is different in kind: the chip maker itself is opening SLE Mesh interfaces and examples in its SDK and describing how the network schedules and synchronises devices. The reports tie the launch to whole-home smart control and commercial IoT.

## Why it matters / what's new (ZH)

知识库此前已记录过星闪上的Mesh落地案例：2026-08-29_nearlink-mesh-thousand-node-smart-lighting-waveconn（发布于2026-08-26）报道了某厂商的千节点智能照明部署。本条的性质不同：芯片厂商自身在SDK中开放SLE Mesh接口和示例，并说明网络如何对设备进行调度与同步。报道将此次开放指向全屋智能和商业物联网场景。

## Images
![Stage slide comparing a conventional relay mesh with SparkLink Mesh's primary-node hierarchy (photo via Weibo user 悠南的悠南, published by MyDrivers) | 大会展示页：传统中继Mesh与星闪Mesh主节点分层组网对比（微博@悠南的悠南拍摄，快科技刊载）](https://img1.mydrivers.com/img/20261226/ac504d6a-1934-4bda-958f-590cf9adf932.jpg)
![HiSilicon's interference comparison: 37 candidate channels and the 8.2x outage figure | 海思抗干扰对比：37个候选信道与8.2倍中断时长数据](https://img1.mydrivers.com/img/20261226/0107e25c-606a-4c6d-9e88-8d98f06fa7ca.jpg)
![HiSpark chip-sample plan for organisational and individual developers | 面向组织型与个人开发者的HiSpark样片计划](https://img1.mydrivers.com/img/20261226/9d104ba8-d053-4f87-991f-e8ea481c3d1f.jpg)
