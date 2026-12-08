---
id: 2026-12-08_arxiv-nullspace-attack-ldpc-syndrome-ml-watchdog-keyed-interleaver-amrcc-leo-federated
date_published: 2026-12-03
date_found: 2026-12-08
type: academic-paper
technology: satellite
title_en: "The NullSpace Attack: Adversarial Perturbations Hiding in Error Codes, a Cryptographic Defense, and a Case Study on Spacecraft Systems"
title_zh: "NullSpace 攻击：隐藏在纠错码中的对抗扰动、密码学防御及航天器系统案例研究"
url: "https://arxiv.org/abs/2612.06438"
source_quality: full
topics: [satellite security, LDPC, DVB-S2, adversarial machine learning, telemetry anomaly detection, keyed interleaver, federated learning, inter-satellite links, certified robustness]
topic_primary: sat-ai
topics_secondary: [leo-constellations]
novelty_score: 3
---

## Summary (EN)

Jude Ramanan (Colgate University) examines a common arrangement in satellite systems: an AI-based anomaly detector ("watchdog") on telemetry that travels over an LDPC-coded RF link. The "naive conjecture" the paper tests is that the code's syndrome check also protects the detector from adversarial inputs. The author argues the opposite: because the codespace equals the null space of the public parity-check matrix, an adversary can run a modified Projected Gradient Descent (PGD) that keeps the perturbation inside that null space, so the frame still passes syndrome verification. The paper also proves that any combination of static linear integrity functions, public or secret, is vulnerable.

As a defense the paper proposes Adversarial-ML-Resistant Channel Coding (AMRCC): a keyed cryptographic interleaver (Fisher-Yates shuffle with a per-frame pseudorandom permutation) placed between quantisation and LDPC encoding, so the LDPC codec and channel standard are unchanged. It is evaluated on simulated satellite downlinks and on federated learning across a LEO constellation, using NASA SMAP/MSL telemetry models and datasets and ETSI DVB-S2 LDPC codes. Code is stated to be open source at github.com/ramananj34/SecureSpace.

## Summary (ZH)

科尔盖特大学（Colgate University）的 Jude Ramanan 研究卫星系统中的一种常见安排：基于 AI 的遥测异常检测器（"看门狗"）处理经 LDPC 编码射频链路传输的遥测数据。论文检验的"朴素猜想"是：码的校验子检查同时也能保护检测器免受对抗输入。作者的结论相反：由于码空间等于公开校验矩阵的零空间，攻击者可以运行改造后的投影梯度下降（PGD），把扰动保持在该零空间内，使帧仍能通过校验子验证。论文还证明，任何静态线性完整性函数的组合，无论公开还是保密，都是脆弱的。

作为防御，论文提出抗对抗机器学习信道编码（AMRCC）：在量化与 LDPC 编码之间加入带密钥的密码学交织器（Fisher-Yates 洗牌，每帧使用伪随机排列），因此无需改动 LDPC 编解码器和信道标准。评估使用仿真的卫星下行链路和低轨星座上的联邦学习，采用 NASA SMAP/MSL 遥测模型与数据集以及 ETSI DVB-S2 LDPC 码。论文称代码在 github.com/ramananj34/SecureSpace 开源。

## Key technical points (EN)

