---
id: 2026-12-07_arxiv-sparq-post-quantum-location-attested-spectrum-access-cbrs-db-crn
date_published: 2026-12-03
date_found: 2026-12-07
type: academic-paper
technology: cellular
title_en: "SPARQ: Post-Quantum Location-Attested Spectrum Access with Bilateral Privacy for Database-Driven Cognitive Radio Networks"
title_zh: "SPARQ：面向数据库驱动认知无线电网络的后量子位置证明频谱接入与双向隐私保护"
url: "https://arxiv.org/abs/2612.05999"
source_quality: full
topics: [CBRS, spectrum access system, database-driven cognitive radio, post-quantum, ML-DSA, anonymous credentials, geo-indistinguishability, 3.5 GHz]
topic_primary: cellular-spectrum
topics_secondary: [cellular-security]
novelty_score: 3
cover: "https://arxiv.org/html/2612.05999v1/SPARQ-System-Architecture-v2.png"
cover_kind: figure
---

## Summary (EN)

The paper (Saleh Darzi, Gökcan Cantali, Dina Abdelhadi, Attila Altay Yavuz and Gürkan Gür, from the University of South Florida, Zurich University of Applied Sciences and the University of Zurich; arXiv cs.CR, submitted 3 Dec 2026, 17 pages) proposes SPARQ, a post-quantum spectrum access scheme for database-driven cognitive radio networks (DB-CRNs). Such networks let secondary users (SUs) transmit in licensed bands under the control of certified spectrum databases; the paper names TV white space and the 3.5 GHz Citizens Broadband Radio Service (CBRS), in which Spectrum Access Systems admit devices, assign power and keep grants alive through heartbeats. It lists four problems: the SU must report its position, so the database can track it; the position is self-asserted, so a false report can obtain or keep a grant; repeated queries let an adversary recover a primary user's (PU) protected location from granted power levels; and the underlying primitives are not quantum-resistant. SPARQ works within the CBRS message sequence and timers.

The design has three parts. An SU authenticates with a lattice-based anonymous credential extended with an epoch tag derived by learning with rounding, so each credential yields a bounded number of unlinkable queries per epoch. A certified access point measures its distance to the device with the ranging procedure of its radio standard and attests the SU's presence with a signature on a commitment, using the NIST-standardised ML-DSA, so the database answers for the AP's attested area and never receives coordinates; the proof is renewed with each heartbeat. PU records are released once, at registration, as an enlarged protection disk whose centre is shifted by a seeded planar Laplace draw, with a geo-indistinguishability bound that does not depend on the number of queries.

The authors prove four properties (location assurance, bounded querying, SU anonymity and unlinkability, PU location privacy) by game-based reductions and evaluate SPARQ by implementation and simulation. Cryptographic costs were measured on one core of an Intel Core i9-11900K, using the reference implementation of the lattice anonymous credential and ML-DSA-44 from liboqs; the full credential statement was estimated rather than implemented. A query costs about 560 ms of computation and 90 KB of communication; the computation time is 42% below QLAP (957.3 ms) and 59% below PACDoSQ (1373.6 ms) (the abstract gives 42% to 59% less than prior post-quantum schemes); the location proof costs 0.2 ms against 82.7 ms in QPADL and 489 ms in QLAP; a heartbeat costs the database 0.03 ms. In ns-3 with the 5G-LENA module (3GPP TR 38.901 channel), the adversary's error in locating a PU stays at 0.27 to 0.29 km from 4 to 256 queries, whereas under fresh noise per answer it falls to 9 m.

## Summary (ZH)

论文（Saleh Darzi、Gökcan Cantali、Dina Abdelhadi、Attila Altay Yavuz、Gürkan Gür，来自南佛罗里达大学、苏黎世应用科学大学和苏黎世大学；arXiv cs.CR，2026 年 12 月 3 日提交，共 17 页）提出 SPARQ，一种面向数据库驱动认知无线电网络（DB-CRN）的后量子频谱接入方案。这类网络让次级用户（SU）在经认证的频谱数据库控制下使用授权频段；论文举出电视空白频段和 3.5 GHz 公民宽带无线电服务（CBRS），后者由频谱接入系统（SAS）准入设备、分配功率并通过心跳保持授权。论文列出四个问题：SU 必须上报位置，数据库因而可以跟踪它；位置由设备自行声明，虚假上报可获得或保留授权；反复查询可让攻击者从授予的功率值中恢复主用户（PU）的受保护位置；底层密码原语不能抵抗量子计算。SPARQ 在 CBRS 的消息序列和定时器之内工作。

设计包含三部分。SU 使用基于格的匿名凭证认证，并扩展了由学习舍入（LWR）导出的周期标签，使每个凭证在每个周期内只能产生有限数量且不可关联的查询。经认证的接入点用其无线标准的测距流程测量与设备的距离，并用 NIST 标准化的 ML-DSA 对一个承诺签名，证明 SU 在场，因此数据库按该接入点证明的区域作答，永远收不到坐标；该证明随每次心跳更新。PU 记录在注册时只发布一次，即一个放大的保护圆盘，其圆心经带种子的平面拉普拉斯扰动偏移，其地理不可区分性界限与查询次数无关。

