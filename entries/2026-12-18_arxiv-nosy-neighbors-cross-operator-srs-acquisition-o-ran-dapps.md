---
id: 2026-12-18_arxiv-nosy-neighbors-cross-operator-srs-acquisition-o-ran-dapps
date_published: 2026-12-16
date_found: 2026-12-18
technology: cellular
type: academic-paper
title_en: "Nosy Neighbors: Real-Time Cross-Operator SRS Acquisition with O-RAN dApps"
title_zh: "邻居窥探：基于 O-RAN dApp 的跨运营商 SRS 实时获取"
url: "https://arxiv.org/abs/2612.27047"
source_quality: full
topics: [O-RAN, dApp, xApp, SRS, spectrum-sharing, OCUDU, E3, E2, timing-advance]
topic_primary: open-ran
topics_secondary: [cellular-spectrum, cellular-massive-mimo]
novelty_score: 4
---

## Summary (EN)
Cooperative spectrum sharing lets two operators reuse the same band by spending part of each base station's spatial degrees of freedom on nulls toward the other operator's users. That needs each gNB to know the spatial covariance of the channel toward the other operator's UEs. This paper from Politecnico di Milano shows that this "foreign" channel can be acquired over the air from the standard uplink sounding reference signals (SRSs) of unmodified UEs.

The architecture has two loops. A configuration loop runs through the near-real-time RIC: an exporting dApp at the serving gNB reads the SRS resource of each UE (TS 38.331 SRS-Config fields), the timing-advance (TA) commands and a slot anchor, and reports them under a hashed RNTI over E3 and E2 to a broker xApp. The xApp keeps a registry and a TA ledger and relays the configuration to the other operator's gNB. A signal loop runs in real time inside the listening gNB: a native Class C dApp on the OCUDU dApp platform reads every uplink resource grid over shared memory (about 600 times per second) and never leaves the gNB. Only configurations, not baseband samples or covariances, cross the operator boundary. The authors implemented an E3-E2 bridge (E2SM-DAPP) as a RAN function in the OCUDU gNB.

The receiver has to handle a foreign SRS that arrives misaligned (the UE applies its TA for its own gNB; in the lab the offset exceeded 130 microseconds despite a shared reference clock, and about 350 m of path difference already exceeds the cyclic-prefix margin) and buried under the listener's own, stronger UEs. The dApp maps occasions to its own slot numbering, searches the arrival offset blind once per gNB start on a 43.4 ns grid, splices the SRS back together across the DFT windows it touches by least squares, masks own-UE energy on other comb offsets and, for an own-UE SRS on the same comb, fits both UEs jointly by least squares and subtracts the own UE, checks the sequence against the regenerated TS 38.211 sequence, and averages the outer products of the per-tooth channels over a 1 s window (100 occasions at a 10 ms period).

The over-the-air prototype used two OCUDU gNBs on an n78 TDD carrier (30 kHz, 51 PRB) with USRP B210 radios, FlexRIC hosting the xApp and one host (Intel i7-1260P, CPU only) running everything; one gNB served a commercial phone (PLMN 00101) and the other a Sierra EM9191 modem (PLMN 00102). The authors state two favourable lab aspects openly: both gNBs share a host and a reference clock, and the operators share the core network except for one AMF each.

## Summary (ZH)
协作式频谱共享允许两家运营商复用同一频段：每个基站拿出一部分空间自由度，对另一家运营商的用户形成零陷。这要求每个 gNB 掌握到对方运营商 UE 的信道空间协方差。本文（米兰理工大学）表明，这一“外来”信道可以直接从未经修改 UE 发送的标准上行探测参考信号（SRS）中空口获取。

架构分为两个环路。配置环路经由近实时 RIC：服务 gNB 上的导出 dApp 读取每个 UE 的 SRS 资源（TS 38.331 SRS-Config 字段）、定时提前（TA）命令和时隙锚点，以哈希后的 RNTI 经 E3 与 E2 上报给代理 xApp；xApp 维护注册表和 TA 账本，并把配置转发给另一运营商的 gNB。信号环路在监听 gNB 内部实时运行：基于 OCUDU dApp 平台的原生 Class C dApp 通过共享内存读取每个上行资源网格（约每秒 600 次），数据不离开 gNB。跨运营商边界的只有配置信息，基带样本和协方差不出 gNB。作者在 OCUDU gNB 中把 E3-E2 桥（E2SM-DAPP）实现为一个 RAN 功能。

接收端要处理两个难点：外来 SRS 到达时间错位（UE 按自己 gNB 应用 TA；实验室中即使共用参考时钟偏移也超过 130 微秒，约 350 m 的路径差就已超出循环前缀余量），以及被监听方自己更强的 UE 信号淹没。dApp 把外来 SRS 时机映射到自己的时隙编号，每次 gNB 启动时在 43.4 ns 采样网格上盲搜到达偏移，用最小二乘把跨越多个 DFT 窗口的 SRS 拼接还原，屏蔽其他梳齿偏移上的本地 UE 能量；对同一梳齿上的本地 UE SRS（无法屏蔽），则用最小二乘联合拟合两个 UE 并减去本地 UE 分量，用重新生成的 TS 38.211 序列校验，并在 1 s 窗口（10 ms 周期下 100 个时机）内对各梳齿信道的外积求平均。