- **Threat model:** A1 injects RF perturbations on the link (bit-level, e.g. signal overshadowing); A2 controls a ground-path node between demodulator and watchdog and can decode, modify and re-emit frames; A3 controls B of M inter-satellite links in a federated-learning network (satellites themselves not compromised). Each may be frame-observing or frame-blind. The adversary is assumed to know the public parity-check matrix, detector weights (white-box) and quantiser, but not the shared key. Denial of service is out of scope.
- **Deployment model:** each 32,400-bit message in a DVB-S2 LDPC frame carries quantised telemetry for 40 channel windows of 100 time steps; the code is the rate-1/2 long frame (64,800 coded bits).
- **Attack results (simulation):** on every attacked frame of every attackable channel, the NullSpace perturbation passed the syndrome check while a naive control carrying the same information bits was flagged. At an L-infinity budget of 2^-3 (16 LSB), 6 of 23 attackable channels (26%) evade the undefended detector; without a per-coordinate cap all 23 evade. Because DVB-S2's parity map is dense, the per-frame on-air weight at the evasion threshold was between 15,444 and 16,671 bits on 22 of the 23 channels.
- **Linear integrity fails:** a secret extra check matrix H' of size 16,200 x 64,800 was recovered exactly from n chosen unit queries in 21.6 s on a laptop, or by an O(n^3) inversion in 4.3 hours; the attack projected into the combined kernel of [H; H'] still evaded on all 23 channels, at the cost of disturbing a median of 21 of 40 channel slots.
- **AMRCC effect:** against frame-blind attackers, the perturbation scatters over all 32,400 bits so only about 800/32,400 (0.025) of its weight lands in the target slot. Across 50 anomaly-configuration cells, defended attack success had a mean of 2.64% and was below 5% on 46 cells (the abstract states a drop from 100% to under 5% at equal information weight, with zero link-budget overhead). The four cells above 5% were two D-1 cells (57% in both configurations) and two M-3 cells (about 7%); the paper attributes D-1 to the detector missing the anomaly under random flips.
- **Overhead:** block-error-rate intervals with and without the permutation overlapped at all six Eb/N0 values tested (largest gap 0.005, short code, min-sum BP decoder); the keyed permutation took 0.54 ms per frame on a laptop (indicative), which is 1.1% of an assumed 50 ms software LDPC decode and 10.8% of an assumed 5 ms one (decode times were not measured). ChaCha20 and AES-256-CTR keystreams took about 0.09-0.10 ms; HMAC-SHA256 counter mode 19.7 ms.
- **Federated LEO case:** D-16 with M = 40 satellites; with B/M of 10%, 30% and 50% of links attacked and no permutation, FedAvg collapses at every tested fraction and the coordinate median collapses at 50%. With AMRCC both aggregators matched clean training at every fraction including 50% (MSE ratios 0.958 FedAvg and 0.929 median relative to the initial model). The paper notes compromised satellites holding their own keys remain bound by the classical B < M/2 limit.
- **Limitations stated:** assumes proper key management and a secure PRF (ChaCha20 is a conjecture, not a proof); AMRCC protects the detector's decision, not the telemetry bits, and raises no tamper alarm; results for frame-observing adversaries were not measured; D-1 needs adversarial training or a magnitude check; adversarial training helped D-1 but only partly M-3.

## Key technical points (ZH)