作者通过基于游戏的归约证明四项性质（位置保证、有界查询、SU 匿名与不可关联、PU 位置隐私），并通过实现和仿真评估。密码开销在 Intel Core i9-11900K 的单核上测得，使用格匿名凭证的参考实现和 liboqs 的 ML-DSA-44；完整的凭证语句开销为估算而非实现。一次查询约需 560 ms 计算和 90 KB 通信；计算时间比 QLAP（957.3 ms）低 42%、比 PACDoSQ（1373.6 ms）低 59%（摘要表述为比已有后量子方案低 42% 至 59%）；位置证明耗时 0.2 ms，而 QPADL 为 82.7 ms、QLAP 为 489 ms；一次心跳对数据库的开销为 0.03 ms。在带 5G-LENA 模块的 ns-3 中（3GPP TR 38.901 信道），查询次数从 4 增至 256 时攻击者定位 PU 的误差保持在 0.27 至 0.29 km，而每次回答都加新噪声时误差降至 9 m。

## Key technical points (EN)

- Query path: the SU requests a proof of location carrying a commitment and epoch, the AP returns a signed attestation, and the query carries that proof, the epoch tag and the credential showing proof. The database checks the epoch, ownership, proof of location and a tag table before verifying the credential, so queries failing an earlier check are rejected cheaply; the tag table is the only database state that grows and is discarded at the end of each epoch.
- Grant lifecycle follows the CBRS heartbeat and relinquish model with a hash chain; the paper says SPARQ can re-check PU activity every minute with one credential proof per hour, and the abstract states that grant renewal adds negligible cost at the database.
- PU privacy is applied at registration rather than on every answer: the paper proves the release is geo-indistinguishable and never weakens interference protection, and that any number of queries, heartbeats, channels and databases reveals no more than the release itself.
- Comparison scope: SPARQ is compared with fifteen privacy-preserving DB-CRN schemes; the ranging exchange depends on the radio technology and was not benchmarked. SPARQ extends the authors' earlier QLAP framework (MobiArch 2026) with a cheaper location proof, a per-epoch query cap, PU record protection and a CBRS-style grant lifecycle.
- Security level: the paper estimates the epoch tag's lattice parameters against primal and dual attacks in the core-SVP model, concluding that the credential still sets the security level.

## Key technical points (ZH)

- 查询路径：SU 请求携带承诺和周期的位置证明，AP 返回签名证明，查询中携带该证明、周期标签和凭证展示证明。数据库先检查周期、归属、位置证明和标签表，再验证凭证，因此未通过前面检查的查询会被低成本拒绝；标签表是数据库中唯一会增长的状态，每个周期结束后丢弃。
- 授权生命周期遵循 CBRS 的心跳与释放模型并使用哈希链；论文称 SPARQ 可以每分钟重新检查 PU 活动，而每小时只需一次凭证证明，摘要还指出授权续期对数据库的开销可忽略。
- PU 隐私在注册时而非每次回答时施加：论文证明该发布具有地理不可区分性、不会削弱干扰保护，且任意数量的查询、心跳、信道和数据库所泄露的信息都不超过发布本身。
- 对比范围：SPARQ 与十五个保护隐私的 DB-CRN 方案进行了比较；测距交互取决于无线技术，未做基准测试。SPARQ 在作者此前的 QLAP 框架（MobiArch 2026）基础上扩展了更低开销的位置证明、每周期查询上限、PU 记录保护和 CBRS 式授权生命周期。
- 安全级别：论文在核心 SVP 模型下针对原始攻击和对偶攻击估计了周期标签的格参数，结论是仍由凭证决定安全级别。

## Why it matters / what's new (EN)

According to the paper, prior work protects either SU location, SU identity, PU records or post-quantum security in isolation, and, to the authors' knowledge, only three earlier privacy-preserving DB-CRN schemes are post-quantum end to end, none of which protects PU records; SPARQ combines SU anonymity with a bounded query rate, coordinate-free location assurance, query-count-independent PU privacy and post-quantum security within CBRS timing. The scope is spectrum-access infrastructure for shared licensed bands, which the paper ties to CBRS and TV white space; the cellular connection is through CBRS (the 3.5 GHz band) and the 5G-LENA ns-3 module used for the network simulation, and the paper does not describe a change to any 3GPP interface. Cryptographic timings are single-core measurements that exclude network delay, the full credential statement is estimated, and the network results are simulation only.

## Why it matters / what's new (ZH)

按论文所述，既有工作只在孤立层面分别保护 SU 位置、SU 身份、PU 记录或后量子安全，据作者所知，此前仅有三个保护隐私的 DB-CRN 方案做到端到端后量子，且均未保护 PU 记录；SPARQ 在 CBRS 时序内同时实现 SU 匿名与有界查询速率、无需坐标的位置保证、与查询次数无关的 PU 隐私以及后量子安全。其范围是共享授权频段的频谱接入基础设施，论文将其与 CBRS 和电视空白频段相联系；与蜂窝的关联体现在 CBRS（3.5 GHz 频段）和网络仿真所用的 5G-LENA ns-3 模块，论文并未描述对任何 3GPP 接口的改动。密码学耗时为不含网络时延的单核测量，完整凭证语句为估算，网络结果仅来自仿真。

## Images

None.
