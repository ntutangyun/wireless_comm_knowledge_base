---
id: 2026-12-07_arxiv-eddystone-e2ee-eid-end-to-end-encrypted-ble-item-tracking
date_published: 2026-12-03
date_found: 2026-12-07
type: academic-paper
technology: bluetooth
title_en: "A Secure, End-to-End Encrypted Protocol for Item Tracking via BLE Beacons (Eddystone-E2EE-EID)"
title_zh: "基于 BLE 信标的安全端到端加密物品追踪协议（Eddystone-E2EE-EID）"
url: "https://arxiv.org/abs/2612.05430"
source_quality: full
topics: [BLE-beacon, Eddystone-EID, ECIES, end-to-end-encryption, ephemeral-identifiers, crowdsourced-finding, Find-Hub]
topic_primary: bt-security
topics_secondary: [bt-location]
novelty_score: 3
---

## Summary (EN)
This technical report from Google Research (Hassidim, Lazarov, Matias, Yung) presents Eddystone-E2EE-EID, a cryptographic extension of Eddystone-EID for crowdsourced BLE item tracking. The goal is that arbitrary, unpaired observer devices (smartphones, smart home appliances) can encrypt location reports end-to-end for a beacon's owner, so the cloud service cannot read them, while rotating identifiers prevent persistent tracking of the beacon. The report states that the design forms the foundation of Google's Find Hub network protocol.

At provisioning, the beacon and the owner's phone agree on a 256-bit Ephemeral Identity Key (EIK) over a transient BLE connection (for example Google Fast Pair). From the EIK and a masked beacon clock, the beacon derives a secret scalar with an AES-ECB-256 based PRF, computes an elliptic-curve public point, and advertises its x-coordinate as the EID in a standard Eddystone Service Data frame. An observer reconstructs the public key from the EID, generates an ephemeral key pair, derives a symmetric key via ECDH and a KDF, encrypts the location with AES-EAX, and uploads the ciphertext, its ephemeral public x-coordinate, a hashed EID and the tag. The owner pre-registers truncated EID hashes with the cloud, which drops reports for unregistered identifiers.

The evaluation is an analytical cost estimate, not a measurement: the report gives per-rotation and storage figures (see below) and reports no experiments, testbed or attack results.

## Summary (ZH)
这份来自 Google Research（Hassidim、Lazarov、Matias、Yung）的技术报告提出 Eddystone-E2EE-EID，它是 Eddystone-EID 的密码学扩展，用于众包式 BLE 物品追踪。目标是让任意、未配对的观察者设备（智能手机、智能家居设备）能够为信标所有者端到端加密位置报告，使云服务无法读取，同时通过标识符轮换防止信标被持续追踪。报告称该设计构成 Google Find Hub 网络协议的基础。

在配置阶段，信标与所有者手机通过临时 BLE 连接（例如 Google Fast Pair）协商出 256 位的临时身份密钥（EIK）。信标利用 EIK 和经掩码处理的时钟，通过基于 AES-ECB-256 的 PRF 导出秘密标量，计算椭圆曲线公钥点，并把其 x 坐标作为 EID，放在标准 Eddystone Service Data 帧中广播。观察者由 EID 还原公钥，生成临时密钥对，经 ECDH 与 KDF 得到对称密钥，用 AES-EAX 加密位置，并上传密文、其临时公钥 x 坐标、EID 哈希和认证标签。所有者预先向云端登记截断的 EID 哈希，云端丢弃针对未登记标识符的报告。

评估为解析式的成本估算，而非实测：报告给出每次轮换和存储的数字（见下），未报告任何实验、测试平台或攻击结果。