- **威胁模型：** A1 在链路上注入射频扰动（比特级，如信号压制/覆盖）；A2 控制解调器与看门狗之间地面路径上的某个节点，可解码、修改并重新发射帧；A3 在联邦学习网络中控制 M 条星间链路中的 B 条（卫星本身未被攻陷）。每种攻击者可以是观察帧的或不观察帧的。假设攻击者知道公开的校验矩阵、检测器权重（白盒）和量化器，但不知道共享密钥。拒绝服务不在范围内。
- **部署模型：** DVB-S2 LDPC 帧中每个 32,400 比特的消息承载 40 个通道窗口、每窗口 100 个时间步的量化遥测；所用码为码率 1/2 的长帧（64,800 编码比特）。
- **攻击结果（仿真）：** 在每个可攻击通道的每个被攻击帧上，NullSpace 扰动都通过了校验子检查，而携带相同信息比特的朴素对照被标记。在 2^-3（16 LSB）的 L-无穷预算下，23 个可攻击通道中有 6 个（26%）能躲过未设防的检测器；不设逐坐标上限时 23 个全部躲过。由于 DVB-S2 的校验映射是稠密的，在躲避门限处每帧的空中比特权重在 23 个通道中的 22 个介于 15,444 与 16,671 比特之间。
- **线性完整性失效：** 一个 16,200 x 64,800 的保密附加校验矩阵 H' 在笔记本电脑上用 n 个选定的单位查询在 21.6 s 内被精确恢复，或通过 O(n^3) 求逆在 4.3 小时内恢复；投影到 [H; H'] 联合核空间的攻击仍在全部 23 个通道上躲过检测，代价是干扰了 40 个通道槽中位数 21 个。
- **AMRCC 效果：** 面对不观察帧的攻击者，扰动散布到全部 32,400 个比特上，落入目标槽的权重仅约 800/32,400（0.025）。在 50 个异常-配置单元中，防御后攻击成功率均值为 2.64%，46 个单元低于 5%（摘要称在信息权重相同时由 100% 降至 5% 以下，且链路预算开销为零）。高于 5% 的四个单元为两个 D-1 单元（两种配置下均为 57%）和两个 M-3 单元（约 7%）；论文把 D-1 归因于检测器在随机比特翻转下漏检异常。
- **开销：** 在六个 Eb/N0 点上，有无排列的误块率置信区间均重叠（最大差 0.005，短码、min-sum BP 译码器）；带密钥的排列在笔记本上每帧耗时 0.54 ms（仅供参考），相当于假定的 50 ms 软件 LDPC 译码的 1.1%、假定的 5 ms 译码的 10.8%（译码时间未实测）。ChaCha20 与 AES-256-CTR 密钥流约 0.09-0.10 ms；HMAC-SHA256 计数器模式为 19.7 ms。
- **联邦低轨案例：** D-16，M = 40 颗卫星；在无排列时，攻击 10%、30%、50% 的链路，FedAvg 在所有测试比例下崩溃，坐标中位数在 50% 时崩溃。使用 AMRCC 后，两种聚合器在包括 50% 在内的所有比例下均与干净训练相当（相对初始模型的 MSE 比：FedAvg 0.958，中位数 0.929）。论文指出，持有自身密钥的被攻陷卫星仍受经典 B < M/2 限制。
- **论文自述的局限：** 假设密钥管理得当且 PRF 安全（ChaCha20 安全属于猜想而非证明）；AMRCC 保护的是检测器的决策而非遥测比特，且不会触发篡改告警；未测量观察帧攻击者的情形；D-1 需要对抗训练或幅度检查；对抗训练对 D-1 有效，对 M-3 仅部分有效。

## Why it matters / what's new (EN)

The KB already holds satellite-security entries on, among other topics, flight software, communication modules, denial of service and signal authentication; this one is about the interaction between an error-correcting code and an ML detector on the link, and ends with a federated-learning-over-ISL case. The author states that adversarial ML in space had been studied in taxonomies and flight software but not through error-coded links; that is the paper's own claim. Everything here is simulation on NASA SMAP/MSL data and DVB-S2 codes, by a single author, with a white-box adversary and no over-the-air test. The paper's premise is that the CCSDS SDLS authenticated-encryption option is optional and often unused, so the syndrome check becomes the primary integrity mechanism; where authentication is available, the paper says it should be combined with AMRCC.

## Why it matters / what's new (ZH)

知识库中已有的卫星安全条目涉及飞行软件、通信模块、拒绝服务和信号认证等主题；本条关注链路上纠错码与机器学习检测器之间的相互作用，并以星间链路上的联邦学习案例收尾。作者表示，太空领域的对抗机器学习此前只在分类法和飞行软件层面研究过，尚未涉及带纠错码的链路；这是论文自己的说法。本文全部为基于 NASA SMAP/MSL 数据和 DVB-S2 码的仿真，由单一作者完成，攻击者为白盒，没有空口测试。论文的前提是 CCSDS SDLS 认证加密是可选项且常未启用，因此校验子检查成为主要的完整性机制；在有认证可用时，论文称应与 AMRCC 结合使用。

## Images

None.