空口原型使用两个运行在 n78 TDD 载波（30 kHz、51 PRB）上的 OCUDU gNB 与 USRP B210 射频，FlexRIC 承载 xApp，一台主机（Intel i7-1260P，仅 CPU）运行全部组件；一个 gNB 服务一部商用手机（PLMN 00101），另一个服务 Sierra EM9191 模组（PLMN 00102）。作者明确指出实验室的两个有利条件：两个 gNB 在同一主机上并共用参考时钟，且两运营商除各自一个 AMF 外共用核心网。

## Key technical points (EN)
- Architecture: exporting dApp at the serving gNB, broker xApp in a shared near-RT RIC (a role the paper notes O-RAN does not define today), receiving dApp at the listening gNB. Only SRS configurations with timing (slot anchor and TA history) under hashed identifiers cross the operator boundary.
- The paper notes that E2SM-RC and E2SM-LLC carry neither TA nor a UE of another node, and that NRPPa shares SRS configurations only within one operator.
- Receiver steps: occasion mapping, blind offset search (once per gNB start), least-squares splice across DFT windows, own-UE exclusion, sequence check and covariance estimate.
- Configuration loop: after a UE re-attach (new RNTI and SRS resource) the listener produced its first estimate 1.7-2.2 s after the new configuration.
- Offsets: across gNB starts the offset stayed within the cyclic-prefix margin in about half of the cases, otherwise up to tens of microseconds early or late, once 130 microseconds early.
- Real time: the module processed all 100 SRS occasions per second with no dropped grid, using about 3% of one core; two-way runs of up to two and a half hours kept 100 occasions per second in both directions, and outside collisions the sequence check passed on over 90% of occasions.
- SRS collisions (both gNBs assigning the same comb, slot, symbol and PRBs): the plain estimator's sequence-check rate fell to 0-30%; joint estimation kept it above 99.9% in both directions over three collisions totalling 19 min, with SNR a few dB below the non-colliding level. Replaying captured grids turned checks from 0 to 100% when the own UE is about 15 dB stronger; separation is limited by the radio, which leaves a residue about 30 dB below a strong own UE, shown at one lab placement.
- Not yet done (per the authors): feeding the covariance to a cooperative precoder (needs a downlink precoder interface and larger arrays), tracking per-UE offsets under mobility with synchronized, distant gNBs, and measuring more foreign UEs per listener.

## Key technical points (ZH)
- 架构：服务 gNB 上的导出 dApp、共享近实时 RIC 中的代理 xApp（论文指出 O-RAN 目前并未定义这一角色）、监听 gNB 上的接收 dApp。跨运营商边界的仅有 SRS 配置及其时序信息（时隙锚点与 TA 历史），并使用哈希标识。
- 论文指出 E2SM-RC 与 E2SM-LLC 既不携带 TA，也不能指向另一节点的 UE；NRPPa 只在单一运营商内部共享 SRS 配置。
- 接收步骤：时机映射、盲偏移搜索（每次 gNB 启动一次）、跨 DFT 窗口的最小二乘拼接、本地 UE 排除、序列校验与协方差估计。
- 配置环路：UE 重新附着（新 RNTI 与 SRS 资源）后，监听端在新配置生效 1.7-2.2 s 后给出首个估计。
- 偏移：多次 gNB 启动中，约一半情形下偏移在循环前缀余量内，其余情形提前或延迟最多数十微秒，最大一次提前 130 微秒。
- 实时性：模块处理每秒全部 100 个 SRS 时机，无丢网格，占用约 3% 的单个 CPU 核；长达两个半小时的双向运行在两个方向上都保持每秒 100 个时机，非碰撞时序列校验通过率超过 90%。
- SRS 碰撞（两个 gNB 为各自 UE 分配相同的梳齿、时隙、符号和 PRB）：普通估计器的序列校验率降至 0-30%；联合估计在累计 19 min 的三次碰撞中两个方向都保持在 99.9% 以上，SNR 比无碰撞时低几 dB。回放捕获网格显示，本地 UE 约强 15 dB 时校验通过率从 0 提升到 100%；分离受射频限制，强本地 UE 下方约 30 dB 处存在残余，仅在一个实验室位置上验证。
- 尚未完成（作者所述）：把协方差送入协作预编码器（需要下行预编码接口和更大的阵列）、同步且相距较远的 gNB 在移动下跟踪每个 UE 的偏移，以及测量每个监听端更多的外来 UE。

## Why it matters / what's new (EN)
The paper addresses a gap that cooperative-sharing schemes leave open: they assume the cross-operator covariance is known. It shows a concrete acquisition path that uses only standard SRS and O-RAN-style real-time (dApp) and near-RT (xApp) components, and it reports the collision case and the lab limits explicitly. The authors' own claim, which is not verified here, is that no earlier system acquires a foreign UE's channel live at a competing operator's gNB. The loop to an actual null-forming precoder and its measured protection is left for future work, so the evidence is acquisition quality and real-time load, not interference suppression.

## Why it matters / what's new (ZH)
协作共享方案普遍假设跨运营商协方差已知，本文补上了这一缺口：只用标准 SRS 以及 O-RAN 风格的实时（dApp）与近实时（xApp）组件，给出具体的获取路径，并明确报告了碰撞情形和实验室条件的局限。作者自己声称此前没有系统能在竞争运营商的 gNB 上实时获取外来 UE 的信道（此处未独立验证）。通向实际零陷预编码器并测量其保护效果的环节留待后续，因此本文的证据是获取质量与实时负载，而不是干扰抑制效果。

## Images
None.