## Key technical points (EN)
- Requirements listed: owner identification without auxiliary communication; EIDs indistinguishable from uniformly sampled valid EIDs to non-owners; any non-pre-negotiated observer can encrypt for the owner; mutual anonymity between owners and observers; cloud data minimisation (cloud cannot decrypt or forge reports from stored state alone); BLE connections only for provisioning and rare key rotation.
- Three properties the authors claim over prior designs: (i) stateless, clock-masked AES-PRF scalar derivation from a single provisioned 256-bit key; (ii) the compressed public-key x-coordinate carried directly in a standard Eddystone Service Data frame rather than split across BLE MAC addresses (the approach they attribute to Apple's Offline Finding as analysed by Heinrich et al.); (iii) owner pre-registration of truncated EID hashes so the server rejects reports for unregistered identifiers, which the authors cite as mitigating the relay abuse shown in prior "Send My" work.
- Rotation: beacons rotate the EID every few minutes in practice (example 1024 s, about 80 rotations per day), and the randomised MAC address rotation is synchronised with the EID, with uniform jitter on the timing, to avoid cross-layer linking and timing correlation.
- Owner side: the phone pre-computes the day's expected EIDs, caches them and identifies its beacon by lookup; optional periodic EIK rotation over a BLE connection (new random EIK, proving knowledge of the old one) guards against key extraction.
- Cost figures (analytical): a few thousand arithmetic operations per rotation on the beacon (one AES-ECB-256 and one EC scalar multiplication); a few hundred thousand per day on the phone; the server stores an 80-bit hashed EID per time window, about 2 KB per beacon per day, and under 1 KB per encrypted report (10 B hashed EID, up to 32 B ephemeral public key, 16 B tag, a few hundred bytes payload, 8 B timestamp). For 1 billion beacons and a 3-day window the report expects fewer than 10 hash collisions per year.
- Stated scope limits: unwanted tracking by a planted beacon is out of scope; hiding the uploading client from the server depends on transport-layer protections (attestation tokens, IP hiding) that the report does not analyse.

## Key technical points (ZH)
- 列出的需求：所有者无需额外通信即可识别设备；对非所有者而言 EID 与均匀采样的有效 EID 不可区分；任何未预先协商的观察者都能为所有者加密；所有者与观察者之间相互匿名；云端数据最小化（云端仅凭存储状态无法解密或伪造报告）；BLE 连接仅用于配置和少见的密钥轮换。
- 作者声称相对既有设计的三点特性：(i) 由单个预置 256 位密钥无状态、带时钟掩码地通过 AES-PRF 派生标量；(ii) 把压缩公钥的 x 坐标直接放入标准 Eddystone Service Data 帧，而不是拆分到 BLE MAC 地址中（作者将后一种做法归于 Heinrich 等人分析的 Apple Offline Finding）；(iii) 所有者预先登记截断的 EID 哈希，使服务器拒绝针对未登记标识符的报告，作者认为这缓解了先前"Send My"工作所展示的中继滥用。
- 轮换：信标实际每隔几分钟轮换一次 EID（示例 1024 秒，约每天 80 次），随机化 MAC 地址的轮换与 EID 同步，并对轮换时间加入均匀抖动，以避免跨层关联和时序关联。
- 所有者侧：手机预先计算当天预期的 EID 并缓存，通过查表识别自己的信标；可选的周期性 EIK 轮换经 BLE 连接完成（设置新的随机 EIK，并证明知晓旧值），以防密钥被提取。
- 开销数字（解析式）：信标每次轮换数千次算术运算（一次 AES-ECB-256 和一次椭圆曲线标量乘）；手机每天数十万次；服务器按时间窗存储 80 位 EID 哈希，每个信标每天约 2 KB，每条加密报告小于 1 KB（10 字节 EID 哈希、至多 32 字节临时公钥、16 字节标签、数百字节载荷、8 字节时间戳）。对于 10 亿个信标和 3 天窗口，报告预计每年哈希碰撞少于 10 次。
- 论文自述的范围限制：他人植入信标造成的恶意追踪不在范围内；防止服务器把上传客户端与某信标关联取决于传输层保护（认证令牌、IP 隐藏），报告未对此分析。

## Why it matters / what's new (EN)
The report sets out in one paper the cryptographic construction behind a deployed crowdsourced finding network (per the authors, Google's Find Hub): rotating EC public keys carried in an Eddystone frame, ECIES-style end-to-end encryption by arbitrary observers, and hashed-EID registration at the cloud. The KB already holds a Find My tracking-security entry (Snatcher, 2026-07-26) and a Channel Sounding tag entry (2026-07-06); this one covers the beacon-advertisement and report-encryption layer, using only standard BLE advertising. Caveat: it is a design description with analytical cost estimates only; it contains no implementation measurements, formal proof or attack evaluation, and its references include the authors' own 2016 to 2025 Eddystone-EID work, so parts of the design build on earlier published material. The protocol section cites Google's public Find Hub Network Accessory Specification (2023). The paper covers BLE only; UWB and Wi-Fi are not discussed.

## Why it matters / what's new (ZH)
报告以论文形式集中说明了已部署的众包找回网络（据作者所述为 Google Find Hub）背后的密码学构造：在 Eddystone 帧中携带轮换的椭圆曲线公钥、由任意观察者进行 ECIES 式端到端加密，以及云端的 EID 哈希登记。知识库已有一篇 Find My 追踪安全条目（Snatcher，2026-07-26）和一篇 Channel Sounding 标签条目（2026-07-06）；本条目覆盖信标广播与报告加密层，仅使用标准 BLE 广播。注意：这是设计说明加解析式成本估算，不含实现测量、形式化证明或攻击评估；其参考文献包括作者自己 2016 至 2025 年的 Eddystone-EID 工作，因此部分设计建立在先前已发表的材料之上。其协议章节引用了 Google 公开的 Find Hub Network Accessory Specification（2023）。论文只涉及 BLE，未讨论 UWB 和 Wi-Fi。

## Images
No figures are embedded; see the arXiv HTML rendering (https://arxiv.org/html/2612.05430v1) for the paper's figures.
