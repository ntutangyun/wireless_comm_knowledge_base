---
id: 2026-12-21_arxiv-paired-int8-secure-aggregation-blockchain-auditable-ble-federated-learning
date_published: 2026-12-17
date_found: 2026-12-21
type: academic-paper
technology: edge-ai
title_en: "Paired int8 Secure Aggregation for Blockchain-Auditable BLE Federated Learning"
title_zh: "面向区块链可审计 BLE 联邦学习的配对 int8 安全聚合"
url: "https://arxiv.org/abs/2612.28331"
source_quality: full
topics: [federated-learning, ble, tinyml, secure-aggregation, microcontroller]
topic_primary: edge-federated-learning
topics_secondary: [on-device-inference]
novelty_score: 2
---

## Summary (EN)
Md Newaz Alam, Jing Huey Khor, Nicholas Cheah Yet P'ng, Siow Yong Low and Michail Sidorov (University of Southampton Malaysia and UK, with Xi'an Jiaotong-Liverpool University) present a 5-page letter on TinyML federated learning over Bluetooth Low Energy (BLE) sensors with update confidentiality and public-ledger provenance. The target nodes are ARM Cortex-M4F microcontrollers with 256 KB SRAM and no IP connectivity, arranged as a BLE star around a relay.

Their protocol, Paired Epoch-Keyed int8 Secure Aggregation, has an even number of clients (N = 2P) form pairs through one-time wallet-bound ECDH, and each client masks its clipped int8 delta with counter-mode Keccak-256 masks so that pair sums cancel exactly modulo 256. The update stays at the exact 12,912-byte int8 payload with zero extra BLE round-trips (the authors note that existing SecAgg schemes expand int8 to int16 or int32, doubling BLE payloads from 12,912 to 25,824 B), at +204 B static SRAM and +2,024 B Flash. Three-stage server validation and bounded nonce recovery handle offline Ethereum signing over lossy BLE links, where packet loss could desynchronise the transaction nonce.

Link: BLE, but not run end-to-end over BLE in the evaluation. The results come from a live 4-client C++17 HTTP integration, norm tests and symbolic verification; BLE loss appears only as an injected fault category (F7, 10 of 100 C++ recovery trials), and otherwise the BLE link enters through payload size, round-trip count and the loss-handling design. The paper reports 100% detection of epoch desync and of 10% and full saturating poisoning at 0% false positives, and ProVerif 2.05 verifying all 14 symbolic security queries in 0.40 s.

## Summary (ZH)
Md Newaz Alam、Jing Huey Khor、Nicholas Cheah Yet P'ng、Siow Yong Low 和 Michail Sidorov（南安普顿大学马来西亚分校与英国本部，以及西交利物浦大学）发表一篇 5 页短文，研究在低功耗蓝牙（BLE）传感器上进行 TinyML 联邦学习，同时兼顾更新机密性与公共账本溯源。目标节点为 256 KB SRAM、无 IP 连接的 ARM Cortex-M4F 微控制器，以 BLE 星型拓扑连接中继。

其协议“配对 epoch 密钥 int8 安全聚合”让偶数个客户端（N = 2P）通过一次性、与钱包绑定的 ECDH 结对，每个客户端用计数器模式 Keccak-256 掩码对裁剪后的 int8 增量加掩码，使成对之和在模 256 下精确抵消。更新保持精确的 12,912 字节 int8 载荷，BLE 零额外往返（作者指出现有 SecAgg 方案将 int8 扩展到 int16 或 int32，使 BLE 载荷从 12,912 B 翻倍至 25,824 B），代价为 +204 B 静态 SRAM 与 +2,024 B Flash。三阶段服务器校验与有界 nonce 恢复用于应对有损 BLE 链路上的离线以太坊签名（丢包可能使交易 nonce 失步）。

链路：BLE，但评估未端到端经过 BLE。结果来自 4 客户端 C++17 HTTP 实时集成、范数测试与符号验证；BLE 丢包仅作为注入的故障类别出现（F7，100 次 C++ 恢复试验中的 10 次），除此之外 BLE 链路通过载荷大小、往返次数和丢包处理设计体现。论文报告对 epoch 失步以及 10% 和完全饱和投毒的检测率均为 100%、误报为 0%，ProVerif 2.05 在 0.40 s 内验证全部 14 条符号安全查询。

## Key technical points (EN)
- Link: BLE star, relay-mediated, lossy; not run end-to-end over BLE: evaluation uses HTTP integration, with BLE loss only as an injected fault category (F7, 10 of 100 C++ recovery trials).
- Payload: exact 12,912-byte int8 update, zero extra BLE round-trips; existing SecAgg int16/int32 expansion would double it to 25,824 B.
- Footprint on Cortex-M4F: +204 B static SRAM, +2,024 B Flash.
- Pairing: one-time wallet-bound ECDH, counter-mode Keccak-256 masks, pair sums cancel modulo 256.
- Validation: ECDSA commitment checks, complete-pair gating without unmasking, calibrated L2-norm filter (tau_pair = 500).
- Reported: 100% detection of epoch desync and 10% / full saturating poisoning at 0% false positives; ProVerif verifies 14 of 14 queries.

## Key technical points (ZH)
- 链路：BLE 星型、经中继、有损；评估未端到端经过 BLE（以 HTTP 集成代替），BLE 丢包仅作为注入的故障类别出现（F7，100 次 C++ 恢复试验中的 10 次）。
- 载荷：精确 12,912 字节 int8 更新，BLE 零额外往返；现有 SecAgg 的 int16/int32 扩展会使其翻倍至 25,824 B。
- Cortex-M4F 开销：+204 B 静态 SRAM，+2,024 B Flash。
- 配对：一次性钱包绑定 ECDH，计数器模式 Keccak-256 掩码，成对之和模 256 抵消。
- 校验：ECDSA 承诺检查、不解掩码的完整配对门控、校准的 L2 范数过滤（tau_pair = 500）。
- 报告结果：epoch 失步以及 10% / 完全饱和投毒检测率 100%、误报 0%；ProVerif 验证 14 条查询全部通过。

## Why it matters / what's new (EN)
The aggregation computation is built around BLE limits: payload size, no extra round-trips and loss-prone offline signing shape the design. Because the evaluation never runs end-to-end over BLE and the contribution is largely security-protocol work, this is a marginal fit for the domain and is recorded at low novelty. The authors position it against blockchain-FL systems that assume Linux-class nodes or plaintext updates; that comparison is their own.

## Why it matters / what's new (ZH)
聚合计算围绕 BLE 限制设计：载荷大小、无额外往返以及易丢包的离线签名共同决定方案。由于评估从未端到端经过 BLE 且贡献主要是安全协议，本条与本领域仅边缘契合，新颖度记为较低。作者将其与假设 Linux 级节点或明文更新的区块链联邦学习系统对比，该对比为其自述。

## Images
None.
